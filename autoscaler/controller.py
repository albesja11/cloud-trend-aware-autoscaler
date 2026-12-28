import logging
import math
import os
import statistics
import time
from collections import deque
from datetime import datetime, timezone

import requests
from kubernetes import client, config

from autoscaler.metrics import StatusStore, start_server
from autoscaler.predictor import MovingAverage
from autoscaler.trend import Observation, Params, State, detect_trend

PROMETHEUS = os.getenv("PROMETHEUS_URL", "http://monitoring-kube-prometheus-prometheus.monitoring:9090")
NAMESPACE = os.getenv("TARGET_NAMESPACE", "default")
DEPLOYMENT = os.getenv("TARGET_DEPLOYMENT", "autoscaling-app")
PERIOD = int(os.getenv("PERIOD_SECONDS", "60"))
STEP = int(os.getenv("STEP_SECONDS", "5"))
# Rate history kept for the predictor. Big enough for ARIMA/LSTM later, but bounded.
HISTORY_SIZE = int(os.getenv("HISTORY_SIZE", "120"))
# Status API for the dashboard (DASH-2): GET /status on this port.
STATUS_PORT = int(os.getenv("STATUS_PORT", "8080"))
STATUS_CORS_ORIGIN = os.getenv("STATUS_CORS_ORIGIN", "*")

RECEIVED = 'sum(rate(app_requests_total{exported_endpoint="/work"}[1m]))'
COMPLETED = 'sum(rate(app_requests_completed_total{exported_endpoint="/work"}[1m]))'

log = logging.getLogger("autoscaler")


def params_from_env() -> Params:
    """Algorithm thresholds, overridable by env vars. Defaults come from Params."""
    def env(name: str, default, cast):
        raw = os.getenv(name)
        return default if raw is None or raw == "" else cast(raw)

    d = Params()
    p = Params(
        request_pod=env("REQUEST_POD", d.request_pod, float),
        k_under=env("K_UNDER", d.k_under, float),
        k_over=env("K_OVER", d.k_over, float),
        k_std=env("K_STD", d.k_std, float),
        n_under=env("N_UNDER", d.n_under, int),
        n_over=env("N_OVER", d.n_over, int),
        cooldown=env("COOLDOWN_PERIODS", d.cooldown, int),
        min_pods=env("MIN_PODS", d.min_pods, int),
        max_pods=env("MAX_PODS", d.max_pods, int),
    )
    # Fail at startup with a clear message rather than scaling on bad numbers.
    # float() accepts "inf" and "nan", which slip past the range checks below.
    for name, value in [("REQUEST_POD", p.request_pod), ("K_UNDER", p.k_under),
                        ("K_OVER", p.k_over), ("K_STD", p.k_std)]:
        if not math.isfinite(value):
            raise ValueError(f"{name} must be a finite number, got {value}")
    if not p.request_pod > 0:
        raise ValueError(f"REQUEST_POD must be > 0, got {p.request_pod}")
    if not 1 <= p.min_pods <= p.max_pods:
        raise ValueError(f"need 1 <= MIN_PODS <= MAX_PODS, got {p.min_pods} and {p.max_pods}")
    if p.cooldown < 0 or p.n_under < 0 or p.n_over < 0 or p.k_std < 0:
        raise ValueError("COOLDOWN_PERIODS, N_UNDER, N_OVER and K_STD must be >= 0")
    if not 0 < p.k_over < p.k_under:
        # trend.py relies on this: with k_over < k_under the shortage and
        # oversupply branches can't pick different pod counts in one period.
        raise ValueError(f"need 0 < K_OVER < K_UNDER, got {p.k_over} and {p.k_under}")
    return p


def query_range(promql: str, end: float) -> dict[float, float]:
    """Samples of one PromQL series over the last period, keyed by timestamp."""
    r = requests.get(f"{PROMETHEUS}/api/v1/query_range", timeout=10, params={
        "query": promql, "start": end - PERIOD, "end": end, "step": STEP})
    r.raise_for_status()
    result = r.json()["data"]["result"]
    return {float(t): float(v) for t, v in result[0]["values"]} if result else {}


def observe(pods: int, p: Params) -> Observation:
    end = time.time()  
    return build_observation(query_range(RECEIVED, end), query_range(COMPLETED, end), pods, p)


def build_observation(received: dict[float, float], completed: dict[float, float],
                      pods: int, p: Params) -> Observation:
    """Eq. 2 and 3: count shortage and oversupply points, pairing samples by timestamp.

    A received sample with no completed sample at the same time counts as 0 completed,
    so a gap in the completed series shows up as a shortage instead of being dropped.
    An empty received series gives an empty request list, meaning "no data".
    """
    times = sorted(received)
    rates = [received[t] for t in times]
    capacity = pods * p.request_pod
    under = sum(1 for t in times if completed.get(t, 0.0) < 0.8 * received[t])
    over = sum(1 for r in rates if r < 0.5 * capacity)
    return Observation(requests=rates, under=under, over=over)


def decision_line(obs: Observation, pred: list[float], pods: int, ready_pods: int,
                  target: int, state: State) -> str:
    """One short log line per check: action, reason, then the raw numbers."""
    if target > pods:
        action, change = "SCALE UP", f"{pods} -> {target}"
    elif target < pods:
        action, change = "SCALE DOWN", f"{pods} -> {target}"
    else:
        action, change = "HOLD", f"{pods}"
    if obs.requests:
        mean = f"{statistics.fmean(obs.requests):.1f}"
        std = f"{statistics.pstdev(obs.requests):.1f}"  # pstdev == np.std in detect_trend
    else:
        mean = std = "n/a"
    return (f"{action:<10} pods {change:<8} | why: {state.reason} | "
            f"ready={ready_pods} mean={mean} std={std} under={obs.under} over={obs.over} "
            f"pred={[round(x, 1) for x in pred]} cdt={state.cdt} flag={state.flag}")


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def record_decision(store: StatusStore, obs: Observation, pred: list[float], pods: int,
                    ready_pods: int, target: int, state: State) -> None:
    """Put one check's numbers and its decision into the status store."""
    rate = statistics.fmean(obs.requests) if obs.requests else None
    action = "scale_up" if target > pods else "scale_down" if target < pods else "hold"
    at = now_iso()
    store.update(phase="running", requestRate=rate, predicted=list(pred[:2]),
                 currentReplicas=pods, targetReplicas=target, readyReplicas=ready_pods,
                 cooldown=state.cdt, flag=state.flag, reason=state.reason, updatedAt=at)
    store.add_decision({"time": at, "from": pods, "to": target, "action": action,
                        "reason": state.reason, "requestRate": rate,
                        "predicted": list(pred[:2])})

def record_no_data(store: StatusStore, pods: int, ready_pods: int,
                   state: State) -> None:
    """Publish unavailable metrics without leaving stale traffic values in the API."""
    store.update(
        phase="no_data",
        requestRate=None,
        predicted=None,
        currentReplicas=pods,
        targetReplicas=pods,
        readyReplicas=ready_pods,
        cooldown=state.cdt,
        flag=state.flag,
        reason="no data from Prometheus",
        updatedAt=now_iso(),
    )

def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    try:
        config.load_incluster_config()  
    except config.ConfigException:
        config.load_kube_config()        
    apps = client.AppsV1Api()
    params = params_from_env()
    log.info("START      1 pod = %.1f/s | pods %d-%d | cooldown %d checks | check every %ds",
             params.request_pod, params.min_pods, params.max_pods, params.cooldown, PERIOD)
    log.info("SETTINGS   %s", params)
    state, predictor = State(), MovingAverage()
    store = StatusStore()
    start_server(store, STATUS_PORT, STATUS_CORS_ORIGIN)
    log.info("STATUS     GET /status on port %d", STATUS_PORT)
    history: deque[float] = deque(maxlen=HISTORY_SIZE)

    while True:
        try:
            dep = apps.read_namespaced_deployment(DEPLOYMENT, NAMESPACE)
            pods = dep.spec.replicas                     
            ready_pods = dep.status.ready_replicas or 0  
            obs = observe(ready_pods, params)
            if not obs.requests:
                log.warning("no data from Prometheus, keeping %d pods", pods)
                record_no_data(store, pods, ready_pods, state)
            else:
                rate = sum(obs.requests) / len(obs.requests)
                if not history:
                    # No forecast yet: seed the history and leave the replicas alone this period.
                    history.append(rate)
                    log.info("WARM UP    pods %-8s | traffic %.1f/s | why: first reading, no forecast yet",
                             pods, rate)
                    store.update(phase="warming_up", requestRate=rate, currentReplicas=pods,
                                 readyReplicas=ready_pods, reason="first reading, no forecast yet",
                                 updatedAt=now_iso())
                    time.sleep(PERIOD)
                    continue
                pred = predictor.predict(list(history))
                history.append(rate)
                target = detect_trend(pred, obs, pods, state, params)
                log.info(decision_line(obs, pred, pods, ready_pods, target, state))
                record_decision(store, obs, pred, pods, ready_pods, target, state)
                if target != pods:
                    apps.patch_namespaced_deployment_scale(
                        DEPLOYMENT, NAMESPACE, {"spec": {"replicas": target}})
                    log.info("SCALED     pods %d -> %d | %s updated", pods, target, DEPLOYMENT)
        except Exception:
            log.exception("ERROR      check failed, retrying next check")
            store.update(phase="error", reason="check failed, retrying next check",
                         updatedAt=now_iso())
        time.sleep(PERIOD)


if __name__ == "__main__":
    main()

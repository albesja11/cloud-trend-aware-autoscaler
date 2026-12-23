import logging
import os
import time
from collections import deque

import requests
from kubernetes import client, config

from autoscaler.predictor import MovingAverage
from autoscaler.trend import Observation, Params, State, detect_trend

PROMETHEUS = os.getenv("PROMETHEUS_URL", "http://monitoring-kube-prometheus-prometheus.monitoring:9090")
NAMESPACE = os.getenv("TARGET_NAMESPACE", "default")
DEPLOYMENT = os.getenv("TARGET_DEPLOYMENT", "autoscaling-app")
PERIOD = int(os.getenv("PERIOD_SECONDS", "60"))
STEP = int(os.getenv("STEP_SECONDS", "5"))
# Rate history kept for the predictor. Big enough for ARIMA/LSTM later, but bounded.
HISTORY_SIZE = int(os.getenv("HISTORY_SIZE", "120"))

RECEIVED = 'sum(rate(app_requests_total{endpoint="/work"}[1m]))'
COMPLETED = 'sum(rate(app_requests_completed_total{endpoint="/work"}[1m]))'

log = logging.getLogger("autoscaler")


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


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    try:
        config.load_incluster_config()  
    except config.ConfigException:
        config.load_kube_config()        
    apps = client.AppsV1Api()
    params, state, predictor = Params(), State(), MovingAverage()
    history: deque[float] = deque(maxlen=HISTORY_SIZE)

    while True:
        try:
            dep = apps.read_namespaced_deployment(DEPLOYMENT, NAMESPACE)
            pods = dep.spec.replicas                     
            ready_pods = dep.status.ready_replicas or 0  
            obs = observe(ready_pods, params)
            if not obs.requests:
                log.warning("no data from Prometheus, keeping %d pods", pods)
            else:
                rate = sum(obs.requests) / len(obs.requests)
                if not history:
                    # No forecast yet: seed the history and leave the replicas alone this period.
                    history.append(rate)
                    log.info("rate=%.1f pods=%d warming up, no prediction yet", rate, pods)
                    time.sleep(PERIOD)
                    continue
                pred = predictor.predict(list(history))
                history.append(rate)
                target = detect_trend(pred, obs, pods, state, params)
                log.info("rate=%.1f pred=%s pods=%d -> %d cdt=%d flag=%d",
                         history[-1], [round(x, 1) for x in pred], pods, target, state.cdt, state.flag)
                if target != pods:
                    apps.patch_namespaced_deployment_scale(
                        DEPLOYMENT, NAMESPACE, {"spec": {"replicas": target}})
        except Exception:
            log.exception("control loop error")
        time.sleep(PERIOD)


if __name__ == "__main__":
    main()
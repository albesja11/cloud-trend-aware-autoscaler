import logging
import os
import time

import requests
from kubernetes import client, config

from autoscaler.predictor import MovingAverage
from autoscaler.trend import Observation, Params, State, detect_trend

PROMETHEUS = os.getenv("PROMETHEUS_URL", "http://monitoring-kube-prometheus-prometheus.monitoring:9090")
NAMESPACE = os.getenv("TARGET_NAMESPACE", "default")
DEPLOYMENT = os.getenv("TARGET_DEPLOYMENT", "autoscaling-app")
PERIOD = int(os.getenv("PERIOD_SECONDS", "60"))
STEP = int(os.getenv("STEP_SECONDS", "5"))

RECEIVED = 'sum(rate(app_requests_total{endpoint="/work"}[1m]))'
COMPLETED = 'sum(rate(app_requests_completed_total{endpoint="/work"}[1m]))'

log = logging.getLogger("autoscaler")


def query_range(promql: str) -> list[float]:
    end = time.time()
    r = requests.get(f"{PROMETHEUS}/api/v1/query_range", timeout=10, params={
        "query": promql, "start": end - PERIOD, "end": end, "step": STEP})
    r.raise_for_status()
    result = r.json()["data"]["result"]
    return [float(v) for _, v in result[0]["values"]] if result else []


def observe(pods: int, p: Params) -> Observation:
    received = query_range(RECEIVED)
    completed = query_range(COMPLETED)
    capacity = pods * p.request_pod
    under = sum(1 for r, c in zip(received, completed) if c < 0.8 * r)
    over = sum(1 for r in received if r < 0.5 * capacity)
    return Observation(requests=received or [0.0], under=under, over=over)


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    config.load_incluster_config()
    apps = client.AppsV1Api()
    params, state, predictor = Params(), State(), MovingAverage()
    history: list[float] = []

    while True:
        try:
            pods = apps.read_namespaced_deployment_scale(DEPLOYMENT, NAMESPACE).spec.replicas
            obs = observe(pods, params)
            pred = predictor.predict(history)
            history.append(sum(obs.requests) / len(obs.requests))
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

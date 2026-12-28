# HPA Spike Experiment - Diagnostic Rerun

Date: 27 December 2026
Environment: Local Kind cluster

## Configuration
- Autoscaler: Kubernetes HPA
- CPU target: 50%
- Minimum replicas: 2
- Maximum replicas: 10
- Application endpoint: /work
- Traffic route: Nginx proxy through Kubernetes Service
- JMeter plan: sudden-spike-30-to-200rps-v2.jmx
- Threads per phase: 250
- Target traffic: 30 -> 200 -> 30 RPS

## JMeter Results
- Total samples: 9,029
- Successful requests: 8,662
- Failed requests: 367
- Error rate: 4.06%
- Mean response time: 7,622 ms
- Median response time: 6,554 ms
- p90 latency: 15,839 ms
- p95 latency: 18,889.5 ms
- p99 latency: 27,308.6 ms
- Maximum latency: 44,452 ms
- Throughput: 27.78 samples/second

## HPA Scaling Behaviour
- Started at 2 replicas.
- Scaled from 2 to 4 replicas.
- Scaled from 4 to 8 replicas.
- Reached maximum of 10 replicas.
- Scaled down to 5 and subsequently 2 after demand decreased.

## Errors
- HTTP 504: 345
- HTTP 502: 22

## Assessment
Diagnostic experiment only. Not a clean final performance benchmark
because HTTP errors occurred and the intended throughput was not
consistently achieved.

## Files
- results.jtl: Raw JMeter request results.
- replicas.csv: Desired and ready replica history.
- hpa-watch.log: HPA CPU and replica observations.
- hpa-summary.txt: Final HPA configuration and status.
- statistics.json: JMeter latency and throughput statistics.
- deployment-final.yaml: Application deployment snapshot.

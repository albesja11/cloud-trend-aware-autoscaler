# Trend-detection autoscaler (Group UG-10)

Re-implementation and extension of Liu et al., "A Trend Detection-Based
Auto-Scaling Method for Containers in High-Concurrency Scenarios", IEEE Access 2024,
compared against the Kubernetes HPA.

## How it works

```
JMeter ──► Service "web" ──► web pods (Flask) ──/metrics──► Prometheus ──► Grafana
                                   ▲                             │
                                   │ set replicas                ▼
                         Kubernetes API ◄── trend-autoscaler (predict + Algorithm 1)
```


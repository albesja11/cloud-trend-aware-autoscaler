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


## Run it on a local cluster

The manifests use local image names (`autoscaling-app:v1`, `autoscaler:dev`) that
are not in any registry, so the cluster cannot download them. Build them and load
them into the cluster with:

```bash
kind create cluster        # or: minikube start, or enable Kubernetes in Docker Desktop
scripts/deploy-local.sh
```

Run the script again after code changes: it rebuilds the images and restarts the pods.
CI builds the images only to check that they build; it does not publish them.

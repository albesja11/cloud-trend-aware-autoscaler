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
Then install Prometheus and tell it to scrape the app. Keep the release name
`monitoring`, because `PROMETHEUS_URL` and the ServiceMonitor depend on it.

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install monitoring prometheus-community/kube-prometheus-stack -n monitoring --create-namespace
kubectl apply -f k8s/servicemonitor.yaml
```

Run the script again after code changes: it rebuilds the images and restarts the pods.
CI builds the images only to check that they build; it does not publish them.

## Experiment modes

Only run one autoscaler at a time, since both change the replicas of `autoscaling-app`.

**Custom autoscaler** (HPA off)
```bash
kubectl delete hpa --all
kubectl scale deploy/autoscaling-app --replicas=1
kubectl scale deploy/trend-autoscaler --replicas=1
```

**HPA comparison** (custom autoscaler off)
```bash
kubectl scale deploy/trend-autoscaler --replicas=0
kubectl scale deploy/autoscaling-app --replicas=1
kubectl apply -f k8s/hpa.yaml   # added with the HPA baseline task
```
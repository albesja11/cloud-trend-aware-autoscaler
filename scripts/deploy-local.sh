#!/usr/bin/env bash
# Build the app and autoscaler images, copy them into the local cluster, and deploy.
#
# The manifests use local-only image names (autoscaling-app:v1, autoscaler:dev) that
# exist in no registry, so the cluster cannot download them: they must be built here
# and loaded into the cluster first. Works with kind, minikube and Docker Desktop.
# Run from anywhere: scripts/deploy-local.sh
set -euo pipefail
cd "$(dirname "$0")/.."

APP_IMAGE=autoscaling-app:v1      # must match k8s/deployment.yaml
AUTOSCALER_IMAGE=autoscaler:dev   # must match k8s/autoscaler.yaml

ctx=$(kubectl config current-context 2>/dev/null) || {
  echo "No Kubernetes cluster selected. Start one first, e.g.: kind create cluster" >&2
  exit 1
}

docker build -t "$APP_IMAGE" .
docker build -t "$AUTOSCALER_IMAGE" -f autoscaler/Dockerfile .

case "$ctx" in
  kind-*)         kind load docker-image "$APP_IMAGE" "$AUTOSCALER_IMAGE" --name "${ctx#kind-}" ;;
  minikube)       minikube image load "$APP_IMAGE" && minikube image load "$AUTOSCALER_IMAGE" ;;
  docker-desktop) ;;  # the cluster already sees images built with the local docker
  *)
    echo "Context '$ctx' is not a local cluster (kind, minikube, docker-desktop)." >&2
    echo "Remote clusters need the images pushed to a registry instead." >&2
    exit 1
    ;;
esac

kubectl apply -f k8s/deployment.yaml -f k8s/service.yaml -f k8s/autoscaler.yaml
# A rebuilt image keeps the same tag, so restart to make running pods use it.
kubectl rollout restart deployment/autoscaling-app deployment/trend-autoscaler
kubectl rollout status deployment/trend-autoscaler --timeout=120s

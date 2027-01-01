# Autoscaler dashboard

Live view of the trend autoscaler: traffic vs prediction, pod count, and recent
scaling decisions with their reasons. Built with React, Vite and Recharts.

## Run it

With the cluster running (see the main README), forward the status API:

```bash
kubectl port-forward svc/trend-autoscaler 8080:8080
```

Then, in a second terminal:

```bash
cd dashboard
npm ci
npm run dev
```

Open the URL that Vite prints, normally http://localhost:5173.

The page polls `http://localhost:8080/status` every 3 seconds. The autoscaler makes
one check every `PERIOD_SECONDS` (30 by default), so a new chart point appears about
every 30 seconds. The history is the last 50 checks held by the autoscaler, so it
survives a page refresh but not an autoscaler restart.

To use another address, set `VITE_STATUS_URL` before `npm run dev`.

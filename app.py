from flask import Flask, Response
from prometheus_client import Counter, generate_latest, CONTENT_TYPE_LATEST

app = Flask(__name__)

# Count the number of requests received by the application
REQUEST_COUNT = Counter(
    "app_requests_total",
    "Total number of requests received",
    ["endpoint"]
)


@app.route("/")
def home():
    REQUEST_COUNT.labels(endpoint="/").inc()
    return "Cloud Autoscaling Demo Application is Running!"


@app.route("/health")
def health():
    REQUEST_COUNT.labels(endpoint="/health").inc()
    return {"status": "healthy"}


@app.route("/metrics")
def metrics():
    return Response(
        generate_latest(),
        mimetype=CONTENT_TYPE_LATEST
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

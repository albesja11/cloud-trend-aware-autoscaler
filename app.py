from flask import Flask, Response
from prometheus_client import Counter, generate_latest, CONTENT_TYPE_LATEST
import time

app = Flask(__name__)

# Count the number of requests received by the application
REQUEST_COUNT = Counter(
    "app_requests_total",
    "Total number of requests received",
    ["endpoint"]
)

# Count the number of requests successfully completed
REQUESTS_COMPLETED = Counter(
    "app_requests_completed_total",
    "Total number of requests completed",
    ["endpoint"]
)


@app.route("/")
def home():
    REQUEST_COUNT.labels(endpoint="/").inc()

    response = "Cloud Autoscaling Demo Application is Running!"

    REQUESTS_COMPLETED.labels(endpoint="/").inc()
    return response


@app.route("/health")
def health():
    REQUEST_COUNT.labels(endpoint="/health").inc()

    response = {"status": "healthy"}

    REQUESTS_COMPLETED.labels(endpoint="/health").inc()
    return response


@app.route("/work")
def work():
    REQUEST_COUNT.labels(endpoint="/work").inc()

    # Simulate CPU-intensive work for approximately 0.5 seconds
    end_time = time.perf_counter() + 0.5
    result = 0

    while time.perf_counter() < end_time:
        for i in range(1000):
            result += i * i

    response = {"status": "work completed", "result": result}

    REQUESTS_COMPLETED.labels(endpoint="/work").inc()
    return response


@app.route("/metrics")
def metrics():
    return Response(
        generate_latest(),
        mimetype=CONTENT_TYPE_LATEST
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

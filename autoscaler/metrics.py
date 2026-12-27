"""Live numbers from the control loop, served as JSON for the dashboard."""

import json
import math
import threading
from collections import deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

MAX_DECISIONS = 50


class StatusStore:
    """Holds the latest numbers and the last 50 decisions, safe to share between threads."""

    def __init__(self) -> None:
        self._lock = threading.Lock()  # the loop and the server take turns
        self.latest: dict = {
            "phase": "starting",  # starting | warming_up | running | no_data | error
            "requestRate": None,
            "predicted": None,
            "currentReplicas": None,
            "targetReplicas": None,
            "readyReplicas": None,
            "cooldown": None,
            "flag": None,
            "reason": None,
            "updatedAt": None,
        }
        self.decisions: deque[dict] = deque(maxlen=MAX_DECISIONS)  # oldest drop off

    def update(self, **fields) -> None:
        """Overwrite some of the latest numbers, leaving the rest as they are."""
        with self._lock:
            self.latest.update(fields)

    def add_decision(self, decision: dict) -> None:
        """Add one decision at the front, so the newest comes first."""
        with self._lock:
            self.decisions.appendleft(decision)

    def snapshot(self) -> dict:
        """A copy of everything, so it can be turned into JSON outside the lock."""
        with self._lock:
            return {**self.latest, "decisions": list(self.decisions)}


def json_safe(value):
    """Swap NaN and infinity for None. Prometheus can return "NaN", and browsers can't parse it."""
    if isinstance(value, float) and not math.isfinite(value):
        return None
    if isinstance(value, dict):
        return {key: json_safe(item) for key, item in value.items()}
    if isinstance(value, (list, tuple)):
        return [json_safe(item) for item in value]
    return value


def make_server(store: StatusStore, port: int, cors_origin: str = "*") -> ThreadingHTTPServer:
    """An HTTP server with one route, GET /status. Port 0 picks a free port (for tests)."""

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self) -> None:
            if self.path.split("?")[0] != "/status":
                self._send(404, {"error": "not found, try /status"})
                return
            self._send(200, store.snapshot())

        def _send(self, code: int, body: dict) -> None:
            data = json.dumps(json_safe(body), allow_nan=False).encode()
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Access-Control-Allow-Origin", cors_origin)
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *args) -> None:
            pass  

    return ThreadingHTTPServer(("0.0.0.0", port), Handler)


def start_server(store: StatusStore, port: int, cors_origin: str = "*") -> ThreadingHTTPServer:
    """Start the server on a daemon thread, so it stops when the control loop exits."""
    server = make_server(store, port, cors_origin)
    threading.Thread(target=server.serve_forever, name="status-api", daemon=True).start()
    return server

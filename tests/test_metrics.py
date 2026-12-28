import json
import threading
import urllib.error
import urllib.request

import pytest

from autoscaler.controller import record_decision, record_no_data
from autoscaler.metrics import MAX_DECISIONS, StatusStore, make_server
from autoscaler.trend import Observation, State


def test_new_store_says_starting_with_no_numbers():
    snap = StatusStore().snapshot()
    assert snap["phase"] == "starting"
    assert snap["requestRate"] is None and snap["predicted"] is None
    assert snap["decisions"] == []


def test_update_changes_only_the_given_fields():
    store = StatusStore()
    store.update(requestRate=5.0, phase="running")
    snap = store.snapshot()
    assert snap["requestRate"] == 5.0 and snap["phase"] == "running"
    assert snap["currentReplicas"] is None


def test_keeps_last_50_decisions_newest_first():
    store = StatusStore()
    for i in range(MAX_DECISIONS + 10):
        store.add_decision({"to": i})
    decisions = store.snapshot()["decisions"]
    assert len(decisions) == MAX_DECISIONS
    assert decisions[0]["to"] == MAX_DECISIONS + 9  # newest
    assert decisions[-1]["to"] == 10                # oldest ones dropped


def test_snapshot_is_a_copy():
    store = StatusStore()
    snap = store.snapshot()
    snap["phase"] = "changed"
    snap["decisions"].append({"to": 1})
    assert store.snapshot()["phase"] == "starting"
    assert store.snapshot()["decisions"] == []


def test_record_decision_fills_in_the_status():
    store = StatusStore()
    state = State(cdt=4, flag=0, reason="pods behind, traffic above forecast")
    obs = Observation(requests=[10.0, 12.0, 14.0], under=5, over=0)
    record_decision(store, obs, [9.0, 11.0], pods=3, ready_pods=3, target=6, state=state)
    snap = store.snapshot()
    assert snap["phase"] == "running"
    assert snap["requestRate"] == 12.0
    assert snap["predicted"] == [9.0, 11.0]
    assert (snap["currentReplicas"], snap["targetReplicas"], snap["cooldown"]) == (3, 6, 4)
    d = snap["decisions"][0]
    assert (d["from"], d["to"], d["action"]) == (3, 6, "scale_up")
    assert d["reason"] == "pods behind, traffic above forecast"


def test_no_data_clears_stale_metrics_and_reports_hold():
    store = StatusStore()

    # Simulate values from the previous successful autoscaler check.
    store.update(
        phase="running",
        requestRate=120.0,
        predicted=[110.0, 115.0],
        currentReplicas=3,
        targetReplicas=5,
        readyReplicas=3,
    )

    state = State(cdt=2, flag=0, reason="previous decision")
    record_no_data(store, pods=3, ready_pods=2, state=state)

    snap = store.snapshot()

    assert snap["phase"] == "no_data"
    assert snap["requestRate"] is None
    assert snap["predicted"] is None

    assert snap["currentReplicas"] == 3
    assert snap["targetReplicas"] == 3
    assert snap["readyReplicas"] == 2

    assert snap["reason"] == "no data from Prometheus"
    assert snap["cooldown"] == 2


@pytest.fixture
def server():
    store = StatusStore()
    srv = make_server(store, port=0, cors_origin="http://localhost:5173")
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield store, f"http://127.0.0.1:{srv.server_address[1]}"
    srv.shutdown()
    srv.server_close()


def test_status_route_returns_json_with_cors(server):
    store, url = server
    store.update(requestRate=7.5)
    with urllib.request.urlopen(f"{url}/status") as r:
        assert r.status == 200
        assert r.headers["Content-Type"] == "application/json"
        assert r.headers["Access-Control-Allow-Origin"] == "http://localhost:5173"
        body = json.load(r)
    assert body["requestRate"] == 7.5 and body["decisions"] == []


def test_other_routes_are_404(server):
    _, url = server
    with pytest.raises(urllib.error.HTTPError) as e:
        urllib.request.urlopen(f"{url}/nope")
    assert e.value.code == 404


def test_nan_and_infinity_become_null(server):
    store, url = server
    store.update(requestRate=float("nan"), predicted=[float("inf"), 3.0])
    store.add_decision({"requestRate": float("nan")})
    with urllib.request.urlopen(f"{url}/status") as r:
        body = json.load(r)
    assert body["requestRate"] is None
    assert body["predicted"] == [None, 3.0]
    assert body["decisions"][0]["requestRate"] is None

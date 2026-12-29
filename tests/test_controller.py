import pytest

from autoscaler import controller
from autoscaler.controller import build_observation, decision_line, params_from_env
from autoscaler.predictor import MovingAverage
from autoscaler.trend import Observation, Params, State, detect_trend

THRESHOLD_VARS = ["REQUEST_POD", "K_UNDER", "K_OVER", "K_STD", "N_UNDER", "N_OVER",
                  "COOLDOWN_PERIODS", "MIN_PODS", "MAX_PODS"]

def test_empty_history_gives_no_forecast_and_keeps_pods():
    pred = MovingAverage().predict([])
    assert pred == []
    obs = Observation(requests=[30.0, 31.0, 29.0], under=0, over=0)
    assert detect_trend(pred, obs, current_pods=2, state=State(), p=Params()) == 2

def test_samples_are_paired_by_timestamp_not_position():
    received = {0.0: 40.0, 5.0: 40.0, 10.0: 40.0}
    completed = {5.0: 40.0, 10.0: 40.0}  # first completed sample missing
    obs = build_observation(received, completed, pods=2, p=Params())
    assert obs.requests == [40.0, 40.0, 40.0]
    assert obs.under == 1  # the gap counts as a shortage, not dropped

def test_no_received_samples_gives_safe_observation():
    obs = build_observation({}, {}, pods=2, p=Params())
    assert obs.requests == [] and obs.under == 0 and obs.over == 0

@pytest.fixture
def clean_env(monkeypatch):
    """Start each env test with none of the threshold vars set."""
    for name in THRESHOLD_VARS:
        monkeypatch.delenv(name, raising=False)
    return monkeypatch

def test_unset_env_vars_keep_the_defaults(clean_env):
    assert params_from_env() == Params()

def test_env_vars_override_the_defaults(clean_env):
    clean_env.setenv("REQUEST_POD", "35.5")
    clean_env.setenv("COOLDOWN_PERIODS", "2")
    clean_env.setenv("MIN_PODS", "2")
    clean_env.setenv("MAX_PODS", "6")
    p = params_from_env()
    assert (p.request_pod, p.cooldown, p.min_pods, p.max_pods) == (35.5, 2, 2, 6)
    assert p.k_std == Params().k_std                      

def test_empty_env_var_counts_as_unset(clean_env):
    clean_env.setenv("MAX_PODS", "")
    assert params_from_env().max_pods == Params().max_pods

@pytest.mark.parametrize("env", [
    {"MIN_PODS": "5", "MAX_PODS": "2"},      
    {"MIN_PODS": "0"},                            
    {"REQUEST_POD": "0"},
    {"COOLDOWN_PERIODS": "-1"},
    {"K_OVER": "1.5", "K_UNDER": "1.2"},       
    {"MAX_PODS": "ten"},                                
    {"REQUEST_POD": "inf"},                           
    {"K_UNDER": "inf"},                                  
    {"K_STD": "inf"},
    {"K_STD": "nan"},
    {"K_OVER": "nan"},
])
def test_nonsense_env_values_fail_at_startup(clean_env, env):
    for name, value in env.items():
        clean_env.setenv(name, value)
    with pytest.raises(ValueError):
        params_from_env()

class FakeResponse:
    def __init__(self, result):
        self._body = {"status": "success", "data": {"resultType": "matrix", "result": result}}

    def raise_for_status(self):
        pass

    def json(self):
        return self._body

def test_empty_prometheus_result_gives_no_samples(monkeypatch):
    monkeypatch.setattr(controller.requests, "get", lambda *a, **kw: FakeResponse([]))
    assert controller.query_range("anything", end=1000.0) == {}

def test_empty_prometheus_gives_empty_observation_and_pods_are_kept(monkeypatch):
    monkeypatch.setattr(controller.requests, "get", lambda *a, **kw: FakeResponse([]))
    obs = controller.observe(pods=3, p=Params())
    assert obs.requests == [] and obs.under == 0 and obs.over == 0
    state = State()
    assert detect_trend([60, 100], obs, current_pods=3, state=state, p=Params()) == 3
    assert state.reason == "no samples, holding"

def test_prometheus_values_are_parsed_by_timestamp(monkeypatch):
    series = [{"metric": {}, "values": [[1000, "40"], [1005, "42.5"]]}]
    monkeypatch.setattr(controller.requests, "get", lambda *a, **kw: FakeResponse(series))
    assert controller.query_range("anything", end=1005.0) == {1000.0: 40.0, 1005.0: 42.5}

def test_decision_line_says_what_and_why():
    obs = Observation(requests=[100.0] * 12, under=8, over=0)
    state = State()
    p = Params(request_pod=20, max_pods=20)
    target = detect_trend([40, 40], obs, 2, state, p)
    line = decision_line(obs, [40, 40], pods=2, ready_pods=2, target=target, state=state)
    assert line.startswith("SCALE UP   pods 2 -> 5   | why: pods behind, traffic above forecast |")
    assert "ready=2 mean=100.0 std=0.0 under=8 over=0 pred=[40, 40] cdt=4 flag=0" in line

def test_decision_line_handles_no_samples():
    obs = Observation(requests=[], under=0, over=0)
    state = State()
    target = detect_trend([60, 100], obs, 3, state, Params())
    line = decision_line(obs, [60, 100], pods=3, ready_pods=3, target=target, state=state)
    assert line.startswith("HOLD       pods 3 ") and "mean=n/a std=n/a" in line

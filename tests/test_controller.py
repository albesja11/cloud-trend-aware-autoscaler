from autoscaler.controller import build_observation
from autoscaler.predictor import MovingAverage
from autoscaler.trend import Observation, Params, State, detect_trend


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
from autoscaler.trend import Observation, Params, State, detect_trend, trend_direction

P = Params(request_pod=20, k_std=3, n_under=2, n_over=2, max_pods=20)


def test_trend_direction():
    assert trend_direction([10, 20, 30, 40, 50]) == "up"
    assert trend_direction([50, 40, 30, 20, 10]) == "down"
    assert trend_direction([30, 30, 30, 30, 30]) == "flat"


def test_no_problem_trusts_prediction():
    obs = Observation(requests=[60] * 12, under=0, over=0)
    assert detect_trend([60, 100], obs, 3, State(), P) == 5   # ceil(100/20)


def test_cooldown_keeps_pods_and_counts_down():  # lines 1-3
    state = State(cdt=2)
    obs = Observation(requests=[500] * 12, under=12, over=0)
    assert detect_trend([60, 60], obs, 3, state, P) == 3
    assert state.cdt == 1


def test_stable_underprediction_uses_live_mean():  # lines 16-19
    state = State()
    obs = Observation(requests=[100] * 12, under=8, over=0)
    assert detect_trend([40, 40], obs, 2, state, P) == 5      # ceil(100/20)
    assert state.cdt == P.cooldown and state.flag == 0


def test_rising_spike_plans_for_peak():  # lines 9-11
    rising = [40, 60, 80, 100, 120, 140, 160, 180]
    obs = Observation(requests=rising, under=6, over=0)
    pods = detect_trend([40, 40], obs, 2, State(), P)
    assert pods > 5                                           # more than mean alone (110/20)


def test_chaotic_traffic_waits_then_acts_on_second_period():  # lines 12-13, 23-26
    state = State()
    chaotic = [150, 60, 170, 50, 160, 55, 165, 60]
    obs = Observation(requests=chaotic, under=6, over=0)
    detect_trend([40, 40], obs, 2, state, P)
    assert state.flag == 1
    pods = detect_trend([40, 40], obs, 2, state, P)
    assert state.flag == 0 and state.cdt == P.cooldown
    assert pods >= 6


def test_stable_fall_scales_down():  # lines 38-40
    state = State()
    obs = Observation(requests=[20] * 12, under=0, over=12)
    assert detect_trend([100, 100], obs, 5, state, P) == 1
    assert state.cdt == P.cooldown


def test_pods_clamped_to_max():
    obs = Observation(requests=[10_000] * 12, under=12, over=0)
    assert detect_trend([10, 10], obs, 2, State(), P) == P.max_pods

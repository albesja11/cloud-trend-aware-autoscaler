import math
import numpy as np
import pytest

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

# --- Input guards -----------------------------------------------------------

NORMAL = Observation(requests=[60] * 12, under=0, over=0)

@pytest.mark.parametrize("pred", [[], [60], [math.nan, 60], [60, math.inf], [60, -math.inf]])
def test_bad_prediction_keeps_current_pods(pred):
    state = State(cdt=0, flag=1)
    assert detect_trend(pred, NORMAL, 3, state, P) == 3
    assert state == State(cdt=0, flag=1)        

def test_negative_prediction_treated_as_zero():
    # pred[1] = -50 -> 0 -> 0 pods, clamped up to min_pods.
    assert detect_trend([60, -50], NORMAL, 3, State(), P) == P.min_pods
    # pred[0] = -50 -> 0: mean 60 > k_under * 0, stable -> under-prediction fix.
    obs = Observation(requests=[60] * 12, under=8, over=0)
    state = State()
    assert detect_trend([-50, 60], obs, 3, state, P) == 3    # ceil(60/20)
    assert state.cdt == 0

def test_empty_requests_keeps_current_pods(recwarn):
    obs = Observation(requests=[], under=5, over=5)
    assert detect_trend([60, 100], obs, 3, State(), P) == 3
    assert len(recwarn) == 0                                  # no numpy "mean of empty slice"

@pytest.mark.parametrize("request_pod", [0, -20, math.nan, math.inf])
def test_non_positive_request_pod_raises(request_pod):
    bad = Params(request_pod=request_pod)
    with pytest.raises(ValueError, match="request_pod"):
        detect_trend([60, 100], NORMAL, 3, State(), bad)


# --- Boundaries: an exact tie with a tolerance counts as tolerated -------------

def test_mean_exactly_at_k_under_counts_as_prediction_ok():
    # mean 60 == 1.2 * 50, std 10 > 3 -> "prediction OK, but bumpy" branch.
    obs = Observation(requests=[50, 70] * 6, under=8, over=0)
    assert P.k_under * 50 == 60.0
    state = State()
    pods = detect_trend([50, 60], obs, 3, state, P)
    assert state.flag == 1
    assert pods == 3                                          # trusts pred[1]: ceil(60/20)


def test_std_exactly_at_k_std_counts_as_stable():
    # mean 100 > 1.2 * 40, std == 3.0 -> "stable but under-predicted" branch.
    obs = Observation(requests=[97, 103] * 6, under=8, over=0)
    state = State()
    pods = detect_trend([40, 40], obs, 2, state, P)
    assert pods == 5                                          # ceil(100/20)
    assert state.cdt == P.cooldown and state.flag == 0


# --- Rising-trend correction leaves flag and cooldown alone (as in the paper) ---

def test_rising_correction_does_not_reset_flag_or_cooldown():
    rising = [40, 60, 80, 100, 120, 140, 160, 180]
    obs = Observation(requests=rising, under=6, over=0)
    state = State(cdt=0, flag=1)
    pods = detect_trend([40, 40], obs, 2, state, P)
    assert pods > 5                                           # peak-based correction ran
    assert state.flag == 1                                    # not reset to 0
    assert state.cdt == 0                                     # no cooldown started

def test_params_is_immutable():
    with pytest.raises(Exception):
        P.k_std = 99

@pytest.mark.parametrize("bad", [math.nan, math.inf, -5])
def test_bad_observed_requests_keep_current_pods(bad):
    obs = Observation(requests=[60] * 11 + [bad], under=8, over=0)
    state = State(cdt=0, flag=1)
    assert detect_trend([60, 100], obs, 3, state, P) == 3
    assert state == State(cdt=0, flag=1)

def test_shortage_and_oversupply_in_same_period_agree():
    # FLAG reaches 2 (bumpy two periods) while the mean also looks like oversupply
    # with a falling trend. Both sections fire and both choose mean + std.
    falling = [120, 20, 110, 15, 100, 10, 90, 5]
    obs = Observation(requests=falling, under=6, over=6)
    state = State(flag=1)
    pods = detect_trend([100, 100], obs, 5, state, P)
    mean, std = np.mean(falling), np.std(falling)
    assert pods == math.ceil((mean + std) / P.request_pod)
    assert state.cdt == P.cooldown and state.flag == 0

def test_cooldown_full_cycle_holds_then_releases():
    state = State()
    stable_high = Observation(requests=[100] * 12, under=8, over=0)
    assert detect_trend([40, 40], stable_high, 2, state, P) == 5   # correction starts cooldown
    assert state.cdt == P.cooldown
    for left in range(P.cooldown - 1, -1, -1):                    # 3, 2, 1, 0
        # Even heavier load must not move the pods while cooling down.
        heavy = Observation(requests=[400] * 12, under=12, over=0)
        assert detect_trend([40, 40], heavy, 5, state, P) == 5
        assert state.cdt == left
        assert state.reason.startswith("cooldown")
    # Cooldown over: the next shortage is acted on again.
    assert detect_trend([40, 40], Observation(requests=[400] * 12, under=12, over=0),
                        5, state, P) == 20                 

def test_zero_cooldown_never_holds():
    p = Params(request_pod=20, cooldown=0, max_pods=20)
    state = State()
    obs = Observation(requests=[100] * 12, under=8, over=0)
    assert detect_trend([40, 40], obs, 2, state, p) == 5
    assert state.cdt == 0
    assert detect_trend([40, 40], Observation(requests=[200] * 12, under=8, over=0),
                        5, state, p) == 10

def test_pods_clamped_to_min():
    obs = Observation(requests=[1] * 12, under=0, over=12)
    state = State()
    p = Params(request_pod=20, min_pods=2, max_pods=20)
    assert detect_trend([100, 100], obs, 5, state, p) == 2    
    assert "(wanted 1, limited to 2)" in state.reason

def test_pods_clamped_to_max_says_so():
    state = State()
    obs = Observation(requests=[10_000] * 12, under=12, over=0)
    assert detect_trend([10, 10], obs, 2, state, P) == P.max_pods
    assert f"limited to {P.max_pods})" in state.reason

def test_current_pods_outside_limits_are_pulled_back_during_cooldown():
    p = Params(request_pod=20, min_pods=2, max_pods=4)
    assert detect_trend([60, 60], NORMAL, 9, State(cdt=2), p) == 4
    assert detect_trend([60, 60], NORMAL, 1, State(cdt=2), p) == 2

def test_quiet_period_reason_is_follow_prediction():
    state = State()
    detect_trend([60, 100], NORMAL, 3, state, P)
    assert state.reason == "following forecast"

def test_reason_is_ignored_when_comparing_states():
    assert State(cdt=1, flag=0, reason="a") == State(cdt=1, flag=0, reason="b")

def test_minimum_clamp_noop_does_not_start_cooldown():
    obs = Observation(requests=[1] * 12, under=0, over=12)
    state = State()
    p = Params(request_pod=20, min_pods=2, max_pods=10)

    # Wanted 1 replica, but minimum is already satisfied at 2.
    assert detect_trend([100, 100], obs, 2, state, p) == 2
    assert state.cdt == 0
    assert "(wanted 1, limited to 2)" in state.reason


def test_maximum_clamp_noop_does_not_start_cooldown():
    obs = Observation(requests=[300] * 12, under=8, over=0)
    state = State()
    p = Params(request_pod=20, min_pods=2, max_pods=10)

    # Wanted 15 replicas, but maximum is already reached at 10.
    assert detect_trend([100, 100], obs, 10, state, p) == 10
    assert state.cdt == 0
    assert "(wanted 15, limited to 10)" in state.reason

from dataclasses import dataclass, field
import math

import numpy as np
from sklearn.linear_model import LinearRegression

# recreation of the algorithm from the paper 
@dataclass(frozen=True)  
class Params:
    request_pod: float = 20.0  # requests/s one pod can handle (requestpod)
    k_under: float = 1.2       # shortage tolerance (kunder)
    k_over: float = 0.8        # oversupply tolerance (kover)
    k_std: float = 3.0         # tolerable fluctuation within a period (kstd)
    n_under: int = 2           # acceptable number of shortage points (nunder)
    n_over: int = 2            # acceptable number of oversupply points (nover)
    cooldown: int = 4          # periods to wait after a correction (CDT reset value)
    min_pods: int = 1
    max_pods: int = 10


@dataclass
class State:
    cdt: int = 0   # cooling-down time left
    flag: int = 0  # consecutive periods with an abnormal fluctuation
    reason: str = field(default="", compare=False)


@dataclass
class Observation:
    requests: list[float]  # requests/s at each sample point in the period
    under: int             # under_t: points where throughput << requests (Eq. 2)
    over: int              # over_t: points where requests << capacity (Eq. 3)


def trend_direction(samples: list[float], min_slope: float = 0.5) -> str:
    x = np.arange(len(samples)).reshape(-1, 1)
    slope = LinearRegression().fit(x, np.asarray(samples)).coef_[0]
    if slope > min_slope:
        return "up"
    if slope < -min_slope:
        return "down"
    return "flat"


def pods_for(rate: float, p: Params) -> int:
    return math.ceil(rate / p.request_pod)


def detect_trend(pred: list[float], obs: Observation, current_pods: int,
                 state: State, p: Params = Params()) -> int:
    # Input guards (not part of Algorithm 1). Bad data leaves the pod count as it is.
    if not math.isfinite(p.request_pod) or p.request_pod <= 0:
        raise ValueError(f"Params.request_pod must be a finite number > 0, got {p.request_pod}")
    if len(pred) < 2 or not all(math.isfinite(v) for v in pred):
        state.reason = "bad prediction: keep pods"
        return current_pods
    if len(obs.requests) == 0:
        state.reason = "no request samples: keep pods"
        return current_pods
    if not all(math.isfinite(v) and v >= 0 for v in obs.requests):
        state.reason = "bad request sample: keep pods"
        return current_pods  # a bad sample would corrupt mean_t and std_t
    pred = [max(0.0, float(v)) for v in pred]   

    mean_t = float(np.mean(obs.requests))
    std_t = float(np.std(obs.requests))
    pods = pods_for(pred[1], p)
    state.reason = "no problem: follow prediction"

    # Lines 1-3: cooling down, keep the current pod count.
    if state.cdt > 0:
        state.cdt -= 1
        state.reason = f"cooling down ({state.cdt} periods left): keep pods"
        return _clamp(current_pods, p, state)

    # Lines 5-30: possible resource shortage.
    if obs.under > p.n_under:
        if mean_t <= p.k_under * pred[0] and std_t > p.k_std:
            state.flag += 1                                      # prediction OK, but bumpy
            state.reason = f"shortage, prediction OK but bumpy: watch (flag={state.flag})"
        elif mean_t <= p.k_under * pred[0]:
            state.flag = 0                                       # stable/within tolerance
            state.reason = "shortage within tolerance: follow prediction"
        elif mean_t > p.k_under * pred[0] and std_t > p.k_std:
            if trend_direction(obs.requests) == "up":
                pods = pods_for(mean_t + std_t, p)               # rising: plan for the peak
                state.reason = "shortage, rising: scale for peak (mean+std)"
            else:
                state.flag += 1                                  # chaotic: watch another period
                state.reason = f"shortage, chaotic: watch (flag={state.flag})"
        elif mean_t > p.k_under * pred[0] and std_t <= p.k_std:
            state.cdt, state.flag = p.cooldown, 0
            pods = pods_for(mean_t, p)                           # stable but under-predicted
            state.reason = "shortage, stable, under-predicted: scale to live mean"

        if state.flag == 2:                                      # bumpy two periods running
            pods = pods_for(mean_t + std_t, p)
            state.cdt, state.flag = p.cooldown, 0
            state.reason = "shortage, bumpy two periods running: scale to mean+std"
    else:
        state.flag = 0

    # Lines 31-43: possible oversupply. Only scale down on a clear, stable fall.
    # The paper checks shortage and oversupply independently. Both can fire in one
    # period, but while k_over < k_under they can't disagree: every shortage fix
    # except FLAG == 2 needs mean_t > k_under*pred[0], which rules out oversupply,
    # and with FLAG == 2 the oversupply branch can only pick the same mean+std.
    if obs.over > p.n_over:
        if mean_t < p.k_over * pred[0] and std_t > p.k_std:
            if trend_direction(obs.requests) == "down":
                state.cdt = p.cooldown
                pods = pods_for(mean_t + std_t, p)
                state.reason = "oversupply, falling: scale to mean+std"
        elif mean_t < p.k_over * pred[0] and std_t <= p.k_std:
            state.cdt = p.cooldown
            pods = pods_for(mean_t, p)
            state.reason = "oversupply, stable: scale to live mean"

    return _clamp(pods, p, state)

def _clamp(pods: int, p: Params, state: State) -> int:
    """Keep the pod count within min_pods..max_pods, noting it in the reason."""
    clamped = max(p.min_pods, min(p.max_pods, pods))
    if clamped != pods:
        state.reason += f" (wanted {pods}, limited to {clamped})"
    return clamped

export type Tab = 'live' | 'results';

/** [this period, next period]. NaN from the predictor arrives as null. */
export type Forecast = (number | null)[];

/** One autoscaler check. Most of them are holds. */
export interface Decision {
  time: string;                   // ISO 8601, UTC
  from: number;
  to: number;
  action: 'scale_up' | 'scale_down' | 'hold';
  reason: string;
  requestRate: number | null;     // average requests per second over the period
  predicted: Forecast;
}

/** GET /status, see autoscaler/metrics.py. Numbers are null until the first readings arrive. */
export interface AutoscalerStatus {
  phase: 'starting' | 'warming_up' | 'running' | 'no_data' | 'error';
  requestRate: number | null;
  predicted: Forecast | null;
  currentReplicas: number | null;
  targetReplicas: number | null;
  readyReplicas: number | null;
  cooldown: number | null;        // checks left before it can scale again
  reason: string | null;
  updatedAt: string | null;
  decisions: Decision[];          // most recent first, last 50 checks
}

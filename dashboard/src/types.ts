export type Tab = 'live' | 'results';

export interface Decision {
  time: string;
  from: number;
  to: number;
  reason: string;
}

export interface AutoscalerStatus {
  requestRate: number;            // live requests per second
  predicted: [number, number];    // pred[0] this period, pred[1] next period
  currentReplicas: number;
  targetReplicas: number;
  cooldown: number;               // scaling periods left before it can scale again
  decisions: Decision[];          // most recent first
}
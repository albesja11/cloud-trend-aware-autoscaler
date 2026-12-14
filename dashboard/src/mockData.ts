import type { AutoscalerStatus } from './types';

export const mockStatus: AutoscalerStatus = {
  requestRate: 142,
  predicted: [150, 180],
  currentReplicas: 3,
  targetReplicas: 4,
  cooldown: 2,
  decisions: [
    { time: '12:08', from: 3, to: 4, reason: 'Upward trend detected (linear regression)' },
    { time: '12:04', from: 2, to: 3, reason: 'Forecast above current capacity' },
  ],
};
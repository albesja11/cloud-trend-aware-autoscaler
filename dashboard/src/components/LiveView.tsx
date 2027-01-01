import { formatNumber } from '../format';
import type { AutoscalerStatus } from '../types';
import { STATUS_URL, type Poll } from '../useStatus';
import { DecisionTable } from './DecisionTable';
import { HistoryCharts } from './HistoryCharts';

const PHASES: Record<AutoscalerStatus['phase'], string> = {
  starting: 'Starting',
  warming_up: 'Warming up',
  running: 'Running',
  no_data: 'No data',
  error: 'Error',
};

function StatusLine({ status, polledAt }: { status: AutoscalerStatus; polledAt: number }) {
  // Clamped because the cluster's clock can run slightly ahead of the browser's.
  const age = status.updatedAt
    ? Math.max(0, Math.round((polledAt - Date.parse(status.updatedAt)) / 1000))
    : null;
  return (
    <p className="status-line">
      <span className={`dot ${status.phase}`} aria-hidden="true" />
      <strong>{PHASES[status.phase]}</strong>
      {status.reason && <span>{status.reason}</span>}
      {age !== null && <span className="muted">last check {age}s ago</span>}
    </p>
  );
}

export function LiveView({ poll }: { poll: Poll }) {
  const { status, failed, polledAt } = poll;

  const banner = failed && (
    <p className="banner" role="alert">
      Can't reach the autoscaler at {STATUS_URL}. {status ? 'Showing the last known data. ' : ''}
      Retrying…
    </p>
  );
  if (!status) return banner || <p className="muted">Connecting to the autoscaler…</p>;

  const cards = [
    { label: 'Requests / sec', value: formatNumber(status.requestRate) },
    { label: 'Predicted (next period)', value: formatNumber(status.predicted?.[1]) },
    {
      label: 'Pods (current → target)',
      value: `${formatNumber(status.currentReplicas)} → ${formatNumber(status.targetReplicas)}`,
    },
    { label: 'Cooldown (checks left)', value: formatNumber(status.cooldown) },
  ];

  return (
    <>
      {banner}
      <StatusLine status={status} polledAt={polledAt} />
      <div className="cards">
        {cards.map((card) => (
          <div className="card" key={card.label}>
            <span className="label">{card.label}</span>
            <span className="value">{card.value}</span>
          </div>
        ))}
      </div>
      <HistoryCharts decisions={status.decisions} />
      <DecisionTable decisions={status.decisions} />
    </>
  );
}

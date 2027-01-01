import { useState } from 'react';
import { formatNumber, formatTime } from '../format';
import type { Decision } from '../types';

const ACTIONS: Record<Decision['action'], string> = {
  scale_up: '▲ Scale up',
  scale_down: '▼ Scale down',
  hold: 'Hold',
};

export function DecisionTable({ decisions }: { decisions: Decision[] }) {
  const [showHolds, setShowHolds] = useState(false);
  const rows = showHolds ? decisions : decisions.filter((d) => d.action !== 'hold');

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Recent scaling decisions</h2>
        <label>
          <input
            type="checkbox" checked={showHolds}
            onChange={(e) => setShowHolds(e.target.checked)}
          />
          Include holds
        </label>
      </div>
      {rows.length === 0 ? (
        <p className="muted">No scaling yet.</p>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Time</th><th>Action</th><th>Pods</th>
                <th>Actual / predicted</th><th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.time}>
                  <td>{formatTime(d.time)}</td>
                  <td>{ACTIONS[d.action]}</td>
                  <td>{d.from === d.to ? d.to : `${d.from} → ${d.to}`}</td>
                  <td>{formatNumber(d.requestRate)} / {formatNumber(d.predicted[0])}</td>
                  <td className="reason">{d.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

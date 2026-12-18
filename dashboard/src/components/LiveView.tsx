import type { AutoscalerStatus } from '../types';

export function LiveView({ status }: { status: AutoscalerStatus }) {
  const cards = [
    { label: 'Requests / sec', value: status.requestRate },
    { label: 'Predicted (next period)', value: status.predicted[1] },
    { label: 'Pods (current → target)', value: `${status.currentReplicas} → ${status.targetReplicas}` },
    { label: 'Cooldown (periods left)', value: status.cooldown },
  ];

  return (
    <section>
      <div className="cards">
        {cards.map((card) => (
          <div className="card" key={card.label}>
            <span className="label">{card.label}</span>
            <span className="value">{card.value}</span>
          </div>
        ))}
      </div>

      <div className="placeholder">Chart: traffic vs prediction and pods over time (coming in DASH-3)</div>

      <h2>Recent scaling decisions</h2>
      <table>
        <thead>
          <tr><th>Time</th><th>Pods</th><th>Reason</th></tr>
        </thead>
        <tbody>
          {status.decisions.map((d) => (
            <tr key={d.time}>
              <td>{d.time}</td>
              <td>{d.from} → {d.to}</td>
              <td>{d.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
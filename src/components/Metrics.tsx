import { metrics } from '../data/resume';

export function Metrics() {
  return (
    <section className="metrics band" aria-label="Impact highlights">
      <ul className="wrap metric-grid">
        {metrics.map((m) => (
          <li key={m.label}>
            <span className="metric-value">{m.value}</span>
            <span className="metric-label">{m.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

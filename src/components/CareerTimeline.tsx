import { experience, milestones } from '../data/resume';

// A small career chart built from plain HTML rows with % positions,
// so text stays readable at every screen width.
const START = 2014;

export function CareerTimeline() {
  const today = new Date();
  const now = today.getFullYear() + today.getMonth() / 12;
  const end = Math.ceil(now + 0.5);
  const pct = (year: number) => ((year - START) / (end - START)) * 100;

  const ticks: number[] = [];
  for (let y = START; y <= end; y += 2) ticks.push(y);

  // Oldest role first so the chart reads left to right, top to bottom.
  const roles = [...experience].reverse();

  return (
    <figure className="timeline" aria-label="Career timeline">
      <figcaption>Career at a glance</figcaption>
      <div className="lanes">
        {roles.map((r) => {
          const left = pct(r.startYear);
          const width = pct(r.endYear ?? now) - left;
          return (
            <div className="lane" key={r.company}>
              <div className="bar" style={{ left: `${left}%`, width: `${width}%` }}>
                <strong>{r.company}</strong>
              </div>
              <span className="lane-role" style={{ left: `${left}%` }}>
                {r.title.split(' / ')[0]} · {r.start.split(' ')[1]}–{r.endYear ? r.end.split(' ')[1] : 'now'}
              </span>
            </div>
          );
        })}
        <div className="axis">
          {ticks.map((t) => (
            <span key={t} className="tick" style={{ left: `${pct(t)}%` }}>
              {t}
            </span>
          ))}
          {milestones.map((m) => (
            <span key={m.label} className="dot" style={{ left: `${pct(m.year)}%` }} title={m.label} />
          ))}
        </div>
      </div>
      <ul className="milestones">
        {milestones.map((m) => (
          <li key={m.label}>
            <span className="dot-static" aria-hidden="true" />
            <span className="m-year">{Math.floor(m.year)}</span> {m.label}
          </li>
        ))}
      </ul>
    </figure>
  );
}

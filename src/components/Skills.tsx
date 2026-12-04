import { skills } from '../data/resume';

export function Skills() {
  return (
    <section className="band band-soft" id="skills">
      <div className="wrap">
        <h2>Technical skills</h2>
        <div className="skill-grid">
          {skills.map((s) => (
            <div className="skill-group" key={s.group}>
              <h3>{s.group}</h3>
              <ul className="chips">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

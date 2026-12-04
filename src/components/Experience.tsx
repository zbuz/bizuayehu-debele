import { experience } from '../data/resume';

export function Experience() {
  return (
    <section className="band" id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        {experience.map((role) => (
          <article className="role" key={role.company}>
            <div className="role-head">
              <p className="role-dates">
                {role.start} – {role.end}
              </p>
              <h3>{role.company}</h3>
              <p className="role-title">{role.title}</p>
              <p className="role-place">{role.location}</p>
            </div>
            <div className="role-body">
              {role.groups.map((g, i) => (
                <div className="role-group" key={g.heading ?? i}>
                  {g.heading && <h4>{g.heading}</h4>}
                  <ul>
                    {g.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

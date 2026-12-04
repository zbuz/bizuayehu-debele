import { awards, certifications, education } from '../data/resume';

export function Credentials() {
  return (
    <section className="band" id="credentials">
      <div className="wrap">
        <h2>Education &amp; certifications</h2>
        <div className="cred-grid">
          <div>
            <h3>Education</h3>
            <ul className="plain">
              {education.map((e) => (
                <li key={e.degree}>
                  <strong>{e.degree}</strong>
                  <span>
                    {e.school}, {e.place}
                    {e.year && ` · ${e.year}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul className="plain">
              {certifications.map((c) => (
                <li key={c}>
                  <strong>{c}</strong>
                </li>
              ))}
            </ul>
            <h3 className="mt">Recognition</h3>
            <ul className="plain">
              {awards.map((a) => (
                <li key={a}>
                  <strong>{a}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

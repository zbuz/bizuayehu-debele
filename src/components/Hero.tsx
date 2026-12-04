import { profile } from '../data/resume';
import { CareerTimeline } from './CareerTimeline';

export function Hero() {
  return (
    <section className="hero band" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="kicker">{profile.title}</p>
          <h1>{profile.name}</h1>
          <p className="stack-line">{profile.stack.join(' · ')}</p>
          <p className="summary">{profile.summary}</p>
          <div className="actions">
            <a className="btn" href={profile.resumePdf} target="_blank" rel="noopener">
              Download resume (PDF)
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
          <p className="meta">{profile.region} · AWS &amp; Microsoft Azure certified</p>
        </div>
        <CareerTimeline />
      </div>
    </section>
  );
}

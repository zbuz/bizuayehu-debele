import { useState } from 'react';
import { profile } from '../data/resume';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the address is still visible to copy by hand */
    }
  };

  return (
    <footer className="band contact" id="contact">
      <div className="wrap contact-inner">
        <div>
          <h2>Let’s talk</h2>
          <p>Open to senior engineering and technical lead roles. The fastest way to reach me is email or LinkedIn.</p>
        </div>
        <div className="contact-list">
          <div className="contact-row">
            <span className="contact-label">Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="btn btn-ghost btn-small" onClick={copyEmail}>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="contact-row">
            <span className="contact-label">LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noopener">
              linkedin.com/in/bizuayehudebele
            </a>
          </div>
          <div className="contact-row">
            <span className="contact-label">Resume</span>
            <a href={profile.resumePdf} target="_blank" rel="noopener">
              Download PDF
            </a>
          </div>
        </div>
      </div>
      <p className="wrap fineprint">
        © {new Date().getFullYear()} {profile.name} · {profile.region}
      </p>
    </footer>
  );
}

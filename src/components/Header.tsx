import { profile } from '../data/resume';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav className="nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-small" href={profile.resumePdf} target="_blank" rel="noopener">
            Resume PDF
          </a>
        </nav>
      </div>
    </header>
  );
}

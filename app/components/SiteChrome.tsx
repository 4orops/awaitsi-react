import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { APP_URL, company, footerNav, mainNav } from '../data/site';
import { SeasonGarland } from './Seasonal';

/** The founder's SVG logo (viewBox 520 x 450). */
const LOGO = '/brand/awaitsi-logo.svg';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="aw-header">
      <div className="aw-container aw-header__bar">
        <Link to="/" className="aw-header__logo" aria-label="Awaitsi home">
          <img src={LOGO} alt="Awaitsi" width={46} height={40} />
        </Link>
        <nav className="aw-nav" aria-label="Main">
          <ul>
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="aw-header__actions">
          <a className="aw-btn aw-btn--link" href={APP_URL}>
            Sign in
          </a>
          <Link className="aw-btn aw-btn--primary aw-btn--sm" to="/business-cloud/early-access">
            Join early access
          </Link>
        </div>
        <button
          type="button"
          className="aw-menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="aw-mobile-nav" aria-label="Main">
          <div className="aw-container">
            <ul>
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to}>{item.label}</NavLink>
                </li>
              ))}
            </ul>
            <div className="aw-row">
              <Link className="aw-btn aw-btn--primary" to="/business-cloud/early-access">
                Join early access
              </Link>
              <a className="aw-btn aw-btn--secondary" href={APP_URL}>
                Sign in
              </a>
            </div>
          </div>
        </nav>
      )}
      <SeasonGarland />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="aw-footer">
      <div className="aw-container aw-footer__grid">
        <div className="aw-footer__about">
          <img src={LOGO} alt="Awaitsi" width={65} height={56} loading="lazy" />
          <p>Business software for South African organisations.</p>
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        {footerNav.map((col) => (
          <nav key={col.title} aria-labelledby={`footer-${col.title.toLowerCase().replace(/\s+/g, "-")}`}>
            <h2 id={`footer-${col.title.toLowerCase().replace(/\s+/g, "-")}`}>{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="aw-footer__legal">
        <div className="aw-container">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {company.name} · Registration number {company.registrationNumber}
          </span>
          <span>
            <Link to="/privacy">Privacy policy</Link> · <Link to="/terms">Client terms</Link> ·{' '}
            <Link to="/terms#general">Refund policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router';

/** Shown for unknown URLs and unknown solution or article slugs. */
export function NotFound() {
  return (
    <section className="aw-section">
      <div className="aw-container aw-stack">
        <p className="aw-eyebrow">Error 404</p>
        <h1 className="aw-h1">We could not find that page</h1>
        <p className="aw-lead">The page may have moved in our redesign. Try the home page or the menu above.</p>
        <div className="aw-row aw-mt-6">
          <Link className="aw-btn aw-btn--primary" to="/">
            Go to the home page
          </Link>
          <Link className="aw-btn aw-btn--secondary" to="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

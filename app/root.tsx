import type { ReactNode } from 'react';
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import type { Route } from './+types/root';

import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/600.css';
import '@fontsource/outfit/600.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles/tokens.css';
import './styles/site.css';

import { SiteFooter, SiteHeader } from './components/SiteChrome';
import { seasonScript } from './lib/season';

export function Layout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the season script may add data-season before React loads.
    <html lang="en-ZA" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#16489f" />
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
        <link rel="icon" type="image/png" href="/brand/awaitsi-symbol.png" />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="aw-skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function HydrateFallback() {
  return null;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <section className="aw-section">
      <div className="aw-container aw-stack">
        <p className="aw-eyebrow">{notFound ? 'Error 404' : 'Something went wrong'}</p>
        <h1 className="aw-h1">{notFound ? 'We could not find that page' : 'This page did not load'}</h1>
        <p className="aw-lead">
          {notFound
            ? 'The page may have moved in our redesign. Try the home page or the menu above.'
            : 'Please refresh the page. If it keeps happening, email info@awaitsi.co.za.'}
        </p>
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

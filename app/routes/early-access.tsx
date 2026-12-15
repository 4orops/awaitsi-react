import { Link } from 'react-router';
import { EarlyAccessForm } from '../components/Forms';
import { company } from '../data/site';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Join early access | Awaitsi Business Cloud',
    description: `Join the Awaitsi Business Cloud early-access list. We will email you when payments open in ${company.launchYear}. No payment or commitment now.`,
    path: '/business-cloud/early-access',
  });

export default function EarlyAccess() {
  return (
    <section className="aw-hero">
      <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
        <div className="aw-stack">
          <nav className="aw-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/business-cloud">Business Cloud</Link>
              </li>
              <li aria-current="page">Early access</li>
            </ol>
          </nav>
          <h1 className="aw-h1">Join the early-access list</h1>
          <p className="aw-lead">
            We will email you once, when Business Cloud opens to all businesses in {company.launchYear} and payments go live.
            There is no payment and no commitment now.
          </p>
          <div className="aw-prose aw-muted" style={{ fontSize: 15, lineHeight: '24px' }}>
            <h2 style={{ fontSize: 18, lineHeight: '26px', marginTop: 16 }}>How we use your details</h2>
            <ul>
              <li>We use them only to tell you when Business Cloud opens and, if you tick the second box, to send product updates.</li>
              <li>
                They are stored by the service providers that run our website and email for us. We never sell them or give
                them to anyone for marketing.
              </li>
              <li>
                You can ask us to see, correct or delete them at any time by emailing{' '}
                <a href={`mailto:${company.email}`}>{company.email}</a>.
              </li>
            </ul>
            <p>
              Read the <Link to="/privacy">privacy notice</Link> for the full details. Plans and prices are on the{' '}
              <Link to="/pricing">pricing page</Link>.
            </p>
          </div>
        </div>
        <EarlyAccessForm />
      </div>
    </section>
  );
}

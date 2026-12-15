import { Link } from 'react-router';
import { features } from '../data/business-cloud';
import { lowestMonthly, rand } from '../data/plans';
import { company } from '../data/site';
import { ArrowLink, CtaBand, FeatureCard, SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Awaitsi Business Cloud | Customers, billing and team in one account',
    description:
      'Awaitsi Business Cloud is a subscription platform for South African businesses, hosted in Cape Town. See what is live, what launches in 2027 and what is planned.',
    path: '/business-cloud',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Awaitsi Business Cloud',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web browser',
      url: 'https://awaitsi.co.za/business-cloud',
      provider: { '@type': 'Organization', name: 'Awaitsi', url: 'https://awaitsi.co.za' },
    },
  });

export default function BusinessCloud() {
  const atLaunch = features.filter((f) => f.status !== 'planned');
  const planned = features.filter((f) => f.status === 'planned');
  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="Awaitsi Business Cloud · live in pilot"
            title="One account for your customers, billing and team"
            lead={`Business Cloud is a subscription platform for South African businesses. It is running with pilot customers today and opens to all businesses in ${company.launchYear}.`}
          />
          <div className="aw-row aw-mt-8">
            <Link className="aw-btn aw-btn--primary" to="/business-cloud/early-access">
              Join early access
            </Link>
            <Link className="aw-btn aw-btn--secondary" to="/pricing">
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="problem-title">
        <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
          <SectionHeading eyebrow="Why it exists" title="Growing businesses outgrow spreadsheets and chat groups" id="problem-title" />
          <div className="aw-prose aw-muted">
            <p>
              Customer details live in phones, spreadsheets and WhatsApp threads. Invoices are chased by hand. When someone
              leaves, what they knew leaves with them.
            </p>
            <p>
              Business Cloud puts those records in one account that your whole team signs in to, hosted in South Africa and
              kept apart from every other organisation's data.
            </p>
            <p>
              <Link to="/insights/closing-the-digital-gap-for-south-african-smes">Read more on the digital gap for SMEs</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="launch-title">
        <div className="aw-container">
          <SectionHeading
            eyebrow="What you get"
            title="Available now and at launch"
            lead="Each feature shows its real status. Built in staging means it works on our test system and opens with live payments."
            id="launch-title"
          />
          <div className="aw-grid aw-mt-12">
            {atLaunch.map((f) => (
              <FeatureCard key={f.id} icon={f.icon} title={f.name} status={f.status}>
                {f.summary}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="roadmap-title">
        <div className="aw-container">
          <SectionHeading
            eyebrow="Roadmap"
            title="What comes after launch"
            lead="Planned features are shown in the order we expect to build them. We do not publish dates until a feature is close."
            id="roadmap-title"
          />
          <div className="aw-grid aw-mt-12">
            {planned.map((f) => (
              <FeatureCard key={f.id} icon={f.icon} title={f.name} status={f.status}>
                {f.summary}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="trust-title">
        <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
          <div>
            <SectionHeading
              eyebrow="Security"
              title="Your data stays in South Africa"
              lead="Hosted in Cape Town, with each organisation's records kept apart by the database itself, and sign-in protected by authenticator-app codes."
              id="trust-title"
            />
            <div className="aw-mt-6">
              <ArrowLink to="/platform">How the platform is built</ArrowLink>
            </div>
          </div>
          <div className="aw-card" style={{ padding: 32 }}>
            <p className="aw-eyebrow" style={{ margin: 0 }}>
              Pricing
            </p>
            <h3 className="aw-h2">From {rand(lowestMonthly)} a month</h3>
            <p>
              Five plans, in rand, with nothing added at checkout: Awaitsi is not VAT registered and card fees are included.
              Payments open at launch in {company.launchYear}.
            </p>
            <Link className="aw-card__link" to="/pricing">
              Compare plans →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Be first when Business Cloud opens"
        text="Join the early-access list and we will email you when payments open. No payment now."
        secondary={{ to: '/contact', label: 'Ask a question' }}
      />
    </>
  );
}

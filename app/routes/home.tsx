import { Link } from 'react-router';
import { Globe, Lock, ShieldCheck } from 'lucide-react';
import { features } from '../data/business-cloud';
import { insights } from '../data/insights';
import { lowestMonthly, rand } from '../data/plans';
import { company } from '../data/site';
import { ArrowLink, CtaBand, SectionHeading, StatusBadge } from '../components/ui';
import { SeasonTrees } from '../components/Seasonal';
import { organizationJsonLd, pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Awaitsi | Business software built for South Africa',
    description:
      'Awaitsi Business Cloud brings your customers, billing and team into one secure account, hosted in South Africa. Live in pilot, opening to all businesses in 2027.',
    path: '/',
    jsonLd: organizationJsonLd,
  });

const panel = features.filter((f) => ['team', 'crm', 'billing', 'web', 'services'].includes(f.id));

export default function Home() {
  const article = insights[0];
  return (
    <>
      <section className="aw-hero" aria-labelledby="hero-title">
        <div className="aw-container aw-split">
          <div>
            <p className="aw-eyebrow aw-hero__eyebrow">
              <span>
                <span className="aw-season aw-season-text">Season&apos;s greetings · </span>
                Awaitsi Business Cloud · live in pilot
              </span>
            </p>
            <h1 id="hero-title" className="aw-display" style={{ maxWidth: 600 }}>
              Business software built for South Africa
            </h1>
            <p className="aw-lead" style={{ maxWidth: 540 }}>
              Business Cloud brings your customers, billing and team into one secure account. It is running with pilot
              customers today and opens to all businesses in {company.launchYear}.
            </p>
            <div className="aw-row aw-mt-8">
              <Link className="aw-btn aw-btn--primary" to="/business-cloud/early-access">
                Join early access
              </Link>
              <Link className="aw-btn aw-btn--secondary" to="/contact">
                Start a project
              </Link>
            </div>
            <p className="aw-hero__note">
              Hosted in Cape Town, in the <span className="aw-mono">af-south-1</span> region. Your data stays in South
              Africa.
            </p>
          </div>
          <div className="aw-orbit">
            <SeasonTrees />
            <svg className="aw-orbit__mark" viewBox="0 0 240 60" aria-hidden="true">
              <path d="M8 52 A100 100 0 0 1 180 18" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              <circle cx="200" cy="16" r="13" fill="currentColor" />
              <circle cx="200" cy="16" r="4.5" fill="#fff" />
            </svg>
            <div className="aw-panel">
              <div className="aw-panel__head">
                <span>Business Cloud — what exists today</span>
              </div>
              <ul className="aw-panel__list">
                {panel.map((f) => (
                  <li key={f.id}>
                    <span>{f.name}</span>
                    <StatusBadge status={f.status} />
                  </li>
                ))}
              </ul>
              <div className="aw-panel__foot">
                <Link to="/business-cloud">See the full status and roadmap →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="what-title">
        <div className="aw-container">
          <SectionHeading eyebrow="What we do" title="One platform, and the systems we build around it" id="what-title" />
          <div className="aw-grid aw-grid--2 aw-mt-12">
            <article className="aw-card aw-card--brand" style={{ padding: 40 }}>
              <p className="aw-eyebrow" style={{ color: '#cfe0ff', margin: 0 }}>
                Our product
              </p>
              <h3 className="aw-h2">Awaitsi Business Cloud</h3>
              <p style={{ fontSize: 17, lineHeight: '27px' }}>
                A subscription platform for South African businesses. Secure team accounts today; customer records and
                billing follow at launch. Plans from {rand(lowestMonthly)} a month.
              </p>
              <Link className="aw-card__link" to="/business-cloud">
                Explore Business Cloud →
              </Link>
            </article>
            <article className="aw-card" style={{ padding: 40 }}>
              <p className="aw-eyebrow" style={{ color: 'var(--brand-green-text)', margin: 0 }}>
                Our services
              </p>
              <h3 className="aw-h2">Custom systems</h3>
              <p style={{ fontSize: 17, lineHeight: '27px' }}>
                Web applications, business systems, data and AI integration, designed and built for how your organisation
                works.
              </p>
              <Link className="aw-card__link" to="/solutions">
                See our solutions →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="platform-title">
        <div className="aw-container">
          <SectionHeading
            eyebrow="Platform"
            title="Built to keep your data safe and local"
            lead="How Business Cloud is built, in plain terms. Each point is a design decision you can ask us about."
            id="platform-title"
          />
          <div className="aw-grid aw-mt-12">
            <article className="aw-card">
              <span className="aw-card__icon">
                <Globe aria-hidden="true" strokeWidth={1.75} />
              </span>
              <h3 className="aw-h3">Hosted in South Africa</h3>
              <p>Runs on Amazon Web Services in Cape Town, with the database running in two data centres at once.</p>
            </article>
            <article className="aw-card">
              <span className="aw-card__icon">
                <Lock aria-hidden="true" strokeWidth={1.75} />
              </span>
              <h3 className="aw-h3">Each organisation kept apart</h3>
              <p>The database itself stops one organisation reading another's records, and automated tests check it on every change.</p>
            </article>
            <article className="aw-card">
              <span className="aw-card__icon">
                <ShieldCheck aria-hidden="true" strokeWidth={1.75} />
              </span>
              <h3 className="aw-h3">Secure sign-in</h3>
              <p>Team members sign in with a password and a code from an authenticator app.</p>
            </article>
          </div>
          <div className="aw-mt-8">
            <ArrowLink to="/platform">Read how the platform works</ArrowLink>
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="roadmap-title">
        <div className="aw-container">
          <SectionHeading
            eyebrow="Roadmap"
            title="What comes next"
            lead="We show the order we are building in, not dates. A status changes here only when a feature ships."
            id="roadmap-title"
          />
          <div className="aw-roadmap aw-mt-12">
            <div>
              <StatusBadge status="live" />
              <h3 className="aw-h3">Now</h3>
              <p>Organisation accounts, team members and secure sign-in.</p>
            </div>
            <div>
              <StatusBadge status="staging" />
              <h3 className="aw-h3">At launch</h3>
              <p>Customer records (CRM), card payments through Paystack, receipts and renewals.</p>
            </div>
            <div>
              <StatusBadge status="planned" />
              <h3 className="aw-h3">After launch</h3>
              <p>Websites and domains, business systems, then email, analytics and AI services.</p>
            </div>
          </div>
        </div>
      </section>

      {article && (
        <section className="aw-section" aria-labelledby="insights-title">
          <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
            <div>
              <SectionHeading
                eyebrow="Insights"
                title="Writing for growing businesses"
                lead="Practical notes on digital tools, from the team building Business Cloud."
                id="insights-title"
              />
              <div className="aw-mt-6">
                <ArrowLink to="/insights">All insights</ArrowLink>
              </div>
            </div>
            <article className="aw-card" style={{ padding: 32 }}>
              <p className="aw-eyebrow" style={{ color: 'var(--brand-green-text)', margin: 0 }}>
                {article.subject}
              </p>
              <h3 className="aw-h3">{article.title}</h3>
              <p>{article.excerpt}</p>
              <Link className="aw-card__link" to={`/insights/${article.slug}`}>
                Read the article →
              </Link>
            </article>
          </div>
        </section>
      )}

      <CtaBand
        title="Be first when Business Cloud opens"
        text={`Plans start at ${rand(lowestMonthly)} a month. Payments open at launch in ${company.launchYear}: join the early-access list and we will tell you first.`}
        secondary={{ to: '/pricing', label: 'See pricing' }}
      />
    </>
  );
}

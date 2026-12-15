import { Database, Globe, KeyRound, Lock, Mail, CreditCard } from 'lucide-react';
import { APP_URL } from '../data/site';
import { CtaBand, SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Platform | How Awaitsi Business Cloud is built',
    description:
      'Business Cloud runs on Amazon Web Services in Cape Town. Each organisation is kept apart by the database, sign-in uses authenticator-app codes and card payments go through Paystack.',
    path: '/platform',
  });

/**
 * Every point below was checked against the awaitsi-cloud repository (main, December 2026).
 * Add a point only when it is true of the running system.
 */
const points = [
  {
    icon: Globe,
    title: 'Hosted in Cape Town',
    text: 'Business Cloud runs on Amazon Web Services in the Cape Town region (af-south-1). Your records are stored in South Africa.',
  },
  {
    icon: Database,
    title: 'A database in two data centres',
    text: 'The database runs in two separate data centres at once. If one has a problem, the other takes over.',
  },
  {
    icon: Lock,
    title: 'Each organisation kept apart',
    text: "The database itself stops one organisation reading another's records. Automated tests check this on every change, and a change that fails them cannot be released.",
  },
  {
    icon: KeyRound,
    title: 'Secure sign-in',
    text: 'Team members sign in with a password and a code from an authenticator app. Sessions are kept on our servers, not in your browser.',
  },
  {
    icon: CreditCard,
    title: 'Payments through Paystack',
    text: 'Card payments are handled by Paystack. Card details are entered with Paystack and are not stored by Awaitsi.',
  },
  {
    icon: Mail,
    title: 'Email from our own domain',
    text: 'Emails from the Awaitsi app are sent from app.awaitsi.co.za through Amazon Web Services.',
  },
];

export default function Platform() {
  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="Platform"
            title="How Business Cloud is built"
            lead="Plain answers to the questions businesses ask before they trust a system with their records."
          />
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="facts-title">
        <div className="aw-container">
          <SectionHeading eyebrow="Security and hosting" title="Six things to know" id="facts-title" />
          <div className="aw-grid aw-mt-12">
            {points.map(({ icon: I, title, text }) => (
              <article key={title} className="aw-card">
                <span className="aw-card__icon">
                  <I aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="aw-h3">{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="two-title">
        <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
          <SectionHeading eyebrow="Two addresses" title="This website and the Awaitsi app are separate" id="two-title" />
          <div className="aw-prose aw-muted">
            <p>
              <strong>awaitsi.co.za</strong> is our company website. It tells you about Awaitsi and takes enquiries. It does
              not hold your business records.
            </p>
            <p>
              <strong>app.awaitsi.co.za</strong> is the Awaitsi app, where Business Cloud customers sign in. Use the{' '}
              <a href={APP_URL}>Sign in</a> link at the top of any page to go there.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Questions about security?"
        text="Ask us anything about how your data is stored and protected."
        primary={{ to: '/contact', label: 'Ask a question' }}
        secondary={{ to: '/business-cloud', label: 'About Business Cloud' }}
      />
    </>
  );
}

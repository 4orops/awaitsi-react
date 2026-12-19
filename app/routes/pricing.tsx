import { useState } from 'react';
import { Link } from 'react-router';
import { Check } from 'lucide-react';
import { plans, rand } from '../data/plans';
import { company } from '../data/site';
import { CtaBand, Notice, SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Pricing | Awaitsi Business Cloud plans from R350 a month',
    description:
      'Awaitsi plans in rand: Care Plan R350, Starter Website R399, Website + CRM R450, Care Plan + AI R700 and Website + CRM + AI R800 a month. No VAT added, card fees included.',
    path: '/pricing',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Awaitsi plans',
      itemListElement: plans.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: p.name,
          description: p.description,
          provider: { '@type': 'Organization', name: 'Awaitsi' },
          offers: {
            '@type': 'Offer',
            price: p.monthly,
            priceCurrency: 'ZAR',
            availability: 'https://schema.org/PreOrder',
          },
        },
      })),
    },
  });

export default function Pricing() {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const yearly = period === 'yearly';

  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="Pricing"
            title="Plans and prices"
            lead="Prices in rand. Awaitsi is not VAT registered, so the price shown is the price you pay, and Paystack's card fees are included."
          />
          <div className="aw-row aw-mt-8" style={{ justifyContent: 'space-between' }}>
            <div className="aw-toggle" role="group" aria-label="Billing period">
              <button type="button" aria-pressed={!yearly} onClick={() => setPeriod('monthly')}>
                Monthly
              </button>
              <button type="button" aria-pressed={yearly} onClick={() => setPeriod('yearly')}>
                Yearly
              </button>
            </div>
            <p className="aw-muted" style={{ fontSize: 15 }}>
              Paying yearly costs the same as ten months.
            </p>
          </div>

          <div className="aw-plans aw-mt-8">
            {plans.map((p) => {
              const unavailable = yearly && p.yearly === null;
              return (
                <article key={p.id} className="aw-plan" aria-labelledby={`plan-${p.id}`}>
                  <h2 id={`plan-${p.id}`} className="aw-h3">
                    {p.name}
                  </h2>
                  {unavailable ? (
                    <p className="aw-plan__price" aria-live="polite">
                      Monthly only
                    </p>
                  ) : (
                    <p className="aw-plan__price" aria-live="polite">
                      {rand(yearly ? (p.yearly as number) : p.monthly)} <small>/ {yearly ? 'year' : 'month'}</small>
                    </p>
                  )}
                  <p className="aw-plan__alt">
                    {yearly
                      ? `or ${rand(p.monthly)} a month`
                      : p.yearly === null
                        ? 'Not offered yearly'
                        : `or ${rand(p.yearly)} a year`}
                  </p>
                  <p>{p.description}</p>
                  <p className="aw-plan__access">
                    <Check aria-hidden="true" />
                    <span>
                      <strong>In the Awaitsi app:</strong> {p.access}
                    </span>
                  </p>
                  <Link className="aw-btn aw-btn--secondary" to="/business-cloud/early-access">
                    Join early access
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="aw-mt-8" style={{ maxWidth: 760 }}>
            <Notice title={`Payments open at launch in ${company.launchYear}`}>
              You cannot buy a plan yet. Join the early-access list and we will email you when you can choose a plan and
              pay online.
            </Notice>
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="terms-title">
        <div className="aw-container">
          <SectionHeading eyebrow="Good to know" title="How the plans work" id="terms-title" />
          <div className="aw-terms aw-mt-12">
            <div>
              <h3>12-month minimum term</h3>
              <p>
                Monthly plans have a 12-month minimum term. After 12 months they continue month to month, and cancelling
                takes effect at the end of the first billing period that ends at least 30 days after you give notice.
              </p>
            </div>
            <div>
              <h3>Yearly plans</h3>
              <p>
                Yearly plans are paid in advance and renew for another year unless you cancel before the renewal date.
              </p>
            </div>
            <div>
              <h3>No user limits</h3>
              <p>No plan limits the number of users.</p>
            </div>
            <div>
              <h3>No free trial</h3>
              <p>When you open an account, you choose a plan and pay before you start using the app.</p>
            </div>
            <div>
              <h3>What "AI" means here</h3>
              <p>
                AI is a service we deliver: we keep your AI tools running and up to date. It is not a feature inside the
                Awaitsi app.
              </p>
            </div>
            <div>
              <h3>Questions</h3>
              <p>
                Not sure which plan fits? <Link to="/contact">Ask us</Link> or email{' '}
                <a href={`mailto:${company.email}`}>{company.email}</a>.{' '}
                The full terms are in <Link to="/terms#hosting">clause 5 of our client terms</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need something bigger?"
        text="Custom systems, data and AI work are quoted per project."
        primary={{ to: '/contact', label: 'Start a project' }}
        secondary={{ to: '/solutions', label: 'See our solutions' }}
      />
    </>
  );
}

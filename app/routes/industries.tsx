import { Link } from 'react-router';
import { Briefcase, GraduationCap, Store, TrendingUp, Truck, Users } from 'lucide-react';
import { CtaBand, SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Industries | Who Awaitsi builds for',
    description:
      'Awaitsi works with South African SMEs, transport and logistics businesses, retailers, professional services firms, schools and growing organisations.',
    path: '/industries',
  });

/**
 * Common problems by sector and the Awaitsi solution that fits. These are typical needs,
 * not client stories: Awaitsi publishes no case studies.
 */
const industries = [
  {
    icon: Users,
    name: 'Small and medium businesses',
    need: 'Bookings, quotes and customer details spread across diaries, spreadsheets and WhatsApp.',
    fit: [
      { to: '/business-cloud', label: 'Business Cloud' },
      { to: '/solutions/business-systems', label: 'Business systems' },
    ],
  },
  {
    icon: Truck,
    name: 'Transport and logistics',
    need: 'Quote requests and bookings handled by phone and email, with slow replies and no shared record.',
    fit: [
      { to: '/solutions/platforms-and-applications', label: 'Platforms and applications' },
      { to: '/solutions/ai-and-automation', label: 'AI and automation' },
    ],
  },
  {
    icon: Store,
    name: 'Retail',
    need: 'Customers who look online first, and stock and sales figures that are hard to see in one place.',
    fit: [
      { to: '/solutions/platforms-and-applications', label: 'Platforms and applications' },
      { to: '/solutions/data-and-intelligence', label: 'Data and intelligence' },
    ],
  },
  {
    icon: Briefcase,
    name: 'Professional services',
    need: 'Client records, documents and follow-ups that depend on one person remembering.',
    fit: [
      { to: '/business-cloud', label: 'Business Cloud' },
      { to: '/solutions/business-systems', label: 'Business systems' },
    ],
  },
  {
    icon: GraduationCap,
    name: 'Education',
    need: 'Enrolment records and messages to parents and staff managed by hand.',
    fit: [
      { to: '/solutions/business-systems', label: 'Business systems' },
      { to: '/solutions/platforms-and-applications', label: 'Platforms and applications' },
    ],
  },
  {
    icon: TrendingUp,
    name: 'Growing organisations',
    need: 'Tools that worked for five people and no longer work for twenty-five.',
    fit: [
      { to: '/solutions/data-and-intelligence', label: 'Data and intelligence' },
      { to: '/solutions/business-systems', label: 'Business systems' },
    ],
  },
];

export default function Industries() {
  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="Industries"
            title="Who we build for"
            lead="The problems below are common in South African businesses. Each one points to the part of Awaitsi that is built to solve it."
          />
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="sectors-title">
        <div className="aw-container">
          <h2 id="sectors-title" className="aw-visually-hidden">
            Sectors
          </h2>
          <div className="aw-grid">
            {industries.map(({ icon: I, name, need, fit }) => (
              <article key={name} className="aw-card">
                <span className="aw-card__icon">
                  <I aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="aw-h3">{name}</h3>
                <p>{need}</p>
                <p className="aw-muted" style={{ fontSize: 15 }}>
                  Where to start:{' '}
                  {fit.map((f, i) => (
                    <span key={f.to}>
                      {i > 0 && ' or '}
                      <Link to={f.to}>{f.label}</Link>
                    </span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your sector is not listed?"
        text="Tell us how your organisation works and we will tell you honestly whether we can help."
        primary={{ to: '/contact', label: 'Talk to us' }}
        secondary={{ to: '/assessment', label: 'Take the assessment' }}
      />
    </>
  );
}

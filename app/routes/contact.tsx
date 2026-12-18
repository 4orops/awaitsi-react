import { Link } from 'react-router';
import { company } from '../data/site';
import { ContactForm } from '../components/Forms';
import { SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Contact Awaitsi | Start a project or ask a question',
    description: 'Send Awaitsi a message about a project, Business Cloud or anything else. Email info@awaitsi.co.za.',
    path: '/contact',
  });

export default function Contact() {
  return (
    <section className="aw-hero">
      <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
        <div>
          <SectionHeading
            level={1}
            eyebrow="Contact"
            title="Talk to us"
            lead="Tell us about your project or ask a question. We reply by email."
          />
          <div className="aw-prose aw-muted aw-mt-8">
            <p>
              Email: <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p>
              Phone: <a href={company.phoneHref}>{company.phone}</a>
            </p>
            <p>We work online, so there is no office to visit.</p>
            <p>
              Interested in Business Cloud? <Link to="/business-cloud/early-access">Join the early-access list</Link>{' '}
              instead.
            </p>
          </div>
        </div>
        <div className="aw-card" style={{ padding: 32 }}>
          <h2 className="aw-h3">Send a message</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

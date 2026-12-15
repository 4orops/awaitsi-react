import { Award, BookOpen, Heart, Shield, Sparkles, Users } from 'lucide-react';
import { company } from '../data/site';
import { CtaBand, SectionHeading } from '../components/ui';
import { organizationJsonLd, pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'About Awaitsi | Vision, mission and values',
    description:
      'Awaitsi is a South African technology company founded on the belief that technology should create opportunities rather than operational barriers.',
    path: '/about',
    jsonLd: organizationJsonLd,
  });

/** Vision, mission, purpose and values: the founder's wording from the previous About page, unchanged. */
const values = [
  { name: 'Innovation', desc: 'We embrace creativity and continuous improvement, developing fresh ways to solve complex business problems.', icon: Sparkles },
  { name: 'Integrity', desc: 'We build enduring trust through transparency, honest technical advice, and total accountability.', icon: Shield },
  { name: 'Excellence', desc: 'We strive for superior engineering quality and design precision in every digital solution we deliver.', icon: Award },
  { name: 'Customer Success', desc: 'Our ultimate performance metric is measured by the real-world growth and efficiency of our clients.', icon: Users },
  { name: 'Continuous Learning', desc: 'Technology evolves rapidly. We constantly adapt, upskill, and master emerging technologies.', icon: BookOpen },
  { name: 'Long-Term Impact', desc: 'We make decisions that create lasting value for our clients, communities, and future generations.', icon: Heart },
];

export default function About() {
  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="About Awaitsi"
            title="Building technology with heart for generations to come"
            lead="Awaitsi is a South African technology company founded on the belief that technology should create opportunities rather than operational barriers."
          />
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="vm-title">
        <div className="aw-container">
          <h2 id="vm-title" className="aw-visually-hidden">
            Vision and mission
          </h2>
          <div className="aw-grid aw-grid--2">
            <article className="aw-card" style={{ padding: 40 }}>
              <p className="aw-eyebrow" style={{ margin: 0 }}>
                Our vision
              </p>
              <p className="aw-h3" style={{ margin: 0 }}>
                To empower businesses and communities through technology that creates lasting opportunities for generations to
                come.
              </p>
            </article>
            <article className="aw-card" style={{ padding: 40 }}>
              <p className="aw-eyebrow" style={{ margin: 0 }}>
                Our mission
              </p>
              <p className="aw-h3" style={{ margin: 0 }}>
                We build practical digital solutions that help businesses solve problems, improve efficiency, and unlock new
                opportunities for growth.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="why-title">
        <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
          <SectionHeading eyebrow="Company purpose" title="Why Awaitsi exists" id="why-title" />
          <div className="aw-prose aw-muted">
            <p>
              Technology has become essential for modern business success, yet many growing organisations still struggle to
              access affordable, practical, and reliable digital solutions.
            </p>
            <p>
              Awaitsi exists to bridge this gap by designing software and web experiences that are clean, simple, accessible,
              and focused entirely on solving real-world challenges.
            </p>
            <p>
              Awaitsi combines technical expertise, personalized service, and a commitment to solving real business problems.
              We don't simply build software—we build solutions that support growth, improve efficiency, and create lasting
              value.
            </p>
          </div>
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="values-title">
        <div className="aw-container">
          <SectionHeading
            eyebrow="Values"
            title="Our core values"
            lead="The fundamental principles that guide every client interaction, line of code, and strategic decision."
            id="values-title"
          />
          <div className="aw-grid aw-mt-12">
            {values.map(({ name, desc, icon: I }) => (
              <article key={name} className="aw-card">
                <span className="aw-card__icon">
                  <I aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="aw-h3">{name}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="facts-title">
        <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
          <SectionHeading eyebrow="Company details" title="The facts" id="facts-title" />
          <div className="aw-terms">
            <div>
              <h3>Registered company</h3>
              <p>Private company registered in South Africa, registration number {company.registrationNumber}.</p>
            </div>
            <div>
              <h3>Online only</h3>
              <p>We work with clients online. We have no office to visit.</p>
            </div>
            <div>
              <h3>Contact</h3>
              <p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Work with us" text="Tell us about your business and what you need." primary={{ to: '/contact', label: 'Start a project' }} secondary={{ to: '/business-cloud', label: 'About Business Cloud' }} />
    </>
  );
}

import { solutions } from '../data/solutions';
import { ArrowLink, CtaBand, FeatureCard, SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Solutions | Custom systems, data and AI from Awaitsi',
    description:
      'Awaitsi designs and builds web applications, business systems, data and reporting, and AI and automation for South African organisations.',
    path: '/solutions',
  });

export default function Solutions() {
  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="Solutions"
            title="Systems we design and build"
            lead="Alongside Business Cloud, we build custom systems for organisations whose needs a standard plan does not cover. Projects are quoted individually."
          />
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="families-title">
        <div className="aw-container">
          <h2 id="families-title" className="aw-visually-hidden">
            Our solutions
          </h2>
          <div className="aw-grid aw-grid--2">
            {solutions.map((s) => (
              <FeatureCard key={s.slug} icon={s.icon} title={s.name} to={`/solutions/${s.slug}`} linkLabel={`About ${s.name.toLowerCase()}`}>
                {s.summary}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="assess-title">
        <div className="aw-container aw-split">
          <SectionHeading
            eyebrow="Not sure where to start?"
            title="Take the digital assessment"
            lead="Four questions about how your business runs today, and a suggested next step. It takes about two minutes."
            id="assess-title"
          />
          <ArrowLink to="/assessment">Start the assessment</ArrowLink>
        </div>
      </section>

      <CtaBand
        title="Tell us what you need"
        text="Describe the problem and we will reply with questions or a proposal."
        primary={{ to: '/contact', label: 'Start a project' }}
        secondary={{ to: '/pricing', label: 'See plans' }}
      />
    </>
  );
}

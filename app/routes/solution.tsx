import { Link } from 'react-router';
import { getSolution, solutions } from '../data/solutions';
import { ArrowLink, CtaBand, Icon, SectionHeading } from '../components/ui';
import { NotFound } from '../components/NotFound';
import { pageMeta } from '../lib/meta';
import type { Route } from './+types/solution';

export const meta = ({ params }: Route.MetaArgs) => {
  const s = getSolution(params.slug);
  if (!s) return [{ title: 'Page not found | Awaitsi' }, { name: 'robots', content: 'noindex' }];
  return pageMeta({
    title: `${s.name} | Awaitsi solutions`,
    description: s.summary,
    path: `/solutions/${s.slug}`,
  });
};

export default function Solution({ params }: Route.ComponentProps) {
  const s = getSolution(params.slug);
  if (!s) return <NotFound />;
  const others = solutions.filter((o) => o.slug !== s.slug);

  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <nav aria-label="Breadcrumb" className="aw-breadcrumb">
            <ol>
              <li>
                <Link to="/solutions">Solutions</Link>
              </li>
              <li aria-current="page">{s.name}</li>
            </ol>
          </nav>
          <span className="aw-card__icon aw-mt-6" style={{ display: 'inline-flex' }}>
            <Icon name={s.icon} />
          </span>
          <SectionHeading level={1} title={s.name} lead={s.intro} />
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="offers-title">
        <div className="aw-container">
          <SectionHeading eyebrow="What we build" title={`${s.name}: what is included`} id="offers-title" />
          <div className="aw-grid aw-mt-12">
            {s.offers.map((o) => (
              <article key={o.name} className="aw-card">
                <h3 className="aw-h3">{o.name}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
          <p className="aw-lead aw-mt-12" style={{ maxWidth: 760 }}>
            {s.withCloud}
          </p>
        </div>
      </section>

      <section className="aw-section" aria-labelledby="next-title">
        <div className="aw-container aw-split" style={{ alignItems: 'flex-start' }}>
          <SectionHeading
            eyebrow="Next step"
            title="See where your business stands"
            lead="The digital assessment asks four questions and suggests where to start."
            id="next-title"
          />
          <div className="aw-stack">
            <ArrowLink to="/assessment">Take the assessment</ArrowLink>
            <h3 className="aw-h3 aw-mt-6">Other solutions</h3>
            <ul className="aw-stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/solutions/${o.slug}`}>{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Talk to us about ${s.name.toLowerCase()}`}
        text="Tell us what you need and we will reply with questions or a proposal."
        primary={{ to: '/contact', label: 'Start a project' }}
        secondary={{ to: '/solutions', label: 'All solutions' }}
      />
    </>
  );
}

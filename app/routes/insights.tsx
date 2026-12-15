import { Link } from 'react-router';
import { insights } from '../data/insights';
import { SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Insights | Awaitsi',
    description: 'Articles from Awaitsi on technology for South African businesses.',
    path: '/insights',
  });

export default function Insights() {
  return (
    <>
      <section className="aw-hero">
        <div className="aw-container">
          <SectionHeading
            level={1}
            eyebrow="Insights"
            title="Articles"
            lead="Our thinking on technology for South African businesses."
          />
        </div>
      </section>

      <section className="aw-section aw-section--alt" aria-labelledby="list-title">
        <div className="aw-container">
          <h2 id="list-title" className="aw-visually-hidden">
            All articles
          </h2>
          <div className="aw-grid aw-grid--2">
            {insights.map((a) => (
              <article key={a.slug} className="aw-card">
                <p className="aw-eyebrow" style={{ margin: 0 }}>
                  {a.subject}
                </p>
                <h3 className="aw-h3">
                  <Link to={`/insights/${a.slug}`}>{a.title}</Link>
                </h3>
                <p>{a.excerpt}</p>
                <Link className="aw-card__link" to={`/insights/${a.slug}`} aria-hidden="true" tabIndex={-1}>
                  Read the article →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

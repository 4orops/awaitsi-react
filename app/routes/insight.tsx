import { Link } from 'react-router';
import { getInsightBySlug, insightUrl } from '../data/insights';
import ArticleBody, { parseArticle } from '../components/ArticleBody';
import { CtaBand } from '../components/ui';
import { NotFound } from '../components/NotFound';
import { pageMeta } from '../lib/meta';
import { SITE_URL } from '../data/site';
import type { Route } from './+types/insight';

export const meta = ({ params }: Route.MetaArgs) => {
  const a = getInsightBySlug(params.slug);
  if (!a) return [{ title: 'Page not found | Awaitsi' }, { name: 'robots', content: 'noindex' }];
  return pageMeta({
    title: a.seoTitle,
    description: a.description,
    path: `/insights/${a.slug}`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.description,
      url: insightUrl(a.slug),
      mainEntityOfPage: insightUrl(a.slug),
      image: `${SITE_URL}/brand/og-image.png`,
      author: { '@type': 'Organization', name: 'Awaitsi', url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        name: 'Awaitsi',
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/awaitsi-logo.png` },
      },
    },
  });
};

export default function Insight({ params }: Route.ComponentProps) {
  const a = getInsightBySlug(params.slug);
  if (!a) return <NotFound />;

  return (
    <>
      <article className="aw-section">
        <div className="aw-container" style={{ maxWidth: 760 }}>
          <nav aria-label="Breadcrumb" className="aw-breadcrumb">
            <ol>
              <li>
                <Link to="/insights">Insights</Link>
              </li>
              <li aria-current="page">{a.subject}</li>
            </ol>
          </nav>
          <p className="aw-eyebrow aw-mt-8">{a.subject}</p>
          <h1 className="aw-h1">{a.title}</h1>
          <div className="aw-mt-8">
            <ArticleBody blocks={parseArticle(a.body)} />
          </div>
          {a.related.length > 0 && (
            <aside className="aw-mt-12" aria-labelledby="related-title">
              <h2 id="related-title" className="aw-h3">
                Related
              </h2>
              <ul className="aw-stack" style={{ listStyle: 'none', padding: 0 }}>
                {a.related.map((r) => (
                  <li key={r.to}>
                    <Link to={r.to}>{r.label}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>
      <CtaBand title="Talk to us about your business" text="Tell us what is holding your business back." primary={{ to: '/contact', label: 'Start a project' }} secondary={{ to: '/business-cloud', label: 'About Business Cloud' }} />
    </>
  );
}

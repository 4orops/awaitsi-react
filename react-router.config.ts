import type { Config } from '@react-router/dev/config';
import { insights } from './app/data/insights';
import { solutions } from './app/data/solutions';

/**
 * Static site: every page is pre-rendered to HTML at build time (decision 7 of the
 * 2027 redesign), so search engines and link previews see each page's own content.
 * No server runs; Netlify serves build/client. Unknown URLs fall back to the 404 route.
 */
export default {
  ssr: false,
  async prerender() {
    return [
      '/',
      '/business-cloud',
      '/business-cloud/early-access',
      '/pricing',
      '/platform',
      '/solutions',
      ...solutions.map((s) => `/solutions/${s.slug}`),
      '/industries',
      '/insights',
      ...insights.map((a) => `/insights/${a.slug}`),
      '/about',
      '/contact',
      '/assessment',
      '/privacy',
      '/terms',
    ];
  },
} satisfies Config;

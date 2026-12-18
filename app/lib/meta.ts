import type { MetaDescriptor } from 'react-router';
import { SITE_URL } from '../data/site';

const OG_IMAGE = `${SITE_URL}/brand/og-image.png`;

/**
 * Title, description, canonical URL, Open Graph and Twitter tags for one page,
 * plus optional JSON-LD. Pre-rendered into each page's HTML at build time.
 */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  jsonLd,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}): MetaDescriptor[] {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  const tags: MetaDescriptor[] = [
    { title },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: 'Awaitsi' },
    { property: 'og:locale', content: 'en_ZA' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: OG_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: OG_IMAGE },
  ];
  for (const item of jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []) {
    tags.push({ 'script:ld+json': item });
  }
  return tags;
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Awaitsi',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/awaitsi-logo.png`,
  email: 'info@awaitsi.co.za',
  telephone: '+27655443979',
  identifier: '2025/714936/07',
};

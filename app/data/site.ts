/**
 * Company facts and navigation. Every fact here was confirmed by the founder
 * (CIPC certificate, 15 December 2026). Do not add an address: Awaitsi operates online.
 */
export const SITE_URL = 'https://awaitsi.co.za';
export const APP_URL = 'https://app.awaitsi.co.za';

export const company = {
  name: 'Awaitsi',
  registrationNumber: '2025/714936/07',
  email: 'info@awaitsi.co.za',
  /** Approved for publication by the founder, 18 December 2026. */
  phone: '065 544 3979',
  phoneHref: 'tel:+27655443979',
  /** Business Cloud opens to all businesses in this year. */
  launchYear: 2027,
} as const;

export const mainNav = [
  { to: '/business-cloud', label: 'Business Cloud' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/platform', label: 'Platform' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/industries', label: 'Industries' },
  { to: '/insights', label: 'Insights' },
  { to: '/about', label: 'About' },
] as const;

export const footerNav = [
  {
    title: 'Business Cloud',
    links: [
      { to: '/business-cloud', label: 'Overview' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/business-cloud/early-access', label: 'Early access' },
      { to: '/platform', label: 'Platform' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/solutions', label: 'Solutions' },
      { to: '/industries', label: 'Industries' },
      { to: '/insights', label: 'Insights' },
      { to: '/about', label: 'About' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { to: '/contact', label: 'Start a project' },
      { to: '/assessment', label: 'Digital assessment' },
    ],
  },
] as const;

/**
 * Business Cloud features and their status, from the Phase 1 feature verification
 * (awaitsi-cloud main, December 2026). Change a status only when the feature ships.
 */
export type Status = 'live' | 'staging' | 'planned';

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  staging: 'Built in staging',
  planned: 'Planned',
};

export interface Feature {
  id: string;
  name: string;
  summary: string;
  status: Status;
  icon: 'users' | 'contact' | 'receipt' | 'globe' | 'briefcase' | 'sparkles';
}

export const features: Feature[] = [
  {
    id: 'team',
    name: 'Organisations and team security',
    summary: 'An account for your organisation, team members you invite, and sign-in with a password and an authenticator-app code.',
    status: 'live',
    icon: 'users',
  },
  {
    id: 'crm',
    name: 'Customer relationships (CRM)',
    summary: 'Your customers and contacts in one place, shared by your team, in the Awaitsi app.',
    status: 'staging',
    icon: 'contact',
  },
  {
    id: 'billing',
    name: 'Billing and receipts',
    summary: 'Pay for your plan by card through Paystack, with receipts and renewals in the app.',
    status: 'staging',
    icon: 'receipt',
  },
  {
    id: 'web',
    name: 'Websites and domains',
    summary: 'Your website and domain managed from the same account, with website enquiries arriving in your CRM.',
    status: 'planned',
    icon: 'globe',
  },
  {
    id: 'systems',
    name: 'Business systems',
    summary: 'More tools for running the business, added as modules to the same account.',
    status: 'planned',
    icon: 'briefcase',
  },
  {
    id: 'services',
    name: 'Email, analytics and AI services',
    summary: 'Business email, website analytics and AI services, delivered through the platform.',
    status: 'planned',
    icon: 'sparkles',
  },
];

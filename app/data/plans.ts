/**
 * Plans and prices approved by the founder for publication (15 December 2026).
 * Source: awaitsi-cloud ADR 0018 (prices), ADR 0019 (12-month minimum term),
 * ADR 0020 (no trial), migration 0019 (the founder's one-line descriptions).
 * Rand, no VAT (Awaitsi is not VAT registered), Paystack fees included.
 */
export interface Plan {
  id: string;
  name: string;
  monthly: number;
  /** null = not offered yearly. */
  yearly: number | null;
  description: string;
  access: string;
}

export const plans: Plan[] = [
  {
    id: 'care_plan',
    name: 'Care Plan',
    monthly: 350,
    yearly: 3500,
    description: 'Cape Town hosting, security updates, daily backups and an hour of small changes every month.',
    access: 'Billing and receipts',
  },
  {
    id: 'care_plan_ai',
    name: 'Care Plan + AI',
    monthly: 700,
    yearly: 7000,
    description: 'Everything in the Care Plan, plus your AI tools kept running and up to date.',
    access: 'Billing and receipts',
  },
  {
    id: 'website_crm',
    name: 'Website + CRM',
    monthly: 450,
    yearly: 4500,
    description: 'Your website and customer CRM hosted and maintained, with the CRM in the Awaitsi app.',
    access: 'CRM, billing and receipts',
  },
  {
    id: 'website_crm_ai',
    name: 'Website + CRM + AI',
    monthly: 800,
    yearly: 8000,
    description: 'Website, CRM and AI tools in one plan, all hosted in South Africa.',
    access: 'CRM, billing and receipts',
  },
  {
    id: 'starter_website',
    name: 'Starter Website',
    monthly: 399,
    yearly: null,
    description: 'A professional website for a small monthly fee instead of a large upfront build cost.',
    access: 'Billing and receipts',
  },
];

export const lowestMonthly = Math.min(...plans.map((p) => p.monthly));

/** R3,500 — South African rand, comma thousands, no decimals. */
export function rand(amount: number): string {
  return `R${amount.toLocaleString('en-US')}`;
}

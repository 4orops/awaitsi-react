/**
 * Services Awaitsi delivers. Mobile applications are not offered (founder, 15 December 2026).
 * No client names or results: Awaitsi publishes no case studies.
 */
export interface Solution {
  slug: string;
  name: string;
  summary: string;
  icon: 'layers' | 'briefcase' | 'chart' | 'sparkles';
  intro: string;
  offers: { name: string; text: string }[];
  withCloud: string;
}

export const solutions: Solution[] = [
  {
    slug: 'platforms-and-applications',
    name: 'Platforms and applications',
    summary: 'Web applications and custom software platforms, built around how your organisation works.',
    icon: 'layers',
    intro: 'When off-the-shelf software does not fit, we design and build the web application you need, from customer portals to internal tools.',
    offers: [
      { name: 'Web applications', text: 'Browser-based tools for your customers or your team, built to work well on phones and computers.' },
      { name: 'Custom software platforms', text: 'Software you can offer to your own customers by subscription, with accounts, roles and billing.' },
      { name: 'Websites', text: 'Fast, accessible websites that you can grow into a full system later.' },
    ],
    withCloud: 'We build on the same foundations as Business Cloud: hosting in South Africa, secure sign-in and each customer\'s data kept apart.',
  },
  {
    slug: 'business-systems',
    name: 'Business systems',
    summary: 'Business management, CRM and content management that replace paper, spreadsheets and scattered chats.',
    icon: 'briefcase',
    intro: 'Most growing businesses run on spreadsheets, paper and WhatsApp threads. We replace them with one system your whole team can use.',
    offers: [
      { name: 'Business management', text: 'Jobs, bookings, stock or projects tracked in one place, with the steps your business already follows.' },
      { name: 'Customer relationship management', text: 'Every customer, enquiry and conversation recorded and shared by your team.' },
      { name: 'Content management', text: 'Update your website and documents yourself, without calling a developer.' },
    ],
    withCloud: 'For many businesses the Business Cloud CRM is the right start. We tell you when it is, and build custom only when it is not.',
  },
  {
    slug: 'data-and-intelligence',
    name: 'Data and intelligence',
    summary: 'Data management and reporting that show how the business is doing without manual spreadsheets.',
    icon: 'chart',
    intro: 'Decisions are easier when the numbers are current. We organise your data and build the reports and dashboards you need.',
    offers: [
      { name: 'Data management', text: 'Clean, consistent records brought together from the tools you already use.' },
      { name: 'Business intelligence', text: 'Dashboards and reports that update themselves, so month-end is not a project.' },
    ],
    withCloud: 'Data is handled under POPIA, and we keep it in South Africa wherever the tools allow.',
  },
  {
    slug: 'ai-and-automation',
    name: 'AI and automation',
    summary: 'AI integration and workflow automation, set up and kept running as a service.',
    icon: 'sparkles',
    intro: 'AI and automation can take repetitive work off your team. We set up tools that fit your work, and keep them running.',
    offers: [
      { name: 'AI integration', text: 'AI assistants and document tools connected to your own information, with clear limits on what they can do.' },
      { name: 'Workflow automation', text: 'Repetitive steps, such as follow-ups and data entry between systems, done automatically.' },
    ],
    withCloud: 'Our Care Plan + AI and Website + CRM + AI plans include keeping your AI tools running and up to date.',
  },
];

export function getSolution(slug: string | undefined): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

import { LegalPage, type LegalSection } from '../components/LegalPage';
import { company } from '../data/site';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Privacy Policy | Awaitsi',
    description: 'How Awaitsi collects, uses and protects your personal information under POPIA.',
    path: '/privacy',
  });

/**
 * Privacy policy text. Approved changes (founder, 18 December 2026): retention 12 months; the
 * Who We Are, Billing Details, Service Providers, Product Updates and Information Officer sections. The registered address is
 * left out by the founder's decision (it is the director's home). Other changes need approval.
 */
const sections: LegalSection[] = [
  {
    title: 'Introduction',
    body: 'Awaitsi (Pty) Ltd ("we", "us", or "our") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services, in accordance with the Protection of Personal Information Act (POPIA) of South Africa.',
  },
  {
    title: 'Who We Are',
    body: 'This privacy policy applies to AWAITSI (Pty) Ltd (registration number 2025/714936/07), trading as Awaitsi ("Awaitsi", "we", "us"), the responsible party for personal information collected through awaitsi.co.za and our services.',
  },
  {
    title: 'Information We Collect',
    body: 'We may collect the following types of information:',
    list: [
      'Personal Identification Information: Name, email address, phone number, and business details provided via our contact or quote forms.',
      'Usage Data: Information about how you use our website, including pages visited and time spent.',
      'Technical Data: IP address, browser type and version, operating system.',
    ],
  },
  {
    title: 'How We Use Your Information',
    body: 'We use the collected information to:',
    list: [
      'Respond to your enquiries and provide quotes for our services.',
      'Communicate with you about your project or services.',
      'Improve our website and service offerings.',
      'Comply with legal obligations under South African law.',
    ],
  },
  {
    title: 'Billing Details',
    body: 'When you become a client, we collect billing information such as your name, company name, VAT number (if applicable), billing address, email address and payment records. We use this only to issue invoices, receive payment and meet our tax and accounting obligations. Invoices are created and stored in our accounting system (Sage). Card and instant EFT payments are processed by Paystack. We do not store card details. Financial records are kept for 7 years, as required by the Tax Administration Act and the Companies Act.',
  },
  {
    title: 'Data Sharing',
    body: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or as necessary to deliver our services (e.g., cloud hosting providers). All third-party service providers are required to maintain the confidentiality of your information.',
  },
  {
    title: 'Service Providers',
    body: 'We use service providers ("operators") to run our website and communicate with you. They process personal information only on our instructions and with appropriate security measures:',
    list: [
      'Netlify hosts our website and runs our contact, quote, early-access and assessment forms.',
      'Supabase stores form submissions.',
      'Amazon Web Services (Amazon SES) sends the notification emails for form submissions, from its Africa (Cape Town) region.',
    ],
    more: [
      'Netlify processes form submissions in the United States, and Supabase stores them in Ireland (European Union). Where personal information is transferred outside South Africa, we use providers that are bound by data-protection agreements, or that are subject to laws, providing a level of protection substantially similar to POPIA.',
    ],
  },
  {
    title: 'Product Updates',
    body: 'We only send product updates if you tick the box to agree. You can unsubscribe at any time by replying to any update or emailing info@awaitsi.co.za.',
  },
  {
    title: 'Data Retention',
    body: 'We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, or as required by law. Contact form submissions are retained for a maximum of 12 months unless you request deletion sooner.',
    more: [
      'When you submit a form, we store your details in our database and send a notification to our inbox (info@awaitsi.co.za). Each month we delete enquiries that are more than 12 months old and did not lead to work, from both the database and our inbox. If you become a client, your records are kept as described under Billing Details.',
    ],
  },
  {
    title: 'Your Rights (POPIA)',
    body: 'Under the Protection of Personal Information Act, you have the right to:',
    list: [
      'Access the personal information we hold about you.',
      'Request correction of inaccurate information.',
      'Request deletion of your personal information.',
      'Object to the processing of your personal information.',
      'Lodge a complaint with the Information Regulator of South Africa.',
    ],
  },
  {
    title: 'Cookies',
    body: 'Our website may use cookies to enhance your browsing experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, some features of our website may not function properly without cookies.',
  },
  {
    title: 'Security',
    body: 'We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.',
  },
  {
    title: 'Information Officer',
    body: (
      <>
        Information Officer: Oarabile Kgatlhane
        <br />
        Email: <a href={`mailto:${company.email}`}>{company.email}</a>
      </>
    ),
    more: [
      <>
        Our Information Officer is registered with the Information Regulator. You may contact the Information Officer to
        ask what personal information we hold about you, to correct or delete it, or to object to how we use it. If you
        are not satisfied with our response, you may lodge a complaint with the Information Regulator (South Africa) at{' '}
        <a href="https://inforegulator.org.za" rel="noopener">
          www.inforegulator.org.za
        </a>
        .
      </>,
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="Last updated: December 2026 · POPIA Compliant"
      sections={sections}
      contact={
        <>
          <p>If you have any questions about this Privacy Policy or wish to exercise your POPIA rights, please contact us at:</p>
          <p>
            <strong>Awaitsi (Pty) Ltd</strong>
            <br />
            Email: <a href="mailto:info@awaitsi.co.za">info@awaitsi.co.za</a>
            <br />
            Phone: <a href="tel:+27655443979">+27 65 544 3979</a>
            <br />
            Location: South Africa
          </p>
        </>
      }
    />
  );
}

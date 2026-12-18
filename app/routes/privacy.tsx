import { LegalPage, type LegalSection } from '../components/LegalPage';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Privacy Policy | Awaitsi',
    description: 'How Awaitsi collects, uses and protects your personal information under POPIA.',
    path: '/privacy',
  });

/**
 * Privacy policy text. Only change approved so far: retention 12 months (founder, 18 December 2026).
 * Other changes need the founder's approval.
 */
const sections: LegalSection[] = [
  {
    title: 'Introduction',
    body: 'Awaitsi (Pty) Ltd ("we", "us", or "our") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services, in accordance with the Protection of Personal Information Act (POPIA) of South Africa.',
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
    title: 'Data Sharing',
    body: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or as necessary to deliver our services (e.g., cloud hosting providers). All third-party service providers are required to maintain the confidentiality of your information.',
  },
  {
    title: 'Data Retention',
    body: 'We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, or as required by law. Contact form submissions are retained for a maximum of 12 months unless you request deletion sooner.',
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

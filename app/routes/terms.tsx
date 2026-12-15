import { LegalPage, type LegalSection } from '../components/LegalPage';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Terms of Service | Awaitsi',
    description: 'The terms that apply when you use the Awaitsi website and services.',
    path: '/terms',
  });

/**
 * Existing terms text, unchanged (May 2026). Not attorney-approved; the attorney's review is
 * due before Business Cloud payments open. Changes need the founder's approval.
 */
const sections: LegalSection[] = [
  {
    title: 'Agreement to Terms',
    body: 'By accessing or using the website of Awaitsi (Pty) Ltd ("Awaitsi", "we", "us", or "our"), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not access the website or use our services.',
  },
  {
    title: 'Services',
    body: 'Awaitsi provides web development, mobile application development, CRM systems, AI integration, and related digital services to businesses, primarily in South Africa. Specific terms for project delivery, pricing, and scope of work are governed by individual service agreements and proposals agreed upon with each client.',
  },
  {
    title: 'Intellectual Property',
    body: 'All content on this website, including text, graphics, logos, and software, is the property of Awaitsi (Pty) Ltd and is protected by applicable intellectual property laws. Upon full payment for a project, clients receive ownership of the deliverables as specified in their service agreement. Awaitsi retains the right to showcase completed work in its portfolio unless otherwise agreed in writing.',
  },
  {
    title: 'Payment Terms',
    body: 'Payment terms are outlined in individual project proposals and service agreements. Generally, projects require a deposit before commencement, with the balance due upon completion. All prices are quoted in South African Rand (ZAR) and exclude VAT unless otherwise stated.',
  },
  {
    title: 'Limitation of Liability',
    body: 'Awaitsi shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services or website. Our total liability for any claim shall not exceed the amount paid by the client for the specific service giving rise to the claim.',
  },
  {
    title: 'Confidentiality',
    body: 'Both parties agree to maintain the confidentiality of any proprietary or sensitive information shared during the course of a project. This obligation survives the termination of any service agreement.',
  },
  {
    title: 'Governing Law',
    body: 'These Terms of Service are governed by and construed in accordance with the laws of the Republic of South Africa. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the South African courts.',
  },
  {
    title: 'Changes to Terms',
    body: 'We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated revision date. Continued use of our website after changes constitutes acceptance of the updated terms.',
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="Last updated: May 2026"
      sections={sections}
      contact={
        <>
          <p>For any questions about these Terms of Service, please contact us:</p>
          <p>
            <strong>Awaitsi (Pty) Ltd</strong>
            <br />
            Email: <a href="mailto:info@awaitsi.co.za">info@awaitsi.co.za</a>
            <br />
            Phone: <a href="tel:+27655443979">+27 65 544 3979</a>
          </p>
        </>
      }
    />
  );
}

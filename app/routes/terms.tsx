import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { plans, rand } from '../data/plans';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Client Terms | Awaitsi',
    description: 'Awaitsi (Pty) Ltd client terms for websites, CRM systems, AI integrations and monthly plans.',
    path: '/terms',
  });

/**
 * Client Terms supplied by the founder (last updated 11 December 2026), carried over word for word.
 * Not yet attorney-approved: remove the notice below once the attorney has signed off.
 * Do not change the wording without the founder's approval.
 *
 * Clause 1.1 in the founder's text also gives the registered address. It is left out here
 * until the founder confirms it may be published (it was previously not to be published).
 */

function C({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p>
      <span className="aw-clause">{n}</span>
      {children}
    </p>
  );
}

const contents = [
  ['parties', 'Parties, scope and definitions'],
  ['payment', 'Quotes, fees and payment'],
  ['delivery', 'Delivery, revisions and your responsibilities'],
  ['ownership', 'Ownership of the website, code and content'],
  ['hosting', 'Hosting, plans and prices'],
  ['popia', 'Data protection (POPIA)'],
  ['general', 'Cancellation, refunds, liability and general terms'],
] as const;

export default function Terms() {
  return (
    <section className="aw-section">
      <div className="aw-container aw-legal">
        <p className="aw-eyebrow">Legal</p>
        <h1 className="aw-h1">Client Terms</h1>
        <p className="aw-muted">Awaitsi (Pty) Ltd · Last updated 11 December 2026</p>

        <p className="aw-legal__notice">
          These terms are being finalised with our attorney and may be updated. The version in force is the one linked in
          your signed quote.
        </p>

        <nav className="aw-legal__toc" aria-label="Contents">
          <strong>Contents</strong>
          <ol>
            {contents.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="aw-prose">
          <h2 id="parties">1. Parties, scope and definitions</h2>
          <C n="1.1">
            These terms are between Awaitsi (Pty) Ltd, registration number 2025/714936/07 ("Awaitsi", "we") and the business
            named in the signed quote ("the Client", "you").
          </C>
          <C n="1.2">
            They apply to every quote, project and plan Awaitsi provides. The signed quote sets out the specific scope, price
            and timeline; if the quote and these terms conflict, the quote wins for that project.
          </C>
          <C n="1.3">Definitions:</C>
          <ul>
            <li>
              <strong>Project:</strong> the website, CRM, AI integration or other work described in the quote.
            </li>
            <li>
              <strong>Plan:</strong> a monthly or yearly hosting, maintenance and support service, including the Care Plan.
            </li>
            <li>
              <strong>Client content:</strong> text, images, logos, data and other material you supply.
            </li>
            <li>
              <strong>Go-live:</strong> the date the project is published for public use or handed over.
            </li>
            <li>
              <strong>Business day:</strong> Monday to Friday, excluding South African public holidays.
            </li>
          </ul>

          <h2 id="payment">2. Quotes, fees and payment</h2>
          <C n="2.1">
            Quotes are valid for 30 days. Prices are in South African rand. Awaitsi is not VAT-registered, so no VAT is
            charged.
          </C>
          <C n="2.2">
            Builds: a 50% deposit is due before work starts and the 50% balance before go-live. Work starts only once the
            deposit clears.
          </C>
          <C n="2.3">
            Plans are billed in advance on the 1st of each month (or yearly, for yearly plans) by debit order or card through
            Paystack.
          </C>
          <C n="2.4">
            Payment methods: EFT to Awaitsi (Pty) Ltd's Absa business account shown on your invoice, using the invoice number
            as reference, or card or instant EFT through Paystack. Awaitsi absorbs Paystack fees on quoted prices. Awaitsi
            will never ask you by email or message to pay into a different account; if you receive such a request, call us
            before paying.
          </C>
          <C n="2.5">
            Work outside the quote is charged at R350 per hour, or quoted separately, and only after you approve it in writing
            (email or WhatsApp counts).
          </C>
          <C n="2.6">
            Invoices are due within 7 days. If payment is more than 14 days late, Awaitsi may pause work or suspend hosted
            services after 7 days' written notice, and may charge interest at the maximum rate allowed by law.
          </C>
          <C n="2.7">
            Pilot pricing: pilot clients receive a discount of 30–50%, as stated in the quote, on their first project and on
            the first 12 months of their plan, in return for a written testimonial and permission to publish a case study.
            There is no free trial; plans are paid before the service starts.
          </C>

          <h2 id="delivery">3. Delivery, revisions and your responsibilities</h2>
          <C n="3.1">
            Timelines in the quote start when Awaitsi has the deposit and all client content. Typical delivery: Starter
            Website 14 days; Website + CRM 30 days.
          </C>
          <C n="3.2">
            Each package includes 2 rounds of revisions on the design and content. Further rounds are charged under clause
            2.5.
          </C>
          <C n="3.3">You will:</C>
          <ul>
            <li>supply client content within 10 business days of the deposit;</li>
            <li>give feedback within 5 business days of each review request;</li>
            <li>name one person who can approve work;</li>
            <li>confirm you have the rights to all client content you supply.</li>
          </ul>
          <C n="3.4">
            If you do not respond for 30 days, Awaitsi may treat the project as on hold and invoice for work completed so far.
          </C>
          <C n="3.5">
            Go-live happens once you approve the final version in writing, or 10 business days after Awaitsi asks for approval
            with no reported defects.
          </C>

          <h2 id="ownership">4. Ownership of the website, code and content</h2>
          <C n="4.1">You own your client content and your domain name. Domains are registered in your name.</C>
          <C n="4.2">Once the project is paid in full, you own the final design and content of your website.</C>
          <C n="4.3">
            Awaitsi keeps ownership of its templates, reusable code, CRM setup and tools, and gives you a non-exclusive licence
            to use them for your business for as long as the website runs. Third-party software (for example plugins or AI
            services) stays under its own licence.
          </C>
          <C n="4.4">
            If you leave your plan, Awaitsi will hand over a copy of your website files and data within 10 business days, once
            all invoices are paid.
          </C>
          <C n="4.5">Awaitsi may show your project in its portfolio unless you ask in writing that it does not.</C>

          <h2 id="hosting">5. Hosting, plans and prices</h2>
          <C n="5.1">
            Websites are hosted on Amazon Web Services in Cape Town, South Africa, so your website and customer data stay in
            the country.
          </C>
          <C n="5.2">
            Each plan includes hosting, security and software updates, daily backups kept for 7 days, uptime monitoring and 1
            hour of small changes a month. Unused hours do not roll over.
          </C>
          <C n="5.3">
            Awaitsi aims for 99% monthly uptime, excluding planned maintenance announced 48 hours ahead and outages at Amazon
            Web Services or other providers outside Awaitsi's control.
          </C>
          <C n="5.4">
            Support hours: 08:00–17:00 on business days, by WhatsApp or email. Awaitsi responds to a site-down report within 4
            business hours.
          </C>
          <C n="5.5">
            Minimum term and cancellation. Monthly plans have a 12-month minimum term. A request to cancel during the first 12
            months is handled by Awaitsi directly; where the law gives you the right to end the agreement early, Awaitsi may
            charge a reasonable cancellation fee. After 12 months, monthly plans continue month to month, and cancellation
            takes effect at the end of the first billing period that ends at least 30 days after you give notice. Yearly plans
            are paid in advance and end at the end of the paid year; they renew for another year unless you cancel before the
            renewal date.
          </C>
          <C n="5.6">Email hosting is not included unless the quote says so.</C>
          <C n="5.7">Awaitsi may change plan prices once a year with 60 days' written notice.</C>
          <C n="5.8">Plans and prices (rand, no VAT, Paystack fees included):</C>
          <div className="aw-table-wrap">
            <table className="aw-table">
              <thead>
                <tr>
                  <th scope="col">Plan</th>
                  <th scope="col" className="aw-num">
                    Monthly
                  </th>
                  <th scope="col" className="aw-num">
                    Yearly
                  </th>
                  <th scope="col">Access in the Awaitsi app</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.yearly === null ? `${p.name} (monthly option)` : p.name}</th>
                    <td className="aw-num">{rand(p.monthly)}</td>
                    <td className="aw-num">{p.yearly === null ? 'Not offered' : rand(p.yearly)}</td>
                    <td>{p.access}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>No plan limits the number of users. Extra work is charged under clause 2.5.</p>
          <C n="5.9">
            Awaitsi issues invoices from its accounting system and emails a payment receipt after every successful payment.
          </C>

          <h2 id="popia">6. Data protection (POPIA)</h2>
          <C n="6.1">
            For personal information in your website forms, CRM or AI tools, you are the responsible party and Awaitsi is the
            operator under the Protection of Personal Information Act 4 of 2013.
          </C>
          <C n="6.2">Awaitsi will:</C>
          <ul>
            <li>process that personal information only on your instructions and to deliver the services;</li>
            <li>
              keep it confidential and protect it with reasonable security measures, including access control, encryption in
              transit and backups;
            </li>
            <li>
              store it in South Africa (AWS Cape Town), and tell you before using any provider that stores it elsewhere;
            </li>
            <li>tell you without undue delay, and within 72 hours, if it suspects a security compromise;</li>
            <li>return or delete the data when the services end, at your choice.</li>
          </ul>
          <C n="6.3">
            You are responsible for having a lawful reason to collect the personal information, and for your own website
            privacy notice. Awaitsi can supply a template.
          </C>
          <C n="6.4">
            Awaitsi's own <Link to="/privacy">privacy policy</Link> explains how Awaitsi handles your contact and billing
            details.
          </C>

          <h2 id="general">7. Cancellation, refunds, liability and general terms</h2>
          <h3>Cancellation and refunds</h3>
          <C n="7.1">
            You may cancel a project in writing at any time. Awaitsi refunds the deposit less the value of work already done,
            invoiced at the rate in clause 2.5. Once go-live has happened, build fees are not refundable.
          </C>
          <C n="7.2">
            Plan fees already paid for the current period are not refunded, except where Awaitsi fails to provide the
            service.
          </C>
          <C n="7.3">Refunds are paid within 10 business days to the original payment method.</C>
          <h3>Liability</h3>
          <C n="7.4">
            Awaitsi is not liable for indirect or consequential loss, such as lost profit or lost data that you could have
            backed up.
          </C>
          <C n="7.5">
            Awaitsi's total liability under a project or plan is limited to the fees you paid for it in the 12 months before
            the claim.
          </C>
          <C n="7.6">
            Nothing in these terms limits rights you have under the Consumer Protection Act or other law that cannot be
            excluded.
          </C>
          <h3>General</h3>
          <C n="7.7">
            Neither party is liable for delays caused by events outside its reasonable control, such as load-shedding, network
            outages or provider failures.
          </C>
          <C n="7.8">
            South African law applies. The parties will first try to resolve a dispute in good faith within 20 business days
            before going to court.
          </C>
          <C n="7.9">Notices may be sent by email to the addresses in the quote.</C>
          <C n="7.10">
            Changes to these terms apply to new quotes; existing projects keep the terms they were signed under.
          </C>
        </div>
      </div>
    </section>
  );
}

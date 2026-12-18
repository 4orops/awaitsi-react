import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { AlertCircle } from 'lucide-react';
import { submitForm } from '../lib/api';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Record<string, string>;

function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`aw-field${error ? ' aw-field--error' : ''}`}>
      <label className="aw-label" htmlFor={id}>
        {label} {optional && <span className="aw-optional">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <span className="aw-hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="aw-error" id={`${id}-error`}>
          <AlertCircle aria-hidden="true" /> {error}
        </span>
      )}
    </div>
  );
}

function describedBy(id: string, errors: Errors, hint?: boolean) {
  if (errors[id]) return `${id}-error`;
  return hint ? `${id}-hint` : undefined;
}

function Consent({ id, error, children }: { id: string; error?: string; children: ReactNode }) {
  return (
    <div className="aw-field">
      <label className="aw-consent" htmlFor={id}>
        <input id={id} name={id} type="checkbox" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
        <span>{children}</span>
      </label>
      {error && (
        <span className="aw-error" id={`${id}-error`}>
          <AlertCircle aria-hidden="true" /> {error}
        </span>
      )}
    </div>
  );
}

function useSubmit() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  return { state, setState, message, setMessage };
}

function value(form: HTMLFormElement, name: string): string {
  const el = form.elements.namedItem(name) as HTMLInputElement | null;
  return el?.value.trim() ?? '';
}

function checked(form: HTMLFormElement, name: string): boolean {
  return (form.elements.namedItem(name) as HTMLInputElement | null)?.checked ?? false;
}

function focusFirstError(form: HTMLFormElement, errors: Errors) {
  const first = Object.keys(errors)[0];
  if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const s = useSubmit();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      topic: value(form, 'topic'),
      name: value(form, 'name'),
      email: value(form, 'email'),
      phone: value(form, 'phone'),
      message: value(form, 'message'),
      consent: checked(form, 'consent'),
    };
    const next: Errors = {};
    if (!data.name) next.name = 'Enter your name.';
    if (!EMAIL.test(data.email)) next.email = 'Enter an email address like name@company.co.za.';
    if (data.message.length < 10) next.message = 'Tell us a little more: at least 10 characters.';
    if (!data.consent) next.consent = 'Tick the box so we may use your details to reply.';
    setErrors(next);
    if (Object.keys(next).length) return focusFirstError(form, next);

    s.setState('sending');
    s.setMessage(null);
    const res = await submitForm('/api/contact', {
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      projectType: data.topic,
      message: data.message,
      consent: true,
    });
    if (res.ok) {
      s.setState('sent');
      form.reset();
    } else {
      s.setState('idle');
      s.setMessage(res.message);
    }
  }

  if (s.state === 'sent') {
    return (
      <div className="aw-form" role="status">
        <h2 className="aw-h3">Thank you. Your message is with us.</h2>
        <p className="aw-muted">We reply by email to the address you gave.</p>
      </div>
    );
  }

  return (
    <form className="aw-form" noValidate onSubmit={onSubmit} aria-label="Contact Awaitsi">
      <Field id="topic" label="What is it about?">
        <select className="aw-input" id="topic" name="topic" defaultValue="New project">
          <option>New project</option>
          <option>Business Cloud</option>
          <option>Pricing</option>
          <option>Partnership</option>
          <option>Something else</option>
        </select>
      </Field>
      <Field id="name" label="Full name" error={errors.name}>
        <input className="aw-input" id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describedBy('name', errors)} />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input className="aw-input" id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy('email', errors)} />
      </Field>
      <Field id="phone" label="Phone" optional>
        <input className="aw-input" id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea className="aw-input" id="message" name="message" aria-invalid={!!errors.message} aria-describedby={describedBy('message', errors)} />
      </Field>
      <Consent id="consent" error={errors.consent}>
        I agree that Awaitsi may use these details to reply to my enquiry, as set out in the{' '}
        <Link to="/privacy">privacy notice</Link>.
      </Consent>
      {s.message && (
        <p className="aw-alert aw-alert--error" role="alert">
          {s.message}
        </p>
      )}
      <div>
        <button className="aw-btn aw-btn--primary" type="submit" disabled={s.state === 'sending'}>
          {s.state === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}

export const EARLY_ACCESS = 'Business Cloud early access';

export function EarlyAccessForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState('');
  const s = useSubmit();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: value(form, 'name'),
      email: value(form, 'email'),
      company: value(form, 'company'),
      teamSize: value(form, 'teamSize'),
      interest: value(form, 'interest'),
      consent: checked(form, 'consent'),
      updates: checked(form, 'updates'),
    };
    const next: Errors = {};
    if (!data.name) next.name = 'Enter your name.';
    if (!EMAIL.test(data.email)) next.email = 'Enter an email address like name@company.co.za.';
    if (!data.company) next.company = 'Enter your company or organisation name.';
    if (!data.teamSize) next.teamSize = 'Choose your team size.';
    if (!data.consent) next.consent = 'Tick the box so we may tell you when Business Cloud opens.';
    setErrors(next);
    if (Object.keys(next).length) return focusFirstError(form, next);

    s.setState('sending');
    s.setMessage(null);
    const res = await submitForm('/api/quote', {
      projectType: EARLY_ACCESS,
      name: data.name,
      email: data.email,
      businessStage: `Team size: ${data.teamSize}`,
      description: [
        `Company: ${data.company}`,
        `Most interested in: ${data.interest || 'not given'}`,
        `Product updates: ${data.updates ? 'yes' : 'no'}`,
      ].join('\n'),
      // Its own field (quotes.product_updates, migration 004) so opt-ins can be listed reliably.
      productUpdates: data.updates,
      consent: true,
    });
    if (res.ok) {
      setSentTo(data.email);
      s.setState('sent');
    } else {
      s.setState('idle');
      s.setMessage(res.message);
    }
  }

  if (s.state === 'sent') {
    return (
      <div className="aw-form" role="status">
        <h2 className="aw-h3">You are on the list.</h2>
        <p className="aw-muted">We will email {sentTo} when Business Cloud opens.</p>
      </div>
    );
  }

  return (
    <form className="aw-form" noValidate onSubmit={onSubmit} aria-label="Join the early-access list">
      <Field id="name" label="Full name" error={errors.name}>
        <input className="aw-input" id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describedBy('name', errors)} />
      </Field>
      <Field id="email" label="Work email" error={errors.email}>
        <input className="aw-input" id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy('email', errors)} />
      </Field>
      <Field id="company" label="Company name" error={errors.company}>
        <input className="aw-input" id="company" name="company" autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={describedBy('company', errors)} />
      </Field>
      <Field id="teamSize" label="Team size" error={errors.teamSize}>
        <select className="aw-input" id="teamSize" name="teamSize" defaultValue="" aria-invalid={!!errors.teamSize} aria-describedby={describedBy('teamSize', errors)}>
          <option value="" disabled>
            Choose one
          </option>
          <option>Just me</option>
          <option>2 to 10</option>
          <option>11 to 50</option>
          <option>More than 50</option>
        </select>
      </Field>
      <Field id="interest" label="Most interested in" optional>
        <select className="aw-input" id="interest" name="interest" defaultValue="">
          <option value="">Choose one</option>
          <option>A website</option>
          <option>Customer records (CRM)</option>
          <option>Hosting and care</option>
          <option>AI services</option>
        </select>
      </Field>
      <Consent id="consent" error={errors.consent}>
        I agree that Awaitsi may use these details to tell me when Business Cloud opens, as set out in the{' '}
        <Link to="/privacy">privacy notice</Link>.
      </Consent>
      <label className="aw-consent" htmlFor="updates">
        <input id="updates" name="updates" type="checkbox" />
        <span>
          Also send me occasional product updates. <span className="aw-optional">(optional)</span>
        </span>
      </label>
      {s.message && (
        <p className="aw-alert aw-alert--error" role="alert">
          {s.message}
        </p>
      )}
      <div>
        <button className="aw-btn aw-btn--primary" type="submit" disabled={s.state === 'sending'}>
          {s.state === 'sending' ? 'Sending…' : 'Join early access'}
        </button>
      </div>
    </form>
  );
}

export const ASSESSMENT = 'Digital Maturity Assessment';

/**
 * Details step of the digital assessment. Same payload shape as the previous site,
 * so quote.mjs keeps routing it to the assessment_leads table.
 */
export function AssessmentForm({
  overall,
  breakdown,
  onDone,
}: {
  overall: number;
  breakdown: { digital: number; systems: number; data: number; ai: number };
  onDone: () => void;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const s = useSubmit();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: value(form, 'name'),
      email: value(form, 'email'),
      phone: value(form, 'phone'),
      consent: checked(form, 'consent'),
    };
    const next: Errors = {};
    if (!data.name) next.name = 'Enter your name.';
    if (!EMAIL.test(data.email)) next.email = 'Enter an email address like name@company.co.za.';
    if (!data.consent) next.consent = 'Tick the box so we may use your details to follow up.';
    setErrors(next);
    if (Object.keys(next).length) return focusFirstError(form, next);

    s.setState('sending');
    s.setMessage(null);
    const { digital, systems, data: dataScore, ai } = breakdown;
    const res = await submitForm('/api/quote', {
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      projectType: ASSESSMENT,
      businessStage: `Overall Readiness: ${overall}%`,
      budget: 'Assessment',
      description: `Readiness: ${overall}%. Breakdown: Digital=${digital}%, Systems=${systems}%, Data=${dataScore}%, AI=${ai}%`,
      consent: true,
    });
    if (res.ok) {
      s.setState('sent');
      onDone();
    } else {
      s.setState('idle');
      s.setMessage(res.message);
    }
  }

  return (
    <form className="aw-form" noValidate onSubmit={onSubmit} aria-label="Your details">
      <Field id="name" label="Full name" error={errors.name}>
        <input className="aw-input" id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describedBy('name', errors)} />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input className="aw-input" id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy('email', errors)} />
      </Field>
      <Field id="phone" label="Phone" optional>
        <input className="aw-input" id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} />
      </Field>
      <Consent id="consent" error={errors.consent}>
        I agree that Awaitsi may use these details and my answers to follow up on this assessment, as set out in the{' '}
        <Link to="/privacy">privacy notice</Link>.
      </Consent>
      {s.message && (
        <p className="aw-alert aw-alert--error" role="alert">
          {s.message}
        </p>
      )}
      <div>
        <button className="aw-btn aw-btn--primary" type="submit" disabled={s.state === 'sending'}>
          {s.state === 'sending' ? 'Sending…' : 'Show my score'}
        </button>
      </div>
    </form>
  );
}

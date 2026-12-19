import type { ReactNode } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Contact,
  Globe,
  Info,
  Layers,
  Receipt,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { statusLabel, type Status } from '../data/business-cloud';

const icons: Record<string, LucideIcon> = {
  users: Users,
  contact: Contact,
  receipt: Receipt,
  globe: Globe,
  briefcase: Briefcase,
  sparkles: Sparkles,
  layers: Layers,
  chart: BarChart3,
};

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const C = icons[name] ?? Info;
  return <C width={size} height={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`aw-status aw-status--${status}`}>{statusLabel[status]}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  level = 2,
  id,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  level?: 1 | 2;
  id?: string;
}) {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <header className="aw-section-heading">
      {eyebrow && <p className="aw-eyebrow">{eyebrow}</p>}
      <H id={id} className={level === 1 ? 'aw-h1' : 'aw-h2'}>
        {title}
      </H>
      {lead && <p className="aw-lead">{lead}</p>}
    </header>
  );
}

export function FeatureCard({
  icon,
  title,
  children,
  status,
  to,
  linkLabel,
}: {
  icon: string;
  title: string;
  children: ReactNode;
  status?: Status;
  to?: string;
  linkLabel?: string;
}) {
  return (
    <article className="aw-card">
      <div className="aw-card__top">
        <span className="aw-card__icon">
          <Icon name={icon} />
        </span>
        {status && <StatusBadge status={status} />}
      </div>
      <h3 className="aw-h3">{title}</h3>
      <p>{children}</p>
      {to && linkLabel && (
        <Link className="aw-card__link" to={to}>
          {linkLabel} <span aria-hidden="true">→</span>
        </Link>
      )}
    </article>
  );
}

export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="aw-notice" aria-label={title}>
      <Info aria-hidden="true" />
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </aside>
  );
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="aw-btn aw-btn--link" to={to}>
      {children} <ArrowRight aria-hidden="true" />
    </Link>
  );
}

/** The closing call to action used at the foot of most pages. */
export function CtaBand({
  title,
  text,
  primary = { to: '/business-cloud/early-access', label: 'Join early access' },
  secondary = { to: '/contact', label: 'Talk to us' },
}: {
  title: string;
  text: ReactNode;
  primary?: { to: string; label: string };
  secondary?: { to: string; label: string };
}) {
  return (
    <section className="aw-section aw-section--brand" aria-labelledby="cta-title">
      <div className="aw-container aw-split">
        <div>
          <h2 id="cta-title" className="aw-h2">
            {title}
          </h2>
          <p className="aw-lead">{text}</p>
        </div>
        <div className="aw-row" style={{ flex: '0 1 auto' }}>
          <Link className="aw-btn aw-btn--green" to={primary.to}>
            {primary.label}
          </Link>
          <Link className="aw-btn aw-btn--outline-light" to={secondary.to}>
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

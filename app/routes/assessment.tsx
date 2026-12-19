import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { AssessmentForm } from '../components/Forms';
import { SectionHeading } from '../components/ui';
import { pageMeta } from '../lib/meta';

export const meta = () =>
  pageMeta({
    title: 'Digital assessment | Awaitsi',
    description:
      'Four questions about your website, systems, data and automation. See your digital readiness score and a suggested next step.',
    path: '/assessment',
  });

type Area = 'digital' | 'systems' | 'data' | 'ai';
type Scores = Record<Area, number>;

/** Questions, answers and scores carried over unchanged from the previous assessment page. */
const questions: { area: Area; label: string; title: string; hint: string; options: { text: string; value: number }[] }[] = [
  {
    area: 'digital',
    label: 'Digital presence',
    title: 'How do customers interact with your business online?',
    hint: 'Select the option that best describes your current setup.',
    options: [
      { text: "We rely entirely on WhatsApp, social media, or word-of-mouth. We don't have a functional website.", value: 10 },
      { text: "We have a basic static website, but it doesn't generate leads or facilitate transactions.", value: 40 },
      { text: 'We have a good website with contact forms, but it is disconnected from our internal tools.', value: 70 },
      { text: 'We have a fully integrated portal/e-commerce system that drives automated customer workflows.', value: 100 },
    ],
  },
  {
    area: 'systems',
    label: 'Business systems',
    title: 'How do you manage daily operations and customer data?',
    hint: 'Think about your CRM, task management, and administrative workflows.',
    options: [
      { text: 'Paper, memory, and chaotic WhatsApp groups. Things get lost constantly.', value: 10 },
      { text: 'Heavy reliance on scattered spreadsheets and disconnected manual data entry.', value: 30 },
      { text: "We use standard tools (e.g., a basic CRM or project tool), but they don't talk to each other.", value: 60 },
      { text: 'We operate on a connected, automated ecosystem with a single source of truth.', value: 100 },
    ],
  },
  {
    area: 'data',
    label: 'Data and intelligence',
    title: 'How do you track KPIs and business performance?',
    hint: 'Consider your reporting and dashboard capabilities.',
    options: [
      { text: "We operate on gut feeling. We don't actively track operational data.", value: 10 },
      { text: 'We manually compile spreadsheet reports at the end of the month.', value: 40 },
      { text: 'We have basic reporting inside our software, but it takes work to analyze.', value: 70 },
      { text: 'We have live, automated Power BI dashboards giving us real-time executive oversight.', value: 100 },
    ],
  },
  {
    area: 'ai',
    label: 'AI and automation',
    title: 'Are you utilizing AI or automated workflows?',
    hint: 'Think about repetitive manual tasks in your business.',
    options: [
      { text: 'No. Everything requires manual human intervention.', value: 10 },
      { text: 'Employees occasionally use ChatGPT, but there is no systemic automation.', value: 30 },
      { text: 'We have some basic rules-based automation (e.g., Zapier email triggers).', value: 60 },
      { text: 'We actively use AI assistants, document intelligence, or advanced workflow automation.', value: 100 },
    ],
  },
];

const empty: Scores = { digital: 0, systems: 0, data: 0, ai: 0 };

function advice(s: Scores) {
  if (s.systems < 50)
    return {
      opportunity:
        'Your biggest opportunity is migrating away from spreadsheets and disconnected tools into a unified CRM and operational system.',
      next: 'Implement a central CRM to capture leads and digitize your operational workflows.',
      link: { to: '/business-cloud', label: 'See Business Cloud' },
    };
  if (s.data < 60)
    return {
      opportunity: 'Your biggest opportunity is connecting your operational data to Power BI dashboards for real-time visibility.',
      next: 'Execute a data maturity audit and deploy a centralized business intelligence dashboard.',
      link: { to: '/solutions/data-and-intelligence', label: 'See data and intelligence' },
    };
  if (s.ai < 50)
    return {
      opportunity:
        'Your foundation is solid. Your biggest opportunity is introducing AI automation to drastically reduce manual administration.',
      next: 'Audit your repetitive workflows and deploy an AI assistant or document intelligence tool.',
      link: { to: '/solutions/ai-and-automation', label: 'See AI and automation' },
    };
  return {
    opportunity: 'Your biggest opportunity is optimizing and scaling your existing digital ecosystem to capture more market share.',
    next: 'Schedule a strategic consultation to discuss advanced custom software capabilities.',
    link: { to: '/solutions', label: 'See our solutions' },
  };
}

export default function Assessment() {
  // step: -1 intro, 0..3 questions, 4 details, 5 results
  const [step, setStep] = useState(-1);
  const [scores, setScores] = useState<Scores>(empty);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step >= 0) heading.current?.focus();
  }, [step]);

  const overall = Math.round((scores.digital + scores.systems + scores.data + scores.ai) / 4);

  function answer(area: Area, value: number) {
    setScores((prev) => ({ ...prev, [area]: value }));
    setStep((n) => n + 1);
  }

  function restart() {
    setScores(empty);
    setStep(-1);
  }

  let body;
  if (step === -1) {
    body = (
      <>
        <SectionHeading
          level={1}
          eyebrow="Digital assessment"
          title="How digital is your business?"
          lead="Four questions about your website, systems, data and automation. At the end you see your score, your biggest gap and a suggested next step."
        />
        <p className="aw-muted aw-mt-6">It takes about two minutes.</p>
        <div className="aw-mt-8">
          <button type="button" className="aw-btn aw-btn--primary" onClick={() => setStep(0)}>
            Start the assessment
          </button>
        </div>
      </>
    );
  } else if (step < questions.length) {
    const q = questions[step];
    body = (
      <>
        <p className="aw-eyebrow">
          Question {step + 1} of {questions.length} · {q.label}
        </p>
        <div className="aw-progress" aria-hidden="true">
          <span style={{ width: `${(step / questions.length) * 100}%` }} />
        </div>
        <h1 className="aw-h2 aw-mt-8" tabIndex={-1} ref={heading} id="q-title">
          {q.title}
        </h1>
        <p className="aw-muted">{q.hint}</p>
        <div className="aw-options aw-mt-6" role="group" aria-labelledby="q-title">
          {q.options.map((o) => (
            <button key={o.text} type="button" className="aw-option" onClick={() => answer(q.area, o.value)}>
              {o.text}
            </button>
          ))}
        </div>
        {step > 0 && (
          <button type="button" className="aw-btn aw-btn--link aw-mt-6" onClick={() => setStep((n) => n - 1)}>
            ← Back
          </button>
        )}
      </>
    );
  } else if (step === questions.length) {
    body = (
      <>
        <p className="aw-eyebrow">Last step</p>
        <h1 className="aw-h2" tabIndex={-1} ref={heading}>
          Your score is ready
        </h1>
        <p className="aw-muted">Enter your details to see your score. We may follow up by email with suggestions.</p>
        <div className="aw-mt-6">
          <AssessmentForm overall={overall} breakdown={scores} onDone={() => setStep(questions.length + 1)} />
        </div>
      </>
    );
  } else {
    const a = advice(scores);
    body = (
      <>
        <p className="aw-eyebrow">Your result</p>
        <h1 className="aw-h2" tabIndex={-1} ref={heading}>
          Your digital readiness score
        </h1>
        <p className="aw-score">{overall}%</p>
        <ul className="aw-grid aw-mt-8" style={{ listStyle: 'none', padding: 0 }}>
          {questions.map((q) => (
            <li key={q.area} className="aw-card">
              <p className="aw-h3" style={{ margin: 0 }}>
                {scores[q.area]}%
              </p>
              <p className="aw-muted">{q.label}</p>
            </li>
          ))}
        </ul>
        <div className="aw-card aw-mt-8" style={{ padding: 32 }}>
          <h2 className="aw-h3">Your biggest opportunity</h2>
          <p>{a.opportunity}</p>
          <h2 className="aw-h3 aw-mt-6">Recommended next step</h2>
          <p>{a.next}</p>
          <div className="aw-row aw-mt-6">
            <Link className="aw-btn aw-btn--primary" to="/contact">
              Talk to us
            </Link>
            <Link className="aw-btn aw-btn--secondary" to={a.link.to}>
              {a.link.label}
            </Link>
            <button type="button" className="aw-btn aw-btn--link" onClick={() => window.print()}>
              Print or save as PDF
            </button>
          </div>
        </div>
        <button type="button" className="aw-btn aw-btn--link aw-mt-8" onClick={restart}>
          Start again
        </button>
      </>
    );
  }

  return (
    <section className="aw-hero">
      <div className="aw-container" style={{ maxWidth: 820 }}>
        {body}
      </div>
    </section>
  );
}

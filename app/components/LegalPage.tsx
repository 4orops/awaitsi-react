import type { ReactNode } from 'react';

export interface LegalSection {
  title: string;
  body: ReactNode;
  list?: string[];
  /** Further paragraphs after the list. */
  more?: ReactNode[];
}

/**
 * Layout for the privacy policy. The wording passed in is the existing legal
 * text, unchanged: do not edit it without the founder's (and later the attorney's) approval.
 */
export function LegalPage({
  title,
  updated,
  sections,
  contact,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
  contact: ReactNode;
}) {
  return (
    <section className="aw-section">
      <div className="aw-container" style={{ maxWidth: 820 }}>
        <p className="aw-eyebrow">Legal</p>
        <h1 className="aw-h1">{title}</h1>
        <p className="aw-muted">{updated}</p>
        <div className="aw-prose aw-mt-8">
          {sections.map((s, i) => (
            <div key={s.title}>
              <h2>
                {i + 1}. {s.title}
              </h2>
              <p>{s.body}</p>
              {s.list && (
                <ul>
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {s.more?.map((p, j) => <p key={j}>{p}</p>)}
            </div>
          ))}
          <h2>
            {sections.length + 1}. Contact Us
          </h2>
          {contact}
        </div>
      </div>
    </section>
  );
}

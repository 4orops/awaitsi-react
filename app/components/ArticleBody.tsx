import React from 'react';

/**
 * Renders the small Markdown subset used by Insights articles:
 *   ## Heading   → <h2> (with a stable id for in-page navigation)
 *   - item       → <ul><li>
 *   **bold**     → <strong>
 *   *italic*     → <em>
 *   blank-line separated text → <p>
 */

export type ArticleBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] };

export const slugifyHeading = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

export const parseArticle = (source: string): ArticleBlock[] =>
  source
    .trim()
    .split(/\n\s*\n/)
    .map((chunk): ArticleBlock => {
      const block = chunk.trim();
      if (block.startsWith('## ')) {
        const text = block.slice(3).trim();
        return { type: 'h2', id: slugifyHeading(text), text };
      }
      const lines = block.split('\n');
      if (lines.every((l) => l.startsWith('- '))) {
        return { type: 'ul', items: lines.map((l) => l.slice(2).trim()) };
      }
      return { type: 'p', text: lines.join(' ') };
    });

const renderInline = (text: string): React.ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });

const ArticleBody: React.FC<{ blocks: ArticleBlock[] }> = ({ blocks }) => (
  <div className="aw-prose">
    {blocks.map((block, i) => {
      if (block.type === 'h2') return <h2 key={i} id={block.id}>{block.text}</h2>;
      if (block.type === 'ul')
        return (
          <ul key={i}>
            {block.items.map((item, j) => <li key={j}>{renderInline(item)}</li>)}
          </ul>
        );
      return <p key={i}>{renderInline(block.text)}</p>;
    })}
  </div>
);

export default ArticleBody;

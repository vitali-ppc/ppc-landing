import type { Rich } from '../../lib/news';

const linkStyle: React.CSSProperties = { color: '#764ba2', textDecoration: 'underline' };

/** Renders a paragraph made of plain strings and links. Internal links stay in the tab. */
export default function NewsRich({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <span key={i}>{p}</span>
        ) : p.href.startsWith('/') ? (
          <a key={i} href={p.href} style={linkStyle}>
            {p.label}
          </a>
        ) : (
          <a key={i} href={p.href} style={linkStyle} target="_blank" rel="noopener noreferrer">
            {p.label}
          </a>
        ),
      )}
    </>
  );
}

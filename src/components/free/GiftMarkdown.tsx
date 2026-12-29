import type { ReactNode } from 'react';
import type { Block } from '../../lib/free';
import CopyButton from './CopyButton';

// Renders the parsed gift markdown (src/lib/free.ts). In checklists every "### check" with its
// Check / Where / Why it matters / Pass if / Source list becomes one card. Links to other sites open
// in a new tab. Long code lines and table cells wrap, so nothing is cut off on the right (owner 29.12.2026:
// the code and Settings table were clipped on desktop). The Copy button still copies the code unchanged.

const link: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline', overflowWrap: 'anywhere' };
const codeInline: React.CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: '0.9em', background: '#f1f5f9', padding: '1px 5px', borderRadius: '4px', overflowWrap: 'anywhere' };

const A = ({ href, children }: { href: string; children: ReactNode }) => {
  const ext = /^https?:\/\//.test(href) && !href.startsWith('https://www.kampaio.com');
  return (
    <a href={href} style={link} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
};

/** **bold**, `code`, [label](url) and bare https:// links (trailing punctuation stays outside). */
export function inline(text: string, key = 'i'): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>()|]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) out.push(<strong key={k} style={{ color: '#1e293b' }}>{inline(m[1], k)}</strong>);
    else if (m[2] !== undefined) out.push(<code key={k} style={codeInline}>{m[2]}</code>);
    else if (m[3] !== undefined) out.push(<A key={k} href={m[4]}>{inline(m[3], k)}</A>);
    else {
      let url = m[5];
      let tail = '';
      while (/[.,;:]$/.test(url)) { tail = url.slice(-1) + tail; url = url.slice(0, -1); }
      out.push(<A key={k} href={url}>{url}</A>);
      if (tail) out.push(tail);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const p: React.CSSProperties = { fontSize: '17px', color: '#334155', lineHeight: 1.7, margin: '0 0 16px' };
const li: React.CSSProperties = { fontSize: '16px', color: '#334155', lineHeight: 1.65, marginBottom: '8px' };

function one(b: Block, k: number, copyLabel?: string): ReactNode {
  switch (b.t) {
    case 'h1':
      return null;
    case 'h2':
      return (
        <h2 key={k} id={slugify(b.text)} style={{ fontSize: 'clamp(24px, 3vw, 30px)', fontWeight: 800, color: '#1e293b', lineHeight: 1.25, margin: '48px 0 20px', scrollMarginTop: '96px' }}>
          {inline(b.text, `h${k}`)}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={k} style={{ fontSize: '19px', fontWeight: 700, color: '#1e293b', lineHeight: 1.35, margin: '0 0 12px' }}>
          {inline(b.text, `h${k}`)}
        </h3>
      );
    case 'p':
      return <p key={k} style={p}>{inline(b.text, `p${k}`)}</p>;
    case 'hr':
      return <hr key={k} style={{ border: 0, borderTop: '1px solid #e5e7eb', margin: '32px 0' }} />;
    case 'ul':
    case 'ol': {
      const L = b.t;
      return (
        <L key={k} style={{ paddingLeft: '22px', margin: '0 0 16px' }}>
          {b.items.map((it, j) => <li key={j} style={li}>{inline(it, `l${k}-${j}`)}</li>)}
        </L>
      );
    }
    case 'code': {
      const isCode = b.lang === 'javascript' || b.lang === 'js';
      return (
        <div key={k} className="free-code" style={{ margin: '0 0 20px', border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden', background: '#0f172a' }}>
          <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#1e293b', color: '#cbd5e1', fontSize: '13px' }}>
            <span>{isCode ? 'JavaScript (Google Ads scripts)' : 'Prompt'}</span>
            <CopyButton text={b.text} label={copyLabel ?? 'Copy'} dark />
          </div>
          <pre style={{ margin: 0, padding: '16px', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', color: '#e2e8f0', fontSize: '13.5px', lineHeight: 1.6, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}>
            <code>{b.text}</code>
          </pre>
        </div>
      );
    }
    case 'table':
      return (
        <div key={k} style={{ overflowX: 'auto', margin: '0 0 20px' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '14px', lineHeight: 1.5 }}>
            <thead>
              <tr>{b.head.map((h, j) => <th key={j} style={{ textAlign: 'left', padding: '8px 10px', overflowWrap: 'anywhere', width: j === b.head.length - 1 && b.head.length > 2 ? '40%' : undefined, borderBottom: '2px solid #e2e8f0', color: '#1e293b' }}>{inline(h, `th${k}-${j}`)}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j}>{r.map((c, x) => <td key={x} style={{ padding: '8px 10px', overflowWrap: 'anywhere', borderBottom: '1px solid #f1f5f9', color: '#334155', verticalAlign: 'top' }}>{/^[A-Z0-9_]+$/.test(c) ? c.split('_').map((part, n, all) => <span key={n}>{part}{n < all.length - 1 ? <>_<wbr /></> : null}</span>) : inline(c, `td${k}-${j}-${x}`)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** Blocks in order; each h3 and what follows it (until the next heading or rule) is one card. */
export default function GiftMarkdown({ blocks, copyLabel }: { blocks: Block[]; copyLabel?: string }) {
  const out: ReactNode[] = [];
  for (let k = 0; k < blocks.length; k++) {
    const b = blocks[k];
    if (b.t === 'h3') {
      const inner: ReactNode[] = [one(b, k)];
      let j = k + 1;
      while (j < blocks.length && !['h2', 'h3', 'hr'].includes(blocks[j].t)) { inner.push(one(blocks[j], j, copyLabel)); j++; }
      out.push(
        <div key={`c${k}`} className="free-check" id={slugify(b.text)} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px 20px 6px', margin: '0 0 16px', background: '#fff', scrollMarginTop: '96px' }}>
          {inner}
        </div>
      );
      k = j - 1;
      continue;
    }
    out.push(one(b, k, copyLabel));
  }
  return <>{out}</>;
}

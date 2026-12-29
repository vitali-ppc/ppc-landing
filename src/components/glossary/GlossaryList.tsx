'use client';

import { useMemo, useState } from 'react';

// Glossary list with search and A to Z letters, like the Ahrefs SEO glossary (owner via Koka,
// 13.12.2026). Rendered on the server with every term, so the full list is in the HTML; the search
// box only filters it in the browser.
export type GlossaryListItem = { slug: string; term: string; full?: string; short: string };

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const letterOf = (t: GlossaryListItem) => t.term.charAt(0).toUpperCase();

export default function GlossaryList({ items }: { items: GlossaryListItem[] }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((t) => `${t.term} ${t.full ?? ''} ${t.short}`.toLowerCase().includes(s));
  }, [q, items]);
  const groups = LETTERS.map((l) => ({ l, terms: shown.filter((t) => letterOf(t) === l) })).filter((g) => g.terms.length);
  const has = new Set(items.map(letterOf));

  return (
    <div>
      <style>{`
        #glossary-letters a { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; font-size: 15px; font-weight: 600; }
        #glossary-letters a { color: #0A8294; background: #ECF5F6; text-decoration: none; }
        #glossary-letters a:hover { background: #d5ebee; }
        .glossary-term:hover .glossary-term-name { text-decoration: underline; }
        /* public/styles.css makes every input placeholder white (old chat style), which hid this hint. Same grey as the /blog search. */
        #glossary-search::placeholder { color: #8A96A6 !important; opacity: 1; }
      `}</style>
      <label htmlFor="glossary-search" style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>
        Search the glossary
      </label>
      <input
        id="glossary-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="For example: Quality Score, Smart Bidding"
        autoComplete="off"
        style={{ width: '100%', maxWidth: '520px', boxSizing: 'border-box', padding: '12px 16px', fontSize: '17px', border: '1px solid #cbd5e1', borderRadius: '10px', outline: 'none', fontFamily: 'inherit', margin: '0 0 20px' }}
      />
      <nav id="glossary-letters" aria-label="Glossary letters" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '0 0 32px' }}>
        {/* Only letters that have terms, like every leader checked 29.12.2026 (Ahrefs, Rank Math, adriaan-dekker.nl, AdNabu, WebFX). */}
        {LETTERS.filter((l) => has.has(l)).map((l) => <a key={l} href={`#letter-${l}`}>{l}</a>)}
      </nav>

      {groups.length === 0 && (
        <p style={{ fontSize: '17px', color: '#64748b' }} aria-live="polite">
          No term matches &quot;{q}&quot;.
        </p>
      )}
      {groups.map((g) => (
        <div key={g.l} id={`letter-${g.l}`} style={{ scrollMarginTop: '96px', margin: '0 0 28px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0A8294', margin: '0 0 8px', borderBottom: '1px solid #e5e7eb', paddingBottom: '6px' }}>{g.l}</h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {g.terms.map((t) => (
              <li key={t.slug} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <a className="glossary-term" href={`/glossary/${t.slug}`} style={{ display: 'block', padding: '14px 0', textDecoration: 'none' }}>
                  <span className="glossary-term-name" style={{ display: 'block', fontSize: '19px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>
                    {t.term}
                    {t.full && <span style={{ fontWeight: 500, color: '#64748b' }}> ({t.full})</span>}
                  </span>
                  <span style={{ display: 'block', fontSize: '16px', color: '#475569', lineHeight: 1.6 }}>{t.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

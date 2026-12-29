'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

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
  const groups = useMemo(() => LETTERS.map((l) => ({ l, terms: shown.filter((t) => letterOf(t) === l) })).filter((g) => g.terms.length), [shown]);
  const has = new Set(items.map(letterOf));
  // Letter of the section under the sticky bar is highlighted, like Ahrefs (owner, 29.12.2026). Updates on scroll and on click.
  const [active, setActive] = useState('');
  // After a click the page glides to the letter; hold the clicked letter until the scrolling stops.
  const lock = useRef<{ l: string; t: number } | null>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const bar = document.getElementById('glossary-letters');
      if (!bar) return;
      const line = bar.getBoundingClientRect().bottom + 20;
      let cur = '';
      for (const g of groups) {
        const el = document.getElementById(`letter-${g.l}`);
        if (el && el.getBoundingClientRect().top <= line) cur = g.l;
      }
      // The last letters cannot reach the bar at the very end of the page.
      if (groups.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = groups[groups.length - 1].l;
      if (lock.current) {
        if (cur === lock.current.l) lock.current = null;
        else cur = lock.current.l;
      }
      setActive(cur);
      // On narrow screens the bar scrolls sideways: keep the active letter in view without moving the page.
      const a = cur ? bar.querySelector<HTMLAnchorElement>(`a[href="#letter-${cur}"]`) : null;
      if (a && (a.offsetLeft < bar.scrollLeft || a.offsetLeft + a.offsetWidth > bar.scrollLeft + bar.clientWidth)) {
        bar.scrollLeft = a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2;
      }
    };
    // A pause of 300 ms means the glide is over: the next scroll is the reader's own.
    const onScroll = () => { const now = Date.now(); if (lock.current) { if (now - lock.current.t > 300) lock.current = null; else lock.current.t = now; } if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [groups]);

  return (
    <div>
      <style>{`
        /* Letter bar stays under the fixed site header while scrolling (as on Ahrefs, adriaan-dekker.nl, WebFX). One row, scrolls sideways on narrow screens. */
        #glossary-letters { position: sticky; top: 95px; z-index: 50; background: #fff; padding: 10px 0; border-bottom: 1px solid #e5e7eb; overflow-x: auto; scrollbar-width: none; }
        /* Site CSS sets overflow-x: hidden on html and body, which makes body a scroll container and kills position: sticky. clip cuts sideways overflow the same way without that. Only on this page. */
        html, body { overflow-x: clip !important; }
        #glossary-letters::-webkit-scrollbar { display: none; }
        #glossary-letters a { flex: 0 0 auto; }
        /* Header height measured 29.12.2026: 95px from 1024px up, 77px from 769 to 1023, 65px up to 768. */
        @media (max-width: 1023px) { #glossary-letters { top: 77px; } }
        @media (max-width: 768px) { #glossary-letters { top: 65px; } }
        #glossary-letters a { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; font-size: 15px; font-weight: 600; }
        #glossary-letters a { color: #0A8294; background: #ECF5F6; text-decoration: none; }
        #glossary-letters a:hover { background: #d5ebee; }
        #glossary-letters a.active { background: #0A8294; color: #fff; }
        /* Term names in the link colour, like Ahrefs and Rank Math, so it is clear they open a page (owner's yes 29.12.2026). */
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
      <nav id="glossary-letters" aria-label="Glossary letters" style={{ display: 'flex', flexWrap: 'nowrap', gap: '6px', margin: '0 0 32px' }}>
        {/* Only letters that have terms, like every leader checked 29.12.2026 (Ahrefs, Rank Math, adriaan-dekker.nl, AdNabu, WebFX). */}
        {LETTERS.filter((l) => has.has(l)).map((l) => <a key={l} href={`#letter-${l}`} onClick={() => { lock.current = { l, t: Date.now() }; setActive(l); }} className={l === active ? 'active' : undefined} aria-current={l === active ? 'true' : undefined}>{l}</a>)}
      </nav>

      {groups.length === 0 && (
        <p style={{ fontSize: '17px', color: '#64748b' }} aria-live="polite">
          No term matches &quot;{q}&quot;.
        </p>
      )}
      {groups.map((g) => (
        <div key={g.l} id={`letter-${g.l}`} style={{ scrollMarginTop: '160px', margin: '0 0 28px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0A8294', margin: '0 0 8px', borderBottom: '1px solid #e5e7eb', paddingBottom: '6px' }}>{g.l}</h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {g.terms.map((t) => (
              <li key={t.slug} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <a className="glossary-term" href={`/glossary/${t.slug}`} style={{ display: 'block', padding: '14px 0', textDecoration: 'none' }}>
                  <span className="glossary-term-name" style={{ display: 'block', fontSize: '19px', fontWeight: 700, color: '#0A8294', marginBottom: '4px' }}>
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

'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// 10.12.2026 (owner: "красивий бутерброд", one look on every page, the homepage too).
// One phone menu for the whole site: a full-height panel from the right with the
// logo and a close button on top, big tap rows for the pages, the industries as a
// sub-list, and Start free / Sign in pinned to the bottom. The burger button is
// rendered where this component sits in the header; `showBelow` says up to which
// window width it is shown (the desktop menu is hidden at the same width).

type Item = { href: string; label: string };

const INDUSTRIES: Item[] = [
  { href: '/ads/dentist', label: 'Dentist' },
  { href: '/ads/real-estate', label: 'Real Estate' },
  { href: '/ads/saas', label: 'SaaS' },
  { href: '/ads/lawyer', label: 'Lawyer' },
];

const DASHBOARD = 'https://dashboard.kampaio.com/';

const css = (bp: number) => `
.kpm-burger{ display:none; align-items:center; justify-content:center; width:44px; height:44px; margin-left:4px;
  border:1px solid #DCE3ED; border-radius:10px; background:#FFFFFF; color:#0D1320; cursor:pointer; flex:none; padding:0; }
.kpm-burger:hover{ border-color:#0A7C8C; color:#0A7C8C; }
@media (max-width:${bp}px){ .kpm-burger{ display:inline-flex; } }
.kpm-overlay{ position:fixed; inset:0; background:rgba(13,19,32,.38); opacity:0; visibility:hidden;
  transition:opacity .2s ease, visibility .2s; z-index:1000; }
.kpm-panel{ position:fixed; top:0; right:0; bottom:0; width:min(86vw,360px); background:#FFFFFF;
  box-shadow:-24px 0 60px -30px rgba(13,19,32,.35); transform:translateX(100%); visibility:hidden;
  transition:transform .25s ease, visibility .25s; z-index:1001; display:flex; flex-direction:column;
  font-family:inherit; }
.kpm-open .kpm-overlay{ opacity:1; visibility:visible; }
.kpm-open .kpm-panel{ transform:none; visibility:visible; }
.kpm-top{ display:flex; align-items:center; justify-content:space-between; padding:14px 16px 14px 20px;
  border-bottom:1px solid #E7ECF3; }
.kpm-logo{ display:flex; align-items:center; gap:9px; font-weight:700; font-size:17px; letter-spacing:-.01em;
  color:#0D1320; text-decoration:none; }
.kpm-dot{ width:10px; height:10px; border-radius:99px; background:#0A7C8C; box-shadow:0 0 12px #0A7C8C; flex:none; }
.kpm-close{ width:44px; height:44px; display:inline-flex; align-items:center; justify-content:center;
  border:1px solid #DCE3ED; border-radius:10px; background:#FFFFFF; color:#0D1320; cursor:pointer; padding:0; }
.kpm-close:hover{ border-color:#0A7C8C; color:#0A7C8C; }
.kpm-body{ flex:1 1 auto; overflow-y:auto; padding:8px 20px 16px; }
.kpm-link{ display:flex; align-items:center; justify-content:space-between; min-height:52px;
  font-size:18px; font-weight:600; color:#0D1320; text-decoration:none; border-bottom:1px solid #EEF2F8; }
.kpm-link:hover, .kpm-link.is-active{ color:#0A7C8C; }
.kpm-link svg{ color:#9AA6B5; }
.kpm-group{ padding:6px 0 10px; border-bottom:1px solid #EEF2F8; }
.kpm-group .kpm-link{ border-bottom:none; }
.kpm-sub{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:2px; }
.kpm-sub a{ display:flex; align-items:center; min-height:44px; padding:0 12px; border:1px solid #E7ECF3;
  border-radius:10px; font-size:15px; font-weight:500; color:#37445A; text-decoration:none; background:#F6F8FB; }
.kpm-sub a:hover, .kpm-sub a.is-active{ border-color:#0A7C8C; color:#0A7C8C; background:#ECF5F6; }
.kpm-foot{ padding:16px 20px 22px; border-top:1px solid #E7ECF3; display:flex; flex-direction:column; gap:10px; }
.kpm-btn{ display:flex; align-items:center; justify-content:center; min-height:50px; border-radius:12px;
  font-size:16px; font-weight:700; text-decoration:none; }
.kpm-btn-primary{ background:linear-gradient(135deg,#0A7C8C,#0A8294); color:#FFFFFF !important; }
.kpm-btn-ghost{ border:1px solid #DCE3ED; color:#0D1320; background:#FFFFFF; }
.kpm-note{ text-align:center; font-size:12.5px; color:#5B6979; margin-top:2px; }
@media (prefers-reduced-motion:reduce){ .kpm-overlay, .kpm-panel{ transition:none; } }
`;

export default function MobileMenu({
  links,
  industries = false,
  showBelow = 1023,
}: {
  links: Item[];
  industries?: boolean;
  showBelow?: number;
}) {
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setPath(window.location.pathname);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const onResize = () => {
      if (window.innerWidth > showBelow) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, showBelow]);

  const active = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'));
  const close = () => setOpen(false);
  const chevron = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css(showBelow) }} />
      <button
        type="button"
        className="kpm-burger"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="kpm-panel"
        onClick={() => setOpen(true)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>
      {/* The panel is portalled to <body>: the headers use backdrop-filter, which turns
          them into the containing block for position:fixed, so a panel rendered inside
          the header was cut off at the header's height. */}
      {mounted && createPortal(
      <div className={open ? 'kpm-open' : ''}>
        <div className="kpm-overlay" onClick={close} aria-hidden="true" />
        <nav id="kpm-panel" className="kpm-panel" aria-label="Menu" aria-hidden={!open}>
          <div className="kpm-top">
            <a href="/" className="kpm-logo" onClick={close} tabIndex={open ? 0 : -1}>
              <span className="kpm-dot" aria-hidden="true" />
              kampaio
            </a>
            <button type="button" className="kpm-close" aria-label="Close menu" onClick={close} tabIndex={open ? 0 : -1}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="kpm-body">
            {industries && (
              <div className="kpm-group">
                <a href="/ads" className={`kpm-link${path === '/ads' ? ' is-active' : ''}`} onClick={close} tabIndex={open ? 0 : -1}>
                  Industries {chevron}
                </a>
                <div className="kpm-sub">
                  {INDUSTRIES.map((i) => (
                    <a key={i.href} href={i.href} className={active(i.href) ? 'is-active' : ''} onClick={close} tabIndex={open ? 0 : -1}>
                      {i.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {links.map((l) => (
              <a key={l.href} href={l.href} className={`kpm-link${active(l.href) ? ' is-active' : ''}`} onClick={close} tabIndex={open ? 0 : -1}>
                {l.label} {chevron}
              </a>
            ))}
          </div>
          <div className="kpm-foot">
            <a href={DASHBOARD} className="kpm-btn kpm-btn-primary" tabIndex={open ? 0 : -1}>Start free</a>
            <a href={DASHBOARD} className="kpm-btn kpm-btn-ghost" tabIndex={open ? 0 : -1}>Sign in</a>
            <div className="kpm-note">Free during early access · No card</div>
          </div>
        </nav>
      </div>,
      document.body)}
    </>
  );
}

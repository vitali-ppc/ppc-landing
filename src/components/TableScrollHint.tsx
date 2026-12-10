'use client';

import { useEffect } from 'react';

// 10.12.2026 (owner: "шоб все було четко" on phones). Wide tables scroll sideways inside
// their own box on phones on purpose (crushing them to one-letter columns was worse), but
// the cut-off text at the screen edge read as a broken layout. This marks every table box
// that really scrolls with `kp-scrollx`; styles.css then shows a "Swipe to see all
// columns" line above it and a shadow at the edge that still has more content.
// Only adds a class and a data attribute: no DOM nodes are moved or inserted.

function mark() {
  const seen = new Set<Element>();
  document.querySelectorAll('main table, article table, section table').forEach((table) => {
    // the scrolling box is the table itself or one of its close ancestors: the first one
    // that is set to scroll sideways AND is actually wider inside than it is on screen
    let found: HTMLElement | null = null;
    let box: HTMLElement | null = table as HTMLElement;
    for (let i = 0; i < 4 && box && box !== document.body; i++, box = box.parentElement) {
      const ox = getComputedStyle(box).overflowX;
      if (ox !== 'auto' && ox !== 'scroll') continue;
      if (box.classList.contains('kp-scrollx')) box.classList.remove('kp-scrollx');
      if (!found && box.scrollWidth > box.clientWidth + 4) found = box;
    }
    if (!found || seen.has(found)) return;
    seen.add(found);
    found.classList.add('kp-scrollx');
  });
}

export default function TableScrollHint() {
  useEffect(() => {
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(mark);
    };
    schedule();
    // Fonts, late images and parts of the page that React renders again after the first
    // pass can change widths or replace the table boxes (dropping the class), so mark
    // again on those too. Only child-list changes are watched, so our own class edits
    // never trigger it.
    const timers = [600, 1500, 3500].map((ms) => window.setTimeout(schedule, ms));
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
    };
  }, []);
  return null;
}

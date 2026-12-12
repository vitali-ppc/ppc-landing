'use client';

import { useState } from 'react';

// "Copy link" and "Share on LinkedIn" under the In short block on news pages (Koka, step 6,
// 12.12.2026). Outline buttons in the same look as "Follow on LinkedIn" in the byline.
const btn: React.CSSProperties = {
  display: 'inline-block',
  padding: '3px 12px',
  border: '1px solid #0A8294',
  borderRadius: '999px',
  background: 'transparent',
  color: '#0A8294',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '22px',
  textDecoration: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  whiteSpace: 'nowrap',
};

export default function ShareButtons({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Older browsers or a blocked clipboard: fall back to a hidden textarea.
      const t = document.createElement('textarea');
      t.value = url;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand('copy');
      } finally {
        t.remove();
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="share" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', margin: '0 0 32px' }}>
      <button type="button" onClick={copy} style={btn} aria-live="polite">
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        style={btn}
      >
        Share on LinkedIn
      </a>
    </div>
  );
}

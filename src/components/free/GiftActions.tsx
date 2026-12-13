'use client';
import { useState } from 'react';
import { copyText } from './CopyButton';

// Copy / Download .md / Print buttons on a gift page (task, point 3). Print opens the collapsed
// verification log first, so the PDF has the whole gift; header, footer and buttons are hidden by
// the page's print styles.
const btn: React.CSSProperties = {
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '15px',
  fontWeight: 600,
  padding: '10px 16px',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  background: '#fff',
  color: '#1e293b',
  textDecoration: 'none',
};

export default function GiftActions({ copy, copyLabel, markdown, filename }: { copy: string; copyLabel: string; markdown: string; filename: string }) {
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  return (
    <div id="gift-actions" className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', margin: '0 0 8px' }}>
      <button
        type="button"
        id="gift-copy"
        style={{ ...btn, background: '#0A8294', borderColor: '#0A8294', color: '#fff' }}
        onClick={async () => {
          setCopied((await copyText(copy)) ? 'ok' : 'fail');
          setTimeout(() => setCopied('idle'), 2000);
        }}
      >
        {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed, select the text' : copyLabel}
      </button>
      <button
        type="button"
        id="gift-download"
        style={btn}
        onClick={() => {
          const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }}
      >
        Download .md
      </button>
      <button
        type="button"
        id="gift-print"
        style={btn}
        onClick={() => {
          document.querySelectorAll('details').forEach((d) => d.setAttribute('open', ''));
          window.print();
        }}
      >
        Print / Save as PDF
      </button>
    </div>
  );
}

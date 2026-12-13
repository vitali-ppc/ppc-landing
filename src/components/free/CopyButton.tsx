'use client';
import { useState } from 'react';

/** Copies `text` to the clipboard; falls back to a hidden textarea where the Clipboard API is blocked. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function CopyButton({ text, label, dark = false }: { text: string; label: string; dark?: boolean }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  return (
    <button
      type="button"
      data-copy-button
      onClick={async () => {
        setState((await copyText(text)) ? 'ok' : 'fail');
        setTimeout(() => setState('idle'), 2000);
      }}
      style={{
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 600,
        padding: '5px 12px',
        borderRadius: '6px',
        border: dark ? '1px solid #475569' : '1px solid #cbd5e1',
        background: dark ? '#334155' : '#fff',
        color: dark ? '#f1f5f9' : '#1e293b',
      }}
    >
      {state === 'ok' ? 'Copied' : state === 'fail' ? 'Select and copy' : label}
    </button>
  );
}

'use client';

import { useState } from 'react';

// Email form for a free-for-launch Pro script (owner 01.01.2027): the visitor leaves an email and gets
// the script by email through /api/pro-request. The hidden "website" field is a trap for bots.

const btn = {
  background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', color: 'white', padding: '13px 24px', borderRadius: '10px',
  fontSize: '17px', fontWeight: 600, border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(10, 124, 140, 0.3)', whiteSpace: 'nowrap',
} as const;

export default function ProRequestForm({ slug }: { slug: string }) {
  const [email, setEmail] = useState('');
  const [trap, setTrap] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      const r = await fetch('/api/pro-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, email, website: trap }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong. Try again.');
      setState('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.');
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <p role="status" style={{ margin: 0, fontSize: '17px', color: '#075E6A', fontWeight: 600 }}>
        Sent. Check {email} in a minute (and the spam folder if it is not there).
      </p>
    );
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      <input
        type="email"
        required
        placeholder="you@company.com"
        aria-label="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ flex: '1 1 240px', padding: '13px 14px', fontSize: '17px', border: '1px solid #94c9d1', borderRadius: '10px', background: 'white' }}
      />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }} />
      <button type="submit" disabled={state === 'sending'} style={{ ...btn, opacity: state === 'sending' ? 0.7 : 1 }}>
        {state === 'sending' ? 'Sending…' : 'Email me the script'}
      </button>
      {state === 'error' && <p role="alert" style={{ flexBasis: '100%', margin: '4px 0 0', fontSize: '15px', color: '#b91c1c' }}>{error}</p>}
    </form>
  );
}

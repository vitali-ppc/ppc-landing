import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createDecipheriv } from 'node:crypto';
import { PRO_SCRIPTS, PRO_URL, PRO_CONTACT } from '../../../lib/paid';

// Free-for-launch Pro scripts (owner 01.01.2027): emails the script to the visitor and tells the author
// who asked. Only scripts marked freeLaunch in lib/paid.ts are sent.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// The repo is public: the code ships encrypted (scripts/encrypt-pro-code.mjs) and is decrypted with
// PRO_CODE_KEY. Without the key (local dev) the plain file is read if it is there.
async function loadCode(slug: string): Promise<string> {
  const dir = path.join(process.cwd(), 'src', 'content', 'paid');
  const hex = process.env.PRO_CODE_KEY?.trim();
  if (hex) {
    const b = Buffer.from(await readFile(path.join(dir, 'enc', `${slug}.js.enc`), 'utf8'), 'base64');
    const d = createDecipheriv('aes-256-gcm', Buffer.from(hex, 'hex'), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
  }
  return readFile(path.join(dir, `${slug}.js`), 'utf8');
}

export async function POST(req: NextRequest) {
  let body: { slug?: string; email?: string; website?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Bad request.' }, { status: 400 });
  }
  const email = (body.email || '').trim().toLowerCase();
  const p = PRO_SCRIPTS.find((x) => x.slug === body.slug && x.freeLaunch);
  if (!p) return NextResponse.json({ error: 'This script is not available by email.' }, { status: 404 });
  if (!EMAIL.test(email) || email.length > 200) return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 });
  if (body.website) return NextResponse.json({ ok: true }); // bot trap: pretend it worked

  if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: 'Email is not set up yet. Write to ' + PRO_CONTACT + '.' }, { status: 503 });
  const resend = new Resend(process.env.RESEND_API_KEY);

  let code: string;
  try {
    code = await loadCode(p.slug);
  } catch {
    return NextResponse.json({ error: 'The script is not available right now. Write to ' + PRO_CONTACT + '.' }, { status: 503 });
  }

  const page = `${PRO_URL}/${p.slug}`;
  const sent = await resend.emails.send({
    from: 'Vitalii from Kampaio <noreply@kampaio.com>',
    to: [email],
    replyTo: PRO_CONTACT,
    subject: `${p.name}: your Google Ads script`,
    text: [
      `Hi,`,
      ``,
      `Here is ${p.name}. The script is attached: ${p.slug}.js`,
      ``,
      `How to install it, step by step: ${page}#install`,
      ``,
      `It is free for the launch. If something does not work, reply to this email.`,
      ``,
      `Vitalii`,
      `Kampaio`,
    ].join('\n'),
    attachments: [{ filename: `${p.slug}.js`, content: Buffer.from(code, 'utf8') }],
  });
  if (sent.error) return NextResponse.json({ error: 'Could not send the email. Try again or write to ' + PRO_CONTACT + '.' }, { status: 502 });

  // Tell the author who asked. A failure here does not fail the visitor's request.
  await resend.emails.send({
    from: 'Kampaio <noreply@kampaio.com>',
    to: [PRO_CONTACT],
    replyTo: email,
    subject: `Pro script request: ${p.name}`,
    text: `${email} asked for ${p.name} (${page}). The script was sent.`,
  }).catch(() => null);

  return NextResponse.json({ ok: true });
}

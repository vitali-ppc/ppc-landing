// Encrypts Pro script code for the free-for-launch email form (owner 01.01.2027).
// The repo is public, so src/content/paid/<slug>.js is never committed; this writes
// src/content/paid/enc/<slug>.js.enc (AES-256-GCM: iv 12 | tag 16 | ciphertext, base64), which is.
// /api/pro-request decrypts it with PRO_CODE_KEY (Vercel env). Key: env PRO_CODE_KEY or
// ~/.config/kampaio/pro-code-key (64 hex chars). Usage: node scripts/encrypt-pro-code.mjs <slug> [...]
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const hex = (process.env.PRO_CODE_KEY || readFileSync(path.join(homedir(), '.config/kampaio/pro-code-key'), 'utf8')).trim();
if (!/^[0-9a-f]{64}$/i.test(hex)) throw new Error('PRO_CODE_KEY must be 64 hex chars');
const key = Buffer.from(hex, 'hex');
const dir = path.join(process.cwd(), 'src/content/paid');
mkdirSync(path.join(dir, 'enc'), { recursive: true });
const slugs = process.argv.slice(2);
if (!slugs.length) throw new Error('usage: node scripts/encrypt-pro-code.mjs <slug> [...]');
for (const slug of slugs) {
  const plain = readFileSync(path.join(dir, `${slug}.js`));
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([c.update(plain), c.final()]);
  const out = Buffer.concat([iv, c.getAuthTag(), enc]).toString('base64');
  writeFileSync(path.join(dir, 'enc', `${slug}.js.enc`), out);
  // round-trip check before reporting
  const b = Buffer.from(out, 'base64');
  const d = createDecipheriv('aes-256-gcm', key, b.subarray(0, 12));
  d.setAuthTag(b.subarray(12, 28));
  const back = Buffer.concat([d.update(b.subarray(28)), d.final()]);
  if (!back.equals(plain)) throw new Error(`${slug}: round-trip mismatch`);
  console.log(`${slug}: ${plain.length} bytes -> enc/${slug}.js.enc, round-trip OK`);
}

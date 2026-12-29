// Free Google Ads checklists, scripts and prompts at kampaio.com/free (owner "давай" 13.12.2026,
// via chat «Подарки», brief Кока/adriaan-dekker/BRIEF-podarki-sait-1312.md, task
// Кока/adriaan-dekker/подарки/ZADANIE-chat-saita-1312.md). The texts in src/content/free/ are copied
// word for word from Koka's checked files and must not be edited here: a fix goes to chat «Подарки».
// Everything is open, no email asked. This file lists the gifts, reads their markdown at build time
// and parses it into blocks for the page.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { GIFTS, FREE_URL, type GiftDef } from './free-list';

export * from './free-list';

// ---------- Markdown: the small subset the gift files use ----------

export type Block =
  | { t: 'h1' | 'h2' | 'h3' | 'p'; text: string }
  | { t: 'hr' }
  | { t: 'code'; lang: string; text: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] };

const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

export function parseMarkdown(md: string): Block[] {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) body.push(lines[i++]);
      i++;
      out.push({ t: 'code', lang: fence[1], text: body.join('\n') });
      continue;
    }
    const h = line.match(/^(#{1,3}) (.*)$/);
    if (h) { out.push({ t: (['h1', 'h2', 'h3'] as const)[h[1].length - 1], text: h[2].trim() }); i++; continue; }
    if (/^-{3,}\s*$/.test(line)) { out.push({ t: 'hr' }); i++; continue; }
    if (/^\s*\|/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        if (!/^\s*\|[\s:|-]+\|\s*$/.test(lines[i])) rows.push(cells(lines[i]));
        i++;
      }
      out.push({ t: 'table', head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    const bullet = /^- /;
    const num = /^\d+\. /;
    if (bullet.test(line) || num.test(line)) {
      const re = bullet.test(line) ? bullet : num;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i])) items.push(lines[i++].replace(re, '').trim());
      out.push({ t: re === bullet ? 'ul' : 'ol', items });
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |```|-{3,}\s*$|\s*\||- |\d+\. )/.test(lines[i])) para.push(lines[i++].trim());
    out.push({ t: 'p', text: para.join(' ') });
  }
  return out;
}

// ---------- Gifts ----------

// Line in a script's markdown that the code replaces, e.g. "See `budget-pacing.js` (the page shows it with a Copy button)."
const SCRIPT_PLACEHOLDER = /See `[\w.-]+\.js` \(the page shows it with a Copy button\)\./;

const read = (file: string) => readFileSync(path.join(process.cwd(), 'src', 'content', 'free', file), 'utf8');

export type Gift = GiftDef & {
  url: string;
  /** H1 of the source file, word for word. */
  title: string;
  /** Whole gift as markdown (for the script: with the code in place), for Download .md and Copy. */
  markdown: string;
  /** What the Copy button copies: the whole checklist, the script code or the prompt. */
  copyText: string;
  /** Blocks before the first section (shown in the first screen). */
  intro: Block[];
  /** The gift itself, without the verification log. */
  body: Block[];
  /** "Verification log" section, collapsed on the page. */
  log: Block[];
  logTitle: string;
  checks: number;
  sections: number;
  minutes: number;
  /** Short figures for cards and the first screen. */
  stats: string[];
};

function build(d: GiftDef): Gift {
  let markdown = read(d.file);
  let code = '';
  if (d.kind === 'Script') {
    if (!d.code) throw new Error(`free gift ${d.slug}: a Script needs a code file`);
    code = read(d.code).replace(/\n+$/, '');
    if (!SCRIPT_PLACEHOLDER.test(markdown)) throw new Error(`free gift ${d.slug}: no code placeholder in ${d.file}`);
    markdown = markdown.replace(SCRIPT_PLACEHOLDER, () => '```javascript\n' + code + '\n```');
  }
  const blocks = parseMarkdown(markdown);
  const title = (blocks.find((b) => b.t === 'h1') as { text: string } | undefined)?.text ?? d.name;
  const rest = blocks.filter((b) => b.t !== 'h1');
  const firstH2 = rest.findIndex((b) => b.t === 'h2');
  const intro = rest.slice(0, firstH2 === -1 ? rest.length : firstH2).filter((b) => b.t !== 'hr');
  const after = firstH2 === -1 ? [] : rest.slice(firstH2);
  const logAt = after.findIndex((b) => b.t === 'h2' && /^Verification log/i.test(b.text));
  const body = (logAt === -1 ? after : after.slice(0, logAt)).filter((b, k, a) => !(b.t === 'hr' && k === a.length - 1));
  const log = logAt === -1 ? [] : after.slice(logAt + 1);
  const logTitle = logAt === -1 ? '' : (after[logAt] as { text: string }).text;
  const checks = body.filter((b) => b.t === 'h3').length;
  let sections = 0;
  body.forEach((b, k) => {
    if (b.t !== 'h2') return;
    const next = body.slice(k + 1).findIndex((x) => x.t === 'h2');
    if (body.slice(k + 1, next === -1 ? undefined : k + 1 + next).some((x) => x.t === 'h3')) sections++;
  });
  const words = markdown.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 230));
  const prompt = d.kind === 'Prompt' ? (blocks.find((b) => b.t === 'code') as { text: string } | undefined)?.text ?? '' : '';
  const copyText = d.kind === 'Script' ? code : d.kind === 'Prompt' ? prompt : markdown;
  const stats =
    d.kind === 'Checklist'
      ? [`${checks} checks`, `${sections} sections`, `${minutes} min read`]
      : d.kind === 'Script'
        ? ['5 min to set up', 'Changes nothing in your account', d.runs ?? 'Runs daily']
        : ['3 steps', 'Claude, ChatGPT or Gemini', 'Changes nothing in your account'];
  return { ...d, url: `${FREE_URL}/${d.slug}`, title, markdown, copyText, intro, body, log, logTitle, checks, sections, minutes, stats };
}

let cache: Gift[] | null = null;
export const gifts = (): Gift[] => (cache ??= GIFTS.map(build));
export const giftBySlug = (slug: string) => gifts().find((g) => g.slug === slug);
export const giftSlugs = GIFTS.map((g) => g.slug);

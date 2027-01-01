// Pro Google Ads scripts at kampaio.com/pro (owner "давай на сайт" + "да" 31.12.2026, brief
// BRIEF-paid-scripts-3112.md R18-R20, prices from AUDIT-paid-scripts-3112.md). The page shows the
// description from src/content/paid/<slug>-script.md WITHOUT the code: the "The code" section is cut
// out at build time, and the .js files are never read here. There is no checkout yet, so the button is
// an email to the author ("Get access").
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parseMarkdown, type Block } from './free';

export const PRO_URL = 'https://www.kampaio.com/pro';
export const PRO_PUBLISHED = '2026-12-31';
export const PRO_CONTACT = 'vitalii@kampaio.com';

export type ProDef = {
  slug: string;
  name: string;
  /** One line for cards and the description meta tag. */
  line: string;
  price: string;
  /** The same script in another version with its own page (31.12: PMax Command Center one account / MCC). */
  otherVersion?: { slug: string; text: string };
  /** Short facts for the first screen. */
  stats: string[];
  /** Free scripts at /free this one builds on (slugs from free-list.ts). */
  basedOn: string[];
  /** Free for launch (owner 01.01.2027): price crossed out, the script is emailed on request. */
  freeLaunch?: boolean;
};

export const PRO_SCRIPTS: ProDef[] = [
  {
    slug: 'pmax-command-center',
    name: 'PMax Command Center',
    line: 'Every Performance Max report of one Google Ads account in one Google Sheet.',
    price: '$149',
    otherVersion: { slug: 'pmax-command-center-mcc', text: 'Manage many accounts? PMax Command Center MCC, $299: every client in one sheet.' },
    stats: ['7 tabs in one sheet', 'One Google Ads account', 'Changes nothing in your account'],
    basedOn: ['pmax-channel-split-script', 'pmax-search-categories-script', 'pmax-asset-groups-script', 'pmax-placements-script', 'pmax-search-terms-script'],
    freeLaunch: true,
  },
  {
    slug: 'pmax-command-center-mcc',
    name: 'PMax Command Center MCC',
    line: 'Every client\'s Performance Max reports in one Google Sheet: a tab per client and an Overview, run from your MCC.',
    price: '$299',
    otherVersion: { slug: 'pmax-command-center', text: 'Only one account? PMax Command Center, $149.' },
    stats: ['A tab per client + Overview', 'Runs in your manager account', 'Changes nothing in your accounts'],
    basedOn: ['mcc-overview-script', 'pmax-channel-split-script', 'pmax-search-categories-script', 'pmax-asset-groups-script', 'pmax-placements-script'],
  },
  {
    slug: 'product-labelizer',
    name: 'Product Labelizer',
    line: 'Labels every product by performance and feeds the labels to Merchant Center as a supplemental feed.',
    price: '$99',
    stats: ['6 product buckets', 'Runs daily', 'Changes nothing in Google Ads'],
    basedOn: ['zero-sale-products-script', 'out-of-stock-ads-script', 'merchant-center-health-script'],
  },
  {
    slug: 'budget-pacing-autopilot',
    name: 'Budget Pacing Autopilot',
    line: 'Keeps a monthly budget on target: resets daily budgets, pauses at the limit, re-enables on the 1st.',
    price: '$149',
    stats: ['Max 20% budget step a day', 'Preview mode by default', 'Logs every change'],
    basedOn: ['budget-pacing-script', 'monthly-budget-tracker-script', 'budget-overdelivery-alert-script', 'mcc-overview-script'],
  },
  {
    slug: 'negative-keyword-autopilot',
    name: 'Negative Keyword Autopilot',
    line: 'Adds negative keywords by your rules, but never a phrase that brought sales in the last 90 days.',
    price: '$99',
    stats: ['90-day sales check', 'Preview mode by default', 'Logs every change'],
    basedOn: ['ngram-negatives-script', 'high-cpa-search-terms-script', 'unexpected-search-terms-script', 'negative-list-cleaner-script', 'negative-keyword-conflicts-script'],
  },
  {
    slug: 'target-autopilot',
    name: 'Target Autopilot',
    line: 'Moves tROAS and tCPA targets toward your business goal in small steps, at most once per 14 days.',
    price: '$149',
    stats: ['Max 10% step', 'Preview mode by default', 'Logs every change'],
    basedOn: ['target-deviation-script', 'smart-bidding-without-target-script', 'conversion-lag-script'],
  },
];

export type ProScript = ProDef & {
  url: string;
  title: string;
  intro: Block[];
  body: Block[];
  log: Block[];
  logTitle: string;
};

const read = (file: string) => readFileSync(path.join(process.cwd(), 'src', 'content', 'paid', file), 'utf8');

function build(d: ProDef): ProScript {
  const blocks = parseMarkdown(read(`${d.slug}-script.md`));
  const title = (blocks.find((b) => b.t === 'h1') as { text: string } | undefined)?.text ?? d.name;
  let rest = blocks.filter((b) => b.t !== 'h1');
  // Cut the "The code" section (heading + everything up to the next h2). The code is sold, not shown.
  const codeAt = rest.findIndex((b) => b.t === 'h2' && /^The code/i.test(b.text));
  if (codeAt === -1) throw new Error(`pro script ${d.slug}: no "The code" section to remove`);
  const nextH2 = rest.slice(codeAt + 1).findIndex((b) => b.t === 'h2');
  rest = [...rest.slice(0, codeAt), ...(nextH2 === -1 ? [] : rest.slice(codeAt + 1 + nextH2))];
  if (rest.some((b) => b.t === 'code')) throw new Error(`pro script ${d.slug}: a code block is left on the page`);
  const firstH2 = rest.findIndex((b) => b.t === 'h2');
  const intro = rest.slice(0, firstH2 === -1 ? rest.length : firstH2).filter((b) => b.t !== 'hr');
  const after = firstH2 === -1 ? [] : rest.slice(firstH2);
  const logAt = after.findIndex((b) => b.t === 'h2' && /^Verification log/i.test(b.text));
  const body = logAt === -1 ? after : after.slice(0, logAt);
  const log = logAt === -1 ? [] : after.slice(logAt + 1);
  const logTitle = logAt === -1 ? '' : (after[logAt] as { text: string }).text;
  return { ...d, url: `${PRO_URL}/${d.slug}`, title, intro, body, log, logTitle };
}

let cache: ProScript[] | null = null;
export const proScripts = (): ProScript[] => (cache ??= PRO_SCRIPTS.map(build));
export const proBySlug = (slug: string) => proScripts().find((p) => p.slug === slug);
export const accessMailto = (p: ProDef) =>
  `mailto:${PRO_CONTACT}?subject=${encodeURIComponent(`Access: ${p.name}`)}&body=${encodeURIComponent(`Hi Vitali,\n\nI would like access to ${p.name}.\n\nGoogle Ads account ID${p.slug.endsWith('-mcc') ? ' (MCC)' : ''}: \n`)}`;

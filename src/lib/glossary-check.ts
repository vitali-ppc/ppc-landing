import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { glossaryTerms, termHeading, type GlossaryTerm } from './glossary';

// The glossary rules (owner, 25.12.2026; listed in CLAUDE.md, "Глоссарий"). Runs on every build from
// generateStaticParams of /glossary/[slug]. Any problem stops the build, so the page cannot go live.
// It checks that the parts are there, not that the facts are right: facts are checked by a person or
// a chat against Google's pages before publishing.
const ROOT = process.cwd();
const words = (s: string) => s.trim().split(/\s+/).length;
const isGoogle = (href: string) => /^https:\/\/([a-z0-9-]+\.)*(google\.com|blog\.google)\//.test(href);

/** Width and height from the PNG header, or null when the file is missing or is not a PNG. */
function pngSize(path: string): [number, number] | null {
  if (!existsSync(path)) return null;
  const b = readFileSync(path);
  return b.length > 24 && b.toString('latin1', 1, 4) === 'PNG' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null;
}

function termProblems(t: GlossaryTerm): string[] {
  const p: string[] = [];
  const need = (ok: boolean, msg: string) => { if (!ok) p.push(msg); };
  const picture = (dir: 'img' | 'og', w: number, h: number) => {
    const size = pngSize(join(ROOT, 'public', 'glossary', dir, `${t.slug}.png`));
    need(size?.[0] === w && size?.[1] === h,
      `public/glossary/${dir}/${t.slug}.png ${size ? `is ${size.join(' x ')}, must be ${w} x ${h}` : 'is missing'} (scripts/glossary_diagrams.py ${t.slug})`);
  };
  need(/^What (is|are) .+\?$/.test(termHeading(t)), 'the H1 must be "What is ...?" or "What are ...?"');
  need(words(t.definition) >= 25 && words(t.definition) <= 80, `the definition must be a short answer, 25 to 80 words (now ${words(t.definition)})`);
  need(t.takeaways?.length === 3, 'exactly 3 takeaways');
  need(!!t.simple?.trim(), 'the "in plain words" text is empty');
  need(!!t.rule?.example?.length, 'no worked example in "rule"');
  need(!!t.diagram?.alt?.trim(), 'the diagram has no alt text');
  if (t.diagram) picture('img', 1280, t.diagram.height * 2);
  need(!!t.share?.trim(), 'no "share" line for the share picture');
  picture('og', 1200, 630);
  need(!!t.tables?.length, 'no table ("What is a good X?" or "X vs Y")');
  for (const x of t.tables ?? []) {
    need(x.rows.length >= 3, `table "${x.id}" has fewer than 3 rows`);
    need(x.head.length <= 3, `table "${x.id}" has more than 3 columns: it will not fit a phone`);
    need(x.rows.every((r) => r.length === x.head.length && r.every((c) => c.trim())), `table "${x.id}" has empty or missing cells`);
  }
  need((t.faq?.length ?? 0) >= 2, 'fewer than 2 FAQ questions');
  need((t.sources ?? []).filter((s) => isGoogle(s.href)).length >= 2, 'fewer than 2 Google pages in sources');
  need((t.related?.length ?? 0) >= 3 && t.related.every((r) => r !== t.slug && glossaryTerms.some((x) => x.slug === r)),
    '"related" needs 3 or more existing terms');
  need(!JSON.stringify(t).includes('\u2014'), 'there is an em dash in the text');
  return p;
}

export function assertGlossary(): void {
  const out = glossaryTerms.flatMap((t) => termProblems(t).map((m) => `${t.slug}: ${m}`));
  const slugs = glossaryTerms.map((t) => t.slug);
  slugs.filter((s, i) => slugs.indexOf(s) !== i).forEach((s) => out.push(`${s}: listed twice in glossary.ts`));
  for (const f of readdirSync(join(ROOT, 'src', 'lib', 'glossary-terms'))) {
    if (f.endsWith('.ts') && !slugs.includes(f.slice(0, -3))) out.push(`${f.slice(0, -3)}: the file exists but glossary.ts does not list it`);
  }
  if (out.length) throw new Error(`GLOSSARY CHECK FAILED (rules: CLAUDE.md, "Глоссарий")\n${out.map((x) => `  - ${x}`).join('\n')}`);
}

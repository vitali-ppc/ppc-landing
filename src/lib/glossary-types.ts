import type { NewsLink, Rich } from './news';

// One term of the Kampaio Google Ads glossary (kampaio.com/glossary). Brief:
// Кока/adriaan-dekker/BRIEF-glossary-1312.md (owner, 13.12.2026). Every fact and number comes from
// Google's own Help Center or developer documentation and links to it; nothing invented. Page body
// (definition + takeaways + rule + how + mistakes + steps + faq) is 900 to 1,500 words. English, no
// em dashes, Hermes rules from seo-agent-team/GUIDELINE.md.
// Required parts are checked on every build by ./glossary-check.ts: a term without them stops the deploy.
export type GlossaryTerm = {
  /** URL part: /glossary/<slug>. Lowercase, hyphens. */
  slug: string;
  /** Term as Google writes it, e.g. "Target ROAS". H1 is "What is <term>?". */
  term: string;
  /** H1 when "What is <term>?" does not read right, e.g. "What are Google Shopping ads?". */
  heading?: string;
  /** The term inside a sentence when it is not a proper name, e.g. "conversion tracking". */
  inline?: string;
  /** Full name when the term is an abbreviation, e.g. "Return on ad spend". */
  full?: string;
  /** Exact, case-sensitive strings that name this term in news text, longest first, e.g.
   *  ['Performance Max', 'PMax']. Used to link the first mention in a news page and to list the news
   *  on the term page. Never a word that also means something else. */
  aliases: string[];
  /** One line for the glossary list, up to ~110 characters, no ending period needed. */
  short: string;
  /** Under 60 characters; the root layout appends " | Kampaio". */
  seoTitle: string;
  /** Meta description, up to ~155 characters. */
  description: string;
  /** First line of the page: 1-2 sentences that fully answer "what is <term>" (for AI answers). */
  definition: string;
  /** Key takeaways: exactly 3 short points. */
  takeaways: [string, string, string];
  /** "<Term> in plain words" (Investopedia's "explain it like I'm five"): 2-3 short sentences with an
   *  everyday comparison, no jargon, no numbers that are not on the page. */
  simple: string;
  /** Last dated change Google made to this feature, from a dated Google source (release notes, Google
   *  blog, Ads Liaison, dated Help notice). `date` ISO, `note` one sentence with the link. Leave out when
   *  no dated Google source exists; never guess a date. */
  googleChange?: { date: string; note: Rich };
  /** Section titles are questions, like Cloudflare's Learning Center ("How do you calculate ROAS?").
   *  Section 01: the formula or the rule with a number, and a worked example. */
  rule: { title: string; paragraphs: Rich[]; example: Rich[] };
  /** Section 02: how it works in Google Ads now, each fact with a link to Google's page. `bullets` are
   *  shown as numbered steps "how it works, step by step" (Cloudflare style): 3-6 plain steps. */
  /** Diagram of the example: public/glossary/img/<slug>.png, 1280 px wide, made by scripts/glossary_diagrams.py.
   *  `height` is in CSS px at 640 wide. `alt` says what the picture shows, with the same numbers as the example. */
  diagram: { height: number; alt: string };
  how: { title: string; paragraphs: Rich[]; bullets?: Rich[] };
  /** Table sections right after the rule: "What is a good X?" and "X vs Y" (owner, 25.12.2026). A number is
   *  either Google's, with a link, or calculated in the text. No industry averages without a source. */
  tables: { id: string; title: string; intro: Rich[]; head: string[]; rows: string[][]; outro?: Rich[] }[];
  /** Formula or main point for the share picture public/glossary/og/<slug>.png (1200 x 630, same script).
   *  Also lets Google show a large image preview for the page. */
  share: string;
  /** Section 03: common mistakes. */
  mistakes: { title: string; body: Rich }[];
  /** Section 04: what to do, concrete steps in the account. */
  steps: { title: string; body: Rich }[];
  /** "Check it in your account" (R3 of BRIEF-glossary-lider-2512.md): link to one of our free automatic
   *  checks. `covers` says only what that check really looks at (code: Kontra backend/checklist_*.py),
   *  and says so when the check does not cover the term itself. */
  check?: { page: 'check' | 'check/conversions' | 'check/merchant' | 'check/negatives' | 'check/watchdog'; covers: string };
  /** 2-4 questions a searcher would ask; answers 1-2 sentences, only facts already on the page. */
  faq: { q: string; a: string }[];
  /** "The bottom line" at the end (Investopedia): 2-3 sentences, what to remember and do. */
  bottomLine: string;
  /** Slugs of 3-5 neighbouring glossary terms. */
  related: string[];
  /** Google pages first. */
  sources: NewsLink[];
  /** ISO date the page went live; without it the page is from the first set (GLOSSARY_PUBLISHED). */
  published?: string;
  /** ISO date (YYYY-MM-DD) the facts were last checked against Google's pages. */
  updated: string;
};

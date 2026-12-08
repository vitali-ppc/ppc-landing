// Kampaio News hub (kampaio.com/news). Separate from /blog (evergreen guides) and from the
// dashboard. Brief: seo-agent-team/BRIEF-kampaio-news-0812.md.
//
// One entry = one news page. Input comes from the "Новости" sheet of the Koka agent, where each
// item is already checked against Google's own documentation. Rules for every entry:
// - only news where an advertiser has something to do in the account (R1);
// - official news: link to the Google source in the first paragraph and in `sources` (R6);
// - a spotted test or feature: `spottedBy` with a link to the author's post, and say Google
//   has not announced it (R7);
// - our own wording, no rewriting of other news sites (R8);
// - 500 to 700 words in `lead` + `changed` + `who` + `steps` + `take` (R4).
// No em dashes anywhere in the copy.

export type NewsLink = { label: string; href: string };

// A paragraph is a run of plain strings and links, so text and citations stay together.
export type Rich = (string | NewsLink)[];

export type NewsItem = {
  slug: string;
  /** Full headline: H1, JSON-LD headline, social cards. */
  title: string;
  /** Under 60 characters; the root layout appends " | Kampaio". */
  seoTitle: string;
  /** One-sentence summary under the H1, also the meta description. */
  dek: string;
  /** ISO date (YYYY-MM-DD) the news page is published. */
  date: string;
  /** Short product label for the chip, e.g. "Merchant Center". */
  product: string;
  /** Opening paragraph. Must carry the link to the Google source. */
  lead: Rich;
  /** "What changed" paragraphs and optional bullet list. */
  changed: { paragraphs: Rich[]; bullets?: Rich[] };
  /** "Who it affects" bullets. */
  who: Rich[];
  /** Step-by-step: what to do in the account. */
  steps: { title: string; body: Rich }[];
  /** Screenshot with a caption "Screenshot: who, date". */
  screenshot: { src: string; alt: string; caption: string; width: number; height: number };
  /** Our take: why it matters, with links to blog guides. */
  take: Rich[];
  /** Set only for a spotted feature or test (not announced by Google). */
  spottedBy?: NewsLink;
  sources: NewsLink[];
};

const MC_UPV = 'https://support.google.com/merchants/answer/19029296?hl=en';
const MC_PRICING = 'https://merchants.google.com/mc/reporting/performance/pricing';

export const newsItems: NewsItem[] = [
  {
    slug: 'merchant-center-unified-pricing-view',
    title: 'Merchant Center moves sale price clicks out of Promotions into a new Pricing view',
    seoTitle: 'Merchant Center Unified Pricing View: What Changed',
    dek: 'Google moved sale price and price drop clicks out of the Promotions report into a new Pricing scorecard. Mark December 7 before you compare months.',
    date: '2026-12-08',
    product: 'Merchant Center',
    lead: [
      'Google Merchant Center added a Unified Pricing View on December 7, 2026, according to ',
      { label: "Google's Merchant Center announcement", href: MC_UPV },
      '. It is a new scorecard at the top of Analytics > Pricing that shows how your prices bring clicks to your product pages. The side effect matters more for reporting: clicks from sale price and price drop badges no longer count in the Promotions report. That report can show fewer clicks from December 7 even if nothing changed in your account.',
    ],
    changed: {
      paragraphs: [
        [
          'Before this update, pricing data lived in two places. Sale price suggestions sat under Pricing, while sale price clicks were reported under Promotions. Google now puts the pricing results in one dashboard, titled "How prices affect clicks to your online store". Each number covers organic listings and ads together, when you run ads.',
        ],
      ],
      bullets: [
        ['Clicks: all clicks on your products that lead to your product pages.'],
        ['Sale prices: clicks on products shown with a sale price.'],
        ['Promotions: clicks on products shown with a promotion.'],
        ['Price changes: clicks on products where Google detected a price change.'],
        ['Automated discounts: clicks on products with automated discounts in ads.'],
      ],
    },
    who: [
      ['Stores that run sale prices, promotions or automated discounts in Merchant Center.'],
      ['Teams and agencies that report Promotions clicks month over month, or pull them into a client dashboard.'],
      ['Anyone planning Christmas and January discounts from last month\'s Promotions numbers.'],
    ],
    steps: [
      {
        title: 'Mark December 7 in your reports',
        body: [
          'Add a note to every dashboard and client report that shows Promotions clicks. A drop in December versus November can be the moved badge clicks, not weaker promotions.',
        ],
      },
      {
        title: 'Open the new Pricing scorecard',
        body: [
          'In Merchant Center go to Analytics > ',
          { label: 'Pricing', href: MC_PRICING },
          '. The scorecard is at the top. Your Price competitiveness cards and Sale price suggestions stay below it on the same page.',
        ],
      },
      {
        title: 'See which part of your pricing brings clicks',
        body: [
          'Compare Sale prices, Promotions, Price changes and Automated discounts. The scorecard only shows the features you actually use, so a missing row means that feature is off.',
        ],
      },
      {
        title: 'Recheck the Promotions report on the new basis',
        body: [
          'Analytics > Products > Promotions now counts only real promotions, broken down by promotion title with click, impression and CTR change. Judge each promotion against the weeks after December 7.',
        ],
      },
    ],
    screenshot: {
      src: '/news/merchant-center-unified-pricing-view/google-help-unified-pricing-view.png',
      alt: 'Google Merchant Center Help announcement "Introducing the Unified Pricing View in Merchant Center", dated December 7, 2026, listing the new scorecard metrics: Clicks, Sale prices, Promotions, Price changes and Automated discounts',
      caption: 'Screenshot: Google Merchant Center Help, December 8, 2026, cropped to the top of the announcement.',
      width: 820,
      height: 800,
    },
    take: [
      [
        'This is a reporting change, not a performance change. The risk is a wrong decision: a store sees Promotions clicks fall in December, decides promotions stopped working and cuts them before the holiday peak. Compare like with like, and read the Pricing scorecard first.',
      ],
      [
        'The useful part is the split itself. For the first time you can see in one place whether shoppers react to a sale price, a promotion or an automated discount, and put the discount budget where clicks actually come from. If your product data is the weak link, start with our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ', then the wider ',
        { label: 'Google Shopping optimization checklist', href: '/blog/google-shopping-optimization' },
        '.',
      ],
    ],
    sources: [
      { label: 'Google Merchant Center Help: Introducing the Unified Pricing View in Merchant Center, December 7, 2026', href: MC_UPV },
    ],
  },
];

export const newsBySlug = (slug: string) => newsItems.find((n) => n.slug === slug);

/** Newest first. */
export const newsSorted = () => [...newsItems].sort((a, b) => b.date.localeCompare(a.date));

export const richText = (r: Rich) => r.map((p) => (typeof p === 'string' ? p : p.label)).join('');

export const newsWordCount = (n: NewsItem) =>
  [n.lead, ...n.changed.paragraphs, ...(n.changed.bullets ?? []), ...n.who, ...n.steps.map((s) => [s.title, ...s.body] as Rich), ...n.take]
    .map(richText)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

export const formatNewsDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

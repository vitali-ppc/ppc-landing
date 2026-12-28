import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  cpc: 'https://support.google.com/google-ads/answer/116495',
  actual: 'https://support.google.com/google-ads/answer/6297',
  impr: 'https://support.google.com/google-ads/answer/2630842',
};

const term: GlossaryTerm = {
  slug: 'ppc',
  term: 'PPC',
  full: 'Pay-per-click',
  heading: 'What is PPC (pay-per-click) advertising?',
  aliases: ['PPC', 'pay-per-click', 'pay per click', 'Pay-per-click', 'PPC advertising'],
  short: 'Advertising where you pay when someone clicks your ad, not when it is shown',
  seoTitle: 'What Is PPC (Pay-Per-Click) Advertising?',
  description:
    'PPC means you pay when someone clicks your ad. See how pay-per-click works in Google Ads, max CPC vs actual CPC, an example and when PPC fits.',
  definition:
    'PPC, pay-per-click, is advertising where you pay each time someone clicks your ad, not each time it is shown. Google says CPC pricing is sometimes known as pay-per-click. You set a maximum cost per click, and the actual amount you pay for a click is often less than that maximum.',
  takeaways: [
    'You pay for clicks, not for showings.',
    'Max CPC is your ceiling; actual CPC is often lower.',
    'PPC also names the whole paid search job.',
  ],
  simple:
    'With PPC the ad costs nothing to show. You pay only when someone walks through the door from it.',
  rule: {
    title: 'How does pay-per-click pricing work?',
    paragraphs: [
      [
        'With CPC bidding you pay for each click and set a maximum CPC, ',
        { label: "the highest amount that you're willing to pay for a click", href: G.cpc },
        ', unless bid adjustments raise it.',
      ],
      [
        'What you are really charged is the ',
        { label: 'actual CPC', href: G.actual },
        ', often less than the max. Google: CPC pricing is sometimes known as pay-per-click (PPC).',
      ],
    ],
    example: [
      ['Made-up numbers: max CPC $2.00, actual CPC $1.40, 150 clicks. You pay 150 x $1.40 = $210, not 150 x $2.00 = $300.'],
      ['If 6 of those clicks buy, cost per sale = $210 / 6 = $35.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 150 clicks at a $1.40 actual CPC cost $210, below the $2.00 max CPC ceiling of $300; 6 sales make $35 per sale',
  },
  share: 'PPC: you pay when someone clicks',
  tables: [
    {
      id: 'ppc-vs-cpm',
      title: 'Pay-per-click vs pay-per-impression',
      intro: [["Based on Google's CPC vs viewable CPM comparison."]],
      head: ['Point', 'PPC (CPC)', 'CPM'],
      rows: [
        ['You pay for', 'Clicks', 'Viewable impressions'],
        ['Use when', 'Clicks and visits matter', 'Being seen matters'],
        ['Typical network', 'Search', 'Display and video'],
      ],
      outro: [['See ', { label: 'CPM', href: '/glossary/cpm' }, '.']],
    },
    {
      id: 'ppc-terms',
      title: 'Key PPC metrics',
      intro: [['From the example above.']],
      head: ['Metric', 'Formula', 'Example'],
      rows: [
        ['Actual CPC', 'Cost / clicks', '$210 / 150 = $1.40'],
        ['Conversion rate', 'Sales / clicks', '6 / 150 = 4%'],
        ['Cost per sale', 'Cost / sales', '$210 / 6 = $35'],
      ],
    },
  ],
  how: {
    title: 'How PPC works in Google Ads',
    paragraphs: [
      [
        'You choose between manual bidding, where you set bid amounts, and automatic bidding, where ',
        { label: 'Google sets bids', href: G.cpc },
        ' to try to get the most clicks within your budget.',
      ],
      [
        'Click and impression bidding can compete for the same Display placement. Google compares them by ',
        { label: 'estimating how many clicks', href: G.impr },
        ' a CPC ad would get in 1,000 impressions.',
      ],
    ],
    bullets: [
      ['Set a budget and a bid strategy.'],
      ['Track conversions, not just clicks.'],
      ['Compare cost per sale with profit per sale.'],
    ],
  },
  mistakes: [
    { title: 'Judging by clicks alone', body: ['Cheap clicks that never buy cost money.'] },
    { title: 'Reading max CPC as the price', body: ['You often pay less.'] },
    { title: 'No conversion tracking', body: ['Smart Bidding needs it.'] },
  ],
  steps: [
    { title: 'Know click costs', body: ['See ', { label: 'cost per click', href: '/glossary/cost-per-click' }, '.'] },
    { title: 'Measure results', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Pick a strategy', body: ['See ', { label: 'bid strategy', href: '/glossary/bid-strategy' }, '.'] },
  ],
  check: {
    page: 'check',
    covers:
      'The free account check shows which campaigns have a "Limited" or "Misconfigured" bid strategy, whether Target ROAS campaigns have enough conversions, and whether your targets are realistic.',
  },
  faq: [
    { q: 'What does PPC mean?', a: 'Pay-per-click: you pay when someone clicks your ad, not when it is shown.' },
    { q: 'Is PPC the same as Google Ads?', a: 'Google Ads is one PPC platform. Google says CPC pricing is sometimes known as pay-per-click.' },
    { q: 'Do I always pay my max CPC?', a: 'No. Your actual CPC is often lower than the maximum you set.' },
  ],
  bottomLine:
    'PPC means paying only for clicks. Set a sensible max CPC, track conversions, and judge campaigns by cost per sale, not by how cheap the clicks are.',
  related: ['cost-per-click', 'search-engine-marketing', 'cpm', 'bid-strategy', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Cost-per-click (CPC)', href: G.cpc },
    { label: 'Google Ads Help: Actual cost-per-click (CPC)', href: G.actual },
    { label: 'Google Ads Help: About bidding on impressions', href: G.impr },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

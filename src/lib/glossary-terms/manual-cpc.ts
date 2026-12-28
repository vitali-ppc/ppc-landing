import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Examples are Google's.
const G = {
  about: 'https://support.google.com/google-ads/answer/2464960',
  smart: 'https://support.google.com/google-ads/answer/7065882',
};

const term: GlossaryTerm = {
  slug: 'manual-cpc',
  term: 'Manual CPC',
  heading: 'What is Manual CPC bidding?',
  aliases: ['Manual CPC', 'manual CPC bidding', 'manual cost-per-click', 'max CPC', 'maximum CPC bid'],
  short: 'A bid strategy where you set the maximum price per click yourself, for the ad group or each keyword',
  seoTitle: 'Manual CPC Bidding in Google Ads: How It Works',
  description:
    'Manual CPC lets you set the most you pay per click. See how max CPC, actual CPC and Ad Rank connect, where bids are set, and how it compares with Smart Bidding.',
  definition:
    'Manual CPC (cost-per-click) is a Google Ads bid strategy where you set the maximum amount you are willing to pay for a click, called the max. CPC. You can set one default bid for an ad group or separate bids per keyword or placement. You pay only for clicks, and often less than your max. CPC. Bids are not adjusted automatically by Google.',
  takeaways: [
    'You set the most you pay per click.',
    'You often pay less than the max.',
    'No auction-time adjustments by Google.',
  ],
  simple:
    'Manual CPC is setting your own price tag: "I will pay up to $1 for a visit," and you change it by hand.',
  rule: {
    title: 'How much do you pay?',
    paragraphs: [
      [
        "Your max. CPC is a ceiling. In Google's example, a $0.25 max. CPC and 23 clicks out of 500 views cost ",
        { label: 'no more than 23 clicks x $0.25 USD, or $5.75 USD', href: G.about },
        '.',
      ],
    ],
    example: [
      ['The actual CPC is often lower: the most you pay is what is needed to clear Ad Rank thresholds and beat the next Ad Rank.'],
      ['So 23 clicks cost at most $5.75, and usually less.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's Manual CPC example: max CPC $0.25, 500 views, 23 clicks, at most $5.75, and the actual CPC is often lower",
  },
  share: 'Manual CPC: you set the price per click',
  tables: [
    {
      id: 'manual-cpc-levels',
      title: 'Where you set bids',
      intro: [["Google's bakery example."]],
      head: ['Level', 'Example'],
      rows: [
        ['Ad group default bid', '$1 for donuts, crullers, apple fritters'],
        ['Keyword bid', '$1.25 for apple fritters, $1 for donuts'],
        ['Display targeting bid', 'Custom bid for a donut recipes site'],
      ],
    },
    {
      id: 'manual-vs-smart',
      title: 'Manual CPC vs Smart Bidding',
      intro: [["From Google's Manual CPC and Smart Bidding articles."]],
      head: ['Point', 'Manual CPC', 'Smart Bidding'],
      rows: [
        ['Who sets the bid', 'You', 'Google, at auction time'],
        ['Signals used', 'Your bid and bid adjustments', 'Device, location, time, language, OS and more'],
        ['Goal', 'Clicks at your price', 'Conversions or value'],
      ],
    },
  ],
  how: {
    title: 'How to choose the bid',
    paragraphs: [
      [
        'Start from what a visit is worth to your business. When you select Manual CPC, Google sets a default bid you can change. Tools that help: Bid Simulator, Keyword Planner and first-page bid estimates.',
      ],
      [
        'Raising the max. CPC usually raises your Ad Rank and the chance to show. Google also notes that ',
        { label: 'conversion-based bidding is powered by auction-time technology', href: G.about },
        ', which Manual CPC does not use.',
      ],
    ],
    bullets: [
      ['Set bids from the value of a visit.'],
      ['Bid higher on keywords that sell.'],
      ['Review bids regularly.'],
    ],
  },
  mistakes: [
    { title: 'Setting and forgetting', body: ['Traffic changes; bids should too.'] },
    { title: 'One bid for everything', body: ['Strong keywords deserve more.'] },
    { title: 'Judging by max CPC', body: ['You pay the actual CPC.'] },
  ],
  steps: [
    { title: 'Automated', body: ['See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, '.'] },
    { title: 'Adjust', body: ['See ', { label: 'bid adjustments', href: '/glossary/bid-adjustments' }, '.'] },
    { title: 'Price', body: ['See ', { label: 'cost per click', href: '/glossary/cost-per-click' }, '.'] },
  ],
  faq: [
    { q: 'Will I always pay my max. CPC?', a: 'No. You often pay less: the actual CPC is what you need to beat the next ad and clear thresholds.' },
    { q: 'Can I set different bids for keywords?', a: 'Yes. Set keyword bids, or one ad group default bid for all keywords.' },
    { q: 'Is Manual CPC worse than Smart Bidding?', a: 'It gives more control but no auction-time signals. Smart Bidding uses them to optimize for conversions or value.' },
  ],
  bottomLine:
    'Manual CPC gives you full control of the price per click. It needs regular review, and it misses the auction-time signals Smart Bidding uses.',
  related: ['smart-bidding', 'bid-adjustments', 'cost-per-click', 'ad-rank', 'bid-strategy'],
  sources: [
    { label: 'Google Ads Help: About Manual CPC bidding', href: G.about },
    { label: 'Google Ads Help: About Smart Bidding', href: G.smart },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

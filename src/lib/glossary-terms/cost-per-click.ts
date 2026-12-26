import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, 2026-12-25. Ad Rank and bid strategy pages were read in full, the CPC
// definition pages only as search excerpts (Help was blocked): read them in full when it opens.
const G = {
  cpc: 'https://support.google.com/google-ads/answer/116495',
  actual: 'https://support.google.com/google-ads/answer/6297',
  max: 'https://support.google.com/google-ads/answer/6326',
  avg: 'https://support.google.com/google-ads/answer/14074',
  rank: 'https://support.google.com/google-ads/answer/1722122',
  strategies: 'https://support.google.com/google-ads/answer/2472725',
  ecpc: 'https://support.google.com/google-ads/answer/2390590',
};

const term: GlossaryTerm = {
  slug: 'cost-per-click',
  term: 'CPC',
  full: 'Cost per click',
  aliases: ['cost per click', 'Cost per click', 'cost-per-click', 'CPCs', 'CPC'],
  short: 'What you pay for one click on your ad: ad cost divided by clicks',
  seoTitle: 'What Is CPC (Cost per Click)? Formula and Examples',
  description:
    'CPC is what one click on your ad costs. See the formula, the difference between max, actual and average CPC, and how much a click may cost you.',
  definition:
    'CPC (cost per click) is the price you pay for one click on your ad. The average is your ad cost divided by the number of clicks: $300 for 200 clicks is a CPC of $1.50. In Google Ads the auction sets the exact price of each click, and it is often lower than your maximum bid.',
  takeaways: [
    'Average CPC = ad cost / clicks. Every single click has its own price.',
    'A click is cheap or expensive only next to what it brings: your conversion rate and your profit per order.',
    'You can lower CPC with a lower bid, but also with a better ad and page, without losing your place.',
  ],
  simple:
    'You pay a boy to hand out flyers, but only for people who walk into your shop. The price per visitor is your CPC. If one visitor in fifty buys, you have paid for fifty people to make one sale, so the price per visitor matters less than the price per buyer.',
  rule: {
    title: 'How do you calculate CPC?',
    paragraphs: [
      [
        'Google calculates average CPC as ',
        { label: 'the total cost of your clicks divided by the total number of clicks', href: G.avg },
        '. In reports the column is called "Avg. CPC".',
      ],
      [
        'To know if that price is fine, calculate the most a click may cost: profit per order before ads x conversion rate. Above this number you lose money on each order.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop pays $300 for 200 clicks, so average CPC is $300 / 200 = $1.50. Four of the 200 visitors buy, which is a conversion rate of 2%. The ads for one order cost $300 / 4 = $75.',
      ],
      [
        'The shop keeps $40 per order before ads. The most a click may cost is $40 x 2% = $0.80. At $1.50 the shop loses $75 - $40 = $35 on every order, although $1.50 does not sound like much.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'CPC example: $300 for 200 clicks is $1.50 per click. 4 orders cost $75 each, but the shop keeps only $40 per order, so a click may cost at most $0.80',
  },
  share: 'CPC = ad cost / clicks',
  tables: [
    {
      id: 'good-cpc',
      title: 'What is a good CPC?',
      intro: [['One that your orders can pay for. This table is for a shop that keeps $40 per order before ads. The last column is the point where profit is zero.']],
      head: ['Conversion rate', 'Clicks per order', 'Max CPC'],
      rows: [
        ['1%', '100', '$0.40'],
        ['2%', '50', '$0.80'],
        ['3%', '33', '$1.20'],
        ['4%', '25', '$1.60'],
        ['5%', '20', '$2.00'],
      ],
      outro: [
        [
          'If you keep $80 per order, double every number in the last column. The table also shows the other way out: with twice the ',
          { label: 'conversion rate', href: '/glossary/conversion-rate' },
          ' you can pay twice as much per click.',
        ],
      ],
    },
    {
      id: 'max-vs-actual-vs-average-cpc',
      title: 'Max CPC vs actual CPC vs average CPC',
      intro: [['Three names that are easy to mix up in the same report.']],
      head: ['Name', 'What it is', 'Who sets it'],
      rows: [
        ['Max CPC', 'The most you want to pay', 'You, with a bid'],
        ['Actual CPC', 'The price of one click', 'The auction'],
        ['Avg. CPC', 'Cost / clicks', 'Math over many clicks'],
      ],
    },
  ],
  how: {
    title: 'How does CPC work in Google Ads?',
    paragraphs: [
      [
        'Google describes the maximum as ',
        { label: 'the most you will typically be charged for a click, and often you pay less', href: G.cpc },
        '. The final amount is called ',
        { label: 'actual CPC', href: G.actual },
        ': you pay only what is needed to clear the minimum and beat the advertiser right below you.',
      ],
      [
        'This is why quality changes the price. Your place depends on ',
        { label: 'Ad Rank, where the bid is one of six factors', href: G.rank },
        ' next to the quality of your ad and page, the competition and the context of the search. With better quality you can hold the same place with a lower bid.',
      ],
      [
        'Who sets the bid depends on your ',
        { label: 'bid strategy', href: '/glossary/bid-strategy' },
        '. With ',
        { label: 'manual CPC you manage the maximum yourself', href: G.strategies },
        ', per ad group, keyword or placement. With ',
        { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
        ' Google sets a new bid for every auction, and CPC becomes a result, not a setting. Enhanced CPC, the old mix of both, ',
        { label: 'stopped working for Search and Display campaigns in March 2025', href: G.ecpc },
        '.',
      ],
    ],
    bullets: [
      ['A person searches, and Google finds the ads that may show.'],
      ['Each ad gets an Ad Rank from its bid, quality and the context.'],
      ['The ads are placed in order of Ad Rank.'],
      ['The person clicks. You pay only now, not for the view.'],
      ['The price is what was needed to keep your place in that one auction.'],
    ],
  },
  mistakes: [
    {
      title: 'Chasing the cheapest click',
      body: ['A $0.30 click from people who never buy is more expensive than a $2 click from buyers. Compare cost per order first, then look at CPC.'],
    },
    {
      title: 'Cutting bids when quality is the problem',
      body: [
        'A lower bid makes the click cheaper and also moves your ad down. Look at ',
        { label: 'Quality Score', href: '/glossary/quality-score' },
        ' first: a "Below average" part tells you if the ad or the page needs work.',
      ],
    },
    {
      title: 'One average for the whole account',
      body: ['Clicks on your own brand name are usually cheap and pull the average down. Look at brand and non-brand searches separately, or a rising price stays hidden.'],
    },
    {
      title: 'Treating max CPC as a hard limit',
      body: [
        'Bid adjustments change it. Google says actual CPC ',
        { label: 'can go above your maximum when a bid adjustment is set', href: G.max },
        '. A $2 bid with +50% for mobile is a $3 bid there.',
      ],
    },
  ],
  steps: [
    {
      title: 'Calculate your own maximum',
      body: ['Take profit per order before ads and multiply it by the conversion rate of the campaign. Write this number next to the current average CPC.'],
    },
    {
      title: 'Find what makes the average high',
      body: [
        'Sort keywords by cost and look at those above your maximum. Then open the ',
        { label: 'search terms report', href: '/glossary/search-terms-report' },
        ' and exclude searches that never buy.',
      ],
    },
    {
      title: 'Repair the ad and the page',
      body: ['Put the words of the search into the ad and send the click to a page about exactly that. This can lower the price and raise sales at the same time.'],
    },
    {
      title: 'Change bids last',
      body: [
        'Only now lower the bid or change the target, in one step, and wait two weeks. More causes are in ',
        { label: 'why your Google Ads cost per click is too high', href: '/blog/google-ads-cost-per-click-too-high' },
        '.',
      ],
    },
  ],
  faq: [
    { q: 'What is the CPC formula?', a: 'Average CPC = ad cost / clicks. $300 for 200 clicks is $1.50 per click.' },
    { q: 'Do I pay when someone only sees my ad?', a: 'Not when you pay per click. A view without a click costs nothing in that case.' },
    {
      q: 'Why is my actual CPC lower than my max CPC?',
      a: 'Because you pay only what is needed to clear the minimum and beat the advertiser below you, not your full bid.',
    },
    {
      q: 'What is the difference between CPC and CPA?',
      a: 'CPC is the price of a click, CPA is the price of an order or lead. CPA = CPC / conversion rate: $1.50 / 2% = $75.',
    },
  ],
  bottomLine:
    'CPC tells you what a visitor costs, not whether the visitor was worth it. Calculate the most a click may cost from your profit and conversion rate, then work on the ad and the page before you touch the bid.',
  related: ['conversion-rate', 'click-through-rate', 'quality-score', 'bid-strategy', 'bid-adjustments'],
  sources: [
    { label: 'Google Ads Help: Cost per click (CPC)', href: G.cpc },
    { label: 'Google Ads Help: Actual CPC', href: G.actual },
    { label: 'Google Ads Help: Maximum CPC bid', href: G.max },
    { label: 'Google Ads Help: Average CPC', href: G.avg },
    { label: 'Google Ads Help: About Ad Rank', href: G.rank },
    { label: 'Google Ads Help: Enhanced CPC (ECPC): Definition', href: G.ecpc },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

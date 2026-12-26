import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  rank: 'https://support.google.com/google-ads/answer/1722122',
  thresholds: 'https://support.google.com/google-ads/answer/7634668',
  cpc: 'https://support.google.com/google-ads/answer/6297',
};

const term: GlossaryTerm = {
  slug: 'ad-rank',
  term: 'Ad Rank',
  heading: 'What is Ad Rank?',
  aliases: ['Ad Rank', 'ad rank', 'Ad Rank thresholds', 'ad position'],
  short: 'The score Google uses in every auction to decide if your ad shows and in which position',
  seoTitle: 'What Is Ad Rank in Google Ads? The 6 Factors',
  description:
    'Ad Rank decides if your ad can show and where. See the 6 factors Google uses, how thresholds work, and why a better ad can win with a lower bid.',
  definition:
    'Ad Rank is the set of values Google Ads calculates in every auction to decide whether your ad is eligible to show and, if it is, where it shows compared with other ads. It is based on six factors, including your bid, the quality of your ad and landing page, minimum thresholds and the context of the search.',
  takeaways: [
    'Ad Rank is recalculated for every search and for every ad location on the page.',
    'Bid is one of six factors. Ad quality can let a lower bid win.',
    'An ad below the Ad Rank threshold does not show at all, whatever the bid.',
  ],
  simple:
    'Think of a queue where your place depends on how much you offer and how good your offer is for the shop\'s customers. Ad Rank is your number in that queue, and the queue starts again with every search.',
  rule: {
    title: 'What are the 6 factors of Ad Rank?',
    paragraphs: [
      [
        'Google names ',
        { label: 'six factors', href: G.rank },
        ': your bid, the quality of your ad and landing page, Ad Rank thresholds, how competitive the auction is, the context of the search (words, location, device, time), and the expected impact of your ad assets.',
      ],
      [
        'Your Quality Score summarizes how Google sees your ad quality. Google uses ',
        { label: 'auction-time quality', href: G.rank },
        ', like expected CTR, ad relevance and landing page experience, measured at the moment of the search.',
      ],
    ],
    example: [
      [
        'Google\'s own simplified example: seven ads have Ad Ranks of 80, 50, 30, 10, -10, -30 and -35. The minimum to show anywhere is 0, so the last three do not show.',
      ],
      [
        'The minimum for the top of the page is 40, so only 80 and 50 show above the results. 30 and 10 can show lower on the page. Four of seven ads show, two of them on top.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad Rank example from Google: Ad Ranks 80, 50, 30, 10, -10, -30, -35. Threshold 40 for the top: 80 and 50 show on top. Threshold 0: 30 and 10 show below. The last three do not show',
  },
  share: 'Ad Rank decides if and where your ad shows',
  tables: [
    {
      id: 'ad-rank-factors',
      title: 'Ad Rank factors and what you control',
      intro: [['Some factors are yours to change, some are not.']],
      head: ['Factor', 'You control it?', 'How'],
      rows: [
        ['Bid', 'Yes', 'Max CPC or bid strategy'],
        ['Ad and landing page quality', 'Yes', 'Better ads and pages'],
        ['Ad assets', 'Yes', 'Add sitelinks, calls'],
        ['Thresholds', 'Partly', 'Higher quality lowers them'],
        ['Competition', 'No', 'Changes every search'],
        ['Search context', 'No', 'Words, place, device'],
      ],
      outro: [['Competition and context change with every search, so the same ad can rank differently an hour later.']],
    },
    {
      id: 'ad-rank-vs-quality-score',
      title: 'Ad Rank vs Quality Score',
      intro: [['Two numbers people often mix up.']],
      head: ['Point', 'Ad Rank', 'Quality Score'],
      rows: [
        ['What it is', 'Auction score', 'Diagnostic 1 to 10'],
        ['When', 'Every auction', 'Updated over time'],
        ['You see it', 'No', 'Yes, per keyword'],
      ],
      outro: [
        [
          'You cannot see your Ad Rank. Use ',
          { label: 'Quality Score', href: '/glossary/quality-score' },
          ' and top impression rates to understand it.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Ad Rank work in the auction?',
    paragraphs: [
      [
        'Google calculates Ad Rank twice: first to check if the ad is eligible, then to rank it. ',
        { label: 'Different auctions run for each ad location', href: G.rank },
        ', so top ads are chosen in a different auction from ads lower on the page.',
      ],
      [
        'Thresholds are set at auction time. ',
        { label: 'Lower quality ads have higher thresholds', href: G.thresholds },
        ', higher positions have higher thresholds, and they vary by country, device and the kind of search.',
      ],
      [
        'Ad Rank also sets the price. You pay ',
        { label: 'what is needed to clear the thresholds and beat the ad just below you', href: G.cpc },
        ', which is often less than your maximum bid.',
      ],
    ],
    bullets: [
      ['Someone searches.'],
      ['Google calculates Ad Rank for every eligible ad.'],
      ['Ads below the threshold drop out.'],
      ['The rest are ordered by Ad Rank for each location.'],
      ['Each pays enough to beat the next one down.'],
    ],
  },
  mistakes: [
    { title: 'Only raising bids', body: ['Bid is one of six factors. A better ad and landing page can raise Ad Rank and lower the price at the same time.'] },
    { title: 'Ignoring assets', body: ['Expected impact of assets is part of Ad Rank. Ads without sitelinks or calls give that away.'] },
    { title: 'Expecting the same position every time', body: ['Ad Rank is recalculated for every search. Positions move with competition and context.'] },
    { title: 'Confusing it with Quality Score', body: ['Quality Score is a summary you can see. Ad Rank is the auction score you cannot see.'] },
  ],
  steps: [
    { title: 'Look at top impression rates', body: ['Add "Impr. (Top) %" and "Impr. (Abs. Top) %" to see where your ads show.'] },
    { title: 'Find low quality keywords', body: ['Sort keywords by Quality Score and spend. Fix ad relevance and landing pages first.'] },
    { title: 'Add assets', body: ['Sitelinks, callouts and calls help Ad Rank and the ad\'s size.'] },
    {
      title: 'Then adjust bids',
      body: ['If quality is good and you still lose position, raise bids. Check ', { label: 'impression share', href: '/glossary/impression-share' }, ' lost to rank.'],
    },
  ],
  faq: [
    { q: 'What is Ad Rank in Google Ads?', a: 'The values Google calculates in every auction to decide whether your ad can show and in which position.' },
    { q: 'What affects Ad Rank?', a: 'Your bid, ad and landing page quality, Ad Rank thresholds, auction competition, the context of the search, and the expected impact of your ad assets.' },
    { q: 'Can a lower bid beat a higher one?', a: 'Yes. Ad quality and assets are part of Ad Rank, so a better ad can rank above a higher bid.' },
    { q: 'Can I see my Ad Rank?', a: 'No. You can see Quality Score and top impression rates, which help you understand it.' },
  ],
  bottomLine:
    'Ad Rank decides whether you show and where, and it is recalculated for every search. Improve the parts you control, ad quality, landing pages and assets, before raising bids, because quality lowers both the threshold and the price.',
  related: ['quality-score', 'cost-per-click', 'impression-share', 'ad-auction', 'bid-strategy'],
  sources: [
    { label: 'Google Ads Help: About Ad Rank', href: G.rank },
    { label: 'Google Ads Help: Ad Rank thresholds', href: G.thresholds },
    { label: 'Google Ads Help: Actual cost-per-click (CPC)', href: G.cpc },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

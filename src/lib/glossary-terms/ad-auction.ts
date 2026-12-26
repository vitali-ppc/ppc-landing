import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  cpc: 'https://support.google.com/google-ads/answer/6297',
  rank: 'https://support.google.com/google-ads/answer/1722122',
  thresholds: 'https://support.google.com/google-ads/answer/7634668',
  display: 'https://support.google.com/google-ads/answer/2996564',
};

const term: GlossaryTerm = {
  slug: 'ad-auction',
  term: 'Ad auction',
  heading: 'What is the Google Ads auction?',
  aliases: ['ad auction', 'Ad auction', 'Google Ads auction', 'auction', 'second price auction'],
  short: 'The process Google runs for every search to pick which ads show, in what order, and what each one pays',
  seoTitle: 'What Is the Google Ads Auction? How You Pay Less',
  description:
    'The Google Ads auction runs on every search to pick ads, order them and set prices. See why you often pay less than your bid, and what a reserve price is.',
  definition:
    'The Google Ads auction is the process Google runs every time an ad can show. It first decides which ads are eligible and then ranks them by Ad Rank. Each advertiser pays only what is needed to clear the minimum thresholds and beat the ad just below, so the actual cost per click is often lower than the maximum bid.',
  takeaways: [
    'An auction runs for every search and for every ad location on the page.',
    'You pay enough to beat the next ad down, rounded up to the smallest billable unit, often less than your bid.',
    'If no ad is below you, you pay the reserve price, which depends on your ad quality.',
  ],
  simple:
    'Imagine an auction where the winner pays just one cent more than the second-best offer, and the quality of each offer counts too. That is how Google decides who shows first and how much they pay.',
  rule: {
    title: 'How much do you pay in the Google Ads auction?',
    paragraphs: [
      [
        'Your actual cost per click is ',
        { label: 'what is minimally required to clear the Ad Rank thresholds and beat the Ad Rank of the competitor immediately below you', href: G.cpc },
        '. In the US it is rounded up to the next $0.01.',
      ],
      [
        'If nobody below you clears their threshold, you pay the ',
        { label: 'reserve price: the threshold rounded up to the minimum billable unit', href: G.thresholds },
        '. With low ad quality, that alone can be expensive.',
      ],
    ],
    example: [
      [
        'Google\'s simplified example: five advertisers with Ad Ranks 80, 50, 30, 10 and 5. The minimum for the top is 40, so 80 and 50 show on top. 80 pays just enough to beat 50.',
      ],
      [
        'The minimum below the results is 8, so 30 and 10 show there, and 30 pays just enough to beat 10. The advertiser with 5 does not show and pays nothing. Four ads show, one is left out.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Ads auction example from Google: Ad Ranks 80, 50, 30, 10 and 5. 80 and 50 clear 40 and show on top, 30 and 10 clear 8 and show below, 5 does not show',
  },
  share: 'You pay just enough to beat the ad below you',
  tables: [
    {
      id: 'auction-steps',
      title: 'The two stages of the Google Ads auction',
      intro: [['Google calculates Ad Rank in both stages.']],
      head: ['Stage', 'Question', 'Decided by'],
      rows: [
        ['Eligibility', 'Can the ad show at all?', 'Ad Rank vs threshold'],
        ['Ranking', 'In which position?', 'Ad Rank vs other ads'],
        ['Price', 'How much per click?', 'Ad Rank of the ad below'],
      ],
      outro: [
        [
          'Top ads and lower ads are chosen in ',
          { label: 'different auctions', href: G.rank },
          '. Your ad shows once per location, but can show in more than one location.',
        ],
      ],
    },
    {
      id: 'search-vs-display-auction',
      title: 'Search auction vs Display auction',
      intro: [['Display ads go through a different auction first.']],
      head: ['Point', 'Search', 'Display'],
      rows: [
        ['Runs when', 'Someone searches', 'A site has an ad slot'],
        ['Ranks by', 'Ad Rank', 'Targets, budget, quality'],
        ['Pay per', 'Click, usually', 'Per campaign settings'],
      ],
      outro: [
        [
          'For Display, Google runs ',
          { label: 'an internal auction', href: G.display },
          ' to choose which ads to submit to the site\'s auctions. With Pay for Conversions you pay only for conversions.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does the Google Ads auction work?',
    paragraphs: [
      [
        'When someone searches, Google finds all ads whose keywords match, then calculates Ad Rank for each. Ad Rank combines ',
        { label: 'the bid, auction-time ad quality, thresholds, competition, search context and the expected impact of assets', href: G.cpc },
        '.',
      ],
      [
        'Ads above the results usually cost more. Google sets ',
        { label: 'higher thresholds above search results', href: G.cpc },
        ', so the same ad can pay more on top than below even with nobody under it.',
      ],
      [
        'Competition changes the price too. When two ads are close in Ad Rank, both have a similar chance. When the gap is big, the higher ad wins more surely but may pay more for that certainty.',
      ],
    ],
    bullets: [
      ['Someone searches.'],
      ['Google picks ads with matching keywords.'],
      ['Ad Rank is calculated, ads below the threshold drop out.'],
      ['The rest are ranked for each location on the page.'],
      ['Each pays enough to beat the ad below, or the reserve price.'],
    ],
  },
  mistakes: [
    { title: 'Thinking the highest bid wins', body: ['Ad quality and assets are part of Ad Rank. A better ad can win with a lower bid.'] },
    { title: 'Expecting to pay your max bid', body: ['You usually pay less. The max bid is the most you will pay for a click, with some exceptions such as bid adjustments.'] },
    { title: 'Forgetting the reserve price', body: ['With no competitor below, you still pay the threshold. Low quality makes that threshold high.'] },
    { title: 'Same price on top and below', body: ['Top positions have higher thresholds. Expect a higher CPC there.'] },
  ],
  steps: [
    { title: 'Compare max CPC and actual CPC', body: ['A big gap means little competition just below you.'] },
    { title: 'Raise quality first', body: ['Better ads and landing pages lower thresholds and the price you pay.'] },
    { title: 'Check who you meet', body: ['Auction insights shows which advertisers compete with you and how often.'] },
    {
      title: 'Watch top position costs',
      body: ['If top costs much more, test if the position pays off. See ', { label: 'Ad Rank', href: '/glossary/ad-rank' }, '.'],
    },
  ],
  faq: [
    { q: 'How does the Google Ads auction work?', a: 'For every search Google checks which ads are eligible, ranks them by Ad Rank, and charges each enough to beat the ad below.' },
    { q: 'Why do I pay less than my max CPC?', a: 'You pay only what is needed to clear the thresholds and beat the next ad down, rounded up to the smallest billable unit.' },
    { q: 'What is the reserve price?', a: 'What you pay when no competitor is below you: the Ad Rank threshold rounded up to the minimum billable unit.' },
    { q: 'Do ads on top cost more?', a: 'Usually yes. Thresholds are higher above search results, so actual CPCs there are often higher.' },
  ],
  bottomLine:
    'The auction runs on every search and rewards both bid and quality. You pay to beat the ad below you, not your full bid, so improving ad quality is the cheapest way to win better positions.',
  related: ['ad-rank', 'cost-per-click', 'quality-score', 'auction-insights', 'impression-share'],
  sources: [
    { label: 'Google Ads Help: Actual cost-per-click (CPC)', href: G.cpc },
    { label: 'Google Ads Help: About Ad Rank', href: G.rank },
    { label: 'Google Ads Help: Ad Rank thresholds', href: G.thresholds },
    { label: 'Google Ads Help: About the Display Network ad auction', href: G.display },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

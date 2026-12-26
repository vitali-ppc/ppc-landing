import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  top: 'https://support.google.com/google-ads/answer/7501826',
  insights: 'https://support.google.com/google-ads/answer/2579754',
};

const term: GlossaryTerm = {
  slug: 'top-of-page-rate',
  term: 'Top of page rate',
  heading: 'What is top of page rate in Google Ads?',
  aliases: ['top of page rate', 'top impression rate', 'Impr. (Top) %', 'absolute top impression rate', 'Impr. (Abs. Top) %', 'absolute top of page rate'],
  short: 'The share of your Search ad impressions shown above the organic results, and the share shown as the very first ad',
  seoTitle: 'What Is Top of Page Rate in Google Ads?',
  description:
    'Top of page rate is the share of your Search ad impressions shown above the organic results. See absolute top rate, an example and why not to bid on it.',
  definition:
    'Top of page rate is the percentage of your Search ad impressions that appeared among the top ads, above the unpaid search results. Its sister metric, absolute top rate, counts only impressions where your ad was the very first ad. In columns they are called Impr. (Top) % and Impr. (Abs. Top) %, and they show where your ads appear, not how often you win.',
  takeaways: [
    'Top rate: any position above the organic results.',
    'Absolute top rate: only the very first ad.',
    'Google advises against using these rates as bid targets.',
  ],
  simple:
    'Think of a bookshop. Top of page rate says how often your book was on the front table at all. Absolute top rate says how often it was the first book people saw.',
  rule: {
    title: 'How are the two rates counted?',
    paragraphs: [
      [
        'Search top impression rate is ',
        { label: 'the percent of your ad impressions that are shown among top ads', href: G.top },
        '. Search absolute top impression rate is the percent shown as the very first ad among top ads.',
      ],
      [
        'Both count the most prominent impression for a given search, so at most one impression per advertiser per search. The Campaigns table, by contrast, counts every impression, even several on one page.',
      ],
    ],
    example: [
      [
        'Google\'s example: out of ',
        { label: '100 impressions, 20 appear above the organic results', href: G.insights },
        ', so top of page rate is 20%.',
      ],
      ['If 10 of those 100 impressions were the first ad above the organic results, absolute top rate is 10%.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google example: 100 impressions, 20 above the organic results give a 20% top of page rate, 10 as the very first ad give a 10% absolute top rate',
  },
  share: 'Top of page rate: above organic vs very first ad',
  tables: [
    {
      id: 'top-metrics',
      title: 'Top metrics in Google Ads',
      intro: [['From Google\'s page on top and absolute top metrics.']],
      head: ['Metric', 'What it measures', 'Use as bid target?'],
      rows: [
        ['Impr. (Top) %', 'Your impressions shown among top ads', 'No'],
        ['Impr. (Abs. Top) %', 'Your impressions shown as first ad', 'No'],
        ['Search top IS', 'Top impressions vs eligible ones', 'Yes'],
        ['Search abs. top IS', 'First-ad impressions vs eligible ones', 'Yes'],
      ],
      outro: [
        [
          'The share metrics are what ',
          { label: 'target impression share', href: '/glossary/target-impression-share' },
          ' bids on.',
        ],
      ],
    },
    {
      id: 'rate-vs-share',
      title: 'Rate vs share: what is the difference?',
      intro: [['Both look similar but divide by different things.']],
      head: ['Point', 'Top of page rate', 'Top impression share'],
      rows: [
        ['Divided by', 'Your impressions', 'Impressions you were eligible for'],
        ['Answers', 'Where did my ads show?', 'How many top spots did I miss?'],
        ['Lost to', 'Not reported', 'Budget or Ad Rank'],
      ],
      outro: [
        ['See ', { label: 'impression share', href: '/glossary/impression-share' }, ' for the lost share columns.'],
      ],
    },
  ],
  how: {
    title: 'How to read top of page rate',
    paragraphs: [
      [
        'Use the rates to explain CTR changes caused by where your ads appear. Google does ',
        { label: 'not recommend using them as a bid target', href: G.top },
        ': they may fall as bids rise, because higher bids can get you into more competitive auctions in a worse location.',
      ],
      [
        'To compare with rivals, open ',
        { label: 'auction insights', href: G.insights },
        '. There the same ideas are called top of page rate and absolute top of the page rate, for Search campaigns only.',
      ],
      ['Search partners do not distinguish top from other positions, so they are not part of these metrics.'],
    ],
    bullets: [
      ['Add Impr. (Top) % and Impr. (Abs. Top) % columns.'],
      ['Read them next to CTR.'],
      ['Compare rivals in auction insights.'],
      ['Bid on top impression share, not on the rate.'],
      ['Check lost top IS (budget) and (rank).'],
    ],
  },
  mistakes: [
    { title: 'Bidding to the rate', body: ['The rate can drop as bids rise.'] },
    { title: 'Confusing rate and share', body: ['Rate divides by your impressions, share by eligible ones.'] },
    { title: 'Counting partners', body: ['Search partners are not included.'] },
    { title: 'Treating it as average position', body: ['It shows placement on the page, not order against other ads.'] },
  ],
  steps: [
    { title: 'Add the columns', body: ['Top and absolute top rates.'] },
    {
      title: 'Compare rivals',
      body: ['Use ', { label: 'auction insights', href: '/glossary/auction-insights' }, '.'],
    },
    {
      title: 'Set a share goal',
      body: ['Use ', { label: 'target impression share', href: '/glossary/target-impression-share' }, '.'],
    },
    {
      title: 'Fix Ad Rank',
      body: ['See ', { label: 'Ad Rank', href: '/glossary/ad-rank' }, '.'],
    },
  ],
  faq: [
    { q: 'What is top of page rate?', a: 'The percentage of your Search ad impressions shown among the top ads, above the organic results.' },
    { q: 'What is absolute top impression rate?', a: 'The percentage of your impressions shown as the very first ad among the top ads.' },
    { q: 'Should I bid to improve top of page rate?', a: 'Google does not recommend it, because the rate can fall as bids rise. Use top impression share as the target instead.' },
    { q: 'Are search partners included?', a: 'No. Search partners do not distinguish top from other positions.' },
  ],
  bottomLine:
    'Top of page rate tells you where your Search ads appeared. Read it to explain CTR, compare it in auction insights, and set bids on top impression share rather than on the rate itself.',
  related: ['impression-share', 'target-impression-share', 'auction-insights', 'ad-rank'],
  sources: [
    { label: 'Google Ads Help: About top and absolute top metrics', href: G.top },
    { label: 'Google Ads Help: Use auction insights to compare performance', href: G.insights },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  tis: 'https://support.google.com/google-ads/answer/9121108',
  is: 'https://support.google.com/google-ads/answer/7103386',
  top: 'https://support.google.com/google-ads/answer/14660113',
};

const term: GlossaryTerm = {
  slug: 'target-impression-share',
  term: 'Target impression share',
  heading: 'What is Target impression share bidding?',
  aliases: ['Target impression share', 'target impression share', 'Target IS', 'TIS bidding'],
  short: 'An automated bid strategy that aims to show your ad a set share of the time: anywhere, at the top, or first',
  seoTitle: 'What Is Target Impression Share Bidding?',
  description:
    'Target impression share sets bids to show your ad a chosen share of the time: at the top, first, or anywhere. See the 3 placements and the max CPC cap.',
  definition:
    'Target impression share is an automated bid strategy in Google Ads Search campaigns. You pick a placement (anywhere, top or absolute top) and a share, such as 65%, and Google sets CPC bids to show your ad that often in that place. It aims for visibility, not conversions, and works best for brand terms.',
  takeaways: [
    'Three placements: anywhere on the page, top ads, or absolute top (the first ad).',
    'It buys visibility, not sales. Google suggests it for brand terms and awareness.',
    'Set a max CPC cap, but not too low, or the target becomes unreachable.',
  ],
  simple:
    'You tell Google: "When people search my brand, show me first 90 times out of 100." Google raises the bid as needed to make that happen, up to the limit you set.',
  rule: {
    title: 'What are the three placements?',
    paragraphs: [
      [
        'Google defines them: ',
        { label: 'Top = ads next to the top organic results; Absolute top = the first ad among top ads; Anywhere = anywhere among results', href: G.tis },
        '.',
      ],
      [
        'Impression share here ',
        { label: 'only counts the Google Search Network, not Search Partners', href: G.tis },
        '.',
      ],
    ],
    example: [
      [
        'Google\'s example: a target of 65% on absolute top. Google sets CPC bids to show your ad first 65% of the total possible times it could show.',
      ],
      [
        'With 1,000 eligible searches that is about 650 times in first place. A max CPC cap set too low can stop it well before that.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Target impression share example from Google: 65% on absolute top means about 650 first places out of 1,000 eligible searches, limited by the max CPC cap',
  },
  share: 'Target impression share: a set share of top spots',
  tables: [
    {
      id: 'tis-placements',
      title: 'Which placement to pick?',
      intro: [['Placement definitions from Google Ads Help.']],
      head: ['Placement', 'Where the ad shows', 'Typical use'],
      rows: [
        ['Absolute top', 'First ad among top ads', 'Own brand terms'],
        ['Top', 'Next to top organic results', 'Visibility on key terms'],
        ['Anywhere', 'Anywhere among results', 'Cheap broad presence'],
      ],
      outro: [
        [
          'Top ads are ',
          { label: 'generally above the organic results, but can show below them', href: G.tis },
          ', depending on the search.',
        ],
      ],
    },
    {
      id: 'tis-vs-conversion-bidding',
      title: 'Target impression share vs conversion bidding',
      intro: [['Different goals, different strategies.']],
      head: ['Point', 'Target impression share', 'Maximize conversions'],
      rows: [
        ['Goal', 'Be seen', 'Get conversions'],
        ['Needs conversion data', 'No', 'Yes'],
        ['Main control', 'Share and max CPC', 'Budget'],
      ],
      outro: [
        [
          'See ',
          { label: 'Maximize conversions', href: '/glossary/maximize-conversions' },
          ' for the conversion side.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Target impression share work?',
    paragraphs: [
      [
        'It can run as a standard strategy in one campaign or as a ',
        { label: 'portfolio strategy across several campaigns', href: G.tis },
        '.',
      ],
      [
        'The max CPC limit is a cap on every bid the strategy sets. Google warns: ',
        { label: 'do not set it too low', href: G.tis },
        ', or it can block the strategy from reaching your goal.',
      ],
      [
        'Existing ',
        { label: 'bid adjustments are not used', href: G.tis },
        ', except a device adjustment of -100% to stop showing on a device.',
      ],
    ],
    bullets: [
      ['Pick the placement: absolute top, top or anywhere.'],
      ['Set the share you want, for example 90%.'],
      ['Set a max CPC cap you can live with.'],
      ['Google raises or lowers bids to hit the share.'],
      ['Watch impression share and average CPC weekly.'],
    ],
  },
  mistakes: [
    { title: 'Using it for sales', body: ['It does not try to get conversions, only visibility.'] },
    { title: 'Max CPC too low', body: ['The target cannot be reached and the strategy stalls.'] },
    { title: 'No cap at all on generic terms', body: ['Competitive terms can push CPC very high.'] },
    { title: '100% on every keyword', body: ['Google says it will not fit every situation.'] },
  ],
  steps: [
    { title: 'Keep it for brand', body: ['The case Google gives first: 100% for your brand search.'] },
    { title: 'Check current share', body: ['See where you stand in impression share columns first.'] },
    { title: 'Set a sane cap', body: ['High enough to win, low enough to protect the budget.'] },
    {
      title: 'Read the auction',
      body: ['Use ', { label: 'auction insights', href: '/glossary/auction-insights' }, ' to see who bids on your brand.'],
    },
  ],
  faq: [
    { q: 'What is Target impression share?', a: 'An automated bid strategy that sets bids to show your ad a chosen share of the time, at the absolute top, top or anywhere on results.' },
    { q: 'What is absolute top?', a: 'The first ad among the top ads on the search results page.' },
    { q: 'When should I use Target impression share?', a: 'Google suggests it for brand terms and for raising brand awareness, not for every campaign.' },
    { q: 'Does it include Search Partners?', a: 'No. Impression share only includes the Google Search Network.' },
  ],
  bottomLine:
    'Target impression share buys a place on the page, not a sale. Use it for your brand terms, pick the placement carefully and set a max CPC cap high enough to work.',
  related: ['impression-share', 'bid-strategy', 'auction-insights', 'maximize-conversions', 'ad-rank'],
  sources: [
    { label: 'Google Ads Help: About Target impression share bidding', href: G.tis },
    { label: 'Google Ads Help: Improve your impression share', href: G.is },
    { label: 'Google Ads Help: Google Ads update to top Search ads definitions', href: G.top },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

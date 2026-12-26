import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  qs: 'https://support.google.com/google-ads/answer/6167118',
  improve: 'https://support.google.com/google-ads/answer/6167130',
  rotation: 'https://support.google.com/google-ads/answer/112876',
};

const term: GlossaryTerm = {
  slug: 'ad-relevance',
  term: 'Ad relevance',
  heading: 'What is ad relevance in Google Ads?',
  aliases: ['ad relevance', 'Ad Relevance', 'ad relevance score', 'ad relevance status'],
  short: 'A Quality Score component that shows how closely your ad matches the intent behind a search',
  seoTitle: 'What Is Ad Relevance in Google Ads?',
  description:
    'Ad relevance shows how closely your ad matches the intent behind a search. See how Google rates it, where to find it and how to fix Below average.',
  definition:
    'Ad relevance is one of the three components of Quality Score in Google Ads. It shows how closely your ad matches the intent behind a user\'s search. Each Search keyword gets a status of Above average, Average or Below average, based on a comparison with other advertisers whose ads showed for the exact same search over the last 90 days.',
  takeaways: [
    'Three statuses: Above average, Average, Below average.',
    'Compared with other advertisers on the same search, last 90 days.',
    'Usual fix: split mixed ad groups into tighter themes.',
  ],
  simple:
    'Someone asks a shop assistant for wedding bands, and the assistant talks about engagement rings. The answer is close, but not what was asked. Ad relevance measures that gap between the search and your ad.',
  rule: {
    title: 'How does Google rate ad relevance?',
    paragraphs: [
      [
        'Quality Score combines expected CTR, landing page experience and ',
        { label: 'ad relevance: how closely your ad matches the intent behind a user\'s search', href: G.qs },
        '.',
      ],
      [
        'Each component gets Above average, Average or Below average against other advertisers who showed for the exact same search in the last 90 days. Average or Below average may point to an opportunity to improve.',
      ],
    ],
    example: [
      [
        'Google\'s example: if you sell rings, keep ',
        { label: 'one group of keywords for "engagement rings" and another for "wedding bands"', href: G.improve },
        '.',
      ],
      ['Each group then gets ads written for its own searches, instead of one ad trying to fit both.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad relevance example from Google: one ad group with engagement rings and wedding bands is split into two themed ad groups, each with its own matching ad',
  },
  share: 'Ad relevance: does your ad answer the search?',
  tables: [
    {
      id: 'relevance-statuses',
      title: 'Ad relevance statuses and what to do',
      intro: [['Based on Google\'s Quality Score pages.']],
      head: ['Status', 'Meaning', 'Action'],
      rows: [
        ['Above average', 'Better match than most rivals', 'Keep the theme'],
        ['Average', 'About as relevant as rivals', 'Tighten ad text'],
        ['Below average', 'Weaker match than rivals', 'Split the ad group'],
      ],
      outro: [['If the column shows a dash, there are not enough exact searches to rate the keyword.']],
    },
    {
      id: 'qs-components',
      title: 'The three Quality Score components',
      intro: [['Ad relevance is one of three.']],
      head: ['Component', 'Measures', 'Usual fix'],
      rows: [
        ['Expected CTR', 'Chance your ad is clicked', 'Clearer benefit, call to action'],
        ['Ad relevance', 'Ad matches search intent', 'Tighter ad groups'],
        ['Landing page experience', 'Page is relevant, useful', 'Match the page to the ad'],
      ],
      outro: [['See ', { label: 'Quality Score', href: '/glossary/quality-score' }, ' for the full score.']],
    },
  ],
  how: {
    title: 'How to improve ad relevance',
    paragraphs: [
      [
        'Look for ad groups with many different keywords that one ad cannot cover, and ',
        { label: 'split them into ad groups that better match the searches', href: G.improve },
        '. Group keywords into themes by product, service or category.',
      ],
      ['Make sure the details in your ad match the intent of your keywords. Moving the same ad group to another campaign or account does not change ad quality.'],
      [
        'Relevance matters beyond the score: ',
        { label: 'Ad Rank considers landing page experience and ad relevance', href: G.rotation },
        ' when deciding your position and whether your ad shows at all.',
      ],
    ],
    bullets: [
      ['Add the Ad Relevance column to the Keywords table.'],
      ['Sort by Below average.'],
      ['Split ad groups with mixed themes.'],
      ['Use the keyword theme in headlines.'],
      ['Recheck after new data builds up.'],
    ],
  },
  mistakes: [
    { title: 'Stuffing keywords', body: ['Relevance is about intent, not repeating words.'] },
    { title: 'One ad for many themes', body: ['Mixed ad groups cannot get a matching ad.'] },
    { title: 'Moving ad groups', body: ['Moving campaigns or accounts does not change ad quality.'] },
    { title: 'Optimizing the score itself', body: ['Google calls Quality Score a diagnostic, not a KPI.'] },
  ],
  steps: [
    { title: 'Find Below average', body: ['Keywords table, Ad Relevance column.'] },
    { title: 'Split by theme', body: ['One theme per ad group.'] },
    {
      title: 'Rewrite the ad',
      body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'],
    },
    {
      title: 'Check Ad Rank',
      body: ['See ', { label: 'Ad Rank', href: '/glossary/ad-rank' }, '.'],
    },
  ],
  faq: [
    { q: 'What is ad relevance?', a: 'A Quality Score component showing how closely your ad matches the intent behind a user\'s search.' },
    { q: 'How is ad relevance rated?', a: 'Above average, Average or Below average, compared with other advertisers on the exact same search over the last 90 days.' },
    { q: 'How do I fix Below average ad relevance?', a: 'Split ad groups with many unrelated keywords into tighter themes and make the ad text match the keyword intent.' },
    { q: 'Where do I see ad relevance?', a: 'In the Keywords table: add the Ad Relevance column from the Quality score section.' },
  ],
  bottomLine:
    'Ad relevance tells you whether your ad answers what people searched. Keep ad groups to one theme, write ads for that theme, and use the status as a diagnostic, not a target.',
  related: ['quality-score', 'ad-rank', 'responsive-search-ads', 'click-through-rate', 'landing-page'],
  sources: [
    { label: 'Google Ads Help: About Quality Score for Search campaigns', href: G.qs },
    { label: 'Google Ads Help: 5 ways to use Quality Score to improve your performance', href: G.improve },
    { label: 'Google Ads Help: Use ad rotation', href: G.rotation },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

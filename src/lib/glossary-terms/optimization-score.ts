import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/9061546',
  recs: 'https://support.google.com/google-ads/answer/3448398',
};

const term: GlossaryTerm = {
  slug: 'optimization-score',
  term: 'Optimization score',
  heading: 'What is optimization score in Google Ads?',
  aliases: ['optimization score', 'Google Ads optimization score', 'optimisation score', 'account optimization score', 'recommendations score'],
  short: "Google's 0-100% estimate of how well an account is set to perform, shown with recommendations that raise it",
  seoTitle: 'Optimization Score in Google Ads: What It Measures',
  description:
    'Optimization score is a 0-100% estimate of how well your Google Ads account is set up. See how it is calculated, which campaigns get one, and why a higher score is not the same as more profit.',
  definition:
    'Optimization score is an estimate of how well a Google Ads account is set to perform, from 0 to 100%, where 100% means the account can perform at its full potential. It comes with a list of recommendations, each showing how much it would raise the score. It is calculated in real time, and applying or dismissing recommendations changes it.',
  takeaways: [
    'A 0-100% estimate, not a result.',
    'Comes with recommendations that move it.',
    'Dismissing a recommendation also changes it.',
  ],
  simple:
    "Optimization score is Google's checklist grade for your account: it says how many of Google's suggestions you have dealt with.",
  rule: {
    title: 'How is it calculated?',
    paragraphs: [
      [
        'In real time, from statistics, settings and status of your account and campaigns, the impact of available recommendations and recent history. ',
        { label: 'Applying or dismissing these recommendations changes the overall optimization score', href: G.about },
        '.',
      ],
    ],
    example: [
      ['Each recommendation shows its impact in percentage points.'],
      ['Dismissing one that does not fit your business also updates the score.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Optimization score: account stats, settings and recommendations produce a 0 to 100 percent estimate; applying or dismissing recommendations changes it',
  },
  share: 'Optimization score: Google\'s 0-100% estimate',
  tables: [
    {
      id: 'opt-score-where',
      title: 'Where it is shown',
      intro: [["From Google's About optimization score."]],
      head: ['Item', 'Detail'],
      rows: [
        ['Levels', 'Campaign, account and manager account'],
        ['Campaign types', 'Search, Display, Video Action, App, Performance Max, Demand Gen, Shopping'],
        ['Status', 'Active campaigns only'],
      ],
    },
    {
      id: 'opt-score-icons',
      title: 'Status icons next to the focus',
      intro: [['Same article.']],
      head: ['Icon', 'Meaning'],
      rows: [
        ['Green checkmark', 'Focus based on your bid strategy'],
        ['Yellow question mark', 'Focus based on a recommendation'],
        ['Red minus', 'Defaulted to a conversion focus'],
      ],
    },
  ],
  how: {
    title: 'How to use it',
    paragraphs: [
      [
        'Read each recommendation against your own goals. Google says the Recommendations page ',
        { label: "doesn't predict whether your ads will do", href: G.recs },
        ' well; it shows estimates based on historical data.',
      ],
      ['The score and recommendations can change with your settings and with trends in the ads ecosystem, so a new score can appear without any change from you.'],
    ],
    bullets: [
      ['Apply what fits your goals.'],
      ['Dismiss what does not.'],
      ['Judge the account by results, not the score.'],
    ],
  },
  mistakes: [
    { title: 'Chasing 100%', body: ['It is a setup estimate, not profit.'] },
    { title: 'Applying everything', body: ['Read each against your own goals first.'] },
    { title: 'Ignoring the focus', body: ['A red minus means no clear bid strategy goal.'] },
  ],
  steps: [
    { title: 'Ad quality', body: ['See ', { label: 'Ad strength', href: '/glossary/ad-strength' }, '.'] },
    { title: 'Keyword quality', body: ['See ', { label: 'Quality Score', href: '/glossary/quality-score' }, '.'] },
    { title: 'Bid goals', body: ['See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, '.'] },
    { title: 'Full guide', body: ['Read our ', { label: 'Google Ads optimization score: what\'s a good score', href: '/blog/google-ads-optimization-score' }, '.'] },
  ],
  faq: [
    { q: 'What is a good optimization score?', a: '100% means the account can perform at its full potential by Google\'s estimate. Judge recommendations against your goals rather than chasing the number.' },
    { q: 'Does dismissing recommendations change the score?', a: 'Yes. Applying or dismissing recommendations changes the overall score.' },
    { q: 'Which campaigns have an optimization score?', a: 'Active Search, Display, Video Action, App, Performance Max, Demand Gen and Shopping campaigns.' },
  ],
  bottomLine:
    "Optimization score shows how much of Google's advice you have handled, not how profitable the account is. Apply what fits, dismiss what does not, and measure results.",
  related: ['ad-strength', 'quality-score', 'smart-bidding', 'performance-planner', 'manager-account'],
  sources: [
    { label: 'Google Ads Help: About optimization score', href: G.about },
    { label: 'Google Ads Help: About recommendations', href: G.recs },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

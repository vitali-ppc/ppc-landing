import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up.
const G = {
  custom: 'https://support.google.com/google-ads/answer/6261395',
  faq: 'https://support.google.com/google-ads/answer/13826584',
};

const term: GlossaryTerm = {
  slug: 'ab-testing',
  term: 'A/B testing',
  heading: 'What is A/B testing in Google Ads?',
  aliases: ['A/B testing', 'A/B tests', 'A/B test', 'custom experiments', 'custom experiment'],
  short: 'Splitting a campaign\'s traffic or budget between the original and a changed version to see which wins',
  seoTitle: 'What Is A/B Testing in Google Ads? Custom Experiments',
  description:
    'A/B testing in Google Ads runs a changed copy of a campaign against the original on a split of traffic. See splits, how long to run it and the limits.',
  definition:
    'A/B testing in Google Ads, done with custom experiments, runs a changed version of a campaign alongside the original and splits the traffic and budget between them, so you can compare results before applying the change. Google recommends running the test for at least 4 to 6 weeks.',
  takeaways: [
    'The split cannot change once it is set.',
    'Run at least 4 to 6 weeks, or 1 to 2 conversion cycles.',
    'Only one experiment runs at a time per campaign.',
  ],
  simple:
    'Half the shoppers walk past the old window display, half past the new one. After a month you count who came in. That is an A/B test, done for a campaign.',
  rule: {
    title: 'How does a custom experiment split traffic?',
    paragraphs: [
      [
        'The experiment ',
        { label: "shares your original campaign's traffic (and budget)", href: G.custom },
        '. For Search you choose a cookie-based split, where each person sees only one version, or a search-based split, where the same person can see both. Display always uses cookies.',
      ],
      ['You cannot change the split after setup; for a different split you create a new experiment.'],
    ],
    example: [
      ['Made-up numbers: a Search campaign spends $100 a day. You test a new bid strategy, and the custom experiment splits the budget evenly between the two arms.'],
      ['Each arm gets about $50 a day. After 6 weeks you compare conversions and cost per conversion and keep the winner.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: a $100 a day Search campaign split 50/50, about $50 to the original and $50 to the experiment, compared after 6 weeks',
  },
  share: 'A/B test: split the campaign, keep the winner',
  tables: [
    {
      id: 'split-types',
      title: 'Cookie-based vs search-based split',
      intro: [['Search campaigns only; Display always uses cookies.']],
      head: ['Point', 'Cookie-based', 'Search-based'],
      rows: [
        ['Each person sees', 'One version only', 'Possibly both'],
        ['Audience lists', 'Need at least 10,000 users', 'No such note'],
        ['Display campaigns', 'Always used', 'Not available'],
      ],
    },
    {
      id: 'experiment-limits',
      title: 'Custom experiment rules',
      intro: [["From Google's pages on custom experiments."]],
      head: ['Rule', 'Detail'],
      rows: [
        ['Campaign types', 'Search, Display, Video, Hotel'],
        ['Not available', 'App and Shopping'],
        ['At once', 'Up to 5 scheduled, 1 running'],
        ['Base campaign', 'Must stay active'],
        ['Ending', 'Winner chosen, loser pauses'],
      ],
    },
  ],
  how: {
    title: 'How to run an A/B test in Google Ads',
    paragraphs: [
      [
        'Go to Experiments in the Campaigns menu, choose A/B test, then Custom experiment. You can schedule ',
        { label: 'up to 5 experiments but run only one at a time', href: G.custom },
        '. If the base campaign is paused or ends early, the experiment stops serving. Changes to the original are not copied to the experiment.',
      ],
      [
        'Google recommends running ',
        { label: 'at least 4-6 weeks', href: G.faq },
        ', longer with a long conversion delay. Auto-apply can push the winning change to the original campaign, but an experiment ended by hand is never applied.',
      ],
    ],
    bullets: [
      ['Pick one change to test.'],
      ['Create the custom experiment and choose the split.'],
      ['Set a success metric and dates.'],
      ['Change nothing while it runs.'],
      ['Apply the winner at the end.'],
    ],
  },
  mistakes: [
    { title: 'Testing several changes at once', body: ['You will not know which one worked.'] },
    { title: 'Stopping early', body: ['Wait 4 to 6 weeks or 1 to 2 conversion cycles.'] },
    { title: 'Editing during the test', body: ['Changes make results harder to read.'] },
    { title: 'Ending it by hand', body: ['Manually ended experiments are not applied.'] },
  ],
  steps: [
    {
      title: 'Know your delay',
      body: ['See ', { label: 'conversion window', href: '/glossary/conversion-window' }, '.'],
    },
    {
      title: 'Measure true lift',
      body: ['See ', { label: 'conversion lift', href: '/glossary/conversion-lift' }, '.'],
    },
    {
      title: 'Test bidding safely',
      body: ['See ', { label: 'learning phase', href: '/glossary/learning-phase' }, '.'],
    },
  ],
  faq: [
    { q: 'How do I A/B test in Google Ads?', a: 'Create a custom experiment from a campaign, choose the traffic split and dates, and compare it with the original.' },
    { q: 'How long should an A/B test run?', a: 'Google recommends at least 4 to 6 weeks, or 1 to 2 conversion cycles, longer with a long conversion delay.' },
    { q: 'Can I change the split mid-test?', a: 'No. For a different split you need to create a new experiment.' },
  ],
  bottomLine:
    'Test one change at a time with a custom experiment, use a cookie-based split, and leave it alone for at least 4 to 6 weeks. Then apply the winner.',
  related: ['conversion-lift', 'incrementality', 'learning-phase', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: Set up a custom experiment', href: G.custom },
    { label: 'Google Ads Help: Experiments FAQs', href: G.faq },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

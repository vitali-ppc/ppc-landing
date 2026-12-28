import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  marginal: 'https://support.google.com/google-ads/answer/12850633',
  tcpa: 'https://support.google.com/google-ads/answer/6268632',
};

const term: GlossaryTerm = {
  slug: 'marginal-cpa',
  term: 'Marginal CPA',
  full: 'Marginal cost per acquisition',
  heading: 'What is marginal CPA in Google Ads?',
  aliases: ['marginal CPA', 'Marginal CPA', 'marginal cost per conversion'],
  short: 'What the next extra conversions cost you, not what conversions cost on average',
  seoTitle: 'What Is Marginal CPA in Google Ads?',
  description:
    'Marginal CPA is the cost of each extra conversion you buy with extra spend. See the formula, a worked example and why it differs from average CPA.',
  definition:
    'Marginal CPA is the cost of the additional conversions you get from additional spend: extra cost divided by extra conversions. Average CPA divides all cost by all conversions, so it hides how expensive the last conversions were. Google calls the marginal idea foundational to how its bid optimization works.',
  takeaways: [
    'Marginal CPA = extra cost / extra conversions.',
    'It can sit far above your average CPA.',
    'Target CPA is an average, not a marginal cap.',
  ],
  simple:
    'The first buyers are cheap to reach; each extra one costs more. Average CPA mixes the cheap and the dear. Marginal CPA asks only: what did the last few cost?',
  rule: {
    title: 'How do you calculate marginal CPA?',
    paragraphs: [
      ['Marginal CPA = (new cost minus old cost) / (new conversions minus old conversions).'],
      [
        'Google defines marginal ROI as ',
        { label: 'the additional return-on-investment you get from additional spend', href: G.marginal },
        '; marginal CPA is the same idea for conversions: the cost of driving additional conversions.',
      ],
    ],
    example: [
      ['Made-up numbers: at $1,000 a month you get 50 conversions, an average CPA of $1,000 / 50 = $20.'],
      ['You raise spend to $1,200 and get 55 conversions. Average CPA is now $1,200 / 55 = $21.82, which looks fine.'],
      ['But the 5 extra conversions cost $200, so marginal CPA is $200 / 5 = $40, twice the old average.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: $1,000 buys 50 conversions at $20 average; $1,200 buys 55, average $21.82, but the extra 5 cost $200, a $40 marginal CPA',
  },
  share: 'Marginal CPA = extra cost / extra conversions',
  tables: [
    {
      id: 'marginal-vs-average',
      title: 'Marginal CPA vs average CPA',
      intro: [['Same campaign, two different questions.']],
      head: ['Point', 'Average CPA', 'Marginal CPA'],
      rows: [
        ['Formula', 'All cost / all conversions', 'Extra cost / extra conversions'],
        ['Answers', 'What did conversions cost?', 'What did the last ones cost?'],
        ['Example above', '$21.82', '$40'],
        ['Shown in Google Ads', 'Yes, Cost / conv.', 'No, you calculate it'],
      ],
    },
    {
      id: 'marginal-decision',
      title: 'How to read marginal CPA',
      intro: [['Compare it with what one more conversion is worth to you.']],
      head: ['If marginal CPA is', 'Then'],
      rows: [
        ['Below what a conversion is worth', 'Extra spend still pays'],
        ['About what it is worth', 'You are near the limit'],
        ['Above what it is worth', 'The extra spend loses money'],
      ],
      outro: [['See ', { label: 'contribution margin', href: '/glossary/contribution-margin' }, ' for what a sale is worth.']],
    },
  ],
  how: {
    title: 'How does marginal CPA relate to Smart Bidding?',
    paragraphs: [
      [
        'Google says Maximize conversions, with or without a Target CPA, performs best when it can ',
        { label: 'optimize for the most cost-efficient conversions with as much flexibility as possible', href: G.marginal },
        '. Narrow targeting chosen from average CPA by segment can be misleading, because averages miss the value of marginal conversions in each auction.',
      ],
      [
        'Target CPA itself is an average: ',
        { label: 'some conversions may cost more or less than your target', href: G.tcpa },
        ', and Google tries to keep the overall cost per conversion equal to it. A target set too low can make you miss clicks that would have converted.',
      ],
    ],
    bullets: [
      ['Note cost and conversions before a budget change.'],
      ['Change the budget and wait 1 to 2 conversion cycles.'],
      ['Divide the extra cost by the extra conversions.'],
      ['Compare the result with what a conversion is worth.'],
    ],
  },
  mistakes: [
    { title: 'Judging growth by average CPA', body: ['The average barely moves while the last conversions get expensive.'] },
    { title: 'Reading too soon', body: ['Late conversions arrive after the click date.'] },
    { title: 'Reading Target CPA as a cap', body: ['It is an average; single conversions can cost more.'] },
  ],
  steps: [
    {
      title: 'Know your break-even',
      body: ['See ', { label: 'break-even ROAS', href: '/glossary/break-even-roas' }, '.'],
    },
    {
      title: 'Set a realistic target',
      body: ['See ', { label: 'Target CPA', href: '/glossary/target-cpa' }, '.'],
    },
    {
      title: 'Test with care',
      body: ['See ', { label: 'incrementality', href: '/glossary/incrementality' }, ' for what ads really add.'],
    },
  ],
  faq: [
    { q: 'What is marginal CPA?', a: 'The cost of the additional conversions you get from additional spend: extra cost divided by extra conversions.' },
    { q: 'Why is marginal CPA higher than average CPA?', a: 'The average mixes cheap early conversions with the last, dearer ones; marginal CPA looks only at the last ones. In the example, $40 against $21.82.' },
    { q: 'Does Google Ads show marginal CPA?', a: 'Not as a column. Calculate it from cost and conversions before and after a change.' },
  ],
  bottomLine:
    'Before you raise a budget because average CPA looks good, calculate what the extra conversions cost. If that marginal CPA is above what a conversion is worth, the extra spend loses money.',
  related: ['target-cpa', 'maximize-conversions', 'contribution-margin', 'break-even-roas'],
  sources: [
    { label: 'Google Ads Help: Optimize for marginal ROI instead of average ROI', href: G.marginal },
    { label: 'Google Ads Help: About Target CPA bidding', href: G.tcpa },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

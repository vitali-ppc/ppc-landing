import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/9049825',
  metrics: 'https://support.google.com/google-ads/answer/12383701',
};

const term: GlossaryTerm = {
  slug: 'brand-lift',
  term: 'Brand Lift',
  heading: 'What is Brand Lift in Google Ads?',
  aliases: ['Brand Lift', 'brand lift', 'brand lift study', 'brand lift survey', 'cost per lifted user'],
  short: 'A free Google survey study that measures how your video ads change ad recall, awareness and consideration',
  seoTitle: 'What Is Brand Lift in Google Ads? Metrics Explained',
  description:
    'Brand Lift measures how video ads change ad recall, awareness and consideration by surveying people who saw and did not see your ads. See the metrics and limits.',
  definition:
    'Brand Lift is a free Google Ads tool that measures how Video and Demand Gen campaigns change brand metrics such as ad recall, awareness and consideration. Google shows short surveys on YouTube to people who saw your ads and to a similar group who did not. The difference in positive answers is the lift.',
  takeaways: [
    'Exposed group vs baseline group.',
    'Cost per lifted user is the main metric.',
    'Needs a Google account representative.',
  ],
  simple:
    'Brand Lift asks two similar groups "have you heard of this brand?", one that saw your ad and one that did not, and compares the answers.',
  rule: {
    title: 'How is lift calculated?',
    paragraphs: [
      [
        'Absolute Brand Lift is ',
        { label: 'calculated by subtracting the positive response rate of the baseline group from the exposed group', href: G.metrics },
        '. Cost per lifted user divides the total campaign cost by the number of lifted users.',
      ],
    ],
    example: [
      ['Made-up numbers: 30% of the baseline group and 36% of the exposed group recall the ad. Absolute lift = 36% − 30% = 6 points.'],
      ['The campaign cost $12,000 and Google estimates 4,000 lifted users. Cost per lifted user = $12,000 / 4,000 = $3.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up Brand Lift example: 36% recall in the exposed group vs 30% baseline gives 6 points of lift; $12,000 / 4,000 lifted users = $3 each',
  },
  share: 'Brand Lift: did the video change minds?',
  tables: [
    {
      id: 'brand-lift-metrics',
      title: 'Main Brand Lift metrics',
      intro: [["From Google's lift metrics article."]],
      head: ['Metric', 'Meaning'],
      rows: [
        ['Absolute Brand Lift', 'Exposed positive rate minus baseline rate'],
        ['Relative Brand Lift', 'Lift compared with the baseline'],
        ['Headroom Brand Lift', 'Lift compared with the room left to grow'],
        ['Lifted users', 'Estimated people whose perception changed'],
        ['Cost per lifted user', 'Campaign cost / lifted users'],
      ],
    },
    {
      id: 'brand-lift-groups',
      title: 'Who gets the survey',
      intro: [['Surveys show on YouTube before a video starts.']],
      head: ['Group', 'Who'],
      rows: [
        ['Exposed', 'People who saw your ads'],
        ['Baseline', 'People eligible to see them who did not'],
        ['Difference', 'The lift your ads caused'],
      ],
    },
  ],
  how: {
    title: 'How to read the results',
    paragraphs: [
      [
        'Google advises to ',
        { label: 'focus on a metric like cost per lifted user as the primary success metric', href: G.metrics },
        ', because it factors in both reach and cost. Lift results use 80% two-sided confidence intervals.',
      ],
      [
        'Brand Lift ',
        { label: "isn't available for all Google Ads accounts", href: G.about },
        ': you need a Google account representative. Studies need a minimum spend within 10 days.',
      ],
    ],
    bullets: [
      ['Pick one metric per question.'],
      ['Meet the 10-day spend minimum.'],
      ['Compare cost per lifted user.'],
      ['Do not cut budget before 100%.'],
    ],
  },
  mistakes: [
    { title: 'Judging by absolute lift alone', body: ['It ignores reach and cost.'] },
    { title: 'Cutting budget early', body: ['The study may not reach 100%.'] },
    { title: 'Retargeting lifted users', body: ['Google does not support it.'] },
  ],
  steps: [
    { title: 'Sales impact', body: ['See ', { label: 'conversion lift', href: '/glossary/conversion-lift' }, '.'] },
    { title: 'Video', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
    { title: 'Reach', body: ['See ', { label: 'unique reach', href: '/glossary/unique-reach' }, '.'] },
  ],
  faq: [
    { q: 'Is Brand Lift free?', a: 'Yes, Google calls it a free tool, but the campaign must meet a minimum spend and you need a Google representative.' },
    { q: 'What is the difference between Brand Lift and Conversion Lift?', a: 'Brand Lift measures perception through surveys; Conversion Lift measures extra conversions.' },
    { q: 'Which campaigns can use Brand Lift?', a: 'Video and Demand Gen campaigns.' },
  ],
  bottomLine:
    'Brand Lift shows whether your videos changed what people think. Meet the spend minimum and judge by cost per lifted user.',
  related: ['conversion-lift', 'youtube-ads', 'unique-reach', 'demand-gen', 'youtube-shorts-ads'],
  sources: [
    { label: 'Google Ads Help: About Brand Lift', href: G.about },
    { label: 'Google Ads Help: Understand Lift measurement statuses and metrics', href: G.metrics },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  metrics: 'https://support.google.com/google-ads/answer/14102450',
  lift: 'https://support.google.com/google-ads/answer/16104408',
  setup: 'https://support.google.com/google-ads/answer/12005564',
};

const term: GlossaryTerm = {
  slug: 'incremental-roas',
  term: 'Incremental ROAS',
  heading: 'What is incremental ROAS (iROAS)?',
  aliases: ['incremental ROAS', 'iROAS', 'incremental return on ad spend', 'incremental roas'],
  short: 'Revenue your ads truly caused, divided by ad spend, measured against a control group that saw no ads',
  seoTitle: 'What Is Incremental ROAS (iROAS)? Formula and Example',
  description:
    'Incremental ROAS is the revenue your ads truly caused divided by spend, measured with a control group. See the formula and Google\'s 200% example.',
  definition:
    'Incremental ROAS, or iROAS, is the extra revenue your ads caused divided by what you spent on them. "Extra" means revenue above what a control group that saw no ads brought in. Normal ROAS counts all attributed revenue, including sales that would have happened anyway; iROAS counts only the difference the ads made.',
  takeaways: [
    'iROAS = (revenue with ads minus revenue without ads) / ad spend.',
    'It needs a control group, such as a Google Conversion Lift study.',
    'iROAS is usually lower than attributed ROAS, because it removes sales that would happen anyway.',
  ],
  simple:
    'ROAS asks "how much did buyers who saw my ads spend?". iROAS asks "how much more did they spend because of my ads?". Only the second one tells you what the ads earned.',
  rule: {
    title: 'How is incremental ROAS calculated?',
    paragraphs: [
      [
        'Google\'s method: take revenue from the group that saw ads, subtract revenue from the ',
        { label: 'control group that did not', href: G.metrics },
        ', and divide the difference by ad spend.',
      ],
      [
        'The split between treatment and control groups is ',
        { label: 'made automatically by a lift study', href: G.lift },
        ', so the two groups are comparable and the gap can be credited to the ads.',
      ],
    ],
    example: [
      [
        'Google\'s example: the treatment group brings $20,000 in revenue, the control group $10,000. Incremental revenue is $10,000.',
      ],
      [
        'Ad spend was $5,000, so iROAS = $10,000 / $5,000 = 200%. If your reports showed $20,000 attributed revenue, plain ROAS would say 400%: twice as good as the truth.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Incremental ROAS example from Google: treatment $20,000 minus control $10,000 is $10,000 incremental revenue; divided by $5,000 spend gives 200% iROAS, versus 400% attributed ROAS',
  },
  share: 'iROAS: only the revenue ads caused',
  tables: [
    {
      id: 'roas-vs-iroas',
      title: 'ROAS vs incremental ROAS',
      intro: [['Same spend, two different questions.']],
      head: ['Point', 'ROAS', 'Incremental ROAS'],
      rows: [
        ['Revenue counted', 'All attributed', 'Only extra vs control'],
        ['Needs', 'Conversion tracking', 'A control group'],
        ['Google example', '$20,000 / $5,000 = 400%', '$10,000 / $5,000 = 200%'],
      ],
      outro: [
        [
          'The 400% figure assumes all $20,000 is attributed to ads; the example numbers are ',
          { label: 'Google\'s', href: G.metrics },
          '.',
        ],
      ],
    },
    {
      id: 'iroas-reading',
      title: 'How to read iROAS',
      intro: [['Compare it with your margin, not with ROAS.']],
      head: ['iROAS vs break-even', 'Meaning', 'Action'],
      rows: [
        ['Above break-even', 'Ads earn profit', 'Can scale'],
        ['Near break-even', 'Ads pay for themselves', 'Optimize first'],
        ['Below break-even', 'Ads lose money', 'Cut or rethink'],
      ],
      outro: [
        [
          'Work out your line with ',
          { label: 'break-even ROAS', href: '/glossary/break-even-roas' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to measure incremental ROAS',
    paragraphs: [
      [
        'In Google Ads, iROAS comes from a ',
        { label: 'Conversion Lift study', href: '/glossary/conversion-lift' },
        '. Results are under Experiments, Lift studies, and Google recommends waiting until the study ends.',
      ],
      [
        'User-based Conversion Lift has ',
        { label: 'thresholds: 1,000 observed conversions a month and a $5,000 budget', href: G.setup },
        ', and it is not available in every account.',
      ],
      [
        'Without a lift study you can still estimate incrementality with geo tests or on/off tests, but the numbers are rougher. See ',
        { label: 'incrementality', href: '/glossary/incrementality' },
        '.',
      ],
    ],
    bullets: [
      ['Check if your account qualifies for Conversion Lift.'],
      ['Run the study with conversion values.'],
      ['Read incremental revenue and iROAS at the end.'],
      ['Compare iROAS with break-even ROAS.'],
      ['Set bidding targets with the gap in mind.'],
    ],
  },
  mistakes: [
    { title: 'Treating ROAS as iROAS', body: ['Attributed ROAS includes sales that happen anyway.'] },
    { title: 'Reading mid-study', body: ['Google says wait until the study ends.'] },
    { title: 'Ignoring margin', body: ['200% iROAS can still lose money at a thin margin.'] },
    { title: 'One study forever', body: ['Incrementality changes with season and spend.'] },
  ],
  steps: [
    { title: 'Know your ROAS', body: ['See ', { label: 'ROAS', href: '/glossary/roas' }, '.'] },
    { title: 'Run a lift study', body: ['If your account qualifies.'] },
    { title: 'Find the gap', body: ['iROAS divided by ROAS shows how much is truly extra.'] },
    { title: 'Check the whole business', body: ['See ', { label: 'MER', href: '/glossary/mer' }, '.'] },
  ],
  faq: [
    { q: 'What is incremental ROAS?', a: 'The revenue your ads truly caused, above a control group with no ads, divided by ad spend.' },
    { q: 'How do you calculate iROAS?', a: '(Revenue with ads minus revenue without ads) / ad spend. Google\'s example: $10,000 / $5,000 = 200%.' },
    { q: 'Why is iROAS lower than ROAS?', a: 'Because it removes sales that would have happened without the ads.' },
    { q: 'How do I measure iROAS in Google Ads?', a: 'With a Conversion Lift study, if your account qualifies.' },
  ],
  bottomLine:
    'Incremental ROAS is the return your ads really earned. Measure it with a control group when you can, and compare it with your break-even line before you scale.',
  related: ['conversion-lift', 'incrementality', 'roas', 'break-even-roas', 'mer'],
  sources: [
    { label: 'Google Ads Help: Understand your Conversion Lift based on users measurement data', href: G.metrics },
    { label: 'Google Ads Help: About lift studies', href: G.lift },
    { label: 'Google Ads Help: Set up Conversion Lift based on users', href: G.setup },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

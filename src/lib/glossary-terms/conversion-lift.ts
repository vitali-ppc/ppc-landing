import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  lift: 'https://support.google.com/google-ads/answer/16104408',
  setup: 'https://support.google.com/google-ads/answer/12005564',
  metrics: 'https://support.google.com/google-ads/answer/14102450',
};

const term: GlossaryTerm = {
  slug: 'conversion-lift',
  term: 'Conversion Lift',
  heading: 'What is Conversion Lift in Google Ads?',
  aliases: ['Conversion Lift', 'conversion lift', 'conversion lift study', 'lift study'],
  short: 'A Google Ads experiment that holds back part of your audience to count how many conversions the ads really caused',
  seoTitle: 'What Is Conversion Lift in Google Ads?',
  description:
    'Conversion Lift is a Google Ads test with a control group that counts the conversions your ads truly caused. See the metrics, thresholds and an example.',
  definition:
    'Conversion Lift is a Google Ads study that splits your audience into a group that sees your ads and a control group that does not. The difference in conversions between the two is the lift: the conversions your ads truly caused. It can be measured by users or by geography, and it is not available in every account.',
  takeaways: [
    'Lift = conversions with ads minus conversions without ads, from a real control group.',
    'Google lists 1,000 observed conversions a month and a $5,000 campaign budget as thresholds.',
    'Run it more than 14 days; 7 days is the minimum.',
  ],
  simple:
    'Conversion Lift is a fair test: half the shoppers see your ads, half do not. If the first half buys more, the difference is what your ads earned.',
  rule: {
    title: 'How is Conversion Lift calculated?',
    paragraphs: [
      [
        'Google uses ',
        { label: 'incremental conversions = treatment conversions minus control conversions', href: G.metrics },
        '. Incremental cost per action = total ad spend / incremental conversions.',
      ],
      [
        'Relative lift = incremental conversions / control conversions. Google warns it ',
        { label: 'can mislead when you compare studies', href: G.metrics },
        ': a study with a very low control gets high relative lift easily.',
      ],
    ],
    example: [
      [
        'Google\'s example: the treatment group brings $20,000 in revenue, the control group $10,000. Incremental revenue is $10,000.',
      ],
      [
        'With $5,000 of ad spend, incremental ROAS = $10,000 / $5,000 = 200%. That is the return the ads really caused, not the attributed ROAS in your reports.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Conversion Lift example from Google: treatment $20,000 revenue, control $10,000, incremental $10,000, ad spend $5,000, incremental ROAS 200%',
  },
  share: 'Conversion Lift: with ads minus without ads',
  tables: [
    {
      id: 'lift-metrics',
      title: 'Conversion Lift metrics',
      intro: [['Formulas from Google Ads Help.']],
      head: ['Metric', 'Formula', 'Tells you'],
      rows: [
        ['Incremental conversions', 'Treatment minus control', 'Conversions ads caused'],
        ['Incremental CPA', 'Spend / incremental conv.', 'Real cost per extra sale'],
        ['Relative lift', 'Incremental / control', 'Percent increase'],
        ['Incremental ROAS', 'Incremental revenue / spend', 'Real return'],
      ],
      outro: [['Google recommends waiting until the study ends before reading results.']],
    },
    {
      id: 'lift-requirements',
      title: 'What a Conversion Lift study needs',
      intro: [['From Google\'s setup page for user-based studies.']],
      head: ['Requirement', 'Google\'s threshold', 'Note'],
      rows: [
        ['Observed conversions', '1,000 a month', 'Modeled ones do not count'],
        ['Campaign budget', '$5,000 minimum', 'For the study'],
        ['Duration', '7 days minimum', 'Over 14 recommended'],
        ['Campaigns', 'One study at a time', 'Brand, Search or Conversion Lift'],
      ],
      outro: [
        [
          'Supported: ',
          { label: 'Display, Search, Video, Demand Gen, App and Performance Max', href: G.setup },
          '. Access goes through your Google account representative.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does a lift study work?',
    paragraphs: [
      [
        'A lift study is ',
        { label: 'a controlled experiment that splits your audience automatically', href: G.lift },
        ' into a treatment group shown your ads and a control group that is not. Google offers Brand Lift, Search Lift and Conversion Lift.',
      ],
      [
        'Before starting, a feasibility tool estimates ',
        { label: 'study power: the certainty of a conclusive result, from 50% to 95%', href: G.setup },
        '. Google suggests aiming for 90%; 50% to 90% gives directional results.',
      ],
      [
        'Lift is the honest answer to ',
        { label: 'incrementality', href: '/glossary/incrementality' },
        ': attributed conversions say who got credit, lift says what would not have happened without ads.',
      ],
    ],
    bullets: [
      ['Check eligibility with your Google representative.'],
      ['Pick campaigns and conversion actions.'],
      ['Check study power; aim for 90%.'],
      ['Run more than 14 days, longer for slow purchases.'],
      ['Read incremental conversions, iCPA and iROAS at the end.'],
    ],
  },
  mistakes: [
    { title: 'Reading results mid-study', body: ['Google recommends waiting until the study ends.'] },
    { title: 'Too short for the buying cycle', body: ['Expensive products need more than 14 days.'] },
    { title: 'Comparing relative lift across studies', body: ['A low control makes relative lift look large.'] },
    { title: 'Testing only a few campaigns', body: ['Held-back users can still meet your other ads.'] },
  ],
  steps: [
    { title: 'Check thresholds', body: ['1,000 observed conversions a month and $5,000 budget.'] },
    { title: 'Pick the method', body: ['Based on users, or based on geography.'] },
    { title: 'Aim for 90% power', body: ['Raise budget or duration if the tool says so.'] },
    {
      title: 'Compare with attribution',
      body: ['Set lift against your ', { label: 'attribution model', href: '/glossary/attribution-modeling' }, ' numbers.'],
    },
  ],
  faq: [
    { q: 'What is Conversion Lift?', a: 'A Google Ads study that compares a group shown your ads with a control group that is not, to measure conversions the ads caused.' },
    { q: 'How is incremental ROAS calculated?', a: 'Incremental revenue divided by ad spend. Google\'s example: $10,000 incremental revenue on $5,000 spend is 200%.' },
    { q: 'How long should a Conversion Lift study run?', a: 'At least 7 days, but Google recommends more than 14, especially with a longer conversion lag.' },
    { q: 'Can every account run Conversion Lift?', a: 'No. It is not available to all accounts; Google says to contact your account representative.' },
  ],
  bottomLine:
    'Conversion Lift is the closest Google Ads gets to proof: a real control group. If you qualify, use it to check whether your attributed ROAS holds up before you scale.',
  related: ['incrementality', 'attribution-modeling', 'view-through-conversions', 'mer', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: About lift studies', href: G.lift },
    { label: 'Google Ads Help: Set up Conversion Lift based on users', href: G.setup },
    { label: 'Google Ads Help: Understand your Conversion Lift based on users measurement data', href: G.metrics },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

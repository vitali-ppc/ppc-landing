import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  expansion: 'https://support.google.com/google-ads/answer/9496986',
  optimized: 'https://support.google.com/google-ads/answer/10537509',
  useOpt: 'https://support.google.com/google-ads/answer/10538014',
};

const term: GlossaryTerm = {
  slug: 'audience-expansion',
  term: 'Audience expansion',
  heading: 'What is audience expansion in Google Ads?',
  aliases: ['audience expansion', 'optimized targeting', 'targeting expansion', 'audience expansion Google Ads'],
  short: 'A Video campaign setting that adds people similar to your chosen audiences to get more reach at the same bids',
  seoTitle: 'What Is Audience Expansion in Google Ads?',
  description:
    'Audience expansion adds people similar to your audiences in Video campaigns. See how it differs from optimized targeting and when to use each.',
  definition:
    'Audience expansion is a setting in Google Ads Video campaigns with an awareness or consideration goal. It finds more people who look like your selected audience, keeping your CPM and CPV bids, to grow reach. Its sibling for conversion goals is optimized targeting, which looks for people most likely to convert.',
  takeaways: [
    'Audience expansion = more people like your audience, for reach. Video, awareness and consideration goals.',
    'Optimized targeting = people most likely to convert, for sales and leads. On by default.',
    'Both may go beyond the audiences you picked. Optimized targeting can even stop using your signals.',
  ],
  simple:
    'You tell Google "show my video to runners". Audience expansion adds people who look a lot like runners, so more people see it, at the same price per view.',
  rule: {
    title: 'Audience expansion or optimized targeting?',
    paragraphs: [
      [
        'Audience expansion ',
        { label: 'looks for more people similar to your existing audience segments', href: G.expansion },
        ', while keeping your CPM and CPV bids. Extra reach depends on budget and audience size.',
      ],
      [
        'Optimized targeting ',
        { label: 'looks for additional conversions based on real-time conversion data', href: G.optimized },
        '. If it finds better traffic, it may reduce or stop serving on your own signals.',
      ],
    ],
    example: [
      [
        'Google\'s example: a running shoe launch targets the custom segment "running shoe sale" and the in-market segment "Athletic Footwear".',
      ],
      [
        'Audience expansion adds similar segments like "trainers sale" and "Sporting Goods". Optimized targeting instead builds a profile of converters, for example people searching specific shoe brands.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Audience expansion example from Google: segments running shoe sale and Athletic Footwear; expansion adds trainers sale and Sporting Goods; optimized targeting finds likely converters',
  },
  share: 'Audience expansion: more people like yours',
  tables: [
    {
      id: 'expansion-vs-optimized',
      title: 'Audience expansion vs optimized targeting',
      intro: [['From Google Ads Help.']],
      head: ['Point', 'Audience expansion', 'Optimized targeting'],
      rows: [
        ['Goal', 'More reach', 'More conversions'],
        ['Finds', 'Similar people', 'Likely converters'],
        ['Campaigns', 'Video: awareness, consideration', 'Display, Demand Gen, Video'],
        ['Default', 'Checkbox you tick', 'On, can turn off'],
      ],
      outro: [
        [
          'In Video campaigns, optimized targeting needs a ',
          { label: '"Sales", "Leads" or "Website traffic" goal', href: G.useOpt },
          '.',
        ],
      ],
    },
    {
      id: 'expansion-when',
      title: 'When to keep it on',
      intro: [['A simple rule of thumb.']],
      head: ['Situation', 'Keep on?', 'Why'],
      rows: [
        ['Reach campaign, small audience', 'Yes', 'More people at same bid'],
        ['Strict audience rules', 'No', 'It goes beyond your list'],
        ['New conversion campaign', 'Wait and judge', 'Needs weeks of data'],
      ],
      outro: [['Google says expansion still respects your content exclusions.']],
    },
  ],
  how: {
    title: 'How to turn audience expansion on',
    paragraphs: [
      [
        'Open the campaign, go to ',
        { label: '"Audiences, keywords, and content", then Audiences, and tick "Audience expansion"', href: G.expansion },
        '.',
      ],
      [
        'Optimized targeting is ',
        { label: 'automatically turned on for all campaigns', href: G.optimized },
        ' where it applies; you can turn it off in ad group settings. It reads keywords on your landing page and in your assets to find audiences.',
      ],
      [
        'Traffic from both shows in a separate row, "Total: Expansion and optimized targeting", so you can compare it with your own audiences.',
      ],
    ],
    bullets: [
      ['Check the campaign goal: reach or conversions.'],
      ['Reach: tick audience expansion.'],
      ['Conversions: leave optimized targeting on, add signals.'],
      ['Read the expansion row in the audience report.'],
      ['Turn it off if that traffic does not perform.'],
    ],
  },
  mistakes: [
    { title: 'Mixing the two up', body: ['Expansion is for reach, optimized targeting for conversions.'] },
    { title: 'Forgetting it is on', body: ['Optimized targeting is on by default and can drift from your list.'] },
    { title: 'Judging after days', body: ['Conversion campaigns need weeks of data.'] },
    { title: 'Not reading the expansion row', body: ['It shows exactly what the extra traffic did.'] },
  ],
  steps: [
    { title: 'Match the goal', body: ['Reach goal: expansion. Sales goal: optimized targeting.'] },
    {
      title: 'Give good signals',
      body: ['For example ', { label: 'in-market audiences', href: '/glossary/in-market-audiences' }, '.'],
    },
    { title: 'Compare rows', body: ['Your audiences versus the expansion row.'] },
    { title: 'Decide after weeks', body: ['Then keep or switch it off.'] },
  ],
  faq: [
    { q: 'What is audience expansion?', a: 'A Video campaign setting that reaches more people similar to your selected audiences while keeping your CPM and CPV bids.' },
    { q: 'What is the difference between audience expansion and optimized targeting?', a: 'Expansion finds similar people for reach; optimized targeting finds people likely to convert, based on conversion data.' },
    { q: 'Is optimized targeting on by default?', a: 'Yes. It is automatically on, and you can turn it off in ad group settings.' },
    { q: 'Where do I see expansion results?', a: 'In the "Total: Expansion and optimized targeting" row of your audience reporting.' },
  ],
  bottomLine:
    'Audience expansion trades precision for reach; optimized targeting trades your list for conversions. Know which one is on, and read the expansion row before you keep it.',
  related: ['in-market-audiences', 'affinity-audiences', 'demographic-targeting', 'demand-gen', 'customer-match'],
  sources: [
    { label: 'Google Ads Help: About audience expansion', href: G.expansion },
    { label: 'Google Ads Help: About optimized targeting', href: G.optimized },
    { label: 'Google Ads Help: Use optimized targeting', href: G.useOpt },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

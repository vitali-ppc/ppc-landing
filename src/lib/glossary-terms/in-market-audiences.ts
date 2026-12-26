import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  segments: 'https://support.google.com/google-ads/answer/2497941',
  add: 'https://support.google.com/google-ads/answer/2497940',
  manager: 'https://support.google.com/google-ads/answer/7538811',
};

const term: GlossaryTerm = {
  slug: 'in-market-audiences',
  term: 'In-market audiences',
  heading: 'What are in-market audiences in Google Ads?',
  aliases: ['in-market audiences', 'in market audiences', 'in-market segments', 'in-market audience'],
  short: 'Google audience segments of people who are researching and comparing products like yours right now',
  seoTitle: 'What Are In-Market Audiences in Google Ads?',
  description:
    'In-market audiences are Google segments of people actively researching products like yours. See how they differ from affinity and where to use them.',
  definition:
    'In-market audiences, now called in-market segments, are groups of people Google sees researching products or services and actively considering a purchase like yours. They are built on recent purchase intent. You can add them to Search, Display, Video, Shopping and Demand Gen campaigns to target or observe them.',
  takeaways: [
    'In-market = recent purchase intent. Affinity = long-term interests and habits.',
    'Available in Search, Display, Video, Shopping and Demand Gen, not in Hotel campaigns.',
    'In Search, add them as "observation" first to see if they convert better.',
  ],
  simple:
    'Affinity audiences are people who love cars. In-market audiences are people who are visiting car dealers this month.',
  rule: {
    title: 'How are in-market segments different from affinity?',
    paragraphs: [
      [
        'Google describes in-market segments as people who ',
        { label: 'are researching products and actively considering buying', href: G.segments },
        '. Affinity segments reach people ',
        { label: 'based on lifestyle, passions and habits', href: G.segments },
        '.',
      ],
      [
        'Google builds segments from activity on Google products and third-party sites. It ',
        { label: 'does not use sensitive information such as health, race, religion or sexual orientation', href: G.segments },
        ' to tailor ads.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a Search campaign adds the in-market segment "Running shoes" as observation. After 4 weeks, people in the segment convert at 6%, the rest at 3%.',
      ],
      [
        'The segment converts twice as well. Now you can bid more on it, or build a separate campaign for it.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'In-market audience example: Search campaign observes the Running shoes segment for 4 weeks, segment converts at 6% versus 3% for others',
  },
  share: 'In-market audiences: people about to buy',
  tables: [
    {
      id: 'audience-segment-types',
      title: 'In-market vs other audience segments',
      intro: [['Segment types from Google\'s audience segments page.']],
      head: ['Segment', 'Who it reaches', 'Funnel stage'],
      rows: [
        ['In-market', 'Recent purchase intent', 'Close to buying'],
        ['Affinity', 'Interests and habits', 'Awareness'],
        ['Life events', 'Moving, marriage, graduation', 'Moments of change'],
        ['Custom', 'Your keywords, URLs, apps', 'Any'],
        ['Your data', 'People who know you', 'Return visit'],
      ],
      outro: [
        [
          'Your own customer lists are a separate tool: ',
          { label: 'Customer Match', href: '/glossary/customer-match' },
          '.',
        ],
      ],
    },
    {
      id: 'observation-vs-targeting',
      title: 'Observation vs targeting',
      intro: [['Two ways to add a segment.']],
      head: ['Setting', 'Effect on reach', 'Use for'],
      rows: [
        ['Observation', 'No change', 'Measure first'],
        ['Targeting', 'Only the segment', 'Narrow campaigns'],
        ['Exclusion', 'Removes the segment', 'Clear non-buyers'],
      ],
      outro: [['In Search, start with observation. Targeting only a segment can cut most of your traffic.']],
    },
  ],
  how: {
    title: 'How to use in-market audiences',
    paragraphs: [
      [
        'Add them in the campaign or ad group ',
        { label: 'Audiences section, under "Edit audience segments"', href: G.add },
        '. Search by product category or browse the list.',
      ],
      [
        'Google\'s compatibility table lists in-market segments in ',
        { label: 'Demand Gen, Display, Search, Video and Shopping campaigns', href: G.segments },
        ', not in Hotel campaigns.',
      ],
      [
        'In Audience manager, ',
        { label: '"Your data insights"', href: G.manager },
        ' shows which in-market and affinity segments your own visitors belong to. That is a good shortlist.',
      ],
    ],
    bullets: [
      ['Check Audience manager insights for your visitors.'],
      ['Pick 3 to 5 in-market segments that match your product.'],
      ['Add them as observation in Search.'],
      ['Wait 3 to 4 weeks for data.'],
      ['Bid more on, or split out, the segments that convert better.'],
    ],
  },
  mistakes: [
    { title: 'Targeting instead of observing', body: ['In Search this can cut most of your traffic at once.'] },
    { title: 'Picking broad segments', body: ['"Apparel" is far wider than "Running shoes".'] },
    { title: 'Judging after a week', body: ['Segments need weeks of data to compare.'] },
    { title: 'Confusing with affinity', body: ['Affinity is interest; in-market is near purchase.'] },
  ],
  steps: [
    { title: 'Start from your visitors', body: ['Use Audience manager insights.'] },
    { title: 'Observe in Search', body: ['Compare conversion rate inside and outside the segment.'] },
    { title: 'Target in Display and Video', body: ['There targeting by segment is the normal use.'] },
    {
      title: 'Combine with demographics',
      body: ['Exclude clear non-buyers with ', { label: 'demographic targeting', href: '/glossary/demographic-targeting' }, '.'],
    },
  ],
  faq: [
    { q: 'What are in-market audiences?', a: 'Google segments of people researching products and actively considering a purchase like yours, based on recent purchase intent.' },
    { q: 'What is the difference between in-market and affinity?', a: 'In-market reaches people close to buying; affinity reaches people based on long-term interests and habits.' },
    { q: 'Which campaigns can use in-market segments?', a: 'Demand Gen, Display, Search, Video and Shopping campaigns. Hotel campaigns cannot.' },
    { q: 'Does Google use sensitive data for these segments?', a: 'No. Google says it does not use sensitive information such as health, race, religion or sexual orientation to tailor ads.' },
  ],
  bottomLine:
    'In-market audiences point to people close to buying. In Search, observe them before you target them, and keep the segments that really convert better.',
  related: ['demographic-targeting', 'customer-match', 'demand-gen', 'contextual-targeting', 'bid-adjustments'],
  sources: [
    { label: 'Google Ads Help: About audience segments', href: G.segments },
    { label: 'Google Ads Help: Add audience targeting to an ad group or campaign', href: G.add },
    { label: 'Google Ads Help: About Audience manager', href: G.manager },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

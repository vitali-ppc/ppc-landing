import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  segments: 'https://support.google.com/google-ads/answer/2497941',
  add: 'https://support.google.com/google-ads/answer/2497940',
  manager: 'https://support.google.com/google-ads/answer/7538811',
};

const term: GlossaryTerm = {
  slug: 'affinity-audiences',
  term: 'Affinity audiences',
  heading: 'What are affinity audiences in Google Ads?',
  aliases: ['affinity audiences', 'affinity audience', 'affinity segments', 'custom affinity'],
  short: 'Google audience segments of people with a lasting interest or lifestyle, such as sports fans or travel lovers',
  seoTitle: 'What Are Affinity Audiences in Google Ads?',
  description:
    'Affinity audiences are Google segments built on lasting interests and habits. See how they differ from in-market audiences and when they make sense.',
  definition:
    'Affinity audiences, now called affinity segments, are groups of people Google builds from their lifestyles, interests and habits, such as sports fans or cooking lovers. They describe who people are over time, not what they are buying now. You can use them in Search, Display, Shopping and Video campaigns, mostly for awareness.',
  takeaways: [
    'Affinity = lasting interests and habits. In-market = buying soon.',
    'Available in Search, Display, Shopping and Video campaigns.',
    'Best for reaching new people at the top of the funnel, not for quick sales.',
  ],
  simple:
    'Affinity audiences are fan clubs: people who love running, cooking or travel. They are not necessarily shopping today, but your product fits their world.',
  rule: {
    title: 'How are affinity segments different from in-market?',
    paragraphs: [
      [
        'Affinity segments ',
        { label: 'reach users based on a holistic picture of their lifestyles, interests and habits', href: G.segments },
        '. In-market segments reach users based on recent purchase intent.',
      ],
      [
        'Google builds them from activity on Google products and third-party sites, and ',
        { label: 'does not use sensitive information such as health, race, religion or sexual orientation', href: G.segments },
        '.',
      ],
    ],
    example: [
      [
        'Example: a new running watch brand. The affinity segment "running enthusiasts" reaches people who run a lot, whether or not they shop for watches this month.',
      ],
      [
        'The in-market segment for watches reaches people shopping for watches now, runners or not. The first builds awareness, the second catches demand.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Affinity vs in-market example: affinity segment running enthusiasts reaches people who run, for awareness; in-market watches reaches people shopping for watches now',
  },
  share: 'Affinity audiences: who people are, not what they buy now',
  tables: [
    {
      id: 'affinity-vs-in-market',
      title: 'Affinity vs in-market segments',
      intro: [['From Google\'s audience segments page.']],
      head: ['Point', 'Affinity', 'In-market'],
      rows: [
        ['Based on', 'Lifestyle and habits', 'Recent purchase intent'],
        ['Time frame', 'Long term', 'Now'],
        ['Funnel stage', 'Awareness', 'Close to buying'],
      ],
      outro: [
        [
          'See ',
          { label: 'in-market audiences', href: '/glossary/in-market-audiences' },
          ' for the buying-now side.',
        ],
      ],
    },
    {
      id: 'affinity-campaigns',
      title: 'Where can you use affinity segments?',
      intro: [['Google lists these campaign types.']],
      head: ['Campaign', 'Affinity?', 'Typical use'],
      rows: [
        ['Video', 'Yes', 'Brand awareness'],
        ['Display', 'Yes', 'Reach new people'],
        ['Search', 'Yes', 'Observation'],
        ['Shopping', 'Yes', 'Observation'],
      ],
      outro: [['In Search and Shopping, add them as observation to see who converts, without cutting reach.']],
    },
  ],
  how: {
    title: 'How to use affinity audiences',
    paragraphs: [
      [
        'Add them in the ',
        { label: 'Audiences section, under "Edit audience segments"', href: G.add },
        ' of a campaign or ad group, and browse by interest.',
      ],
      [
        'Google notes that a video can carry an affinity label, such as "motorcycle enthusiasts", from contextual and personal signals, or only contextual ones where personalized ads are not allowed.',
      ],
      [
        'To find good segments, look at ',
        { label: '"Your data insights" in Audience manager', href: G.manager },
        ': it shows which affinity segments your own visitors belong to.',
      ],
    ],
    bullets: [
      ['Check which affinity segments your visitors share.'],
      ['Pick segments close to your product\'s world.'],
      ['Use them in Video or Display for reach.'],
      ['In Search, add them as observation.'],
      ['Judge on reach and new visitors, not only sales.'],
    ],
  },
  mistakes: [
    { title: 'Expecting quick sales', body: ['Affinity people are not shopping right now.'] },
    { title: 'Too broad a segment', body: ['"Sports fans" is far wider than "running enthusiasts".'] },
    { title: 'Targeting in Search', body: ['Targeting can cut traffic; observation is safer.'] },
    { title: 'Same goal as in-market', body: ['Give affinity campaigns awareness goals.'] },
  ],
  steps: [
    { title: 'Start from your visitors', body: ['Use Audience manager insights.'] },
    { title: 'Use for awareness', body: ['Video and Display campaigns.'] },
    { title: 'Measure the right thing', body: ['Reach, new visitors, later conversions.'] },
    {
      title: 'Let Google widen it',
      body: ['See ', { label: 'audience expansion', href: '/glossary/audience-expansion' }, '.'],
    },
  ],
  faq: [
    { q: 'What are affinity audiences?', a: 'Google segments of people grouped by their lifestyles, interests and habits, such as sports or travel lovers.' },
    { q: 'What is the difference between affinity and in-market?', a: 'Affinity is based on lasting interests; in-market is based on recent purchase intent.' },
    { q: 'Which campaigns can use affinity segments?', a: 'Search, Display, Shopping and Video campaigns.' },
    { q: 'Are affinity audiences good for sales?', a: 'They fit awareness better. For people close to buying, in-market segments fit.' },
  ],
  bottomLine:
    'Affinity audiences reach people whose world fits your product, not people shopping today. Use them to build awareness, and judge them on reach and new visitors.',
  related: ['in-market-audiences', 'audience-expansion', 'demographic-targeting', 'contextual-targeting', 'customer-match'],
  sources: [
    { label: 'Google Ads Help: About audience segments', href: G.segments },
    { label: 'Google Ads Help: Add audience targeting to an ad group or campaign', href: G.add },
    { label: 'Google Ads Help: About Audience manager', href: G.manager },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

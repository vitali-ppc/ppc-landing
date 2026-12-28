import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  seg: 'https://support.google.com/google-ads/answer/2497941',
  mgr: 'https://support.google.com/google-ads/answer/7538811',
};

const term: GlossaryTerm = {
  slug: 'audience-segments',
  term: 'Audience segments',
  heading: 'What are audience segments in Google Ads?',
  aliases: ['audience segments', 'audience segment', 'Google Ads audiences', 'audience types', 'Audience manager'],
  short: 'Groups of people Google estimates by interests, intent, demographics or your own data, added to campaigns and ad groups',
  seoTitle: 'What Are Audience Segments in Google Ads? All Types',
  description:
    'Audience segments group people by interests, intent, life events, demographics or your own data. See every segment type and which campaigns support each one.',
  definition:
    'Audience segments in Google Ads are groups of people with specific interests, intents and demographic information, as estimated by Google, or people who interacted with your business. You add them to campaigns or ad groups. Types include affinity, in-market, life events, detailed demographics, custom segments and your data segments, formerly called remarketing.',
  takeaways: [
    'Six main types, from interests to your own data.',
    'Not every type works in every campaign.',
    '"Remarketing" is now called "your data".',
  ],
  simple:
    'Keywords tell you what someone types. Audience segments tell you who is typing it.',
  rule: {
    title: 'Where does Google get the segments?',
    paragraphs: [
      [
        'Audiences are ',
        { label: "determined by people's activity using Google products and third-party websites", href: G.seg },
        ', or estimated from content certain groups are likely to be interested in. Audience data is refreshed weekly.',
      ],
    ],
    example: [
      ['Made-up example: a bike shop adds the in-market segment for bicycles to its Search ad group "road bikes".'],
      ['It keeps the same keywords and compares results for people in the segment with everyone else.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Audience segments: who people are, what they like, what they research and how they interacted with your business',
  },
  share: 'Audience segments: who sees your ads',
  tables: [
    {
      id: 'segment-types',
      title: 'Types of audience segments',
      intro: [["From Google's audience segments article."]],
      head: ['Type', 'Reaches people by'],
      rows: [
        ['Affinity', 'Passions, habits and interests'],
        ['In-market', 'Recent purchase intent'],
        ['Life events', 'Important life milestones'],
        ['Detailed demographics', 'Long-term life facts'],
        ['Custom', 'Keywords, URLs and apps you enter'],
        ['Your data', 'Past interaction with your business'],
      ],
    },
    {
      id: 'segment-campaigns',
      title: 'Which campaigns support which types',
      intro: [['Rows from Google\'s compatibility table.']],
      head: ['Campaign', 'Not available'],
      rows: [
        ['Display, Video, Demand Gen', 'All six types available'],
        ['Search, Shopping', 'Custom segments and life events'],
        ['Hotel', 'Everything except your data'],
      ],
    },
  ],
  how: {
    title: 'Where to manage them',
    paragraphs: [
      [
        'Audience manager is ',
        { label: 'the home of audience segments and your data insights', href: G.mgr },
        '. Open it from Tools, then Shared Library. There you create your data segments, custom segments and combined segments.',
      ],
      [
        'Lookalike segments work only in Demand Gen. In Performance Max, audiences are signals: ',
        { label: "this isn't a guarantee that ads will be served to only users within these audiences", href: G.seg },
        '.',
      ],
    ],
    bullets: [
      ['Start with your data segments.'],
      ['Add in-market segments close to your product.'],
      ['Check the campaign supports the type.'],
      ['Compare segment results before narrowing.'],
    ],
  },
  mistakes: [
    { title: 'Custom segments in Search', body: ['Search does not support them.'] },
    { title: 'Treating PMax signals as targeting', body: ['Ads can show outside the signals.'] },
    { title: 'Expecting everyone to be reachable', body: ['Privacy rules block personalized ads for some users.'] },
  ],
  steps: [
    { title: 'Interests', body: ['See ', { label: 'affinity audiences', href: '/glossary/affinity-audiences' }, '.'] },
    { title: 'Intent', body: ['See ', { label: 'in-market audiences', href: '/glossary/in-market-audiences' }, '.'] },
    { title: 'Your customers', body: ['See ', { label: 'Customer Match', href: '/glossary/customer-match' }, '.'] },
  ],
  faq: [
    { q: 'What is the difference between audience segments and keywords?', a: 'Keywords match what people search; segments describe who the people are or how they behaved.' },
    { q: 'What happened to remarketing lists?', a: 'Google now calls them your data segments.' },
    { q: 'Can I use custom segments in Search campaigns?', a: 'No. Google\'s table shows custom segments and life events are not available for Search.' },
  ],
  bottomLine:
    'Audience segments add the "who" to your targeting. Start with your data, add close in-market segments and check which types each campaign supports.',
  related: ['affinity-audiences', 'in-market-audiences', 'custom-segments', 'customer-match', 'remarketing-lists'],
  sources: [
    { label: 'Google Ads Help: About audience segments', href: G.seg },
    { label: 'Google Ads Help: About Audience manager', href: G.mgr },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

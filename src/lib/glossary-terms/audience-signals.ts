import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  signals: 'https://support.google.com/google-ads/answer/14530785',
  segments: 'https://support.google.com/google-ads/answer/2497941',
};

const term: GlossaryTerm = {
  slug: 'audience-signals',
  term: 'Audience signals',
  heading: 'What are audience signals in Performance Max?',
  aliases: ['audience signals', 'audience signal', 'PMax audience signals', 'Performance Max audience signals'],
  short: 'Optional audience suggestions you add to a Performance Max asset group to guide Google AI toward likely buyers',
  seoTitle: 'What Are Audience Signals in Performance Max?',
  description:
    'Audience signals are optional audience hints in Performance Max that guide Google AI. See the four inputs, how to add them and why they are not limits.',
  definition:
    'Audience signals are optional audience suggestions you add to a Performance Max asset group. They tell Google AI who your likely customers are, such as past buyers, website visitors or people searching certain terms, so it learns faster. They are hints, not targeting: Performance Max may show ads to people outside your signals when they are likely to convert.',
  takeaways: [
    'Signals guide Google AI; they do not limit who sees your ads.',
    'Your own data and custom segments are the strongest inputs.',
    'Signals sit on the asset group, in the Audiences section.',
  ],
  simple:
    'A signal is like telling a new salesperson what your best customers look like. They start with those people, but they still serve anyone who walks in ready to buy.',
  rule: {
    title: 'Are audience signals targeting?',
    paragraphs: [
      [
        'No. Google says adding signals is optional and that ',
        { label: 'Performance Max may show ads to relevant audiences outside of your signals', href: G.signals },
        ' if they have a strong likelihood of converting.',
      ],
      [
        'Performance Max has no classic audience targeting, so segments you add there work as a ',
        { label: 'signal, not a limit', href: G.segments },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up case): a shoe shop adds its customer list and a custom segment of people who searched "trail running shoes".',
      ],
      ['Google starts by showing ads to people like them, then also reaches other shoppers it predicts will buy.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Audience signals: your data and custom segments guide Performance Max first, then Google also reaches likely buyers outside the signals',
  },
  share: 'Audience signals: a starting point, not a fence',
  tables: [
    {
      id: 'signal-inputs',
      title: 'Audience signal inputs',
      intro: [['From Google\'s page on audience signals for Performance Max.']],
      head: ['Input', 'What it is', 'Example'],
      rows: [
        ['Your data', 'People who interacted with your business', 'Customer lists, site visitors'],
        ['Custom segments', 'Keywords, URLs, apps you add', 'Searches for your products'],
        ['Demographics', 'Narrows a custom audience', 'Age, gender'],
        ['Additional segments', 'Google audience segments', 'In-market, affinity, life events'],
      ],
      outro: [
        [
          'Google tips: use ',
          { label: 'search term based custom segments', href: G.signals },
          ' to enhance machine learning.',
        ],
      ],
    },
    {
      id: 'signals-vs-targeting',
      title: 'Audience signals vs audience targeting',
      intro: [['How they compare.']],
      head: ['Point', 'Signals (Performance Max)', 'Targeting (Display, Video)'],
      rows: [
        ['Limits reach', 'No', 'Yes'],
        ['Optional', 'Yes', 'Depends on campaign'],
        ['Main job', 'Speed up learning', 'Choose who sees ads'],
      ],
      outro: [['See ', { label: 'Performance Max', href: '/glossary/performance-max' }, '.']],
    },
  ],
  how: {
    title: 'How to add audience signals',
    paragraphs: [
      [
        'Open the asset group and go to the ',
        { label: 'Audiences section beneath it', href: G.signals },
        '. Choose Select an Audience if you already built one, or Create an Audience.',
      ],
      ['Name the audience, add your data, add custom segments, and save. Demographics and Additional segments can refine it.'],
      [
        'Your data can include website visitor lists, app user lists, customer lists such as email and subscription lists, and video viewer lists.',
      ],
    ],
    bullets: [
      ['Start with your customer list.'],
      ['Add site visitors and past converters.'],
      ['Add a custom segment from real searches.'],
      ['Refine with Demographics or Additional segments.'],
      ['Judge results by conversions, not by audience reach.'],
    ],
  },
  mistakes: [
    { title: 'Expecting a fence', body: ['Ads can still reach people outside the signal.'] },
    { title: 'Leaving it empty', body: ['Optional, but signals help the AI learn faster.'] },
    { title: 'Only broad segments', body: ['Your own data says more than "sports fans".'] },
    { title: 'Judging by audience report', body: ['Signals are a start; results come from conversions.'] },
  ],
  steps: [
    {
      title: 'Load your data',
      body: ['See ', { label: 'Customer Match', href: '/glossary/customer-match' }, '.'],
    },
    {
      title: 'Build a custom segment',
      body: ['See ', { label: 'custom segments', href: '/glossary/custom-segments' }, '.'],
    },
    {
      title: 'Attach to the asset group',
      body: ['See ', { label: 'asset group', href: '/glossary/asset-group' }, '.'],
    },
    { title: 'Wait for learning', body: ['Do not judge the signal in the first days.'] },
  ],
  faq: [
    { q: 'What are audience signals?', a: 'Optional audience suggestions in Performance Max that help Google AI find your likely customers.' },
    { q: 'Do audience signals limit who sees my ads?', a: 'No. Performance Max may show ads to people outside your signals if they are likely to convert.' },
    { q: 'Where do I add audience signals?', a: 'In the Audiences section beneath a Performance Max asset group.' },
    { q: 'Which signals work best?', a: 'Google lists your data, custom segments, demographics and additional segments, and suggests search term based custom segments.' },
  ],
  bottomLine:
    'Audience signals give Performance Max a head start on who your buyers are. Feed it your own data and real search terms, and remember the signal is a starting point, not a limit.',
  related: ['performance-max', 'asset-group', 'custom-segments', 'customer-match', 'first-party-data'],
  sources: [
    { label: 'Google Ads Help: About audience signals for Performance Max campaigns', href: G.signals },
    { label: 'Google Ads Help: About audience segments', href: G.segments },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  about: 'https://support.google.com/google-ads/answer/12764663',
  guide: 'https://support.google.com/google-ads/answer/14193508',
};

const term: GlossaryTerm = {
  slug: 'brand-safety',
  term: 'Brand safety',
  heading: 'What is brand safety (content suitability) in Google Ads?',
  aliases: ['brand safety', 'brand suitability', 'content suitability', 'content exclusions', 'inventory types'],
  short: 'Settings that keep your video and display ads away from content that does not fit your brand',
  seoTitle: 'What Is Brand Safety in Google Ads? Content Suitability',
  description:
    'Brand safety in Google Ads means content suitability settings: inventory types, excluded themes, keywords and placements. See how they work and their limits.',
  definition:
    'Brand safety in Google Ads is handled by content suitability settings. They add filtering on top of Google\'s monetization policies, so your ads avoid content that is allowed but does not fit your brand. They apply to YouTube, the Display Network, Google video partners and, for some settings, Search partners, and are set at account level.',
  takeaways: [
    'Three inventory types: Maximum, Moderate, Limited.',
    'Add exclusions on top: themes, keywords, placements.',
    'Too many exclusions raise CPMs and cut reach.',
  ],
  simple:
    'Brand safety is telling a newsstand which magazines your ad may sit next to and which it may not.',
  rule: {
    title: 'Which inventory type to pick?',
    paragraphs: [
      [
        'Maximum shows ads on all available inventory. Moderate ',
        { label: 'excludes strong profanity, dramatized violence, and sexually suggestive themes', href: G.about },
        '. Limited excludes as much sensitive content as possible and may limit reach and performance.',
      ],
      [
        'Some content is excluded whatever you pick, such as terrorism, nudity and drug content.',
      ],
    ],
    example: [
      ['Made-up example: a luxury watch brand keeps Moderate inventory and adds one placement exclusion for a discount-hunting channel.'],
      ['It does not exclude 20 themes, which would shrink reach and raise CPMs.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Content suitability: Maximum, Moderate and Limited inventory types, then theme, keyword and placement exclusions on top',
  },
  share: 'Brand safety: where your ads may appear',
  tables: [
    {
      id: 'inventory-types',
      title: 'Three inventory types',
      intro: [["From Google's content suitability article."]],
      head: ['Type', 'What it does'],
      rows: [
        ['Maximum', 'All available inventory, highly sensitive content excluded'],
        ['Moderate', 'Most inventory; strong profanity, violence, suggestive themes out'],
        ['Limited', 'Excludes as much sensitive content as possible'],
      ],
    },
    {
      id: 'exclusion-tools',
      title: 'Exclusions you can add',
      intro: [['Limits Google gives.']],
      head: ['Exclusion', 'Detail'],
      rows: [
        ['Content keywords', 'Up to 1,000, exact match only'],
        ['Placements', 'Up to 65,000 videos, channels, sites, apps'],
        ['Content themes', 'Politics, religion, sensitive news and more'],
        ['Content types', 'Live streams, embedded videos, below the fold'],
      ],
    },
  ],
  how: {
    title: 'Do not overdo it',
    paragraphs: [
      [
        'Google says campaigns that overuse controls can see limited reach and higher CPMs. In its data, ',
        { label: 'Video campaigns that exclude more than 10 topics see CPMs over 40% higher', href: G.guide },
        ' than those that exclude 10 or fewer.',
      ],
      [
        'Exclusions are not perfect: Google ',
        { label: "can't guarantee that all related content will be excluded", href: G.about },
        ', and coverage is limited in YouTube Shorts, in-feed ads and Discover.',
      ],
    ],
    bullets: [
      ['Start with an inventory type.'],
      ['Add a few themes if needed.'],
      ['Use placements for exact control.'],
      ['Check how reach and CPM change.'],
    ],
  },
  mistakes: [
    { title: 'Excluding everything', body: ['Reach falls and CPMs rise.'] },
    { title: 'Broad content keywords', body: ['A word can block content in other contexts.'] },
    { title: 'Expecting full coverage', body: ['Shorts and Discover have limited coverage.'] },
  ],
  steps: [
    { title: 'Where ads show', body: ['See ', { label: 'placements', href: '/glossary/placement-targeting' }, '.'] },
    { title: 'Display inventory', body: ['See ', { label: 'Google Display Network', href: '/glossary/google-display-network' }, '.'] },
    { title: 'Video', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
  ],
  faq: [
    { q: 'What is the difference between brand safety and brand suitability?', a: 'Google policies already keep unsafe content from showing ads. Suitability settings let you exclude content that is allowed but not right for your brand.' },
    { q: 'Where do I find content suitability settings?', a: 'In Google Ads, under Content suitability in the Tools menu.' },
    { q: 'Do these settings apply to Search?', a: 'Only partly: placements and account-level keyword exclusions can apply to Search partners.' },
  ],
  bottomLine:
    'Brand safety in Google Ads is content suitability: pick an inventory type, add a few precise exclusions and watch what they do to reach and CPM.',
  related: ['placement-targeting', 'google-display-network', 'youtube-ads', 'search-partners', 'cpm'],
  sources: [
    { label: 'Google Ads Help: About content suitability', href: G.about },
    { label: 'Google Ads Help: Connect with audiences on safe, relevant content', href: G.guide },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

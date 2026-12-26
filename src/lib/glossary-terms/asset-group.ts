import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  how: 'https://support.google.com/google-ads/answer/10724748',
  best: 'https://support.google.com/google-ads/answer/14528220',
  listing: 'https://support.google.com/google-ads/answer/11596074',
};

const term: GlossaryTerm = {
  slug: 'asset-group',
  term: 'Asset group',
  heading: 'What is an asset group in Performance Max?',
  aliases: ['asset group', 'asset groups', 'Performance Max asset group', 'PMax asset group'],
  short: 'A set of headlines, images, videos and logos around one theme, from which Performance Max builds its ads',
  seoTitle: 'What Is an Asset Group in Performance Max?',
  description:
    'An asset group is the set of texts, images and videos Performance Max builds ads from. See the limits per asset type and how to split asset groups.',
  definition:
    'An asset group is a collection of creatives in a Performance Max campaign, built around one theme or audience. Google combines any asset in the group with any other to build ads for Search, Maps, Display, YouTube, Gmail, Discover and partner sites. A campaign can have several asset groups, for example one per product category.',
  takeaways: [
    'One asset group = one theme. Google mixes its assets into ads for every Performance Max channel.',
    'Up to 15 headlines, 5 long headlines, 5 descriptions, 20 images and 5 videos per group.',
    'Google suggests building groups around the sections or categories of your website.',
  ],
  simple:
    'An asset group is a box of building blocks: headlines, pictures, videos and a logo. Google takes blocks from the same box and builds a different ad for each place it shows.',
  rule: {
    title: 'How many assets does an asset group take?',
    paragraphs: [
      [
        'Google lists ',
        { label: 'up to 15 headlines (30 characters), 5 long headlines (90), 5 descriptions (90), 20 images and 5 videos', href: G.best },
        '. Headlines need at least 3, descriptions at least 2.',
      ],
      [
        'After you change assets, Google says to ',
        { label: 'wait 2 to 3 weeks before replacing low performers', href: G.best },
        '. Ad strength and the asset group status take a few days to update.',
      ],
    ],
    example: [
      [
        'Example: a shoe shop with three website sections makes three asset groups: running, hiking, kids.',
      ],
      [
        'Each gets its own 15 headlines, images and videos, so a hiking search never gets a kids image. One mixed group would let Google combine them.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Asset group example: one Performance Max campaign with three asset groups (running, hiking, kids), each with its own headlines, images and videos',
  },
  share: 'Asset group: one theme, its own headlines, images, videos',
  tables: [
    {
      id: 'asset-group-limits',
      title: 'What goes into an asset group?',
      intro: [['From Google\'s asset group best practices.']],
      head: ['Asset', 'Limit', 'Max per group'],
      rows: [
        ['Headline', '30 characters', '15 (min 3)'],
        ['Long headline', '90 characters', '5 (min 1)'],
        ['Description', '90 characters', '5 (min 2)'],
        ['Images', '5,120 KB each', '20'],
        ['Logos', '5,120 KB each', '5'],
        ['Videos', 'Over 10 seconds', '5'],
      ],
      outro: [
        [
          'No video? Google ',
          { label: 'may generate one from your other assets', href: G.how },
          '. Upload your own if you do not want that.',
        ],
      ],
    },
    {
      id: 'asset-group-vs-ad-group',
      title: 'Asset group vs ad group',
      intro: [['Similar names, different jobs.']],
      head: ['Point', 'Asset group', 'Ad group'],
      rows: [
        ['Campaign type', 'Performance Max', 'Search, Display, Video'],
        ['Holds', 'Assets and signals', 'Keywords and ads'],
        ['Ads built by', 'Google, from assets', 'You, plus Google'],
      ],
      outro: [
        [
          'For Shopping, an asset group also holds ',
          { label: 'listing groups', href: '/glossary/listing-group' },
          ' that pick which products it shows.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does an asset group work?',
    paragraphs: [
      [
        'Each asset ',
        { label: 'can be combined with any other asset from the same group', href: G.how },
        '. Google picks the mix for each channel and format. That is why one theme per group matters: everything inside can end up in the same ad.',
      ],
      [
        'If text customization is on, Google ',
        { label: 'adds AI headlines and descriptions', href: G.how },
        ' based on your landing page, domain and existing ads. Google recommends keeping it on.',
      ],
      [
        'In retail campaigns, an asset group also holds ',
        { label: 'listing groups', href: G.listing },
        ': the products from Merchant Center that this group can show.',
      ],
    ],
    bullets: [
      ['Pick one theme: a category, a product line or an audience.'],
      ['Add texts, images, logos and videos for that theme.'],
      ['Add audience signals and search themes as hints.'],
      ['Google mixes the assets into ads for each channel.'],
      ['Check Ad strength and asset reports after 2 to 3 weeks.'],
    ],
  },
  mistakes: [
    { title: 'One group for everything', body: ['Assets from unrelated products get mixed into the same ad.'] },
    { title: 'Missing asset types', body: ['Google asks for text, images and videos in every group.'] },
    { title: 'Replacing assets after days', body: ['Google says to wait 2 to 3 weeks before swapping low performers.'] },
    { title: 'Duplicate groups', body: ['Two groups with the same theme just split the same traffic.'] },
  ],
  steps: [
    { title: 'Map groups to your website', body: ['One group per section or category, as Google suggests.'] },
    { title: 'Fill every asset type', body: ['Up to 15 headlines, 5 descriptions, 20 images, 5 videos.'] },
    {
      title: 'Add search themes',
      body: ['Up to 50 per group. See ', { label: 'search themes', href: '/glossary/search-themes' }, '.'],
    },
    { title: 'Review after 2 to 3 weeks', body: ['Then replace the weakest assets, not the whole group.'] },
  ],
  faq: [
    { q: 'What is an asset group?', a: 'A set of creatives around one theme in a Performance Max campaign, from which Google builds ads for all its channels.' },
    { q: 'How many headlines can an asset group have?', a: 'Up to 15 headlines of 30 characters, plus up to 5 long headlines of 90 characters.' },
    { q: 'How many asset groups should a campaign have?', a: 'Google suggests basing them on the sections or categories of your website, so one per theme.' },
    { q: 'Do I need a video?', a: 'If you add none, Google may generate videos from your other assets.' },
  ],
  bottomLine:
    'An asset group is the creative unit of Performance Max. Keep one theme per group, fill every asset type, and give changes 2 to 3 weeks before you judge them.',
  related: ['performance-max', 'search-themes', 'listing-group', 'ad-strength', 'creative-fatigue'],
  sources: [
    { label: 'Google Ads Help: How asset groups work', href: G.how },
    { label: 'Google Ads Help: Best practices for asset groups in Performance Max campaigns', href: G.best },
    { label: 'Google Ads Help: Manage a Performance Max campaign with listing groups', href: G.listing },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

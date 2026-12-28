import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  gdn: 'https://support.google.com/google-ads/answer/2404190',
  rda: 'https://support.google.com/google-ads/answer/6363750',
};

const term: GlossaryTerm = {
  slug: 'google-display-network',
  term: 'Google Display Network',
  heading: 'What is the Google Display Network (GDN)?',
  aliases: ['Google Display Network', 'GDN', 'Display Network', 'display ads', 'Display campaigns'],
  short: 'Millions of websites, apps and Google properties like YouTube and Gmail where Display campaigns show visual ads',
  seoTitle: 'What Is the Google Display Network (GDN)?',
  description:
    'The Google Display Network shows visual ads across millions of sites, apps, YouTube and Gmail. See how Display campaigns, responsive display ads and targeting work.',
  definition:
    'The Google Display Network is the set of websites, apps and Google-owned properties such as YouTube and Gmail where Display campaigns show visual ads. Google says it reaches people across 35 million websites and apps. Display campaigns use responsive display ads and optimized targeting by default.',
  takeaways: [
    'Reach across 35 million websites and apps.',
    'Responsive display ads are the default.',
    'Optimized targeting is on by default.',
  ],
  simple:
    'Search ads answer someone who asks. Display ads are posters on the walls of the sites and apps people already visit.',
  rule: {
    title: 'Where do Display ads show?',
    paragraphs: [
      [
        'Display campaigns ',
        { label: 'can reach people worldwide across 35 million websites and apps, and on Google-owned properties (YouTube and Gmail)', href: G.gdn },
        '.',
      ],
      ['Smart Display campaigns have been merged into the standard Display campaign, with a choice of how much AI to use.'],
    ],
    example: [
      ['Made-up numbers: a Display campaign gets 200,000 impressions and 600 clicks. CTR = 600 / 200,000 = 0.3%.'],
      ['Judge it by conversions and reach, not by comparing that CTR with Search.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Display Network: one Display campaign shows responsive ads on websites, apps, YouTube and Gmail',
  },
  share: 'GDN: visual ads on sites, apps, YouTube and Gmail',
  tables: [
    {
      id: 'gdn-defaults',
      title: 'What Display campaigns do by default',
      intro: [["From Google's Display campaigns article."]],
      head: ['Area', 'Default'],
      rows: [
        ['Ads', 'Responsive display ads built from your assets'],
        ['Targeting', 'Optimized targeting, using your landing page keywords'],
        ['Bidding', 'Smart Bidding suggested, manual possible'],
        ['Paying', 'Clicks, or conversions with Target CPA'],
      ],
    },
    {
      id: 'gdn-vs-search',
      title: 'Display vs Search',
      intro: [['Two different jobs.']],
      head: ['Point', 'Display Network', 'Search'],
      rows: [
        ['Where', 'Sites, apps, YouTube, Gmail', 'Google search results'],
        ['Format', 'Images, video, text', 'Text ads'],
        ['People', 'Browsing', 'Searching'],
      ],
    },
  ],
  how: {
    title: 'How responsive display ads work',
    paragraphs: [
      [
        'You upload images, headlines, logos, videos and descriptions, and Google AI ',
        { label: 'determines the optimal combination of assets for each ad slot', href: G.rda },
        '. The same ad can show as a banner on one site and as a text ad on another.',
      ],
      [
        'You can still upload your own image ads as a .zip file if you want full control of the creative.',
      ],
    ],
    bullets: [
      ['Upload several images and headlines.'],
      ['Add a video for more placements.'],
      ['Check where ads appeared.'],
      ['Measure conversions, not only clicks.'],
    ],
  },
  mistakes: [
    { title: 'Comparing CTR with Search', body: ['People on Display are browsing, not searching.'] },
    { title: 'Too few assets', body: ['Google suggests several assets per type for broader reach.'] },
    { title: 'Never checking placements', body: ['Exclude sites and apps that waste budget.'] },
  ],
  steps: [
    { title: 'Choose sites', body: ['See ', { label: 'placement targeting', href: '/glossary/placement-targeting' }, '.'] },
    { title: 'Bring visitors back', body: ['See ', { label: 'remarketing lists', href: '/glossary/remarketing-lists' }, '.'] },
    { title: 'Visible impressions', body: ['See ', { label: 'viewability', href: '/glossary/viewability' }, '.'] },
  ],
  faq: [
    { q: 'What does GDN stand for?', a: 'Google Display Network: the websites, apps and Google properties where Display ads show.' },
    { q: 'How big is the Google Display Network?', a: 'Google says Display campaigns can reach people across 35 million websites and apps, plus YouTube and Gmail.' },
    { q: 'What happened to Smart Display campaigns?', a: 'They were merged into the standard Display campaign, which now lets you choose the level of AI.' },
  ],
  bottomLine:
    'The Display Network puts visual ads on millions of sites and apps plus YouTube and Gmail. Give Google enough assets, watch placements and judge it by conversions.',
  related: ['placement-targeting', 'remarketing-lists', 'viewability', 'contextual-targeting', 'cpm'],
  sources: [
    { label: 'Google Ads Help: About Display ads and the Google Display Network', href: G.gdn },
    { label: 'Google Ads Help: About responsive display ads', href: G.rda },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

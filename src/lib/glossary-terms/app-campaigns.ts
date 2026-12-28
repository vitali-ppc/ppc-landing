import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/6247380',
  schedule: 'https://support.google.com/google-ads/answer/2404244',
};

const term: GlossaryTerm = {
  slug: 'app-campaigns',
  term: 'App campaigns',
  heading: 'What are App campaigns in Google Ads?',
  aliases: ['App campaigns', 'Google App campaigns', 'app install ads', 'app install campaigns', 'Universal App campaigns'],
  short: 'An automated Google Ads campaign type that promotes your app across Search, Google Play, YouTube, Discover and Display',
  seoTitle: 'App Campaigns in Google Ads: Types and How They Work',
  description:
    'App campaigns promote your app across Search, Google Play, YouTube, Discover and Display from one setup. See the three types, what you provide and what Google automates.',
  definition:
    'App campaigns are a Google Ads campaign type that promotes your app across Google Search, Google Play, YouTube, Discover and the Google Display Network. You provide a few lines of text, a starting bid and budget, languages, locations and assets, and Google automatically tests combinations and serves the best-performing ads. There are campaigns for installs, engagement and pre-registration.',
  takeaways: [
    'One campaign across Search, Play, YouTube and more.',
    'You give text, assets and a bid; Google builds ads.',
    'Types for installs, engagement and pre-registration.',
  ],
  simple:
    'An App campaign is handing Google your app store listing and a budget: it makes the ads and puts them wherever people are likely to install.',
  rule: {
    title: 'What do you have to provide?',
    paragraphs: [
      [
        'Very little. ',
        { label: 'All you need to do is provide some text, a starting bid and budget', href: G.about },
        ', plus languages and locations. Google tests your text, images, videos and assets from your store listing.',
      ],
    ],
    example: [
      ['You do not create separate ads for each network or format.'],
      ['Google serves the best-performing combinations.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'App campaigns: text, bid, budget and assets go in, Google builds ads for Search, Google Play, YouTube, Discover and Display',
  },
  share: 'App campaigns: one setup, all Google surfaces',
  tables: [
    {
      id: 'app-campaign-types',
      title: 'Types of App campaigns',
      intro: [["From Google's About App campaigns."]],
      head: ['Type', 'When to use'],
      rows: [
        ['Installs (ACi)', 'Grow the user base with the most new installs'],
        ['Engagement (ACe)', 'Bring back users who already installed'],
        ['Pre-registration (ACPre)', 'Build interest before the app launches'],
      ],
    },
    {
      id: 'app-campaign-where',
      title: 'Where ads can show',
      intro: [['Same article.']],
      head: ['Surface', 'Example'],
      rows: [
        ['Google Search Network', 'Search and search partners'],
        ['Google Play', 'Search results and "You might also like"'],
        ['YouTube', 'Relevant pages and content'],
        ['Google Play homepage', '"Suggested for you"'],
      ],
    },
  ],
  how: {
    title: 'What you control',
    paragraphs: [
      ['You choose the goal, such as installs or in-app actions, the bid, the budget, locations, languages and the assets. Google decides the formats and placements.'],
      [
        'Some campaign settings are not available: ad scheduling, for example, is ',
        { label: 'not compatible with App campaigns', href: G.schedule },
        '.',
      ],
    ],
    bullets: [
      ['Pick the type that matches the app stage.'],
      ['Give many text, image and video assets.'],
      ['Track in-app actions to optimize past installs.'],
    ],
  },
  mistakes: [
    { title: 'Installs only', body: ['Optimize for in-app actions when value matters.'] },
    { title: 'Few assets', body: ['Google needs variety to test combinations.'] },
    { title: 'Expecting ad scheduling', body: ['App campaigns do not support it.'] },
  ],
  steps: [
    { title: 'All types', body: ['See ', { label: 'campaign types', href: '/glossary/campaign-types' }, '.'] },
    { title: 'Linking to app screens', body: ['See ', { label: 'deep linking', href: '/glossary/deep-linking' }, '.'] },
    { title: 'Bidding', body: ['See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, '.'] },
  ],
  faq: [
    { q: 'Where do App campaign ads show?', a: 'On Google Search, Google Play, YouTube, Discover on Google Search and the Google Display Network.' },
    { q: 'Do I create the ads myself?', a: 'No. You provide text and assets, and Google tests combinations and serves the best-performing ads.' },
    { q: 'What types are there?', a: 'App campaigns for installs, for engagement and for pre-registration.' },
  ],
  bottomLine:
    'App campaigns let Google build and place your app ads everywhere it can. Choose the right type, feed it plenty of assets and track the in-app actions that matter.',
  related: ['campaign-types', 'deep-linking', 'smart-bidding', 'youtube-ads', 'performance-max'],
  sources: [
    { label: 'Google Ads Help: About App campaigns', href: G.about },
    { label: 'Google Ads Help: About Ad Scheduling', href: G.schedule },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

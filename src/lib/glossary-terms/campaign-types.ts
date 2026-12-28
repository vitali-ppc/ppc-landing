import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  types: 'https://support.google.com/google-ads/answer/2567043',
  display: 'https://support.google.com/google-ads/answer/9823397',
};

const term: GlossaryTerm = {
  slug: 'campaign-types',
  term: 'Campaign types',
  heading: 'What are the Google Ads campaign types?',
  aliases: ['campaign types', 'Google Ads campaign types', 'campaign type', 'types of Google Ads campaigns'],
  short: 'The kinds of Google Ads campaigns: Performance Max, Search, Display, Video, App, Shopping and Demand Gen',
  seoTitle: 'Google Ads Campaign Types: Which One to Choose',
  description:
    'Google Ads campaign types decide where ads show and how they are built. Compare Performance Max, Search, Display, Video, App and Shopping, and see which fits your goal.',
  definition:
    'A campaign type decides where your Google ads can show and what they look like. Google lists Performance Max for all channels from one campaign, Search for text ads on results, Display for image ads on websites, Video for YouTube, App for app installs and engagement, and Shopping for product listings. You choose one based on your goal, assets and time.',
  takeaways: [
    'The type decides where ads can show.',
    'Performance Max covers all channels in one campaign.',
    'Display campaigns are moving to Demand Gen.',
  ],
  simple:
    'The campaign type is the shelf your ad goes on: search results, websites, YouTube, app stores or product listings.',
  rule: {
    title: 'How do you choose?',
    paragraphs: [
      [
        'Google says to ',
        { label: 'choose a campaign type based on your marketing goals, brand strategy, and how much time you can invest', href: G.types },
        '. Performance Max shows as an option when the goal is Sales, Leads or Local store visits and promotions.',
      ],
    ],
    example: [
      ['A store selling online: Shopping or Performance Max with a Merchant Center feed.'],
      ['A service business people search for: Search. An app: App campaigns.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Ads campaign types: Search, Display, Video, Shopping and App, with Performance Max covering all channels in one campaign',
  },
  share: 'Campaign types: pick the shelf for your ad',
  tables: [
    {
      id: 'campaign-types-list',
      title: 'Campaign types at a glance',
      intro: [["From Google's \"Choose the right campaign type\" article."]],
      head: ['Type', 'Where ads show', 'Good for'],
      rows: [
        ['Performance Max', 'All Google Ads inventory', 'Conversions across channels'],
        ['Search', 'Search results', 'Sales, leads, traffic'],
        ['Display', 'Websites, apps, Google properties', 'Reach and remarketing'],
        ['Video', 'YouTube and other sites', 'Awareness or conversions'],
        ['App', 'Search, Play, YouTube, Discover, sites', 'Installs and engagement'],
        ['Shopping', 'Search results and Shopping tab', 'Retail products'],
      ],
    },
    {
      id: 'campaign-subtypes',
      title: 'Subtypes Google lists',
      intro: [['Video and App campaigns have their own subtypes.']],
      head: ['Campaign', 'Subtypes'],
      rows: [
        ['Video', 'Drive conversions, Video reach, Get views, Ad sequence'],
        ['App', 'Installs, Engagement, Pre-registration'],
        ['Shopping', 'Includes local inventory ads for stores'],
      ],
    },
  ],
  how: {
    title: 'What is changing',
    paragraphs: [
      [
        'Google says ',
        { label: 'Google Display Ads campaigns are moving to Demand Gen', href: G.display },
        '. Eligible advertisers can migrate now; later, new Display campaigns can only be created in Demand Gen.',
      ],
      [
        'If Performance Max is the only option shown, select "Create a campaign without a goal\'s guidance" to see every campaign type.',
      ],
    ],
    bullets: [
      ['Start from the goal, not the format.'],
      ['Check which assets you have.'],
      ['Shopping needs Merchant Center.'],
    ],
  },
  mistakes: [
    { title: 'Choosing by habit', body: ['Match the type to the goal.'] },
    { title: 'Ignoring the Display move', body: ['New Display campaigns will move to Demand Gen.'] },
    { title: 'Shopping without a feed', body: ['It needs a Merchant Center account.'] },
  ],
  steps: [
    { title: 'All channels', body: ['See ', { label: 'Performance Max', href: '/glossary/performance-max' }, '.'] },
    { title: 'Products', body: ['See ', { label: 'Shopping ads', href: '/glossary/shopping-ads' }, '.'] },
    { title: 'Visual', body: ['See ', { label: 'Demand Gen', href: '/glossary/demand-gen' }, '.'] },
  ],
  faq: [
    { q: 'Which campaign type is best?', a: 'There is no single best one. Google says to choose by goal, brand strategy and the time you can invest.' },
    { q: 'Why do I only see Performance Max?', a: 'Select "Create a campaign without a goal\'s guidance" to reveal all types.' },
    { q: 'Can I still create Display campaigns?', a: 'For now, but Google says new Display campaigns will later be created only in Demand Gen.' },
  ],
  bottomLine:
    'The campaign type sets where your ads can appear. Start from the goal and the assets you have, and plan for Display moving to Demand Gen.',
  related: ['performance-max', 'shopping-ads', 'demand-gen', 'youtube-ads', 'search-network'],
  sources: [
    { label: 'Google Ads Help: Choose the right campaign type', href: G.types },
    { label: 'Google Ads Help: Best practices guide for responsive display ads', href: G.display },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

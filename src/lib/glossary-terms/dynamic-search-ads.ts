import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below. Automatic upgrades to AI Max begin in
// February 2027: review this page then.
const G = {
  about: 'https://support.google.com/google-ads/answer/2471185',
  targets: 'https://support.google.com/google-ads/answer/7334472',
  api: 'https://developers.google.com/google-ads/api/docs/dynamic-search-ads/overview',
  create: 'https://developers.google.com/google-ads/api/docs/dynamic-search-ads/create-dynamic-search-ads',
  blog: 'https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/',
  prio: 'https://support.google.com/google-ads/answer/2756257',
};

const term: GlossaryTerm = {
  slug: 'dynamic-search-ads',
  term: 'Dynamic Search Ads',
  heading: 'What are Dynamic Search Ads (DSA)?',
  aliases: ['Dynamic Search Ads', 'dynamic search ads', 'Dynamic Search Ad'],
  short: 'Search ads without keywords: Google matches searches to pages of your site and writes the headline',
  seoTitle: 'What Are Dynamic Search Ads? DSA and AI Max in 2027',
  description:
    'Dynamic Search Ads match searches to your website instead of keywords. How they work, an example with numbers, and what changes in February 2027 with AI Max.',
  definition:
    'Dynamic Search Ads (DSA) are Google Search ads that work without keywords. Google looks at the pages of your website, matches a search to the most relevant page, and creates the headline and the landing page by itself. You write only the description and choose which pages may be used.',
  takeaways: [
    'DSA use your website instead of a keyword list, so they catch searches you did not think of.',
    'You control them with pages and negatives: which parts of the site to use, which to leave out, which words to block.',
    'Google starts to move them automatically to AI Max in February 2027, so do not build anything new on DSA.',
  ],
  simple:
    'Normal search ads are a menu: you list the dishes and wait for someone to order one. Dynamic Search Ads are a waiter who knows what is in the kitchen. A guest asks for something that is not on the menu, and the waiter brings the closest dish. He needs a tidy kitchen and a clear rule about what not to serve.',
  googleChange: {
    date: '2026-06-11',
    note: [
      'Google moved the start of the automatic upgrade from Dynamic Search Ads to AI Max to February 2027 (',
      { label: 'Google Ads & Commerce Blog', href: G.blog },
      ').',
    ],
  },
  rule: {
    title: 'How does Google match a search to your page?',
    paragraphs: [
      [
        'You give Google your domain and say which pages count. When somebody searches for something that fits, ',
        { label: 'Google Ads builds the ad from the search and your most relevant page', href: G.api },
        '. The headline, the shown address and the landing page are automatic. ',
        { label: 'Only the description is yours', href: G.create },
        '.',
      ],
      [
        'So the quality of the ad depends on the quality of the page. Google says DSA work best on sites with ',
        { label: 'well-written page titles and clear content', href: G.about },
        ', and advises against them when the site changes very quickly, for example with daily deals.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): an outdoor shop has 1,200 product pages but keywords for only 200 of them. A DSA ad group covers the rest. In a month it brings 90 clicks at $0.50, which is $45, and 3 orders of $40, which is $120. ROAS = $120 / $45 = 2.67.',
      ],
      [
        'The report shows that 30 of the 90 clicks went to blog articles and the jobs page, and none of them bought. That is 30 x $0.50 = $15 wasted. After those pages are excluded, the same 3 orders cost $30, and ROAS becomes $120 / $30 = 4. No new keyword was needed, only a rule about pages.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Dynamic Search Ads example: 90 clicks for $45, of which 60 to product pages with 3 orders and 30 to the blog and jobs pages with none; excluding those pages lifts ROAS from 2.67 to 4',
  },
  share: 'Dynamic Search Ads = your website instead of keywords',
  tables: [
    {
      id: 'dsa-vs-ai-max',
      title: 'What is the difference between Dynamic Search Ads and AI Max?',
      intro: [['AI Max is what Google calls the next generation of DSA. It does the same job and adds more.']],
      head: ['What you compare', 'Dynamic Search Ads', 'AI Max'],
      rows: [
        ['Where it lives', 'Its own dynamic ad group', 'A setting in a Search campaign'],
        ['Keywords', 'None', 'Works with your keywords'],
        ['Looks at', 'Your pages', 'Pages, keywords, ads, intent'],
        ['Headlines', 'Automatic', 'Yours plus generated ones'],
        ['Future', 'Ends from February 2027', 'Replaces it'],
      ],
      outro: [
        [
          'After the upgrade, dynamic ad groups become standard ad groups with ',
          { label: 'all three AI Max features on and your URL rules kept', href: G.blog },
          '. The details of those features are on the page about ',
          { label: 'AI Max', href: '/glossary/ai-max' },
          '.',
        ],
      ],
    },
    {
      id: 'dsa-targets',
      title: 'Which pages can Dynamic Search Ads use?',
      intro: [['You choose how much of the site Google may work with.']],
      head: ['Target', 'What it means', 'Use it for'],
      rows: [
        ['All pages', 'The whole site', 'A first test, with exclusions'],
        ['Categories', 'Themes Google found on your site', 'Shops with clear sections'],
        ['URL contains', 'Every address with a word', '/shoes/ or /services/'],
        ['Page feed', 'A list of pages you upload', 'The most control'],
      ],
      outro: [
        [
          'The options come from Google\'s page about ',
          { label: 'targets for Dynamic Search Ads', href: G.targets },
          '. The tighter the target, the less you need to clean up later.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do Dynamic Search Ads work next to your keywords?',
    paragraphs: [
      [
        'A DSA ad group sits in a Search campaign. It cannot contain normal keywords, but ',
        { label: 'negative keywords, audiences and page targets are allowed', href: G.create },
        '. Google describes it as a "catch-all": your keyword ad groups do the main work and DSA pick up what is left.',
      ],
      [
        'They do not push your exact keywords aside. If a search is identical to one of your exact match keywords, ',
        { label: 'that keyword comes first', href: G.prio },
        '. DSA compete where no keyword is an obvious match.',
      ],
      [
        'Now the calendar. Google announced the end of DSA on April 15, 2026 with a start in September. After feedback from advertisers it ',
        { label: 'moved the automatic upgrade to February 2027', href: G.blog },
        '. When the upgrades begin, new campaigns with DSA can no longer be created. You can also upgrade by hand earlier, with tools that copy your settings and history.',
      ],
    ],
    bullets: [
      ['Google reads the pages of your domain or your page feed.'],
      ['Someone searches, and no exact keyword of yours takes the search.'],
      ['Google finds the page that fits and checks your exclusions and negatives.'],
      ['It creates a headline and adds your description.'],
      ['The ad enters the auction like any other search ad.'],
    ],
  },
  mistakes: [
    {
      title: 'Letting it use the whole site',
      body: ['Blog, jobs, returns, privacy policy: all of them are pages, and all of them can get paid clicks. Exclude them before the first day.'],
    },
    {
      title: 'No negative keywords',
      body: [
        'Without keywords the list of ',
        { label: 'negative keywords', href: '/glossary/negative-keywords' },
        ' is your main brake. Copy the ones that already work in your other Search campaigns.',
      ],
    },
    {
      title: 'Leaving your brand inside',
      body: ['DSA happily collect searches for your own name. They look great in the report and hide how the rest performs. Block the brand here and keep it in its own campaign.'],
    },
    {
      title: 'Waiting for the automatic upgrade',
      body: ['After the switch you get all AI Max features at once, in a month you did not choose. If you upgrade yourself, you can test first and compare.'],
    },
  ],
  steps: [
    {
      title: 'Check if you still have DSA',
      body: ['Open Ad groups in your Search campaigns and look for the type "Dynamic". Old accounts often have one that nobody has opened for a year.'],
    },
    {
      title: 'Read which pages and searches it uses',
      body: [
        'Look at the last 30 to 90 days in the ',
        { label: 'search terms report', href: '/glossary/search-terms-report' },
        '. Good searches become keywords, bad ones become negatives, useless pages become exclusions.',
      ],
    },
    {
      title: 'Prepare for AI Max',
      body: [
        'Write down page exclusions, negatives and brand rules, because these are what will steer the new setup. Google\'s post lists ',
        { label: 'what is carried over and what is switched on', href: G.blog },
        '.',
      ],
    },
    {
      title: 'Upgrade before February 2027 and compare',
      body: ['Do it in a quiet month, note the date, and compare cost, conversions and search terms for four weeks before and after.'],
    },
  ],
  faq: [
    {
      q: 'Are Dynamic Search Ads going away?',
      a: 'Yes. Google starts to upgrade them automatically to AI Max in February 2027, and new DSA campaigns cannot be created once the upgrades begin.',
    },
    {
      q: 'Do Dynamic Search Ads use keywords?',
      a: 'No. They use the content of your pages. You can add negative keywords to block searches.',
    },
    {
      q: 'Who writes the headline of a Dynamic Search Ad?',
      a: 'Google does, from the search and the page it leads to. You write the description.',
    },
    {
      q: 'Should I start with DSA now?',
      a: 'No. With the end so close, test AI Max in an existing Search campaign instead.',
    },
  ],
  bottomLine:
    'Dynamic Search Ads fill the gaps in your keyword list by using your website. They still run today, but Google moves them to AI Max from February 2027. Clean up pages and negatives now, then upgrade on a date you choose yourself.',
  related: ['ai-max', 'negative-keywords', 'responsive-search-ads', 'search-terms-report', 'performance-max'],
  sources: [
    { label: 'Google Ads Help: About Dynamic Search Ads', href: G.about },
    { label: 'Google Ads Help: About targets for Dynamic Search Ads', href: G.targets },
    { label: 'Google Ads & Commerce Blog: We\'re upgrading Dynamic Search Ads to AI Max (April 15, 2026, updated June 11, 2026)', href: G.blog },
    { label: 'Google for Developers: Dynamic Search Ads', href: G.api },
    { label: 'Google for Developers: Create Dynamic Search Ads', href: G.create },
    { label: 'Google Ads Help: About ad group and asset group prioritization', href: G.prio },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

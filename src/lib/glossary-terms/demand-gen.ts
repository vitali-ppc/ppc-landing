import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/13695777',
  create: 'https://support.google.com/google-ads/answer/13695389',
  gdn: 'https://support.google.com/google-ads/answer/17051545',
  lookalike: 'https://support.google.com/google-ads/answer/13541369',
  specs: 'https://support.google.com/google-ads/answer/13704860',
};

const term: GlossaryTerm = {
  slug: 'demand-gen',
  term: 'Demand Gen',
  aliases: ['Demand Gen'],
  short: 'Google Ads campaign with image and video ads on YouTube, Discover, Gmail, Maps and the Display Network',
  seoTitle: 'What Is Demand Gen in Google Ads?',
  description:
    'Demand Gen is a Google Ads campaign type for image and video ads on YouTube, Discover, Gmail and Display. Budget rules, how it differs from PMax, setup steps.',
  definition:
    'Demand Gen is a Google Ads campaign type that shows image and video ads on YouTube (including Shorts), Discover, Gmail, Maps and the Google Display Network. It reaches people who are not searching for you yet, and unlike Performance Max it lets you choose the audience and the channels yourself.',
  takeaways: [
    'Demand Gen runs on visual surfaces only: YouTube, Discover, Gmail, Maps and the Google Display Network. It does not show ads next to Google Search results.',
    'Google enforces a minimum average daily budget of $5 and recommends at least 10 times your target CPA per day.',
    'You pick channels and audiences, including Lookalike segments, which Performance Max does not let you target directly.',
  ],
  simple:
    'Search ads answer people who already asked a question. Demand Gen is closer to a shop window on a busy street: nobody came for you, but a good picture makes some of them stop. You choose the street and roughly who walks there, and Google decides which passer-by sees which picture.',
  rule: {
    title: 'How much budget does a Demand Gen campaign need?',
    paragraphs: [
      [
        'Google sets a hard floor: a Demand Gen campaign needs an average daily budget of ',
        { label: 'at least $5 or the equivalent in your currency', href: G.about },
        ', and a campaign below it cannot be published or updated. The floor only lets the campaign exist. For Target CPA bidding Google recommends a daily budget of at least 10 times your target CPA, so the system sees enough conversions to learn from.',
      ],
      [
        'The formula is short: recommended daily budget = target CPA x 10. If that number is more than you can spend, bid for an easier action. Google itself suggests optimizing for ',
        { label: 'lightweight conversion events', href: G.about },
        ' such as "add to basket" or "site visit" when you start.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a store pays about $20 for a purchase in Search and sets the same Target CPA in Demand Gen. The recommended budget is $20 x 10 = $200 a day, or roughly $6,000 a month.',
      ],
      [
        'The store can only spend $50 a day. It has two honest options. It can bid for add to cart, which costs about $4 in this account: $4 x 10 = $40, inside the budget. Or it can wait and keep the money in campaigns that already sell. Running purchases on $50 a day would give the system two or three conversions daily and a result nobody can read.',
      ],
    ],
  },
  diagram: {
    height: 330,
    alt: 'Demand Gen budget: a $20 target CPA needs $200 a day, a $4 add to cart target needs $40, and the store can spend $50',
  },
  share: 'Daily budget = target CPA x 10',
  tables: [
    {
      id: 'demand-gen-vs-pmax',
      title: 'How is Demand Gen different from Performance Max?',
      intro: [
        [
          'Both use Google AI and both can show images and video. The difference is where the ads appear and how much you decide yourself.',
        ],
      ],
      head: ['What you compare', 'Demand Gen', 'Performance Max'],
      rows: [
        ['Main job', 'Create demand', 'Get conversions on every channel'],
        ['Google Search', 'No', 'Yes'],
        ['Channels', 'You choose them', 'Mostly Google chooses'],
        ['Audience', 'You target it', 'Only a signal for Google'],
        ['Bidding', 'Clicks, conversions or value', 'Conversions or value'],
      ],
      outro: [
        [
          'This follows ',
          { label: 'Google\'s own comparison', href: G.about },
          '. Choose Demand Gen when you have strong pictures or video and know whom you want to reach. Choose ',
          { label: 'Performance Max', href: '/glossary/performance-max' },
          ' when you want sales from any Google channel and accept less control.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Demand Gen work in Google Ads?',
    paragraphs: [
      [
        "Google's ",
        { label: 'comparison table', href: G.about },
        ' draws the line between three campaign types. Search captures people who type a query. Performance Max covers all Google channels with one goal and takes audience signals only as hints. Demand Gen creates demand on visual surfaces, with audience targeting and a choice of channels, down to YouTube Shorts only. Maps is still marked as beta.',
      ],
      [
        'It is also becoming the home of Display. Since June 2026, eligible advertisers can move existing Google Display Ads campaigns with a ',
        { label: 'migration tool', href: G.gdn },
        '. Google says that later new Display campaigns will be created only inside Demand Gen, and the remaining eligible ones will be moved automatically. It gives no date for either step yet. With the tool, up to 42 days of performance history move along, which shortens learning to about 1 to 2 days. A new campaign built by hand starts cold.',
      ],
      [
        'Audiences are changing too. During 2026 ',
        { label: 'Lookalike segments', href: G.lookalike },
        ' move to a suggestion mode: your seed list becomes a signal, and ads may reach people outside the 2.5%, 5% or 10% similarity limits. An opt-out exists.',
      ],
    ],
    bullets: [
      ['You choose a goal: sales, leads, website traffic, or YouTube reach, views and engagements.'],
      [
        'You set the bidding: Maximize conversions, Target CPA, Maximize conversion value, Target ROAS or Maximize clicks (',
        { label: 'Create a Demand Gen campaign', href: G.create },
        ').',
      ],
      ['In each ad group you pick channels and an audience: your data, Lookalike, custom or Google segments.'],
      ['You upload images, videos, a carousel or a Merchant Center product feed.'],
      ['Google AI combines the assets, shows them to people likely to act and bids toward your goal.'],
    ],
  },
  mistakes: [
    {
      title: 'Moving the whole Display budget in one day',
      body: [
        'If you do not use the migration tool, Google suggests ',
        { label: 'lowering the Display budget while raising Demand Gen in proportion', href: G.gdn },
        '. You keep results from the old campaign while the new one collects its first conversions.',
      ],
    },
    {
      title: 'Expecting it to behave like Search',
      body: [
        'People on YouTube and Discover did not ask for your product. A direct comparison of last-click CPA with Search makes Demand Gen look bad almost by definition. Google points to brand, search and conversion lift studies and to ',
        { label: 'data-driven attribution', href: '/glossary/attribution-modeling' },
        ' for measuring its effect.',
      ],
    },
    {
      title: 'Starting far below 10 times the target CPA',
      body: [
        'The $5 floor is a technical minimum, not a plan. With a $30 target and a $20 budget the campaign may go days without a conversion, and there is nothing for bidding to learn from.',
      ],
    },
    {
      title: 'Leaving optimized targeting on without knowing it',
      body: [
        'Google recommends optimized targeting, and it can show ads ',
        { label: 'beyond the demographics you selected', href: G.create },
        ', such as age or gender. If a limit is strict for your business, deselect it in the ad group.',
      ],
    },
    {
      title: 'Reusing banner images covered in text',
      body: [
        'Google asks for your best quality images and videos ',
        { label: 'with minimal text and good lighting', href: G.about },
        '. The ad sits between videos and articles, so a picture that looks like a banner is skipped like one.',
      ],
    },
  ],
  steps: [
    {
      title: 'Confirm conversion tracking first',
      body: [
        'Demand Gen bids on the signals you send. Check that your main action records and carries a value before launch, see ',
        { label: 'conversion tracking', href: '/glossary/conversion-tracking' },
        '.',
      ],
    },
    {
      title: 'Prepare one set of assets per message',
      body: [
        'Collect landscape 1.91:1, square 1:1 and portrait 4:5 images plus landscape, square and vertical video. The full list is in ',
        { label: "Google's asset specifications", href: G.specs },
        '. You may run images only or video only, but Google says both together usually do better.',
      ],
    },
    {
      title: 'Create the campaign with a clear budget',
      body: [
        'Select Create, then Campaign, name it, choose the goal and Demand Gen, and set the bid strategy and a budget near 10 times your target. Turn on "Run a product feed campaign" if you sell from Merchant Center (',
        { label: 'Google steps', href: G.create },
        ').',
      ],
    },
    {
      title: 'Split audiences by ad group',
      body: [
        'Give cold audiences, Lookalikes and past visitors their own ad groups, so you can see which one pays. Location and language are also set here by default.',
      ],
    },
  ],
  check: {
    page: 'check',
    covers:
      'Our free account check has no separate item for Demand Gen. It does show what Demand Gen depends on: whether your conversion actions record, which ones are used for bidding, and whether any bid strategy is limited or misconfigured.',
  },
  faq: [
    {
      q: 'What is the minimum budget for Demand Gen?',
      a: 'Google enforces an average daily budget of at least $5. For Target CPA bidding it recommends at least 10 times your target CPA per day.',
    },
    {
      q: 'Is Demand Gen replacing Google Display Ads?',
      a: 'Google is moving Display Ads campaigns into Demand Gen. A migration tool has been rolling out since June 2026, and Google plans to move the remaining eligible campaigns later, without a published date.',
    },
    {
      q: 'Can Demand Gen use lead forms?',
      a: 'Not as assets: Google says lead form and call assets are not supported in Demand Gen, while sitelink and promotion assets are.',
    },
  ],
  bottomLine:
    'Demand Gen puts strong images and videos in front of people who are not searching yet, with more control than Performance Max. Budget about 10 times your target CPA, start with a conversion you can afford in volume, and judge it on more than last-click sales.',
  related: ['performance-max', 'micro-conversions', 'bid-strategy', 'attribution-modeling'],
  sources: [
    { label: 'Google Ads Help: About Demand Gen campaigns', href: G.about },
    { label: 'Google Ads Help: Create a Demand Gen campaign', href: G.create },
    { label: 'Google Ads Help: Google Display Ads campaigns have a new home in Demand Gen', href: G.gdn },
    { label: 'Google Ads Help: Use Lookalike segments to grow your audience', href: G.lookalike },
    { label: 'Google Ads Help: Demand Gen asset specifications and guidelines', href: G.specs },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

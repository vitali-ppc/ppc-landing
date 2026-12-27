import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  goals: 'https://support.google.com/google-ads/answer/2472725',
  status: 'https://support.google.com/google-ads/answer/6263057',
  learning: 'https://support.google.com/google-ads/answer/13020501',
  smart: 'https://support.google.com/google-ads/answer/7065882',
  portfolio: 'https://support.google.com/google-ads/answer/6263058',
  is: 'https://support.google.com/google-ads/answer/9121108',
  pdef: 'https://support.google.com/google-ads/answer/6263072',
};

const term: GlossaryTerm = {
  slug: 'bid-strategy',
  term: 'Bid strategy',
  inline: 'bid strategies',
  heading: 'What is a bid strategy in Google Ads?',
  aliases: ['bid strategy', 'bid strategies', 'Bid strategy', 'Bid strategies'],
  short: 'The campaign setting that tells Google Ads what to bid for: conversions, value, clicks or visibility',
  seoTitle: 'What Is a Bid Strategy in Google Ads?',
  description:
    'A bid strategy tells Google Ads what your bids should achieve: conversions, value, clicks or visibility. Which one fits which goal, what each status means.',
  definition:
    'A bid strategy is the campaign setting that tells Google Ads what your bids should achieve: more conversions, more conversion value, more clicks or more visibility. Most strategies are automated, so Google sets the bid in each auction and you set the goal, the budget and, if you want, a target.',
  takeaways: [
    'Choose the strategy from the goal: Maximize conversions or Target CPA for leads and sales, Maximize conversion value or Target ROAS for revenue, Maximize clicks for traffic, Target impression share for visibility.',
    'Budget and target edits apply in the next auction and never trigger "Learning". A new strategy or changed conversion goals do, for up to 7 days.',
    'The statuses "Limited" and "Misconfigured" tell you that something holds the strategy back: search volume, bid limits, budget, the choice of strategy, a shared budget or conversion settings.',
  ],
  simple:
    'A bid strategy is the brief you give to a driver. "Get me there as fast as possible", "stay under $20" and "take the scenic route" lead to three different trips in the same car. Google Ads drives, but only you can say what a good trip is.',
  rule: {
    title: 'Which bid strategy should you choose?',
    paragraphs: [
      [
        'Google sorts strategies ',
        { label: 'by goal', href: G.goals },
        '. For conversions: Maximize conversions spends the budget for as many conversions as possible, Target CPA aims at a cost for each. For value: Maximize conversion value spends the budget for as much value as possible, ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ' aims at a return. These four are ',
        { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
        ' and need conversion tracking.',
      ],
      [
        'For traffic there is Maximize clicks, or Manual CPC if you want to set each bid yourself. For visibility there is ',
        { label: 'Target impression share', href: G.is },
        ', which bids to show your ad at the absolute top, the top or anywhere on the results page. Google names searches for your own brand as a good use of it, and warns that a maximum CPC set too low keeps you from reaching the share. Video and display campaigns also have view and impression based options such as CPV and CPM.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a dental clinic spends $3,000 a month and gets 60 booking requests, so CPA = $3,000 / 60 = $50. Every request is worth about the same, so conversions, not value, are the goal. Target CPA of $50 is a sensible start.',
      ],
      [
        'A furniture store also spends $3,000 and gets 60 orders, but they range from $40 to $2,000 and add up to $15,000. ROAS = $15,000 / $3,000 = 5. With Target CPA the system would treat a $40 lamp and a $2,000 sofa as equal wins. Target ROAS of 500% makes it look for the sofas.',
      ],
    ],
  },
  diagram: {
    height: 456,
    alt: 'Google Ads bid strategies by goal: Target CPA for leads of similar value, Target ROAS for orders of different size, Maximize clicks for visits, Target impression share for visibility',
  },
  share: 'You set the goal, Google sets the bid',
  tables: [
    {
      id: 'strategies-compared',
      title: 'How do the bid strategies compare?',
      intro: [
        [
          'One line for each strategy: what it tries to get, and when it fits.',
        ],
      ],
      head: ['Strategy', 'What it tries to get', 'Choose it when'],
      rows: [
        ['Maximize conversions', 'Most conversions for the budget', 'You start, leads are alike'],
        ['Target CPA', 'Conversions at your cost', 'You know what a lead may cost'],
        ['Maximize conversion value', 'Most value for the budget', 'Orders differ in size'],
        ['Target ROAS', 'Value at your return', 'You know your margin'],
        ['Maximize clicks', 'Most clicks for the budget', 'There is no conversion data yet'],
        ['Target impression share', 'A share of impressions you set', 'You protect your brand name'],
        ['Manual CPC', 'The bid you type', 'You want to set each bid'],
      ],
      outro: [
        [
          'The first four are ',
          { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
          ' and need conversion tracking. The goals come from ',
          { label: 'Google\'s guide to choosing a strategy', href: G.goals },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do bid strategies work in Google Ads?',
    paragraphs: [
      [
        'With an automated strategy, Google sets a bid for every auction from signals such as device, location, time and the search itself. You can use a strategy for one campaign, or a ',
        { label: 'portfolio strategy', href: G.portfolio },
        ' that covers several campaigns with one goal. A portfolio helps when each campaign alone has too few conversions: a store with five small campaigns at 8 sales each gives one shared strategy 40 sales to work with. Google notes that portfolio strategies ',
        { label: 'are not available for Performance Max', href: G.pdef },
        '.',
      ],
      [
        'After a structural change the status column can show ',
        { label: '"Learning" for up to 7 days', href: G.learning },
        '. The reasons are a new or reactivated strategy, campaigns or keywords added to it, or a significant change of conversion goals. Changes of budget, target, ads or targeting do not trigger it. Ads run as normal in that time, but results usually need 1 to 2 conversion cycles to settle.',
      ],
    ],
    bullets: [
      ['You pick the goal and the strategy in the campaign settings, with an optional target.'],
      ['Conversion tracking tells Google which clicks turned into results and what they were worth.'],
      ['In each auction Google estimates how likely this click is to reach your goal and sets the bid.'],
      [
        'The ',
        { label: 'bid strategy status', href: G.status },
        ' shows whether it runs freely: Active, Learning, Limited, Misconfigured or Inactive.',
      ],
      ['You compare results with the goal over full conversion cycles and adjust the target.'],
    ],
  },
  mistakes: [
    {
      title: 'Bidding for clicks when you sell something',
      body: [
        'Maximize clicks does exactly what it says: it finds the most clicks for the budget, and the cheapest clicks are rarely the buyers. Google says it can be useful for traffic goals and for new campaigns that ',
        { label: 'do not have enough conversion data yet', href: G.goals },
        '. Once sales are tracked, move on.',
      ],
    },
    {
      title: 'Picking a target from a wish',
      body: [
        'If the account has a CPA of $50 and you enter $20, Google bids lower, the ads show less, and volume falls. Start from the average of the last weeks and move in small steps.',
      ],
    },
    {
      title: 'Ignoring the "Limited" status',
      body: [
        'Google names ',
        { label: 'four limits', href: G.status },
        ': inventory (too few searches), bid limits (your own maximum blocks higher bids), budget, and the choice of strategy itself. Each needs a different fix, and changing the target solves none of them. More in our ',
        { label: 'guide to the limited status', href: '/blog/google-ads-bid-strategy-status-limited' },
        '.',
      ],
    },
    {
      title: 'One shared budget, several strategies',
      body: [
        'Maximize strategies that share a budget with campaigns on another strategy can show ',
        { label: '"Misconfigured"', href: G.status },
        '. Either remove the shared budget or put all its campaigns into one portfolio strategy.',
      ],
    },
    {
      title: 'Changing the strategy every week',
      body: [
        'Google suggests judging over 2 conversion cycles or 2 weeks, ',
        { label: 'whichever is longer', href: G.learning },
        '. If customers take 10 days to buy, a verdict after 5 days is a guess.',
      ],
    },
  ],
  steps: [
    {
      title: 'Find your current strategy and status',
      body: [
        'In the Campaigns table select the columns icon, Modify columns, and add "Bid strategy type" from Attributes. For portfolio strategies open Tools, then Bid strategies, and hover over the status to read the reason (',
        { label: 'Google steps', href: G.status },
        ').',
      ],
    },
    {
      title: 'Match it to the goal',
      body: [
        'Orders of very different size: value-based bidding. Leads of similar worth: conversions. No reliable tracking yet: Maximize clicks with a maximum CPC, and fix ',
        { label: 'conversion tracking', href: '/glossary/conversion-tracking' },
        ' first.',
      ],
    },
    {
      title: 'Start without a target, then add one',
      body: [
        'In a new campaign let Maximize conversions or Maximize conversion value collect data. Google recommends judging Smart Bidding on ',
        { label: 'at least 30 conversions, or 50 for Target ROAS', href: G.smart },
        '. Then set a target near the result you already get.',
      ],
    },
    {
      title: 'Change one thing per conversion cycle',
      body: [
        'Google advises against several target changes within one conversion cycle. For the wider choice see ',
        { label: 'automated bidding', href: '/blog/automated-bidding' },
        ' and ',
        { label: 'how to choose a Smart Bidding strategy', href: '/blog/google-ads-smart-bidding-strategies' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check',
    covers:
      'The free account check shows which campaigns have a "Limited" or "Misconfigured" bid strategy, whether Target ROAS campaigns have enough conversions, and whether your targets are realistic.',
  },
  faq: [
    {
      q: 'What is the best bid strategy in Google Ads?',
      a: 'It depends on the goal. Google points to Target CPA or Maximize conversions for conversions, Target ROAS or Maximize conversion value for value, Maximize clicks for traffic and Target impression share for visibility.',
    },
    {
      q: 'What is the difference between a bid strategy and Smart Bidding?',
      a: 'Bid strategy is the general term for every bidding option. Smart Bidding is the group of automated strategies that optimize for conversions or conversion value in each auction.',
    },
    {
      q: 'How long does a bid strategy take to learn?',
      a: 'The "Learning" status never lasts more than 7 days. Performance usually settles within 1 to 2 conversion cycles.',
    },
    {
      q: 'Does changing the budget restart learning?',
      a: 'No. Google says changes to budgets, targets, creatives or targeting never remove historical data or trigger the "Learning" status.',
    },
    {
      q: 'Can I use a portfolio bid strategy with Performance Max?',
      a: 'No. Google says portfolio bid strategies are not available for Performance Max campaigns. They work for Smart Bidding strategies, Maximize clicks and Target impression share in other campaigns.',
    },
  ],
  bottomLine:
    'A bid strategy turns your business goal into bids. Choose it by what a conversion is worth to you, set the target from real numbers, read the status before you change anything, and give each change a full conversion cycle.',
  related: ['smart-bidding', 'target-cpa', 'target-roas', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Determine a bid strategy based on your goals', href: G.goals },
    { label: 'Google Ads Help: About bid strategy statuses', href: G.status },
    { label: 'Google Ads Help: About Smart Bidding learning', href: G.learning },
    { label: 'Google Ads Help: About Smart Bidding', href: G.smart },
    { label: 'Google Ads Help: Create a portfolio bid strategy', href: G.portfolio },
    { label: 'Google Ads Help: Portfolio bid strategy: Definition', href: G.pdef },
    { label: 'Google Ads Help: About Target impression share bidding', href: G.is },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

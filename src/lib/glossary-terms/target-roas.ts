import type { GlossaryTerm } from '../glossary-types';

const G = {
  troas: 'https://support.google.com/google-ads/answer/6268637',
  labels: 'https://support.google.com/google-ads/answer/10353027',
  mcv: 'https://support.google.com/google-ads/answer/7684216',
  smart: 'https://support.google.com/google-ads/answer/7065882',
  changes: 'https://support.google.com/google-ads/answer/17061251',
  measuring: 'https://support.google.com/google-ads/answer/6268633',
  vbb: 'https://support.google.com/google-ads/answer/15099424',
  setup: 'https://support.google.com/google-ads/answer/10893605',
  metrics: 'https://support.google.com/google-ads/answer/6270625',
  pmax: 'https://support.google.com/google-ads/answer/10724817',
  learning: 'https://support.google.com/google-ads/answer/13020501',
};

const term: GlossaryTerm = {
  slug: 'target-roas',
  term: 'Target ROAS',
  full: 'Target return on ad spend',
  aliases: ['Target ROAS', 'target ROAS', 'tROAS'],
  short: 'Smart Bidding strategy that maximizes conversion value while aiming for the ROAS percent you set',
  seoTitle: 'What Is Target ROAS in Google Ads? How It Works',
  description:
    'Target ROAS is a Google Ads Smart Bidding strategy that bids for conversion value at the ROAS you set. Formula, example, 2026 label change, requirements, setup.',
  definition:
    'Target ROAS is a Google Ads Smart Bidding strategy that sets bids in each auction to get as much conversion value as possible while aiming for the average return on ad spend you choose, such as 500% ($5 in conversion value per $1 of spend). Since June 2026 Google labels it as its own strategy in Search campaigns, "Target ROAS", instead of "Maximize conversion value with a Target ROAS"; the bidding works the same.',
  simple:
    'Target ROAS is like telling a shop buyer: spend what you need, but every dollar must come back as five dollars of sales on average. The buyer pays more for goods likely to sell well and skips the rest. A stricter rule means fewer, safer buys.',
  googleChange: {
    date: '2026-08-17',
    note: [
      'Google updated target-based bidding so campaigns limited by budget deliver closer to their Target ROAS or Target CPA, even after budget changes (',
      { label: 'Google Ads Help', href: G.changes },
      ').',
    ],
  },
  takeaways: [
    'Target ROAS % = conversion value / ad spend x 100. A 500% target asks Google for $5 of conversion value per $1 spent, on average across auctions.',
    'Since June 2026 Target ROAS shows as a standalone strategy for Search campaigns; Maximize conversion value with a target set behaves the same way.',
    'A lower target buys more volume and a higher target buys efficiency. Set it from your actual ROAS, not from a wish, and change it in steps.',
  ],
  rule: {
    title: 'How do you calculate Target ROAS?',
    paragraphs: [
      [
        'Target ROAS % = conversion value / ad spend x 100. Google\'s ',
        { label: 'Target ROAS help page', href: G.troas },
        ' uses a shoe store that wants $5 in sales for every $1 of ad spend: $5 / $1 x 100% = a 500% target ROAS. Google Ads then sets bids to maximize conversion value while trying to reach that average.',
      ],
      [
        'The target is an average, not a floor for every click: some conversions return more and some less. To find your current level, take the "Conv. value / cost" column and multiply it by 100, as the same help page explains.',
      ],
    ],
    example: [
      [
        'Example with round numbers: last month a Search campaign spent $1,000 and brought $4,000 in conversion value. Its actual ROAS is $4,000 / $1,000 x 100% = 400%, so a 400% target asks Google Ads to keep that level of return.',
      ],
      [
        'If you set 600% instead, the bidder has to find $6 of value for every $1, so it skips auctions it would have entered at 400% and the campaign may spend less and bring less total value. If you set 300%, it can compete in more auctions and, if the budget allows, likely brings more conversion volume and value. Check what your margin allows first with the ',
        { label: 'break-even and Target ROAS calculator', href: '/tools/roas-calculator' },
        '.',
      ],
    ],
  },
  diagram: {
    height: 424,
    alt: 'Target ROAS compared with an actual 400%: 300% enters more auctions, 400% keeps the level, 600% skips more auctions',
  },
  share: 'Target ROAS = conversion value / ad cost',
  tables: [
    {
      id: 'good-target-roas',
      title: 'What is a good Target ROAS?',
      intro: [
        [
          'A good target sits above your break-even ROAS and close to what the campaign already achieves. Break-even = 1 / margin. To also keep 10% of sales as profit, use 1 / (margin - 10%).',
        ],
      ],
      head: ['Gross margin', 'Break-even ROAS', 'Target to keep 10%'],
      rows: [
        ['25%', '400%', '667%'],
        ['30%', '333%', '500%'],
        ['40%', '250%', '333%'],
        ['50%', '200%', '250%'],
      ],
      outro: [
        [
          'Check it with the 40% row: at 333% ROAS, $100 of sales costs $30 in ads. The margin is $40, so $10 stays. If your campaign runs far below the target you need, do not jump there at once. Google advises a target ',
          { label: 'at or below your historical ROAS', href: G.measuring },
          ', so fix the feed, the prices or the search terms first.',
        ],
      ],
    },
    {
      id: 'target-roas-vs-target-cpa',
      title: 'Target ROAS or Target CPA: which one fits?',
      intro: [
        [
          'Both aim at an average you set. One looks at the money a conversion brings, the other at what it costs.',
        ],
      ],
      head: ['What you compare', 'Target ROAS', 'Target CPA'],
      rows: [
        ['What you set', 'A return, such as 400%', 'A cost, such as $50'],
        ['What Google looks for', 'Conversion value', 'Number of conversions'],
        ['What you need', 'Real, different order values', 'Conversion tracking'],
        ['Conversion history', '15 in 30 days for Search and Shopping', 'Can start without it'],
        ['Best for', 'Stores with cheap and costly items', 'Leads worth about the same'],
      ],
      outro: [
        [
          'The minimum is from ',
          { label: 'Google\'s Target ROAS page', href: G.troas },
          '. If every sale brings about the same amount, both lead to similar results, and ',
          { label: 'Target CPA', href: '/glossary/target-cpa' },
          ' is easier to explain.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Target ROAS work in Google Ads?',
    paragraphs: [
      [
        'Target ROAS is one of the ',
        { label: 'Smart Bidding', href: G.smart },
        ' strategies, along with Target CPA, Maximize conversions and Maximize conversion value. ',
        { label: 'Starting in June 2026', href: G.labels },
        ', Target CPA and Target ROAS show as standalone bidding options for Search campaigns, separate from "Maximize conversions" and "Maximize conversion value". Google says the change is only visual; the Google Ads API, Editor and mobile app may show the old name "Maximize conversion value with a Target ROAS" for a while, and the ',
        { label: 'Maximize conversion value page', href: G.mcv },
        ' says Maximize conversion value with a set target ROAS behaves like Target ROAS.',
      ],
      [
        'Since August 17, 2026, campaigns that are limited by budget and use a target deliver more closely to the target you set, so a campaign that used to beat its target may drift toward it. Google ',
        { label: 'says', href: G.changes },
        ' it will not adjust your targets or budgets for you. ',
        { label: 'Performance Max', href: G.pmax },
        ' accepts an optional ROAS target as part of its conversion goals.',
      ],
      [
        'Google lists minimum conversions per campaign type (',
        { label: 'source', href: G.troas },
        '): Search and Shopping need at least 15 in the past 30 days, Video action campaigns 30 in 30 days, App campaigns 10 a day or 300 in 30 days, Hotel 50 per week and Travel 50 in the past 7 days. Demand Gen needs 50 in the campaign in the past 35 days (10 of them in the past 7 days) or 100 in the past 35 days across all Demand Gen campaigns in the account. Target ROAS runs as a standard strategy for one campaign or a portfolio across several, but portfolios are not available for Performance Max, Hotel or Travel campaigns, and not for Target ROAS in App install, Shopping or Demand Gen campaigns.',
      ],
    ],
    bullets: [
      [
        'You enter a target ROAS percent, or accept the one Google Ads suggests from your actual ROAS over the last few weeks (',
        { label: 'About Target ROAS bidding', href: G.troas },
        ').',
      ],
      [
        'At each auction, Google\'s AI predicts the value of a possible conversion from signals such as device, browser, location, time of day and remarketing lists (',
        { label: 'source', href: G.troas },
        ').',
      ],
      [
        'Google Ads sets the max. CPC bid: high where it expects a high-value conversion, low where it does not. Your old bid adjustments are ignored, except a device adjustment of -100% (',
        { label: 'source', href: G.troas },
        ').',
      ],
      [
        'Across all auctions, Google Ads tries to keep average conversion value per cost equal to your target, spending up to 2 times your average daily budget on some days but no more than 30.4 times it in a month (',
        { label: 'source', href: G.troas },
        ').',
      ],
      [
        'When you change the target, the bidder reacts at once but needs 1-2 conversion cycles to reach the new level (',
        { label: 'source', href: G.troas },
        ').',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Setting the target above what the campaign achieves',
      body: [
        'Google warns that a target set too high may limit the traffic your ads get. Its ',
        { label: 'measuring tips', href: G.measuring },
        ' say your ROAS target should be at or below your historical ROAS, so moving a campaign that achieves 400% straight to an 800% target works against that advice.',
      ],
    },
    {
      title: 'Switching before values are reliable',
      body: [
        'Google recommends reporting values across all relevant campaigns for 4 weeks or 1-2 conversion cycles, whichever is longer, before choosing a target and turning on value-based bidding (',
        { label: 'source', href: G.troas },
        '). Its ',
        { label: 'value-based bidding guide', href: G.vbb },
        ' also asks for two or more different conversion values; one flat value gives the bidder nothing to rank.',
      ],
    },
    {
      title: 'Changing the target every few days',
      body: [
        'Target and budget edits take effect in the next auction and no longer trigger Learning status, per Google\'s ',
        { label: 'Smart Bidding learning page', href: G.learning },
        '. Google\'s ',
        { label: 'value-based bidding guide', href: G.vbb },
        ' also advises against several ROAS target changes within one conversion cycle, because the bidder gets several goals at once and takes longer to reach your actual goal.',
      ],
    },
    {
      title: 'Ignoring the August 2026 change on budget-limited campaigns',
      body: [
        'A campaign limited by budget that beat its target before August 17, 2026 now aims closer to the target, which can look like a sudden ROAS drop. Raise the target to match recent results if you want to keep them. The full fix list is in ',
        { label: 'Target ROAS underperforming after the Google update', href: '/blog/target-roas-underperforming-after-google-update' },
        '.',
      ],
    },
  ],
  steps: [
    {
      title: 'Find your actual ROAS',
      body: [
        'In the Campaigns table, open Columns, choose Modify columns and add "Conv. value / cost" from the Conversions group. Use a date range that leaves out your recent conversion delay, then multiply by 100 for your starting target (',
        { label: 'source', href: G.troas },
        ').',
      ],
    },
    {
      title: 'Apply the strategy',
      body: [
        'For one campaign, change it in campaign settings under Bidding. For several, go to Tools, Budgets and bidding, Bid strategies, click the plus button and pick the strategy, or select campaigns, then Edit, then Change bid strategy (',
        { label: 'Set up Smart Bidding', href: G.setup },
        '). Google Ads also suggests a target based on your actual ROAS over the last few weeks; you can accept it or type your own.',
      ],
    },
    {
      title: 'Test before you commit',
      body: [
        'Instead of Save, choose Save as experiment to run the new setting against your original campaign, an option described on the ',
        { label: 'Target ROAS help page', href: G.troas },
        '. Leave bid limits empty: Google does not recommend them for Target ROAS.',
      ],
    },
    {
      title: 'Judge results against the average target',
      body: [
        'Add the "Avg. target ROAS" column from the Performance group (available for Performance Max, Search and Shopping) and compare it with actual ROAS in the bid strategy report over at least 2 full conversion cycles (',
        { label: 'source', href: G.measuring },
        '). For the wider strategy choice, see ',
        { label: 'Maximize conversion value', href: '/blog/maximize-conversion-value' },
        ' and ',
        { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'Is Target ROAS a separate strategy from Maximize conversion value?',
      a: 'Since June 2026 Google Ads shows Target ROAS as a standalone option for Search campaigns, but Google says the change is only a label and Maximize conversion value with a target set behaves like Target ROAS.',
    },
    {
      q: 'How many conversions do you need for Target ROAS?',
      a: 'Search and Shopping campaigns need at least 15 conversions in the past 30 days. Other campaign types have their own minimums, such as 30 in 30 days for Video action campaigns.',
    },
    {
      q: 'Should I raise or lower my Target ROAS?',
      a: 'Lower it gradually to get more conversion volume and value, or raise it to get a higher return on fewer auctions. Give each change 1-2 conversion cycles before judging it.',
    },
  ],
  bottomLine:
    'Target ROAS bids for conversion value at the average return you choose, so the target is only as good as your conversion values and your margin math. Start from your actual ROAS, test the change as an experiment, and move the target in small steps with 1-2 conversion cycles between them.',
  related: ['roas', 'smart-bidding', 'target-cpa', 'performance-max', 'shopping-ads'],
  sources: [
    { label: 'Google Ads Help: About Smart Bidding learning', href: G.learning },
    { label: 'Google Ads Help: About Target ROAS bidding', href: G.troas },
    { label: 'Google Ads Help: Changes to how Smart Bidding strategies are organized for Search campaigns', href: G.labels },
    { label: 'Google Ads Help: Changes to target based bid strategies', href: G.changes },
    { label: 'Google Ads Help: About Maximize conversion value bidding', href: G.mcv },
    { label: 'Google Ads Help: About Smart Bidding', href: G.smart },
    { label: 'Google Ads Help: Tips on measuring Smart Bidding performance', href: G.measuring },
    { label: 'Google Ads Help: About Smart Bidding using value-based bidding', href: G.vbb },
    { label: 'Google Ads Help: Set up Smart Bidding', href: G.setup },
    { label: 'Google Ads Help: Understanding your conversion tracking data', href: G.metrics },
    { label: 'Google Ads Help: About Performance Max campaigns', href: G.pmax },
    { label: 'Kampaio: Break-even and Target ROAS calculator', href: 'https://www.kampaio.com/tools/roas-calculator' },
  ],
  updated: '2026-12-25',
};

export default term;

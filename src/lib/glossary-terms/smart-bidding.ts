import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-13 against the Google pages below (texts saved in the seo-agent-team
// scratchpad, glossary/smart-bidding-*.md).
const SB_ABOUT = 'https://support.google.com/google-ads/answer/7065882?hl=en';
const SB_LEARNING = 'https://support.google.com/google-ads/answer/13020501?hl=en';
const SB_LABELS = 'https://support.google.com/google-ads/answer/10353027?hl=en';
const SB_STATUSES = 'https://support.google.com/google-ads/answer/6263057?hl=en';
const SB_CHOOSER = 'https://support.google.com/google-ads/answer/10969287?hl=en';
const TARGET_CHANGES = 'https://support.google.com/google-ads/answer/17061251?hl=en';
const TARGET_FAQ = 'https://support.google.com/google-ads/answer/17125145?hl=en';
const TCPA_ABOUT = 'https://support.google.com/google-ads/answer/6268632?hl=en';
const DEV_BLOG = 'https://developers.google.com/ads/blog/posts/2026/06/updates-to-smart-bidding-strategy';

const term: GlossaryTerm = {
  slug: 'smart-bidding',
  term: 'Smart Bidding',
  aliases: ['Smart Bidding'],
  short: 'Google Ads bid strategies that use Google AI to bid for conversions or conversion value in every auction',
  seoTitle: 'What Is Smart Bidding in Google Ads?',
  description:
    'Smart Bidding: the Google Ads strategies that bid for conversions or value in each auction. Which strategies count, the 2026 changes and what to check.',
  definition:
    'Smart Bidding is the group of Google Ads bid strategies that use Google AI to set a bid for conversions or conversion value in every single auction, which Google calls auction-time bidding. Target CPA, Target ROAS, Maximize conversions and Maximize conversion value are the four Smart Bidding strategies.',
  takeaways: [
    'Smart Bidding means four strategies: Maximize conversions, Target CPA, Maximize conversion value and Target ROAS. Google files Maximize clicks and Target impression share separately, as awareness strategies.',
    'Conversion tracking is required, and Google recommends judging results over periods with at least 30 conversions, or 50 for Target ROAS.',
    'Budget and target edits apply in the next auction and never trigger "Learning". Only structural changes show that status, for up to 7 days.',
  ],
  simple:
    'Smart Bidding works like a taxi app that sets each fare from traffic and demand at that moment, instead of one fixed price per mile. You set the goal, and Google Ads prices every single ad auction around it.',
  googleChange: {
    date: '2026-08-17',
    note: [
      'On August 17, 2026, Google began making budget-limited Target CPA and Target ROAS campaigns deliver closer to their stated target, and finished the rollout on August 27, 2026 (',
      { label: 'Google Ads Help', href: TARGET_FAQ },
      ').',
    ],
  },
  rule: {
    title: 'What rule does Smart Bidding follow?',
    paragraphs: [
      [
        'Smart Bidding has no bid you type in. Google sets each bid from how likely the click is to convert, using signals such as device, location, time of day, remarketing list, browser and the actual search query, according to ',
        { label: 'About Smart Bidding', href: SB_ABOUT },
        '. What you control is the goal, and every goal comes down to one of two ratios: cost per conversion (CPA = cost ÷ conversions) or return on ad spend (ROAS = conversion value ÷ cost).',
      ],
      [
        'Google also gives the rule for judging the result. Measure over a period with at least 30 conversions, such as a month or longer, or 50 conversions for Target ROAS. After a change, performance typically converges to the new goal within 1 to 2 conversion cycles, and Google says to evaluate over 2 conversion cycles or a 2 week window, whichever is longer (',
        { label: 'About Smart Bidding learning', href: SB_LEARNING },
        ').',
      ],
    ],
    example: [
      [
        'Example with round numbers: a Search campaign on Maximize conversions spends $2,000 in a month and records 40 conversions. CPA = $2,000 ÷ 40 = $50. Forty conversions clears the 30-conversion bar, so the month is a fair period to judge the strategy on.',
      ],
      [
        'Now say a click takes about 10 days to turn into a sale, so the conversion cycle is 10 days. Google expects the strategy to settle within 1 to 2 cycles, 10 to 20 days. After that you judge it over 2 cycles, here 20 days because that is longer than 2 weeks. So the first fair verdict comes 30 to 40 days after switching to Target CPA. A single week with 12 conversions is too thin to read on its own.',
      ],
    ],
  },
  diagram: {
    height: 500,
    alt: 'How Smart Bidding works: you set the goal, someone searches, Google sets a bid for that auction, and the result improves the next bid',
  },
  share: 'A new bid for every single auction',
  tables: [
    {
      id: 'what-restarts-learning',
      title: 'Which changes restart Smart Bidding learning?',
      intro: [
        [
          'Many people are afraid to touch a campaign because of "learning". Only big changes to its structure show that status.',
        ],
      ],
      head: ['What you change', '"Learning" status', 'What happens'],
      rows: [
        ['New or reactivated strategy', 'Yes, up to 7 days', 'Google adjusts your bids'],
        ['Campaigns or keywords added to the strategy', 'Yes, up to 7 days', 'Google adjusts to the new mix'],
        ['Conversion goals, a big change', 'Yes, up to 7 days', 'Bidding learns a new goal'],
        ['Budget', 'No', 'Works from the next auction'],
        ['Target CPA or ROAS', 'No', 'Results settle in 1 to 2 cycles'],
        ['New ads', 'No', 'They show after policy review'],
      ],
      outro: [
        [
          'Ads keep running during "Learning". The full list is on ',
          { label: 'Google\'s page about Smart Bidding learning', href: SB_LEARNING },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Smart Bidding work in Google Ads now?',
    paragraphs: [
      [
        'Google lists four Smart Bidding strategies in ',
        { label: 'About Smart Bidding', href: SB_ABOUT },
        ': Target CPA, Target ROAS, Maximize conversions and Maximize conversion value. Starting in June 2026, Google relabeled two of them: "Maximize conversions with a Target CPA" became ',
        { label: 'Target CPA', href: '/glossary/target-cpa' },
        ' and "Maximize conversion value with a Target ROAS" became ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ', shown as standalone options (',
        { label: 'Google Ads Help, label change', href: SB_LABELS },
        '). Google says the bidding behavior stays exactly the same, and the Google Ads API, Google Ads Editor and the mobile app may show the old names for a while.',
      ],
      [
        'The ',
        { label: 'Google Ads Developers blog', href: DEV_BLOG },
        ' explains the split: campaigns with a target aim at that target instead of maximizing volume, while Maximize conversions and Maximize conversion value stay available for advertisers who want volume within a budget and no target. Google\'s ',
        { label: 'bid strategy chooser', href: SB_CHOOSER },
        ' groups Maximize clicks and Target impression share apart from these four, under awareness-based strategies.',
      ],
      [
        'A second 2026 change did alter behavior. Since August 17, 2026, Target CPA and Target ROAS campaigns that are "Limited by budget" deliver more consistently toward the target you set, even when you change the budget (',
        { label: 'Changes to target based bid strategies', href: TARGET_CHANGES },
        '). The rollout finished on August 27, 2026, and Google does not adjust targets or budgets for you (',
        { label: 'Google FAQ', href: TARGET_FAQ },
        ').',
      ],
      [
        'Learning status now marks structural change only. Google shows it for up to 7 days after a new or reactivated strategy, a composition change or a significant goal change, while edits to budgets, targets or targeting take effect in the next auction and never trigger it, and creative changes do not trigger it either (new ads still pass policy review) (',
        { label: 'About Smart Bidding learning', href: SB_LEARNING },
        '). Ads keep serving as normal during Learning. Step by step, one auction looks like this:',
      ],
    ],
    bullets: [
      [
        'You pick the goal: conversions or conversion value, with or without a CPA or ROAS target, and the conversion actions counted in "Conversions" become what Google bids for (',
        { label: 'Google Ads Help', href: TCPA_ABOUT },
        ').',
      ],
      [
        'A search or page view opens an auction, and Google predicts how likely that click is to convert, or what it is worth, from signals such as device, location, time of day, remarketing list and the query (',
        { label: 'About Smart Bidding', href: SB_ABOUT },
        ').',
      ],
      [
        'Google sets a bid for that one auction: the most conversions or value the budget allows, or the most it can get at your target (',
        { label: 'bid strategy chooser', href: SB_CHOOSER },
        ').',
      ],
      [
        'New conversions feed back into the model, and budget or target edits apply from the next auction (',
        { label: 'About Smart Bidding learning', href: SB_LEARNING },
        ').',
      ],
      [
        'The bid strategy status shows the state: Active, Learning, Limited, Misconfigured or Inactive. Hover over it for the reason (',
        { label: 'bid strategy statuses', href: SB_STATUSES },
        ').',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Bidding on the wrong conversions',
      body: [
        'Smart Bidding learns from every conversion action reported in the "Conversions" column, even actions set up for different goals (',
        { label: 'Google Ads Help', href: TCPA_ABOUT },
        '). A newsletter signup counted there is bid on like a sale. Google advises one consistent primary conversion goal, sent by tag or by regular offline uploads.',
      ],
    },
    {
      title: 'Judging the strategy after a few days',
      body: [
        'Google recommends periods with at least 30 conversions and an evaluation window of 2 conversion cycles or 2 weeks, whichever is longer. A verdict on Monday about a change made on Friday ignores conversion delay, because many conversions arrive days after the click.',
      ],
    },
    {
      title: 'Freezing budgets to "protect learning"',
      body: [
        'Google now says daily budget changes take effect immediately and let campaigns scale without triggering "Learning" (',
        { label: 'About Smart Bidding learning', href: SB_LEARNING },
        '). Holding a budget flat while demand rises only keeps the campaign from buying the extra conversions.',
      ],
    },
    {
      title: 'Stacking target changes',
      body: [
        'Google asks advertisers to avoid several target changes within a single conversion cycle unless there is a clear business need. Results converge over 1 to 2 conversion cycles, so a second change inside one cycle leaves no clean period to measure.',
      ],
    },
  ],
  steps: [
    {
      title: 'Check the conversion actions first',
      body: [
        'Smart Bidding needs conversion tracking. In your list of conversion actions, check that each action you bid on is enabled and that its "Include in \'Conversions\'" setting says Yes, and set it to No for actions that are not real business results (',
        { label: 'bid strategy statuses', href: SB_STATUSES },
        ').',
      ],
    },
    {
      title: 'Open the bid strategy list',
      body: [
        'Click the Tools icon, open Budgets and bidding, then select Bid strategies (',
        { label: 'About Smart Bidding', href: SB_ABOUT },
        '). Read the Status column and hover over any Learning, Limited or Misconfigured status for the reason. For a "Limited" status, see ',
        { label: 'Bid strategy status Limited: what to fix', href: '/blog/google-ads-bid-strategy-status-limited' },
        '.',
      ],
    },
    {
      title: 'Set the date you will judge results',
      body: [
        'Find how long a click takes to convert in your account, allow 1 to 2 conversion cycles for it to settle, then judge it over 2 conversion cycles or 2 weeks, whichever is longer. Avoid more target changes within one conversion cycle.',
      ],
    },
    {
      title: 'Test a strategy switch as an experiment',
      body: [
        'Google offers campaign drafts and experiments for Search and Display campaigns, so you can test Smart Bidding against your current bidding before switching (',
        { label: 'About Smart Bidding', href: SB_ABOUT },
        '). To pick the strategy itself, read our guide to ',
        { label: 'the Smart Bidding strategies', href: '/blog/google-ads-smart-bidding-strategies' },
        ' and ',
        { label: 'AI vs manual bidding', href: '/blog/google-ads-ai-vs-manual-bidding' },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'Which bid strategies are Smart Bidding?',
      a: 'Target CPA, Target ROAS, Maximize conversions and Maximize conversion value. Google groups Maximize clicks and Target impression share separately, as awareness-based strategies.',
    },
    {
      q: 'How many conversions does Smart Bidding need?',
      a: 'You can turn it on without prior data, but Google recommends judging performance over periods with at least 30 conversions, or 50 for Target ROAS.',
    },
    {
      q: 'How long does Smart Bidding learning take?',
      a: 'The Learning status never lasts more than 7 days. Performance typically converges to a new goal within 1 to 2 conversion cycles.',
    },
  ],
  bottomLine:
    'Smart Bidding hands the bid to Google and leaves you the goal and the conversion data. Count only real business results as conversions, change budgets when demand moves, and judge results over at least 30 conversions and 2 conversion cycles, not over a few days.',
  related: ['target-cpa', 'target-roas', 'roas', 'performance-max', 'bid-strategy'],
  sources: [
    { label: 'Google Ads Help: About Smart Bidding', href: SB_ABOUT },
    { label: 'Google Ads Help: About Smart Bidding learning', href: SB_LEARNING },
    { label: 'Google Ads Help: About bid strategy statuses', href: SB_STATUSES },
    { label: 'Google Ads Help: Changes to how Smart Bidding strategies are organized for Search campaigns', href: SB_LABELS },
    { label: 'Google Ads Help: Bid strategies to help you meet your goals', href: SB_CHOOSER },
    { label: 'Google Ads Help: Changes to target based bid strategies', href: TARGET_CHANGES },
    { label: 'Google Ads Help: FAQ about changes to Target-based bid strategies', href: TARGET_FAQ },
    { label: 'Google Ads Help: About Target CPA bidding', href: TCPA_ABOUT },
    { label: 'Google Ads Developers blog: Updates to Smart Bidding strategy naming (June 16, 2026)', href: DEV_BLOG },
  ],
  updated: '2026-12-25',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-13 against the Google pages below (texts saved in the seo-agent-team
// scratchpad, glossary/target-cpa-*.md). The full how-to guide is /blog/target-cpa; this page is the
// short definition and does not repeat it.
const TCPA_ABOUT = 'https://support.google.com/google-ads/answer/6268632?hl=en';
const SB_LABELS = 'https://support.google.com/google-ads/answer/10353027?hl=en';
const TARGET_CHANGES = 'https://support.google.com/google-ads/answer/17061251?hl=en';
const TARGET_FAQ = 'https://support.google.com/google-ads/answer/17125145?hl=en';
const SB_LEARNING = 'https://support.google.com/google-ads/answer/13020501?hl=en';
const SB_ABOUT = 'https://support.google.com/google-ads/answer/7065882?hl=en';
const SB_CHOOSER = 'https://support.google.com/google-ads/answer/10969287?hl=en';
const DEV_BLOG = 'https://developers.google.com/ads/blog/posts/2026/06/updates-to-smart-bidding-strategy';

const term: GlossaryTerm = {
  slug: 'target-cpa',
  term: 'Target CPA',
  full: 'Target cost per action',
  aliases: ['Target CPA', 'target CPA', 'tCPA'],
  short: 'Smart Bidding strategy: you set the average cost per conversion, Google bids for as many conversions as it can',
  seoTitle: 'What Is Target CPA in Google Ads?',
  description:
    'Target CPA is the Smart Bidding strategy where you set an average cost per conversion. The formula, an example, and what changed for tCPA in 2026.',
  definition:
    'Target CPA (target cost per action) is a Google Ads Smart Bidding strategy where you set the average cost per conversion you want, and Google sets each bid to get as many conversions as possible at that average. The target is an average across conversions, not a cap on any single one.',
  takeaways: [
    'Actual CPA is cost ÷ conversions. Target CPA is the average you ask Google to hold, so single conversions can cost more or less.',
    'Since June 2026, Google labels the strategy "Target CPA" again instead of "Maximize conversions with a Target CPA". The bidding behavior did not change.',
    'Since August 17, 2026, a budget-limited Target CPA campaign delivers closer to the target you set, so a target looser than your real CPA now gets used.',
  ],
  simple:
    'Target CPA is like telling a buyer at a market: get me as many good apples as you can, at about a dollar each on average. Some apples cost more and some less, and the buyer judges each deal on the spot.',
  googleChange: {
    date: '2026-08-17',
    note: [
      'On August 17, 2026, Google began making budget-limited Target CPA campaigns deliver closer to the target you set, and finished the rollout on August 27, 2026 (',
      { label: 'Google Ads Help', href: TARGET_FAQ },
      ').',
    ],
  },
  rule: {
    title: 'How do you calculate CPA and Target CPA?',
    paragraphs: [
      [
        'Actual CPA is total cost divided by the number of conversions. Target CPA is the figure you ask Google to average out to: some conversions will cost more than the target and some less, but altogether Google Ads tries to keep your cost per conversion equal to it, according to ',
        { label: 'About Target CPA bidding', href: TCPA_ABOUT },
        '.',
      ],
      [
        'The number Smart Bidding aims at can differ from the one you typed. Google\'s "Avg. target CPA" metric is the traffic-weighted average of your target, device bid adjustments, ad group targets and target edits over the date range, and Google says to compare your achieved CPA with that metric. Device adjustments change the target itself: with a $10 target, a +40% mobile adjustment makes the mobile target $14.',
      ],
    ],
    example: [
      [
        'Example with round numbers: a campaign spends $2,000 in 30 days and records 40 conversions. Actual CPA = $2,000 ÷ 40 = $50. For a campaign with history, Google recommends a target equal to the average CPA of the last 30 days adjusted for conversion delay, so the suggestion would sit near $50.',
      ],
      [
        'Now say the target in the account is $60 and the campaign is "Limited by budget". Since August 17, 2026, Google says such a campaign delivers closer to its stated target, so the $50 CPA can drift up toward $60. Google\'s own example uses a $10 target with a $5 actual CPA, and lowering the target to $5 keeps the recent performance (',
        { label: 'Changes to target based bid strategies', href: TARGET_CHANGES },
        ').',
      ],
    ],
  },
  diagram: {
    height: 450,
    alt: 'Target CPA in a budget-limited campaign with a real CPA of $50: a $60 target lets CPA drift to $60, a $50 target keeps it near $50',
  },
  share: 'CPA = ad cost / conversions',
  tables: [
    {
      id: 'good-target-cpa',
      title: 'What is a good Target CPA?',
      intro: [
        [
          'A good Target CPA is lower than the profit one conversion brings. The table shows the break-even point for three businesses with made-up numbers.',
        ],
      ],
      head: ['What you count', 'Profit before ads', 'Break-even CPA'],
      rows: [
        ['Order of $120, margin 40%', '$120 x 0.40 = $48', '$48'],
        ['Lead, 1 in 10 buys', '$900 per customer', '$900 / 10 = $90'],
        ['Lead, 1 in 4 buys', '$900 per customer', '$900 / 4 = $225'],
      ],
      outro: [
        [
          'At the break-even CPA you earn nothing, so aim below it. But do not type a wish: Google recommends starting near ',
          { label: 'your average CPA of the last 30 days', href: TCPA_ABOUT },
          ' and warns that a target set too low can cost you conversions. If your real CPA is above break-even, the page, the price or the searches need work, not only the target.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Target CPA work in Google Ads now?',
    paragraphs: [
      [
        'Target CPA sets a bid each time an ad is eligible to show, using the campaign\'s history and auction-time signals such as device, browser, location, time of day and remarketing list (',
        { label: 'Google Ads Help', href: TCPA_ABOUT },
        '). Google says advertisers can start with no conversion history, but conversion tracking must be set up first. Google also asks you to be comfortable spending up to 2 times your average daily budget on a given day, without going over the monthly charging limit.',
      ],
      [
        'Starting in June 2026, Google shows Target CPA as a standalone strategy, separate from Maximize conversions, and the old label "Maximize conversions with a Target CPA" may still appear on some surfaces during the transition (',
        { label: 'Google Ads Help, label change', href: SB_LABELS },
        '). Google says both labels work in exactly the same way. In the ',
        { label: 'Google Ads API', href: '/glossary/google-ads-api' },
        ', the standalone TARGET_CPA strategy is being prioritized over the optional target on Maximize conversions for campaign types such as Search (',
        { label: 'Google Ads Developers blog', href: DEV_BLOG },
        ').',
      ],
      [
        'The behavior change came in August. Since August 17, 2026, Target CPA campaigns that are "Limited by budget" optimize more consistently toward the target, including when budgets change, and the global rollout finished on August 27, 2026 (',
        { label: 'Google FAQ', href: TARGET_FAQ },
        '). Campaigns not limited by budget did not change. Google does not edit your targets or budgets for you.',
      ],
      [
        'Target edits apply in the next auction and never trigger "Learning" status (',
        { label: 'About Smart Bidding learning', href: SB_LEARNING },
        '). Results converge to a new target within 1 to 2 conversion cycles. Target CPA runs on one campaign or as a portfolio strategy across several, and Google says separate ad group targets are possible but not recommended because they can restrict Smart Bidding. Step by step:',
      ],
    ],
    bullets: [
      [
        'You set the target: the average you want to pay per conversion. With conversion history, Google suggests the last 30 days\' average CPA adjusted for conversion delay (',
        { label: 'Google Ads Help', href: TCPA_ABOUT },
        ').',
      ],
      ['Each time the ad is eligible, Google predicts how likely the click is to convert from the campaign\'s history and auction-time signals.'],
      ['Google sets the bid for that auction so that, on average, a conversion costs about the target. Some conversions cost more and some less.'],
      ['Device bid adjustments and ad group targets shift the target for each segment, and the weighted result shows as "Avg. target CPA".'],
      [
        'If the campaign is "Limited by budget", Google still aims at the target rather than beating it, the behavior live since August 2026 (',
        { label: 'Changes to target based bid strategies', href: TARGET_CHANGES },
        ').',
      ],
    ],
  },
  mistakes: [
    {
      title: 'A target below what the campaign can reach',
      body: [
        'Google warns that a target set too low may make you forgo clicks that could convert, which leaves you with fewer conversions in total (',
        { label: 'Google Ads Help', href: TCPA_ABOUT },
        '). How to pick the number from break-even and history is in our full guide, ',
        { label: 'Target CPA: how to set it, loosen it or drop it', href: '/blog/target-cpa' },
        '.',
      ],
    },
    {
      title: 'Comparing CPA with the number you typed',
      body: [
        'Device adjustments, ad group targets and mid-month edits move the real target. Google says to compare achieved CPA with "Avg. target CPA", because that metric reflects what Smart Bidding optimized toward.',
      ],
    },
    {
      title: 'A loose target on a budget-limited campaign',
      body: [
        'Before August 2026, a budget-limited campaign could beat a loose target for months. Google now says it delivers closer to the stated target, so an old $10 target on a campaign running at $5 can cost you the difference.',
      ],
    },
    {
      title: 'Keeping manual CPC habits',
      body: [
        'Google suggests removing manual CPC bid adjustments when switching to Target CPA, and does not recommend bid limits, because both restrict automatic bidding. Reading one expensive conversion as failure is the same habit: Target CPA works on the average, measured over at least 30 conversions.',
      ],
    },
  ],
  steps: [
    {
      title: 'Add the Avg. target CPA column',
      body: [
        'On the Campaigns page, add "Avg. target CPA" from the Performance category of the column list and put it next to your actual cost per conversion. The bid strategy report also shows it beside "Actual CPA" (',
        { label: 'Google Ads Help', href: TCPA_ABOUT },
        ').',
      ],
    },
    {
      title: 'Find budget-limited Target CPA campaigns',
      body: [
        'Click the Tools icon, open Budgets and bidding, then Bid strategies (',
        { label: 'About Smart Bidding', href: SB_ABOUT },
        '). Hover over a "Limited" status: "Budget constrained" means the August 2026 change applies to that strategy.',
      ],
    },
    {
      title: 'Compare last month with the target',
      body: [
        'Google\'s method: take actual CPA over the previous month, leave out the conversion delay period, and compare it with the target. Then keep the target, lower it to match, enter a custom number, or switch to Maximize conversions if a fixed budget matters more than a stable CPA (',
        { label: 'Google Ads Help', href: TARGET_CHANGES },
        ').',
      ],
    },
    {
      title: 'Save big changes as an experiment',
      body: [
        'When you edit the target, Google offers "Save as experiment" next to "Save", which runs the new target against the original campaign. Wait 1 to 2 conversion cycles before judging either version. For the difference from volume bidding, see the ',
        { label: 'bid strategy chooser', href: SB_CHOOSER },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'Is Target CPA the same as Maximize conversions?',
      a: 'No. Maximize conversions aims for as many conversions as possible within a fixed budget, while Target CPA aims for as many as possible at your target cost per action, and since June 2026 Google labels them as separate strategies.',
    },
    {
      q: 'Does Target CPA need conversion history?',
      a: 'No. Google says you can start Target CPA with no conversion history, but conversion tracking must be set up first.',
    },
    {
      q: 'Does changing Target CPA restart learning?',
      a: 'No. Target edits apply in the next auction and never trigger the Learning status, though results take 1 to 2 conversion cycles to settle.',
    },
  ],
  bottomLine:
    'Target CPA is an average you ask Google to hold, not a price cap per conversion. Set it from your real CPA over the last month, compare results with "Avg. target CPA", and recheck budget-limited campaigns, because since August 2026 they deliver close to whatever target you typed.',
  related: ['smart-bidding', 'target-roas', 'roas', 'bid-strategy', 'micro-conversions'],
  sources: [
    { label: 'Google Ads Help: About Target CPA bidding', href: TCPA_ABOUT },
    { label: 'Google Ads Help: Changes to target based bid strategies', href: TARGET_CHANGES },
    { label: 'Google Ads Help: FAQ about changes to Target-based bid strategies', href: TARGET_FAQ },
    { label: 'Google Ads Help: Changes to how Smart Bidding strategies are organized for Search campaigns', href: SB_LABELS },
    { label: 'Google Ads Help: About Smart Bidding learning', href: SB_LEARNING },
    { label: 'Google Ads Help: About Smart Bidding', href: SB_ABOUT },
    { label: 'Google Ads Help: Bid strategies to help you meet your goals', href: SB_CHOOSER },
    { label: 'Google Ads Developers blog: Updates to Smart Bidding strategy naming (June 16, 2026)', href: DEV_BLOG },
  ],
  updated: '2026-12-25',
};

export default term;

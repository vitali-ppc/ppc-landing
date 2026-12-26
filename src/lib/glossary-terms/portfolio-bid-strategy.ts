import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  def: 'https://support.google.com/google-ads/answer/6263072',
  create: 'https://support.google.com/google-ads/answer/6263058',
};

const term: GlossaryTerm = {
  slug: 'portfolio-bid-strategy',
  term: 'Portfolio bid strategy',
  heading: 'What is a portfolio bid strategy in Google Ads?',
  aliases: ['portfolio bid strategy', 'portfolio bid strategies', 'portfolio bidding', 'flexible bid strategy', 'shared bid strategy'],
  short: 'One automated bid strategy with one goal shared by several campaigns, ad groups or keywords',
  seoTitle: 'What Is a Portfolio Bid Strategy in Google Ads?',
  description:
    'A portfolio bid strategy shares one automated bid goal across several campaigns. See which strategies qualify, the Performance Max limit and setup.',
  definition:
    'A portfolio bid strategy is an automated, goal-driven bid strategy that groups several campaigns, ad groups and keywords under one target. Google AI sets bids across the whole group to reach the goal, and you change the settings in one place. Portfolios are stored in the Shared library and were previously called flexible bid strategies. They are not available for Performance Max.',
  takeaways: [
    'One goal, many campaigns: Google balances bids across the group.',
    'Works with Smart Bidding, Maximize clicks and Target impression share.',
    'The strategy type cannot be changed after creation.',
  ],
  simple:
    'Separate strategies are like giving each shop its own sales target. A portfolio gives the whole chain one target, so a slow shop can be balanced by a busy one.',
  rule: {
    title: 'Which bid strategies can be a portfolio?',
    paragraphs: [
      [
        'Smart Bidding strategies: ',
        { label: 'Maximize conversions, Maximize conversion value, Target ROAS and Target CPA', href: G.def },
        '. Automated strategies: Maximize clicks and Target impression share.',
      ],
      [
        'After creation the portfolio lives in the Shared library, where you manage it and track its performance. Google notes that ',
        { label: 'portfolio bid strategies are not available for Performance Max campaigns', href: G.create },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): three small Search campaigns each get 8 conversions a month. Alone, each has little data to bid on.',
      ],
      ['In one Target CPA portfolio, Google sets bids across all three toward one CPA target, using the data of all 24 conversions.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Portfolio bid strategy: three campaigns share one Target CPA goal, so Google balances bids across them instead of each campaign bidding alone',
  },
  share: 'Portfolio bid strategy: one goal, many campaigns',
  tables: [
    {
      id: 'portfolio-vs-standard',
      title: 'Portfolio vs standard bid strategy',
      intro: [['Based on Google\'s portfolio pages.']],
      head: ['Point', 'Standard (one campaign)', 'Portfolio'],
      rows: [
        ['Covers', 'One campaign', 'Several campaigns, ad groups, keywords'],
        ['Where managed', 'Campaign settings', 'Shared library'],
        ['Performance Max', 'Yes', 'No'],
        ['Change settings', 'Campaign by campaign', 'Once for all campaigns'],
      ],
      outro: [['Cross-account bid strategies let a manager account run portfolios across client accounts.']],
    },
    {
      id: 'portfolio-types',
      title: 'Strategies available as a portfolio',
      intro: [['From Google\'s definition page.']],
      head: ['Group', 'Strategy', 'Goal'],
      rows: [
        ['Smart Bidding', 'Target CPA, Maximize conversions', 'Conversions'],
        ['Smart Bidding', 'Target ROAS, Maximize conversion value', 'Conversion value'],
        ['Automated', 'Maximize clicks', 'Clicks'],
        ['Automated', 'Target impression share', 'Visibility'],
      ],
      outro: [['See ', { label: 'bid strategy', href: '/glossary/bid-strategy' }, ' for each type.']],
    },
  ],
  how: {
    title: 'How to create a portfolio bid strategy',
    paragraphs: [
      [
        'Go to Tools, Budgets and bidding, ',
        { label: 'Bid strategies', href: G.create },
        ', press plus and choose the type. Name it, select the campaigns and enter the settings. You can also add campaigns later.',
      ],
      [
        'Or select campaigns in the Campaigns table, choose Edit, Change bid strategy, and create a new portfolio or use an existing one.',
      ],
      [
        'Google calls it best practice to use shared budgets with portfolio bidding, and suggests a portfolio to apply a Maximum CPC bid limit when moving to strategies like Maximize conversions.',
      ],
    ],
    bullets: [
      ['Group campaigns with the same goal and value.'],
      ['Pick the type carefully: it cannot be changed.'],
      ['Link a shared budget if campaigns share money.'],
      ['Set a max CPC limit if spikes worry you.'],
      ['Watch results in the bid strategy report.'],
    ],
  },
  mistakes: [
    { title: 'Changing the type', body: ['Not possible; create a new portfolio instead.'] },
    { title: 'Mixing different goals', body: ['One target must make sense for every campaign in it.'] },
    { title: 'Trying it on Performance Max', body: ['Portfolios are not available there.'] },
    { title: 'Shared budget without portfolio', body: ['Google pairs shared budgets with portfolio bidding.'] },
  ],
  steps: [
    {
      title: 'Choose the goal',
      body: ['See ', { label: 'target CPA', href: '/glossary/target-cpa' }, ' or ', { label: 'target ROAS', href: '/glossary/target-roas' }, '.'],
    },
    { title: 'Group the campaigns', body: ['Same goal, similar value.'] },
    {
      title: 'Share the budget',
      body: ['See ', { label: 'shared budgets', href: '/glossary/shared-budgets' }, '.'],
    },
    {
      title: 'Let it learn',
      body: ['See ', { label: 'learning phase', href: '/glossary/learning-phase' }, '.'],
    },
  ],
  faq: [
    { q: 'What is a portfolio bid strategy?', a: 'An automated bid strategy that groups several campaigns, ad groups and keywords under one goal.' },
    { q: 'Which strategies can be portfolios?', a: 'Maximize conversions, Maximize conversion value, Target ROAS, Target CPA, Maximize clicks and Target impression share.' },
    { q: 'Can I use a portfolio with Performance Max?', a: 'No. Portfolio bid strategies are not available for Performance Max campaigns.' },
    { q: 'Can I change a portfolio from Target CPA to Target ROAS?', a: 'No. The type of an existing portfolio cannot be changed; use another portfolio or create a new one.' },
  ],
  bottomLine:
    'A portfolio bid strategy lets several campaigns with the same goal share one target and pool their data. Choose the type carefully, pair it with a shared budget, and keep Performance Max out of it.',
  related: ['bid-strategy', 'smart-bidding', 'shared-budgets', 'target-cpa', 'target-roas'],
  sources: [
    { label: 'Google Ads Help: Portfolio bid strategy: Definition', href: G.def },
    { label: 'Google Ads Help: Create a portfolio bid strategy', href: G.create },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

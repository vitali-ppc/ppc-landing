import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  shared: 'https://support.google.com/google-ads/answer/10487241',
  manage: 'https://support.google.com/google-ads/answer/2517512',
  link: 'https://support.google.com/google-ads/answer/11239164',
};

const term: GlossaryTerm = {
  slug: 'shared-budgets',
  term: 'Shared budgets',
  heading: 'What is a shared budget in Google Ads?',
  aliases: ['shared budget', 'shared budgets', 'Google Ads shared budget'],
  short: 'One average daily budget used by several campaigns, so unspent money moves to the campaign that needs it',
  seoTitle: 'What Is a Shared Budget in Google Ads?',
  description:
    'A shared budget is one daily budget used by several campaigns, so unspent money moves where needed. See which campaigns can use it and Google\'s example.',
  definition:
    'A shared budget is a single average daily budget used by several campaigns in one Google Ads account. When one campaign spends less than usual, the leftover can go to another campaign in the group that is limited by budget. It works on Search, Shopping, Display and Video campaigns, not on Performance Max.',
  takeaways: [
    'One budget, several campaigns: leftovers flow to campaigns that can use them.',
    'Only Search, Shopping, Display and Video. Not Performance Max, App or campaigns with a total budget.',
    'Google recommends pairing it with a portfolio bid strategy.',
  ],
  simple:
    'A shared budget is one family wallet instead of a wallet per child. If one child spends less today, the other can use what is left.',
  rule: {
    title: 'How does money move in a shared budget?',
    paragraphs: [
      [
        'Shared budgets ',
        { label: 'let underused budgets move automatically to budget-capped campaigns', href: G.shared },
        '. You stop moving money between campaigns by hand.',
      ],
      [
        'Google says advertisers using shared budgets with portfolio bid strategies on Search ',
        { label: 'typically see 13% more conversions', href: G.shared },
        ', by its internal data for January 2024 to March 2025.',
      ],
    ],
    example: [
      [
        'Google\'s example: $100 a day, split evenly between 2 campaigns, so $50 each. One campaign gets less traffic and spends only $40.',
      ],
      [
        'With a shared budget, Google can move the leftover $10 to the second campaign, if it has enough traffic. Total spend stays at $100.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Shared budget example from Google: $100 a day for 2 campaigns, one spends $40, the leftover $10 moves to the other campaign',
  },
  share: 'Shared budget: one wallet for several campaigns',
  tables: [
    {
      id: 'shared-budget-eligibility',
      title: 'Which campaigns can use a shared budget?',
      intro: [['From Google\'s shared budgets page.']],
      head: ['Campaign', 'Shared budget?', 'Note'],
      rows: [
        ['Search', 'Yes', 'Best with portfolio bidding'],
        ['Shopping', 'Yes', 'Listed by Google'],
        ['Display', 'Yes', 'Listed by Google'],
        ['Video', 'Yes', 'Listed by Google'],
        ['Performance Max', 'No', 'Own budget only'],
        ['With total budget', 'No', 'Total budget is per campaign'],
      ],
      outro: [['Campaigns that are part of an experiment, App campaigns and Smart Shopping cannot use shared budgets either.']],
    },
    {
      id: 'shared-vs-individual',
      title: 'Shared vs individual budget',
      intro: [['When each one fits.']],
      head: ['Point', 'Shared', 'Individual'],
      rows: [
        ['Control per campaign', 'Low', 'Full'],
        ['Leftover money', 'Moves automatically', 'Stays unspent'],
        ['Fits when', 'Campaigns share a goal', 'Goals or priority differ'],
      ],
      outro: [
        [
          'Pair it with a portfolio ',
          { label: 'bid strategy', href: '/glossary/bid-strategy' },
          ' so bids and money follow the same goal.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to set up a shared budget',
    paragraphs: [
      [
        'Create it ',
        { label: 'under budgets in the Tools menu', href: G.manage },
        ', set the daily amount and add campaigns. To take a campaign out, switch it back to its own budget in campaign settings.',
      ],
      [
        'Google calls it best practice to ',
        { label: 'link shared budgets to portfolio bid strategies', href: G.link },
        ' for campaigns with the same goal.',
      ],
      [
        'The catch: you lose control over how much each campaign gets. A campaign with more traffic can take most of the money.',
      ],
    ],
    bullets: [
      ['Group campaigns that share one goal.'],
      ['Create a shared budget with the total daily amount.'],
      ['Add the campaigns to it.'],
      ['Link a portfolio bid strategy with the same goal.'],
      ['Check spend per campaign weekly.'],
    ],
  },
  mistakes: [
    { title: 'Mixing brand and generic', body: ['Generic campaigns can eat the money your brand campaign needs.'] },
    { title: 'Mixing different goals', body: ['A lead campaign and a sales campaign should not share one wallet.'] },
    { title: 'Expecting it in Performance Max', body: ['PMax cannot use shared budgets.'] },
    { title: 'Not checking the split', body: ['Total spend looks fine while one campaign gets nothing.'] },
  ],
  steps: [
    { title: 'Find budget-limited campaigns', body: ['They are the ones a shared budget can help.'] },
    { title: 'Group by goal', body: ['Same goal and similar value per conversion.'] },
    { title: 'Keep priorities separate', body: ['A must-run campaign keeps its own budget.'] },
    { title: 'Review spend per campaign', body: ['Weekly, at least in the first month.'] },
  ],
  faq: [
    { q: 'What is a shared budget in Google Ads?', a: 'A single average daily budget used by several campaigns in one account, so leftovers can move to budget-capped campaigns.' },
    { q: 'Can Performance Max use a shared budget?', a: 'No. Shared budgets are available on Search, Shopping, Display and Video campaigns only.' },
    { q: 'Does a shared budget increase spend?', a: 'No. Total spend stays within the shared daily budget; only the split between campaigns changes.' },
    { q: 'Should I use a shared budget?', a: 'It fits campaigns with the same goal. Google recommends pairing it with a portfolio bid strategy.' },
  ],
  bottomLine:
    'A shared budget saves you moving money between campaigns by hand. Use it only for campaigns with the same goal, and keep must-run campaigns, like brand, on their own budget.',
  related: ['bid-strategy', 'smart-bidding', 'impression-share', 'performance-max'],
  sources: [
    { label: 'Google Ads Help: About shared budgets', href: G.shared },
    { label: 'Google Ads Help: Manage a shared budget across campaigns', href: G.manage },
    { label: 'Google Ads Help: Link shared budgets to portfolio bid strategies', href: G.link },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

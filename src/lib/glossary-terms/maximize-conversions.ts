import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  maxconv: 'https://support.google.com/google-ads/answer/7381968',
  maxval: 'https://support.google.com/google-ads/answer/7684216',
  pick: 'https://support.google.com/google-ads/answer/6167148',
};

const term: GlossaryTerm = {
  slug: 'maximize-conversions',
  term: 'Maximize conversions',
  heading: 'What is Maximize conversions bidding?',
  aliases: ['Maximize conversions', 'maximize conversions', 'Maximise conversions', 'max conversions bidding'],
  short: 'A Smart Bidding strategy that sets bids to get the most conversions while spending the whole budget',
  seoTitle: 'What Is Maximize Conversions Bidding in Google Ads?',
  description:
    'Maximize conversions sets bids to get the most conversions within your budget. See when to use it, why spend can jump, and how it differs from Target CPA.',
  definition:
    'Maximize conversions is a Smart Bidding strategy in Google Ads. Google AI sets a bid for every auction to get the most conversions while spending your budget. It needs conversion tracking, counts every conversion as equal, and ignores your bid adjustments, except a device adjustment of -100%.',
  takeaways: [
    'It aims to spend the full daily budget. If you spend far less today, spend can rise a lot.',
    'It counts all conversions as equal. If conversions have different values, Maximize conversion value fits.',
    'Since June 2026 Google calls Maximize conversions with a target CPA simply "Target CPA".',
  ],
  simple:
    'You give Google a wallet for the day and say "get me as many sales as you can". Google decides how much to pay for each click. It will try to empty the wallet.',
  rule: {
    title: 'What does Maximize conversions do with the budget?',
    paragraphs: [
      [
        'Google says it ',
        { label: 'will try to fully spend your average daily budget', href: G.maxconv },
        '. That is why campaigns on it often show "Limited by budget": by design, the budget is the limit.',
      ],
      [
        'Google also says the ',
        { label: '"Lost IS (budget)" column is incompatible with this strategy', href: G.maxconv },
        '. Use the budget simulator instead to see if more budget would bring more conversions.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): budget $100 a day, the campaign spent $60 on Manual CPC with 3 conversions.',
      ],
      [
        'After switching, spend moves toward $100. If it brings 4 conversions, cost per conversion goes from $20 to $25: more conversions, each one dearer. Watch both numbers.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Maximize conversions example: $100 daily budget, $60 spent with 3 conversions before, spend moves to $100 with 4 conversions after, cost per conversion $20 to $25',
  },
  share: 'Maximize conversions: most conversions, full budget',
  tables: [
    {
      id: 'max-conv-vs-others',
      title: 'Maximize conversions vs other strategies',
      intro: [['From Google\'s Maximize conversions page.']],
      head: ['Strategy', 'Goal', 'Fits when'],
      rows: [
        ['Maximize conversions', 'Most conversions', 'All conversions equal'],
        ['Maximize conversion value', 'Most value', 'Values differ'],
        ['Target CPA', 'Average cost per action', 'You have a CPA goal'],
        ['Target ROAS', 'Return on ad spend', 'You have a ROAS goal'],
      ],
      outro: [
        [
          'If you have a return goal, Google suggests ',
          { label: 'Target CPA, Target ROAS or Target CPI', href: G.maxconv },
          ' instead.',
        ],
      ],
    },
    {
      id: 'max-conv-checklist',
      title: 'Before you switch',
      intro: [['Three checks Google lists.']],
      head: ['Check', 'Why', 'What to do'],
      rows: [
        ['Conversion tracking', 'Required', 'Set it up first'],
        ['Spend vs budget', 'Spend can rise', 'Lower the budget if needed'],
        ['Return goal', 'This has none', 'Pick a target strategy'],
      ],
      outro: [['Bid adjustments stay in the account but are not used, so you do not need to remove them.']],
    },
  ],
  how: {
    title: 'How does Maximize conversions work?',
    paragraphs: [
      [
        'It uses ',
        { label: 'auction-time bidding', href: G.maxconv },
        ': it tailors a bid for every auction. The goal is the most conversions for the budget, not a set cost per conversion.',
      ],
      [
        'Your existing ',
        { label: 'bid adjustments are not used', href: G.maxconv },
        '. The one exception is a device adjustment of -100%, which still blocks that device.',
      ],
      [
        'From June 2026 Google renames ',
        { label: '"Maximize conversions with a Target CPA" to "Target CPA"', href: G.maxconv },
        '. Bidding behaviour stays the same.',
      ],
    ],
    bullets: [
      ['Set up conversion tracking.'],
      ['Choose Maximize conversions in campaign settings.'],
      ['Google bids in every auction to win conversions.'],
      ['It spends toward your full daily budget.'],
      ['Watch conversions and cost per conversion together.'],
    ],
  },
  mistakes: [
    { title: 'Switching with a loose budget', body: ['If the budget is far above spend, spend can rise significantly.'] },
    { title: 'Using it with mixed values', body: ['A $5 lead and a $500 sale count the same. Use Maximize conversion value.'] },
    { title: 'Reading Lost IS (budget)', body: ['Google says this column does not fit this strategy.'] },
    { title: 'Expecting bid adjustments to work', body: ['Only device -100% still applies.'] },
  ],
  steps: [
    { title: 'Check conversion tracking', body: ['Without it the strategy cannot run.'] },
    { title: 'Compare spend with budget', body: ['Set the budget to what you are ready to spend.'] },
    { title: 'Decide on a goal', body: ['Have a CPA or ROAS goal? Use a target strategy.'] },
    {
      title: 'Give it time',
      body: ['After the switch, expect a ', { label: 'learning phase', href: '/glossary/learning-phase' }, '.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows if your conversion tracking is ready for Smart Bidding strategies like Maximize conversions.',
  },
  faq: [
    { q: 'What is Maximize conversions?', a: 'A Smart Bidding strategy that sets bids to get the most conversions for your campaign while spending your budget.' },
    { q: 'Will Maximize conversions spend my whole budget?', a: 'It tries to. If you spend much less than your budget today, spend can rise significantly.' },
    { q: 'Does it use bid adjustments?', a: 'No. The only exception is a device bid adjustment of -100%.' },
    { q: 'Maximize conversions or Target CPA?', a: 'Use Maximize conversions for volume within a budget; use Target CPA if you have a cost per conversion goal.' },
  ],
  bottomLine:
    'Maximize conversions buys the most conversions your budget allows, at whatever cost each. Set the budget you are ready to spend, and move to Target CPA or value bidding once you know your goal.',
  related: ['smart-bidding', 'target-cpa', 'bid-strategy', 'conversion-tracking', 'learning-phase'],
  sources: [
    { label: 'Google Ads Help: About Maximize conversions bidding', href: G.maxconv },
    { label: 'Google Ads Help: About Maximize conversion value bidding', href: G.maxval },
    { label: 'Google Ads Help: Pick the right bid strategy', href: G.pick },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

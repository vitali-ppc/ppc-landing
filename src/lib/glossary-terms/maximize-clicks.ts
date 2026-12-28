import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  clicks: 'https://support.google.com/google-ads/answer/6268626',
  manual: 'https://support.google.com/google-ads/answer/2464960',
};

const term: GlossaryTerm = {
  slug: 'maximize-clicks',
  term: 'Maximize clicks',
  heading: 'What is Maximize clicks in Google Ads?',
  aliases: ['Maximize clicks', 'Maximize Clicks', 'maximize clicks', 'Maximise clicks'],
  short: 'An automated bid strategy that gets as many clicks as possible within your budget',
  seoTitle: 'What Is Maximize Clicks Bidding in Google Ads?',
  description:
    'Maximize clicks is an automated bid strategy that gets as many clicks as your budget allows. See the max CPC bid limit, an example and when to use it.',
  definition:
    'Maximize clicks is an automated Google Ads bid strategy that sets your bids to get as many clicks as possible within your budget. You can add a maximum CPC bid limit to cap what it bids per click. It counts clicks, not conversions, and it does not optimize toward impression share.',
  takeaways: [
    'Goal: the most clicks for the budget.',
    'Optional cap: maximum CPC bid limit.',
    'Bid adjustments apply on top of the cap.',
  ],
  simple:
    'You give Google a daily amount and say "bring me as many visitors as you can". It does, but it does not care whether those visitors buy.',
  rule: {
    title: 'How does Maximize clicks set bids?',
    paragraphs: [
      [
        'It ',
        { label: 'adjusts maximum cost-per-click and sets your bids to help get as many clicks as possible', href: G.clicks },
        ' within your budget. Without a limit it bids whatever it needs to spend the budget on clicks.',
      ],
      ['A maximum CPC bid limit caps those bids. Bid adjustments, such as a mobile adjustment, apply on top of the limit.'],
    ],
    example: [
      ['Made-up numbers: you set a $2.00 maximum CPC bid limit and a +20% mobile bid adjustment.'],
      ['On desktop the bid stays at or below $2.00. On mobile it can reach $2.00 x 1.2 = $2.40, because the adjustment is applied on top of the limit.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: a $2.00 max CPC bid limit caps desktop bids at $2.00; a +20% mobile adjustment lets mobile bids reach $2.40',
  },
  share: 'Maximize clicks: most clicks for the budget',
  tables: [
    {
      id: 'max-clicks-vs-manual',
      title: 'Maximize clicks vs Manual CPC',
      intro: [["From Google's pages on both strategies."]],
      head: ['Point', 'Maximize clicks', 'Manual CPC'],
      rows: [
        ['Who sets bids', 'Google, automatically', 'You, per ad group or keyword'],
        ['Cap per click', 'Optional bid limit', 'Your max. CPC'],
        ['Goal', 'Most clicks for the budget', 'Your own judgment'],
      ],
    },
    {
      id: 'max-clicks-when',
      title: 'When does Maximize clicks fit?',
      intro: [['It buys traffic, not sales.']],
      head: ['Situation', 'Fit?'],
      rows: [
        ['New site, no conversion tracking yet', 'Yes, for traffic'],
        ['Building a remarketing list', 'Yes'],
        ['Sales or leads are the goal', 'No, use conversion bidding'],
        ['Click share already very high', 'Little extra to gain'],
      ],
      outro: [['See ', { label: 'Maximize conversions', href: '/glossary/maximize-conversions' }, ' for conversion goals.']],
    },
  ],
  how: {
    title: 'How to use Maximize clicks',
    paragraphs: [
      [
        'You can use it for one campaign or as a portfolio bid strategy shared by several campaigns. ',
        { label: 'Demand Gen campaigns support Maximize clicks', href: G.clicks },
        ' but not portfolio bidding or maximum CPC bid limits.',
      ],
      [
        'Maximize clicks does not account for differences between mobile and desktop clicks, so Google suggests a mobile bid adjustment if conversion rates differ. A bid limit set too low can stop the strategy from reaching its goal.',
      ],
      ['If your click share is already very high, you may be getting all the possible traffic and the strategy will not bring much more.'],
    ],
    bullets: [
      ['Create it in Bid strategies in the Tools menu.'],
      ['Decide whether you need a CPC bid limit.'],
      ['Apply it to the campaign.'],
      ['Give it a few days or weeks before judging.'],
    ],
  },
  mistakes: [
    { title: 'Using it for sales', body: ['It counts clicks, not conversions.'] },
    { title: 'A very low bid limit', body: ['The strategy may not reach its goal.'] },
    { title: 'Forgetting adjustments stack', body: ['Bid adjustments can push bids above the limit.'] },
    { title: 'Before and after only', body: ['Clicks swing with seasons and rivals.'] },
  ],
  steps: [
    {
      title: 'Track conversions first',
      body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'],
    },
    {
      title: 'Know the alternatives',
      body: ['See ', { label: 'bid strategy', href: '/glossary/bid-strategy' }, '.'],
    },
    {
      title: 'Read click cost',
      body: ['See ', { label: 'cost per click', href: '/glossary/cost-per-click' }, '.'],
    },
  ],
  check: {
    page: 'check',
    covers:
      'The free account check shows which campaigns have a "Limited" or "Misconfigured" bid strategy, whether Target ROAS campaigns have enough conversions, and whether your targets are realistic.',
  },
  faq: [
    { q: 'What is Maximize clicks?', a: 'An automated bid strategy that sets bids to get as many clicks as possible within your budget.' },
    { q: 'Can I cap the cost per click?', a: 'Yes, with a maximum CPC bid limit, except in Demand Gen campaigns. Bid adjustments still apply on top of it.' },
    { q: 'Is Maximize clicks good for sales?', a: 'It optimizes for clicks, not conversions. For sales or leads use a conversion-based strategy.' },
  ],
  bottomLine:
    'Maximize clicks buys as much traffic as your budget allows, which suits new sites and list building. Once you track conversions, move to a strategy that bids for sales.',
  related: ['bid-strategy', 'maximize-conversions', 'cost-per-click', 'portfolio-bid-strategy', 'bid-adjustments'],
  sources: [
    { label: 'Google Ads Help: About Maximize clicks bidding', href: G.clicks },
    { label: 'Google Ads Help: About Manual CPC bidding', href: G.manual },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

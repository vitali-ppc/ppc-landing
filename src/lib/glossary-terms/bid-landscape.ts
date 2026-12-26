import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26. "Bid landscape" is the common name; in
// Google Ads the tool is the bid simulator.
const G = {
  sim: 'https://support.google.com/google-ads/answer/2470105',
  qs: 'https://support.google.com/google-ads/answer/2454010',
};

const term: GlossaryTerm = {
  slug: 'bid-landscape',
  term: 'Bid landscape',
  heading: 'What is a bid landscape?',
  aliases: ['bid landscape', 'Bid landscape', 'bid simulator', 'Bid simulator', 'bid simulation'],
  short: 'What your clicks, cost and conversions would have been at other bids: in Google Ads, the bid simulator',
  seoTitle: 'What Is a Bid Landscape? Google Ads Bid Simulator',
  description:
    'A bid landscape shows what other bids would have brought you. See how the Google Ads bid simulator works and how to price the extra conversions.',
  definition:
    'A bid landscape is a set of estimates showing what your clicks, cost, impressions and conversions would have been at different bids. In Google Ads it comes from the bid simulator, which looks at the last 7 days and replays them with higher or lower bids, budgets or targets.',
  takeaways: [
    'The simulator looks back at the last 7 days. It says what would have happened, not what will happen.',
    'The useful number is the cost of the extra results, not the new average.',
    'It does not work with shared budgets, recent experiments, or campaigns that hit their daily budget in the last 7 days.',
  ],
  simple:
    'It is like asking: "if I had walked faster last week, how much earlier would I have been at work, and how much more tired?" The simulator answers that for your bids, using last week as the road.',
  rule: {
    title: 'How do you read a bid landscape?',
    paragraphs: [
      [
        'Each row shows a bid and what it ',
        { label: 'would have brought over the last 7 days', href: G.sim },
        ': clicks, cost, impressions, conversions and conversion value. Do not compare only the averages. Compare the difference between two rows.',
      ],
      [
        'The extra cost divided by the extra conversions gives the price of each additional conversion. It is often much higher than the average cost per conversion, because the cheap conversions are already yours.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): at a bid of $1.00 a keyword got 200 clicks, cost $150 and 10 conversions: $15 each. The simulator says a bid of $1.50 would have given 260 clicks, $270 and 12 conversions: $22.50 each.',
      ],
      [
        'The average rose only $7.50. But the 2 extra conversions cost $120 extra, so $60 each. If a conversion is worth $40 to you, raising the bid loses money on every extra conversion.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Bid landscape example: bid $1.00 gives 10 conversions for $150, $15 each. Bid $1.50 gives 12 conversions for $270, $22.50 each. The 2 extra conversions cost $120, $60 each',
  },
  share: 'Extra cost / extra conversions = real price of a higher bid',
  tables: [
    {
      id: 'simulator-types',
      title: 'Which bid simulators does Google Ads have?',
      intro: [['Simulators exist for most campaign types, not for Travel campaigns.']],
      head: ['Simulator', 'Where', 'Changes'],
      rows: [
        ['Keyword, ad group', 'Keywords, Ad groups pages', 'Max. CPC'],
        ['Campaign', 'Campaigns page, Budget column', 'All bids or by %'],
        ['Shopping', 'Product groups', 'Product group bid'],
        ['Smart Bidding', 'Campaign level', 'Target CPA or ROAS'],
      ],
      outro: [
        [
          'Bid adjustments that are on ',
          { label: 'are taken into account', href: G.sim },
          ' in the simulation.',
        ],
      ],
    },
    {
      id: 'simulator-vs-planner',
      title: 'Bid simulator vs Keyword Planner',
      intro: [['Both give estimates, from different data.']],
      head: ['Point', 'Bid simulator', 'Keyword Planner'],
      rows: [
        ['Data', 'Your campaign, last 7 days', 'All advertisers'],
        ['Knows your Quality Score', 'Yes', 'No'],
        ['Best for', 'Changing current bids', 'New keywords'],
      ],
      outro: [
        [
          'The simulator uses ',
          { label: 'Quality Score', href: G.qs },
          ', your traffic and the competition in your auctions. That is why it is closer to your account than a planner.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does the bid simulator work in Google Ads?',
    paragraphs: [
      [
        'Click the simulator icon next to a bid, a budget or a target. Google ',
        { label: 'analyzes data from your recent auctions', href: G.sim },
        ', including Quality Score, keyword traffic and competition, and estimates the results for other values. With conversion tracking it also estimates conversions and conversion value.',
      ],
      [
        'Search, Performance Max and App simulators also count conversions that are still expected to come in, so recent days are not undercounted. Other campaign types count only conversions recorded so far.',
      ],
      [
        'The simulator is greyed out when ',
        { label: 'there is not enough data, the budget is shared, the campaign reached its daily budget in the last 7 days, or an experiment ran in the last 8 days', href: G.sim },
        '. Do not change your conversion tag for 2 weeks before you use it for conversion estimates.',
      ],
    ],
    bullets: [
      ['You click the simulator icon next to a bid or target.'],
      ['Google replays your last 7 days of auctions.'],
      ['It estimates clicks, cost and conversions for other values.'],
      ['You compare two rows and work out the cost of the extra results.'],
      ['You can save a new bid straight from the simulator.'],
    ],
  },
  mistakes: [
    { title: 'Looking only at the new average', body: ['A $22.50 average hides that the extra conversions cost $60. Always divide the difference.'] },
    { title: 'Treating it as a forecast', body: ['It shows the last 7 days with other bids. A holiday week or a new competitor makes next week different.'] },
    { title: 'Using it on a budget-limited campaign', body: ['If the campaign hits its budget, higher bids cannot bring more clicks. Google shows budget ideas instead.'] },
    { title: 'Trusting conversion estimates with few conversions', body: ['With a handful of conversions a week, the estimate is weak. Google says more history gives better estimates.'] },
  ],
  steps: [
    { title: 'Pick big keywords first', body: ['Start with the keywords that spend the most. They have enough data for useful estimates.'] },
    { title: 'Write down two rows', body: ['Current bid and the next step up: clicks, cost, conversions.'] },
    { title: 'Calculate the extra price', body: ['Extra cost / extra conversions. Compare it with what a conversion is worth to you.'] },
    {
      title: 'Use the target simulator with Smart Bidding',
      body: ['With ', { label: 'Target CPA', href: '/glossary/target-cpa' }, ' or Target ROAS, use the target simulator instead of the bid one.'],
    },
  ],
  faq: [
    { q: 'What is a bid landscape in Google Ads?', a: 'Estimates of clicks, cost and conversions at other bids over the last 7 days. Google Ads shows them in the bid simulator.' },
    { q: 'How accurate is the bid simulator?', a: 'It is an estimate of the past, not a promise for the future. It works best with a lot of clicks and conversions.' },
    { q: 'Why is my bid simulator greyed out?', a: 'Not enough data, a shared budget, a campaign that hit its daily budget in the last 7 days, or a recent experiment.' },
    { q: 'Does the simulator work with Smart Bidding?', a: 'Yes, as a target simulator for Target CPA and Target ROAS.' },
  ],
  bottomLine:
    'A bid landscape shows what other bids would have bought you last week. Ignore the new average, calculate what the extra conversions cost, and raise bids only when that price is below what a conversion is worth.',
  related: ['cost-per-click', 'quality-score', 'bid-adjustments', 'target-cpa', 'impression-share'],
  sources: [
    { label: 'Google Ads Help: Estimate your results with bid, budget, and target simulators', href: G.sim },
    { label: 'Google Ads Help: About Quality Score for Search campaigns', href: G.qs },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

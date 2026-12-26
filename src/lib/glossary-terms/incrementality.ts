import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, 2026-12-25, as search excerpts (Help was blocked): read the four lift pages
// in full when it opens, above all the budget and conversion minimums.
const G = {
  users: 'https://support.google.com/google-ads/answer/14102450',
  setup: 'https://support.google.com/google-ads/answer/12005564',
  geo: 'https://support.google.com/google-ads/answer/14102986',
  bayes: 'https://support.google.com/google-ads/answer/16627074',
  think: 'https://business.google.com/us/think/measurement/incrementality-testing/',
};

const term: GlossaryTerm = {
  slug: 'incrementality',
  term: 'Incrementality',
  heading: 'What is incrementality?',
  inline: 'incrementality',
  aliases: ['incrementality', 'Incrementality', 'incremental conversions', 'Incremental conversions'],
  short: 'The sales that happened only because of your ads, not those you would have had anyway',
  seoTitle: 'What Is Incrementality in Google Ads? Examples',
  description:
    'Incrementality shows which sales your ads really caused. See the formula, how it differs from attribution, and what a Conversion Lift test needs.',
  definition:
    'Incrementality shows how many sales happened only because of your ads. You compare two similar groups: one sees the ads, the other does not. If the first makes 150 orders and the second 120, the ads caused 30. The other 120 people would have bought anyway.',
  takeaways: [
    'Incremental conversions = orders with ads - orders without ads, in two similar groups.',
    'Google Ads reports answer another question: which click gets the credit. They cannot show what would have happened without ads.',
    'You need a test for it. Google has Conversion Lift, and a small shop can compare regions.',
  ],
  simple:
    'You hand out flyers for umbrellas in the rain and sell 150. Your neighbor has no flyers and sells 120. So the flyers sold 30 umbrellas, and the rain sold the rest. If you count all 150 as a success of the flyers, you will print too many.',
  rule: {
    title: 'How do you calculate incrementality?',
    paragraphs: [
      [
        'Google calculates incremental conversions as ',
        { label: 'conversions of the group with ads minus conversions of the control group', href: G.users },
        '. The control group is a holdback of 1% to 50% of the audience that does not see the ads. A bigger holdback gives more data but costs more lost sales.',
      ],
      ['Two more numbers follow. Lift = extra orders / orders without ads. Cost per extra order = ad cost / extra orders.'],
    ],
    example: [
      [
        'Example (made-up numbers): a shop runs a campaign for people who already visited the site. It splits 20,000 people into two groups of 10,000. The group with ads makes 150 orders, the group without ads 120. Extra orders: 150 - 120 = 30. Lift: 30 / 120 = 25%.',
      ],
      [
        'The ads cost $1,500. Google Ads gives them credit for 100 orders, so the report says $15 per order. In fact the campaign caused 30 orders, and one extra order cost $1,500 / 30 = $50. If the shop keeps $40 per order, this campaign loses money although the report looks great.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Incrementality example: 10,000 people with ads make 150 orders, 10,000 without ads 120. Ads caused 30 orders at $50 each, the report shows 100 at $15',
  },
  share: 'Orders with ads - orders without ads',
  tables: [
    {
      id: 'incrementality-vs-attribution',
      title: 'Incrementality vs attribution',
      intro: [['Both are useful. They answer different questions.']],
      head: ['Point', 'Incrementality', 'Attribution'],
      rows: [
        ['Question', 'Did the ad cause the sale?', 'Which ad gets the credit?'],
        ['Method', 'Test with two groups', 'Rules or a model'],
        ['You get it', 'After weeks', 'Every day'],
        ['Use it for', 'Budget between campaigns', 'Daily work and bidding'],
      ],
      outro: [['More about the second column: ', { label: 'attribution modeling', href: '/glossary/attribution-modeling' }, '.']],
    },
    {
      id: 'where-incrementality-is-low',
      title: 'Which campaigns are often less incremental?',
      intro: [['This is logic, not a statistic: the closer a person already is to buying, the less an ad can change. Test it in your own account.']],
      head: ['Campaign', 'Would they buy anyway?', 'Expected effect'],
      rows: [
        ['Your brand name', 'Often yes', 'Low without rivals'],
        ['Cart visitors', 'Some of them', 'Low to medium'],
        ['General searches', 'Maybe from a rival', 'Higher'],
        ['People new to you', 'Mostly no', 'Highest, but slow'],
      ],
    },
  ],
  how: {
    title: 'How does Google measure incrementality?',
    paragraphs: [
      [
        'Google\'s tool is Conversion Lift. It ',
        { label: 'compares people who can see your ads with a control group that cannot', href: G.setup },
        '. There is a version by users and a version by regions. The regional one ',
        { label: 'usually needs a higher budget', href: G.geo },
        '.',
      ],
      [
        'The test is not for everybody. For the version by users Google asks for ',
        { label: 'a budget of at least $5,000 and 1,000 conversions a month', href: G.setup },
        ', and recommends at least 14 days. Near this minimum you may get ',
        { label: 'only a direction, with less than 90% certainty', href: G.bayes },
        '. You may not see the tool in your account. Then ask your Google contact.',
      ],
      [
        'Do not mix the results with your normal columns. A lift test counts all conversions in both groups, while your reports follow ',
        { label: 'conversion windows and attribution rules', href: G.users },
        '. Google calls attribution reports helpful for ',
        { label: 'day-to-day optimisation, while tests show incremental impact', href: G.think },
        '.',
      ],
    ],
    bullets: [
      ['You choose one campaign and one question.'],
      ['People or regions are split at random into two groups.'],
      ['One group can see the ads, the other cannot.'],
      ['After some weeks you count all orders in both groups.'],
      ['The difference is what the ads caused.'],
    ],
  },
  mistakes: [
    { title: 'Comparing before and after', body: ['You stop ads in January and sales fall. Was it the ads or the end of Christmas? Without a second group at the same time you cannot know.'] },
    { title: 'Stopping too early', body: ['After four days the difference is often just luck. Decide the length before the start, and wait until late orders are in.'] },
    { title: 'Testing with too few orders', body: ['With 12 orders against 9 you know nothing. If you have few sales, test a bigger change, or a step before the sale such as add to cart.'] },
    { title: 'Reading a low result as "ads do not work"', body: ['It says something about this campaign and this budget. The same money in general searches may bring many more new orders.'] },
  ],
  steps: [
    { title: 'Pick the campaign you doubt', body: ['Usually it is your brand name or remarketing with a very high ROAS. A wrong picture costs most there.'] },
    { title: 'Choose the test', body: ['With enough budget and conversions ask for Conversion Lift. If not, choose similar regions and pause the campaign in half of them.'] },
    { title: 'Change nothing else', body: ['Keep prices, sales and budgets the same in both groups for the whole test. Count orders in your shop system, not in Google Ads.'] },
    {
      title: 'Use the cost per extra order',
      body: ['Compare it with what you keep per order, and move budget. The full plan is in ', { label: 'incrementality testing for Google Ads', href: '/blog/incrementality-testing-google-ads' }, '.'],
    },
  ],
  faq: [
    { q: 'What is the difference between incrementality and ROAS?', a: 'ROAS counts all sales that got credit for an ad. Incrementality counts only sales that would not have happened without it.' },
    { q: 'What is iROAS?', a: 'Incremental ROAS: the extra conversion value from a test divided by the extra ad cost.' },
    { q: 'Can a small shop measure incrementality?', a: 'Roughly, yes. Compare similar regions with and without ads for several weeks. With few orders the result is a hint, not proof.' },
    { q: 'How long does a test take?', a: 'Google recommends at least 14 days for Conversion Lift by users. If your customers decide slowly, plan longer.' },
  ],
  bottomLine:
    'Reports show which ads were near a sale, a test shows which ads caused it. Start with the campaign that looks too good, compare two similar groups at the same time, and judge it by the cost of an extra order.',
  related: ['attribution-modeling', 'roas', 'mer', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Conversion Lift based on users, the data', href: G.users },
    { label: 'Google Ads Help: Set up Conversion Lift based on users', href: G.setup },
    { label: 'Google Ads Help: Conversion Lift based on geography', href: G.geo },
    { label: 'Google Ads Help: Bayesian methodology in Conversion Lift', href: G.bayes },
    { label: 'Think with Google: Incrementality testing', href: G.think },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

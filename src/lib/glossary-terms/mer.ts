import type { GlossaryTerm } from '../glossary-types';

// MER is not a Google metric: the definition comes from Shopify, HubSpot and AdExchanger, what Google
// Ads counts comes from Google Ads Help. Checked on 2026-12-25.
const G = {
  shopify: 'https://www.shopify.com/blog/marketing-efficiency-ratio',
  hubspot: 'https://blog.hubspot.com/marketing/marketing-efficiency-ratio',
  adx: 'https://www.adexchanger.com/adexplainer/why-you-should-know-and-use-the-marketing-efficiency-ratio-metric/',
  dda: 'https://support.google.com/google-ads/answer/6394265',
  metrics: 'https://support.google.com/google-ads/answer/6270625',
  delay: 'https://support.google.com/google-ads/answer/6239119',
};

const term: GlossaryTerm = {
  slug: 'mer',
  term: 'MER',
  full: 'Marketing efficiency ratio',
  aliases: ['marketing efficiency ratio', 'Marketing efficiency ratio', 'MER'],
  short: 'All revenue of the business divided by all marketing spend, across every channel at once',
  seoTitle: 'What Is MER? Marketing Efficiency Ratio Formula',
  description:
    'MER is total revenue divided by total marketing spend. See the formula, an example with two ad platforms, how MER differs from ROAS, and what a good MER is.',
  definition:
    'MER (marketing efficiency ratio) is the total revenue of a business divided by its total marketing spend in the same period, so $60,000 in sales on $15,000 of marketing is a MER of 4. It is also called blended ROAS, because it does not ask which ad or channel brought each sale.',
  takeaways: [
    'MER = total revenue / total marketing spend. Both numbers come from your own books, not from an ad platform.',
    'MER shows whether marketing as a whole pays. It cannot tell you which campaign to scale or stop: that is the job of ROAS.',
    'A good MER depends on your margin and fixed costs, so calculate your own break-even point instead of copying a number from another store.',
  ],
  simple:
    'Imagine a football team with five players who all say they scored the goal. ROAS is what each player tells you. MER is the scoreboard: how many goals the whole team made for the money you pay it. The scoreboard never lies about the total, but it does not say who to praise.',
  rule: {
    title: 'How do you calculate MER?',
    paragraphs: [
      [
        'The formula is ',
        { label: 'total revenue / total marketing spend', href: G.shopify },
        '. Take both numbers for the same dates. The result is a multiplier: a MER of 4 means $4 of revenue for every $1 of marketing. Some teams turn it around and say that marketing costs 25% of revenue. It is the same fact, because 1 / 4 = 25%.',
      ],
      [
        'The hard part is deciding what goes into the spend. AdExchanger notes that ',
        { label: 'companies do not agree on this', href: G.adx },
        ': some count only paid media, others add agency fees, salaries and tools. Either way works if you write the rule down and never change it halfway through the year. Do the same with revenue: decide once whether refunds, shipping and tax are in or out.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): in one month a home goods store sells for $60,000. It spends $8,000 on Google Ads, $5,000 on Meta and $2,000 on an agency, together $15,000. MER = $60,000 / $15,000 = 4.',
      ],
      [
        'Now look at the ad platforms. Google Ads reports $36,000 in sales, a ROAS of 4.5. Meta reports $30,000, a ROAS of 6. Together they claim $66,000, more than the store sold in total, even though some orders came from email and from people who typed the address. Both platforms counted the same customers. MER is not affected, because it uses the $60,000 that really came in.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'MER example: Google Ads reports $36,000 and Meta $30,000, together $66,000, but the store sold $60,000; $60,000 divided by $15,000 of marketing is a MER of 4',
  },
  share: 'MER = total revenue / total marketing spend',
  tables: [
    {
      id: 'good-mer',
      title: 'What is a good MER?',
      intro: [
        [
          'A good MER leaves money after the goods, the marketing and the fixed costs are paid. The table takes the store above with $60,000 in sales, a 40% gross margin ($24,000) and $6,000 of fixed costs such as rent and salaries.',
        ],
      ],
      head: ['MER', 'Marketing spend', 'What is left'],
      rows: [
        ['2.5', '$24,000', '-$6,000'],
        ['3', '$20,000', '-$2,000'],
        ['3.33', '$18,000', '$0'],
        ['4', '$15,000', '+$3,000'],
        ['5', '$12,000', '+$6,000'],
      ],
      outro: [
        [
          'This store breaks even at 3.33: $60,000 / ($24,000 - $6,000). With another margin the point moves, which is why ',
          { label: 'what counts as "good" depends on margins and the business model', href: G.hubspot },
          '. A very high MER is not a goal either. It often means you spend little and live from customers you already have.',
        ],
      ],
    },
    {
      id: 'mer-vs-roas',
      title: 'What is the difference between MER and ROAS?',
      intro: [['Both divide money earned by money spent. The difference is whose money you count.']],
      head: ['What you compare', 'MER', 'ROAS'],
      rows: [
        ['Revenue', 'Everything the business sold', 'Sales credited to the ads'],
        ['Spend', 'All marketing', 'One campaign or platform'],
        ['Data comes from', 'Your shop and invoices', 'The ad platform'],
        ['Answers', 'Does marketing pay overall?', 'Which campaign pays?'],
        ['Use it for', 'The monthly budget', 'Weekly campaign decisions'],
      ],
      outro: [
        [
          'You need both. If ',
          { label: 'ROAS', href: '/glossary/roas' },
          ' climbs in every platform while MER stays flat, the platforms are probably taking credit for sales that would have come anyway.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does MER work next to Google Ads?',
    paragraphs: [
      [
        'Google Ads has no MER column, and it cannot have one. It sees only the money you spend in Google Ads and the conversions it can connect to its own ads. ',
        { label: 'Its attribution', href: G.dda },
        ' divides credit between your Google ads, not between Google, Meta, email and a recommendation from a friend. So you build MER outside, in a simple spreadsheet.',
      ],
      [
        'The dates do not match by default either. Google Ads books a conversion ',
        { label: 'to the day of the click', href: G.metrics },
        ', while your shop books the order on the day it was paid. In a single day the two can be far apart. Over a month the gap shrinks, so compare MER and ROAS by month, or by week if you sell a lot, never by day.',
      ],
      [
        'The most useful trick is to look at the change, not the level. Suppose you add $3,000 of Google Ads budget next month and total sales grow from $60,000 to $66,000. Those $6,000 on $3,000 are an incremental return of 2, while the overall MER only moves from 4 to $66,000 / $18,000 = 3.67. The average still looks healthy, but the new money earned far less than the old money. Season and promotions also change sales, so treat this as a hint and not as proof.',
      ],
    ],
    bullets: [
      ['You choose a period, usually a calendar month.'],
      ['You take total revenue from your shop or accounting, by the same rule every time.'],
      ['You add up all marketing costs: every ad platform, agency, creators, tools.'],
      ['You divide revenue by spend and write the number next to the previous months.'],
      ['When MER moves, you open ROAS and orders per channel to find out why.'],
    ],
  },
  mistakes: [
    {
      title: 'Using platform revenue instead of real revenue',
      body: [
        'Adding the conversion value of Google Ads and Meta gives a number that can be higher than your actual sales, as in the example. That is a sum of claims, not MER. Take revenue from the shop.',
      ],
    },
    {
      title: 'Judging a campaign by MER',
      body: [
        'MER ',
        { label: 'cannot show which campaign or channel works', href: G.hubspot },
        '. If you pause a campaign because MER fell, you may cut the one that sells. Use MER to notice a problem and ROAS or ',
        { label: 'an incrementality test', href: '/blog/incrementality-testing-google-ads' },
        ' to locate it.',
      ],
    },
    {
      title: 'Comparing yourself with a benchmark from the internet',
      body: [
        'One company counts only ad spend, another adds salaries. One sells with a 70% margin, another with 20%. Their numbers cannot be compared with yours. Compare your store with itself last month and last year.',
      ],
    },
    {
      title: 'Forgetting returning customers',
      body: [
        'If half of your sales come from people who already know you, MER looks great even when ads bring few new buyers. Keep a second line with revenue from first orders only.',
      ],
    },
  ],
  steps: [
    {
      title: 'Write down your rules',
      body: ['One line for revenue (with or without refunds, shipping and tax) and one for spend (media only, or with fees and tools). Everyone in the team uses the same two lines.'],
    },
    {
      title: 'Fill in the last 12 months',
      body: ['Three columns are enough: month, revenue, marketing spend. The fourth is the division. A year of data shows your season, so you will not take a normal January for a crisis.'],
    },
    {
      title: 'Calculate your break-even MER',
      body: [
        'Divide monthly revenue by gross profit minus fixed costs, as in the table above. For the ads alone, without fixed costs, our ',
        { label: 'break-even ROAS calculator', href: '/tools/roas-calculator' },
        ' does the math from your margin.',
      ],
    },
    {
      title: 'Put Google Ads next to it',
      body: [
        'Add "Conv. value / cost" for the same month, and wait before you read it: late conversions still arrive. The ',
        { label: 'conversion delay report', href: G.delay },
        ' shows how long this takes in your account. When ROAS and MER move in different directions, check tracking first and budgets second.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'No Google Ads check can calculate MER, because it needs your total sales and all marketing costs. The free conversion check covers the Google side of the comparison: whether purchases are recorded, counted once and carry real order values.',
  },
  faq: [
    {
      q: 'What does MER stand for in marketing?',
      a: 'MER stands for marketing efficiency ratio: total revenue divided by total marketing spend. Many people also call it blended ROAS.',
    },
    {
      q: 'Is MER better than ROAS?',
      a: 'Neither is better, they answer different questions. MER shows if marketing pays as a whole, ROAS helps you choose between campaigns.',
    },
    {
      q: 'Can I see MER in Google Ads?',
      a: 'No. Google Ads knows only its own cost and the conversions it can tie to its ads, so you calculate MER from your shop revenue and all marketing invoices.',
    },
    {
      q: 'How often should I check MER?',
      a: 'Once a month is enough for most stores. Daily numbers jump, because spend and sales do not fall on the same day.',
    },
  ],
  bottomLine:
    'MER is the honest total: all revenue divided by all marketing spend. Calculate your own break-even point, watch the trend month by month, and use ROAS to decide what to change when the trend turns.',
  related: ['roas', 'target-roas', 'attribution-modeling', 'conversion-tracking'],
  sources: [
    { label: 'Shopify: Marketing efficiency ratio (MER), formula and MER vs. ROAS', href: G.shopify },
    { label: 'HubSpot: Marketing efficiency ratio', href: G.hubspot },
    { label: 'AdExchanger: The marketing efficiency ratio metric', href: G.adx },
    { label: 'Google Ads Help: About data-driven attribution', href: G.dda },
    { label: 'Google Ads Help: Understanding your conversion tracking data', href: G.metrics },
    { label: 'Google Ads Help: Conversion delay report', href: G.delay },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

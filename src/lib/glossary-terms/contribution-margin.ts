import type { GlossaryTerm } from '../glossary-types';

// A finance term: the definition comes from Harvard Business Review and Shopify, what Google Ads can do
// with costs comes from Google Help. Checked on 2026-12-25, partly as search excerpts.
const G = {
  hbr: 'https://hbr.org/2017/10/contribution-margin-what-it-is-how-to-calculate-it-and-why-you-need-it',
  shopify: 'https://www.shopify.com/blog/contribution-margin-vs-gross-margin',
  cart: 'https://support.google.com/google-ads/answer/9028254',
  cogs: 'https://support.google.com/merchants/answer/9017895',
};

const term: GlossaryTerm = {
  slug: 'contribution-margin',
  term: 'Contribution margin',
  heading: 'What is contribution margin?',
  inline: 'contribution margin',
  aliases: ['contribution margin', 'Contribution margin'],
  short: 'What stays from a sale after all costs of that sale: the money you can spend on ads',
  seoTitle: 'What Is Contribution Margin? Formula and Examples',
  description:
    'Contribution margin is the price minus all costs that come with one more sale. See the formula, how it differs from gross margin, and what it means for ads.',
  definition:
    'Contribution margin is what stays from a sale after you subtract every cost that comes with it: goods, shipping, packaging and payment fee. An $80 order with $44 of such costs leaves $36, or 45%. For ads this is the key number, because it is the most you can spend to win the order.',
  takeaways: [
    'Contribution margin = price - variable costs. As a percent, divide by the price.',
    'It is lower than gross margin, because it also takes off shipping, packaging and payment fees.',
    'It sets the limit for ads: the most an order may cost, and your break-even ROAS.',
  ],
  simple:
    'You sell a cake for $20. Flour, eggs and the box cost $11. The $9 that stays helps to pay for the oven and your rent. Each cake "contributes" $9. If you spend more than $9 to find one buyer, it is better not to bake.',
  rule: {
    title: 'How do you calculate contribution margin?',
    paragraphs: [
      [
        'Take the price and subtract the ',
        { label: 'variable costs, the ones that come with each extra unit', href: G.hbr },
        '. For a percent, divide the result by the price.',
      ],
      ['The test for each cost: would I pay it if this order did not happen? If no, it is variable and belongs here. Rent, salaries and software stay out.'],
    ],
    example: [
      [
        'Example (made-up numbers): an order of $80 without tax. The goods cost $32, shipping $7, packaging $2 and the payment fee $3, together $44. The contribution margin is $80 - $44 = $36, or $36 / $80 = 45%.',
      ],
      [
        'So an order may cost at most $36 of ads. The ',
        { label: 'break-even ROAS', href: '/glossary/break-even-roas' },
        ' is 1 / 0.45 = 2.22. If the ads cost $20 per order, $16 stays to pay rent, salaries and profit.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Contribution margin example: an $80 order minus $32 goods, $7 shipping, $2 packaging and $3 fee leaves $36, 45%. After $20 of ads $16 is left',
  },
  share: 'Contribution margin = price - variable costs',
  tables: [
    {
      id: 'contribution-margin-vs-gross-margin',
      title: 'Contribution margin vs gross margin',
      intro: [
        [
          'Gross margin takes off ',
          { label: 'only the costs of making the product', href: G.shopify },
          '. Many shops use it for ads by mistake. Here is the same $80 order in three steps.',
        ],
      ],
      head: ['Margin', 'You subtract', 'What stays'],
      rows: [
        ['Gross margin', 'Goods', '$48 (60%)'],
        ['Contribution margin', '+ shipping, box, fee', '$36 (45%)'],
        ['After ads', '+ $20 of ads', '$16 (20%)'],
      ],
      outro: [['With 60% you would think that break-even ROAS is 1.67. The true line is 2.22. A campaign with a ROAS of 2 would look good and lose $4 on each order: $36 - $40.']],
    },
    {
      id: 'what-changes-contribution-margin',
      title: 'What changes your contribution margin?',
      intro: [['Same order, one change at a time. The starting point is $36, or 45%.']],
      head: ['Change', 'What stays', 'Percent'],
      rows: [
        ['10% discount', '$28 of $72', '38.9%'],
        ['Shipping costs $3 more', '$33 of $80', '41.3%'],
        ['2 items in one box', '$81 of $160', '50.6%'],
        ['Supplier is $4 cheaper', '$40 of $80', '50.0%'],
      ],
      outro: [['Two items in one box: goods $64, shipping $7, packaging $2 and a fee of $6 make $79. Shipping and box are paid once, so a bigger basket gives you more money for ads. In the discount row the fee stays at $3 to keep it simple.']],
    },
  ],
  how: {
    title: 'What does contribution margin mean for Google Ads?',
    paragraphs: [
      [
        'Google Ads does not know it. It sees the order value you send and the cost of clicks. The nearest thing it can show is gross profit: if you send ',
        { label: 'cart data and the cost of goods', href: G.cart },
        ', reports subtract the goods from sales. Shipping, packaging and fees are not in there.',
      ],
      [
        'You can bring your margin into the account in three ways, from easy to hard. Set ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ' by margin. Split products with ',
        { label: 'custom labels', href: '/glossary/custom-labels' },
        ' into high and low margin. Or send the margin of each order as the value and work with ',
        { label: 'POAS', href: '/glossary/poas' },
        '.',
      ],
      [
        'Google says the cost of goods in the feed is for reports and ',
        { label: 'may be a rough estimate', href: G.cogs },
        '. For your own limit be more exact: an error of 5 points in margin moves break-even ROAS from 2.22 to 2.50.',
      ],
    ],
    bullets: [
      ['You list all costs that come with one order.'],
      ['You subtract them from the price without tax.'],
      ['The rest is the most you may pay for this order.'],
      ['You divide 1 by the percent and get break-even ROAS.'],
      ['You set the target above this line to have something left.'],
    ],
  },
  mistakes: [
    { title: 'Using the price with tax', body: ['VAT is not your money. An order of $96 with 20% VAT is $80 for you. Start with $80, or every number after it is too good.'] },
    { title: 'Forgetting free shipping', body: ['"Free" means that you pay it. On a small order it can take half of the margin. Look at the smallest orders separately.'] },
    { title: 'Putting rent into it', body: ['Rent does not grow with one more order. If you add it, you will stop campaigns that in fact help to pay the rent.'] },
    { title: 'One number for all products', body: ['A shop with 45% on average can have products at 10% and at 70%. The average hides those that lose money with every ad.'] },
  ],
  steps: [
    { title: 'Take your five best sellers', body: ['Write down the price without tax, goods, shipping, packaging and payment fee for each.'] },
    { title: 'Calculate money and percent', body: ['Dollars tell you how much an order may cost. The percent gives you break-even ROAS.'] },
    { title: 'Compare with Google Ads', body: ['Put the limit next to "Cost / conv." from last month. Where cost is higher than the margin, you lose money on the first order.'] },
    {
      title: 'Group and set targets',
      body: ['Make two or three margin groups and give each its own target. To check a target, use the ', { label: 'ROAS calculator', href: '/tools/roas-calculator' }, '.'],
    },
  ],
  faq: [
    { q: 'What is the contribution margin formula?', a: 'Contribution margin = price - variable costs. In percent: contribution margin / price x 100%.' },
    { q: 'Is contribution margin the same as profit?', a: 'No. Rent, salaries and other fixed costs still have to be paid from it. What stays after that is profit.' },
    { q: 'Do ads belong in contribution margin?', a: 'It depends on the report. To find out how much you can spend on ads, leave them out. Some companies also look at the margin after marketing.' },
    { q: 'What is a good contribution margin?', a: 'One that pays for ads and fixed costs. If an order costs $20 of ads and you want $10 to stay, you need at least $30 per order.' },
  ],
  bottomLine:
    'Contribution margin is the money an order really brings, and so the highest price you can pay to win it. Calculate it without tax, count every cost of the order, and set your ROAS targets by it.',
  related: ['break-even-roas', 'poas', 'customer-lifetime-value', 'target-roas', 'custom-labels'],
  sources: [
    { label: 'Google Ads Help: About conversions with cart data', href: G.cart },
    { label: 'Merchant Center Help: Cost of goods', href: G.cogs },
    { label: 'Harvard Business Review: Contribution margin', href: G.hbr },
    { label: 'Shopify: Contribution margin vs gross margin', href: G.shopify },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Break-even ROAS is not a Google metric: the formula comes from Shopify, what Google Ads counts comes
// from Google Ads Help. Checked on 2026-12-25.
const G = {
  shopify: 'https://www.shopify.com/blog/break-even-roas-calculator',
  metrics: 'https://support.google.com/google-ads/answer/6270625',
  troas: 'https://support.google.com/google-ads/answer/6268637',
  changes: 'https://support.google.com/google-ads/answer/17061251',
};

const term: GlossaryTerm = {
  slug: 'break-even-roas',
  term: 'Break-even ROAS',
  heading: 'What is break-even ROAS?',
  inline: 'break-even ROAS',
  aliases: ['break-even ROAS', 'Break-even ROAS', 'breakeven ROAS', 'Breakeven ROAS'],
  short: 'The ROAS at which ads neither earn nor lose money: 1 divided by your margin',
  seoTitle: 'What Is Break-Even ROAS? Formula and Examples',
  description:
    'Break-even ROAS is 1 divided by your margin. See the formula, a $100 order worked out line by line, and how tax, returns and discounts move the number.',
  definition:
    'Break-even ROAS is the return on ad spend at which an order pays for the product, the delivery and the ad, and nothing is left. The formula is 1 divided by your margin: if you keep 40% of each sale before ads, break-even ROAS is 1 / 0.40 = 2.5, or 250%.',
  takeaways: [
    'Break-even ROAS = 1 / margin. The margin must include all costs of an order, not only the price you paid for the goods.',
    'Above the line an order brings profit, below it each sale costs you money, even if the ROAS looks nice.',
    'Break-even is a floor, not a goal. A campaign that runs exactly at break-even pays Google and your suppliers, but not you.',
  ],
  simple:
    'Imagine you sell lemonade for $1 and the lemons, sugar and cup cost 60 cents. You have 40 cents to spend on telling people about it. If you spend 40 cents per cup sold, you worked for free. If you spend 50, you paid people to drink your lemonade.',
  rule: {
    title: 'How do you calculate break-even ROAS?',
    paragraphs: [
      [
        'First find your margin: take the price, subtract every cost that comes with the order, and divide by the price. Then ',
        { label: 'divide 1 by that margin', href: G.shopify },
        '. For Google Ads, multiply by 100, because the interface shows a target as a percent.',
      ],
      [
        'The common error is a margin that contains only the purchase price. Shopify lists what belongs in it: ',
        { label: 'goods, shipping and packaging, payment fees, and picking and packing', href: G.shopify },
        '. Rent and salaries stay out, because they do not grow with each order.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): an order of $100. The goods cost $45, shipping $8, packaging $4 and the payment fee $3, together $60. You keep $40, so the margin is 40% and break-even ROAS is 1 / 0.40 = 2.5. In money: you can pay up to $40 for the ads that bring this order.',
      ],
      [
        'Now take only the goods. The margin looks like 55% and break-even like 1 / 0.55 = 1.82. A campaign with a ROAS of 2 seems profitable. In fact it spends $50 on ads for a $100 order, and $40 - $50 = -$10. You lose $10 on each sale and the report is still green.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Break-even ROAS example: a $100 order minus $45 goods, $8 shipping, $4 packaging and $3 fee leaves $40, so break-even ROAS is $100 / $40 = 2.5',
  },
  share: 'Break-even ROAS = 1 / margin',
  tables: [
    {
      id: 'break-even-roas-by-margin',
      title: 'What is break-even ROAS for my margin?',
      intro: [['Find your real margin per order. The last column shows how much ads may cost on a $100 order.']],
      head: ['Margin', 'Break-even ROAS', 'Max ads per $100'],
      rows: [
        ['20%', '5.00 (500%)', '$20'],
        ['30%', '3.33 (333%)', '$30'],
        ['40%', '2.50 (250%)', '$40'],
        ['50%', '2.00 (200%)', '$50'],
        ['60%', '1.67 (167%)', '$60'],
      ],
      outro: [
        [
          'For your own numbers use our free ',
          { label: 'break-even ROAS calculator', href: '/tools/roas-calculator' },
          '. It also gives a target with profit in it and the highest cost per order you can afford.',
        ],
      ],
    },
    {
      id: 'what-moves-break-even',
      title: 'What moves break-even ROAS?',
      intro: [['Same $100 order as above, one change at a time. The starting point is 2.5.']],
      head: ['What changes', 'What you keep', 'New break-even'],
      rows: [
        ['Shipping costs $5 more', '$35', '2.86'],
        ['10% discount for the buyer', '$30 of $90', '3.00'],
        ['1 of 10 orders is returned', '$34.50', '2.90'],
        ['The $100 includes 20% VAT', '$23.33', '4.29'],
      ],
      outro: [
        [
          'How the last two work. With returns you refund $100 in one order of ten and get the goods back, but not the $15 for shipping, packaging and fee: $90 - $40.50 - $15 = $34.50. With VAT you pass on $16.67 to the state, so $83.33 - $60 = $23.33. If Google Ads receives the full $100 as the value, you compare with $100 / $23.33 = 4.29. If you sell with VAT, check this line first.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do you use break-even ROAS in Google Ads?',
    paragraphs: [
      [
        'Google Ads has no break-even column, because it does not know your costs. It shows "Conv. value / cost", which is ',
        { label: 'the value of your conversions divided by what the ads cost', href: G.metrics },
        '. You bring the other half: the line that this number must stay above.',
      ],
      [
        'If you bid with ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ', break-even is the lowest target that makes sense, not the target itself. Google\'s bidding aims for ',
        { label: 'the average you enter', href: G.troas },
        ', so a target of 250% with break-even at 250% means a lot of work for zero. To keep 10% of sales, calculate 1 / (margin - 10%). With a 40% margin that is 1 / 0.30 = 3.33.',
      ],
      [
        'This matters more since August 17, 2026. Campaigns that are limited by budget now ',
        { label: 'deliver closer to the target you typed', href: G.changes },
        '. In the past a low target could stay harmless because the campaign beat it. Now a target below break-even is more likely to be reached.',
      ],
    ],
    bullets: [
      ['You calculate what is left from an order before ads.'],
      ['You divide the order value, as Google Ads sees it, by that amount.'],
      ['You write the result next to each campaign or product group.'],
      ['You compare it with "Conv. value / cost" for a full month.'],
      ['Below the line you fix or stop, above it you look at profit and volume.'],
    ],
  },
  mistakes: [
    {
      title: 'One break-even for the whole shop',
      body: ['A cable with a 60% margin and a laptop with 10% have break-even points of 1.67 and 10. One average number lets the laptop lose money while the cable pays for it. Calculate per margin group.'],
    },
    {
      title: 'Mixing values with and without tax',
      body: ['If your costs are without VAT and the value in Google Ads is with VAT, the comparison is wrong from the start. Send the value without tax, or raise the line as in the table.'],
    },
    {
      title: 'Judging the last few days',
      body: [
        'Some orders come days after the click and are added back to that day, so fresh days look worse than they are. Leave out your usual ',
        { label: 'conversion delay', href: '/glossary/conversion-tracking' },
        ' before you compare.',
      ],
    },
    {
      title: 'Stopping every campaign below the line',
      body: [
        'If customers come back often, a first order at a small loss can be a good deal. That is a decision with a number behind it: how much a new customer buys in a year. Without that number, treat the line as a real floor.',
      ],
    },
  ],
  steps: [
    {
      title: 'Take ten real orders',
      body: ['Write down price without tax, goods, shipping, packaging and payment fee for each. Ten orders show more truth than an estimate of "about 40%".'],
    },
    {
      title: 'Calculate the margin and divide',
      body: ['Add up what is left, divide by the total price, then divide 1 by the result. Do it separately for product groups with clearly different margins.'],
    },
    {
      title: 'Check what value Google Ads receives',
      body: ['Compare one order in your shop with the value in Google Ads: with or without tax, with or without shipping. Your line must use the same basis.'],
    },
    {
      title: 'Compare and act',
      body: [
        'Put the line next to last month\'s ',
        { label: 'ROAS', href: '/glossary/roas' },
        ' per campaign. If you are above it and want more sales, read ',
        { label: 'how to scale Google Ads without losing ROAS', href: '/blog/how-to-scale-google-ads-without-losing-roas' },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'What is the break-even ROAS formula?',
      a: 'Break-even ROAS = 1 / margin, where the margin is what you keep from a sale before ads. A 40% margin gives 2.5, or 250%.',
    },
    {
      q: 'Is a ROAS of 2 profitable?',
      a: 'Only if your margin is above 50%. At 50% you break even, and with a 40% margin you lose $10 on every $100 order.',
    },
    {
      q: 'Should I set my Target ROAS to break-even?',
      a: 'No. That aims for zero profit. Use 1 / (margin - the profit share you want to keep).',
    },
    {
      q: 'Do fixed costs belong in break-even ROAS?',
      a: 'Usually not. Rent and salaries do not change with one more order. They must be paid from the profit above the line, so your target has to be higher than break-even.',
    },
  ],
  bottomLine:
    'Break-even ROAS turns your margin into a line you can check in Google Ads: 1 divided by what you keep before ads. Count all costs of an order, use the same tax basis as your conversion values, and set your target above the line, not on it.',
  related: ['roas', 'target-roas', 'mer', 'value-based-bidding'],
  sources: [
    { label: 'Google Ads Help: Understand your conversion tracking data', href: G.metrics },
    { label: 'Google Ads Help: About Target ROAS bidding', href: G.troas },
    { label: 'Google Ads Help: Changes to target based bid strategies', href: G.changes },
    { label: 'Shopify: Break-even ROAS calculator, formula and what counts as a cost', href: G.shopify },
    { label: 'Kampaio: Break-even and Target ROAS calculator', href: 'https://www.kampaio.com/tools/roas-calculator' },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

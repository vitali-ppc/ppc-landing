import type { GlossaryTerm } from '../glossary-types';

// POAS is not a Google metric. What Google Ads can report and bid on comes from Google Ads Help, checked
// on 2026-12-25: bid strategy pages read in full, cart data pages as search excerpts (Help was blocked).
const G = {
  cart: 'https://support.google.com/google-ads/answer/9028254',
  cartMetrics: 'https://support.google.com/google-ads/answer/16564103',
  cogs: 'https://support.google.com/merchants/answer/9017895',
  value: 'https://support.google.com/google-ads/answer/10969287',
  troas: 'https://support.google.com/google-ads/answer/6268637',
  stape: 'https://stape.io/blog/roas-vs-poas',
};

const term: GlossaryTerm = {
  slug: 'poas',
  term: 'POAS',
  full: 'Profit on ad spend',
  aliases: ['POAS', 'profit on ad spend', 'Profit on ad spend'],
  short: 'Profit before ads divided by ad cost: above 1 the ads earn money, below 1 they lose it',
  seoTitle: 'What Is POAS (Profit on Ad Spend)? Formula, Examples',
  description:
    'POAS is profit divided by ad cost. See the formula, why a ROAS of 5 can earn nothing while a ROAS of 4 doubles your money, and how to use it in Google Ads.',
  definition:
    'POAS (profit on ad spend) shows how much profit you get for each dollar of ads. The formula is profit before ads divided by ad cost: $2,000 of profit from $1,000 of ads is a POAS of 2. At 1 you break even, below 1 the ads cost more than the orders bring.',
  takeaways: [
    'POAS = profit before ads / ad cost. ROAS uses sales instead of profit.',
    'The break-even point of POAS is always 1. For ROAS it is different for every margin.',
    'Google Ads has no POAS column. You can still bid on profit if you send profit as the conversion value.',
  ],
  simple:
    'Two friends sell at a market. One tells you how much money went through his hands, the other how much stayed in his pocket. ROAS is the first friend, POAS is the second. Only the second one can tell you if the day was worth it.',
  rule: {
    title: 'How do you calculate POAS?',
    paragraphs: [
      [
        'Take the sales from ads, subtract the costs that come with each order, and divide the rest by what the ads cost. The ad cost is not subtracted first, it is what you divide by.',
      ],
      [
        'Not everybody subtracts the same costs. Some take only the price of the goods, others ',
        { label: 'also delivery and other costs of each order', href: G.stape },
        '. The second way is more honest. Choose one and keep it for all campaigns.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): two campaigns cost $1,000 each. Campaign A sells phones for $5,000 with a margin of 20%, so $1,000 stays before ads. Campaign B sells phone cases for $4,000 with a margin of 50%, so $2,000 stays.',
      ],
      [
        'ROAS says A wins, 5 against 4. POAS says A = $1,000 / $1,000 = 1 and B = $2,000 / $1,000 = 2. After paying for the ads, A leaves nothing and B leaves $1,000. If you move budget to the higher ROAS, you move it to the campaign that earns zero.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'POAS example, $1,000 of ads each: phones have ROAS 5, $1,000 profit and POAS 1, so $0 is left. Cases have ROAS 4, $2,000 profit and POAS 2, so $1,000 is left',
  },
  share: 'POAS = profit before ads / ad cost',
  tables: [
    {
      id: 'good-poas',
      title: 'What is a good POAS?',
      intro: [['Anything above 1 brings money before rent and salaries. The last column is for $100 of ads.']],
      head: ['POAS', 'What it means', 'Left after ads'],
      rows: [
        ['0.8', 'You pay extra for each sale', '-$20'],
        ['1.0', 'Break-even', '$0'],
        ['1.5', 'Ads earn money', '$50'],
        ['2.0', 'Each $1 brings $2 of profit', '$100'],
        ['3.0', 'Strong, maybe room to grow', '$200'],
      ],
      outro: [['A very high POAS is not always the goal. A campaign with POAS 1.5 on $10,000 leaves $5,000. One with POAS 3 on $1,000 leaves $2,000.']],
    },
    {
      id: 'poas-vs-roas',
      title: 'POAS vs ROAS',
      intro: [['Same ad cost, different number on top.']],
      head: ['Point', 'POAS', 'ROAS'],
      rows: [
        ['Formula', 'Profit / ad cost', 'Sales / ad cost'],
        ['Break-even', 'Always 1', '1 / margin'],
        ['You need', 'Costs per product', 'Only order values'],
        ['Best for', 'Mixed margins', 'Similar margins'],
      ],
      outro: [
        [
          'With one margin for everything the two say the same: POAS = ',
          { label: 'ROAS', href: '/glossary/roas' },
          ' x margin. ROAS 5 with a 20% margin is POAS 1.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do you use POAS in Google Ads?',
    paragraphs: [
      [
        'There are two ways. The first is to look. If you send ',
        { label: 'conversions with cart data', href: G.cart },
        ' and the cost of each product, Google Ads shows gross profit in reports. You divide it by cost yourself. Only products with a ',
        { label: 'cost of goods', href: G.cogs },
        ' in Merchant Center are counted, so missing costs ',
        { label: 'make the number wrong', href: G.cartMetrics },
        '.',
      ],
      [
        'The second is to bid. Google lists ',
        { label: 'revenue, profit and lifetime value', href: G.value },
        ' as possible conversion values. If you send the profit of each order instead of the price, "Conv. value / cost" becomes POAS. ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ' then works as a target for profit: 150% means $1.50 of profit per $1 of ads.',
      ],
      [
        'The price of the second way: Google\'s bidding needs time to learn from the new values, and your old ROAS reports no longer compare. ',
        { label: 'Target ROAS bids on the values you report', href: G.troas },
        ', so a target of 400% that was right for sales is far too high for profit. Change the values and the target together.',
      ],
    ],
    bullets: [
      ['You know the costs of each order: goods, delivery, payment.'],
      ['Your shop calculates the profit when an order comes in.'],
      ['It sends this profit to Google Ads as the conversion value.'],
      ['Google Ads divides the value by the cost: this is your POAS.'],
      ['Bidding looks for orders with more profit, not only bigger ones.'],
    ],
  },
  mistakes: [
    { title: 'Subtracting the ads twice', body: ['Profit in POAS is before ads. If you already took the ad cost off, break-even is 0, not 1, and all targets are wrong.'] },
    { title: 'Counting only the goods', body: ['An order of $40 with $20 of goods looks like 50% margin. With $6 for delivery and $2 for the payment it is 30%. POAS falls from 2 to 1.2 at an ad cost of $10.'] },
    { title: 'Changing the value without the target', body: ['When values drop from sales to profit, the old ROAS target is far too high. Google warns that a target that is too high may limit the traffic your ads get.'] },
    { title: 'Forgetting returns', body: ['In clothes and shoes many orders come back. Take the usual return rate off the profit, or POAS is too nice.'] },
  ],
  steps: [
    { title: 'Calculate it by hand first', body: ['Take last month: sales from ads x margin, divided by ad cost, for each campaign. This takes ten minutes and shows if you have the problem at all.'] },
    {
      title: 'Split by margin',
      body: ['If campaigns mix products with 15% and 50% margin, add ', { label: 'custom labels', href: '/glossary/custom-labels' }, ' for margin. For many shops this is enough.'],
    },
    { title: 'Add costs to the feed', body: ['Send the cost of goods in Merchant Center and turn on cart data to see gross profit in Google Ads.'] },
    {
      title: 'Only then bid on profit',
      body: ['Google recommends reporting the new values for 4 weeks or 1-2 conversion cycles, whichever is longer, before you set a Target ROAS on them.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check does not calculate POAS. It checks what POAS needs first: whether purchases record, whether they send real values and which actions are primary.',
  },
  faq: [
    { q: 'What is the POAS formula?', a: 'POAS = profit before ads / ad cost. $2,000 of profit from $1,000 of ads is 2, or 200%.' },
    { q: 'Is there a POAS column in Google Ads?', a: 'No. You calculate it from gross profit, or you send profit as the conversion value and read "Conv. value / cost".' },
    { q: 'How do I turn ROAS into POAS?', a: 'Multiply it by your margin before ads. A ROAS of 4 with a 50% margin is a POAS of 2.' },
    { q: 'Does a small shop need POAS bidding?', a: 'Usually not at first. If your margins are similar, a correct ROAS target does the same job with less work.' },
  ],
  bottomLine:
    'POAS shows what ads leave in your pocket, not what goes through your hands. Calculate it by hand for each campaign first, and move to profit bidding only when your margins differ a lot and your costs are correct.',
  related: ['roas', 'break-even-roas', 'contribution-margin', 'value-based-bidding', 'target-roas'],
  sources: [
    { label: 'Google Ads Help: About conversions with cart data', href: G.cart },
    { label: 'Google Ads Help: Metrics available with cart data', href: G.cartMetrics },
    { label: 'Merchant Center Help: Cost of goods', href: G.cogs },
    { label: 'Google Ads Help: Bid strategies to help you meet your goals', href: G.value },
    { label: 'Google Ads Help: About Target ROAS bidding', href: G.troas },
    { label: 'Stape: ROAS vs POAS', href: G.stape },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

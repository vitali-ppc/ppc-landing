import type { GlossaryTerm } from '../glossary-types';

// The formula and ratio come from Shopify and HubSpot, the new customer settings from Google Ads Help.
// Checked on 2026-12-25 as search excerpts (Help was blocked): read in full when it opens.
const G = {
  shopify: 'https://www.shopify.com/blog/customer-lifetime-value',
  ratio: 'https://www.shopify.com/blog/what-is-a-good-ltv-to-cac-ratio',
  lifecycle: 'https://support.google.com/google-ads/answer/15597581',
  nca: 'https://support.google.com/google-ads/answer/12077475',
  value: 'https://support.google.com/google-ads/answer/10969287',
  match: 'https://support.google.com/google-ads/answer/14007601',
};

const term: GlossaryTerm = {
  slug: 'customer-lifetime-value',
  term: 'LTV',
  full: 'Customer lifetime value',
  aliases: ['customer lifetime value', 'Customer lifetime value', 'lifetime value', 'LTV', 'CLV'],
  short: 'What one customer brings over all orders, not only the first one (also called CLV)',
  seoTitle: 'What Is LTV (Customer Lifetime Value)? Formula',
  description:
    'LTV (or CLV) is what a customer brings over all orders. See the formula, a good LTV to CAC ratio, and how to use it for new customers in Google Ads.',
  definition:
    'LTV (customer lifetime value, also CLV) is the money one customer brings you over all orders. A simple formula is order value x orders per year x years: $60 x 3 x 2 = $360. For ad decisions multiply it by your margin: with 40% you keep $144, not $360.',
  takeaways: [
    'LTV = order value x orders per year x years as a customer. Multiply by margin before you use it for ads.',
    'It tells you how much a new customer may cost, also when the first order loses money.',
    'LTV and CLV are the same thing. Use numbers from your own customers, not a hope that they will come back.',
  ],
  simple:
    'A coffee shop gives you the first cup for free. It loses a dollar today. But you come back every week for two years, and the shop earns far more than a dollar. The owner who knows this can give away the cup. The owner who only guesses may go broke.',
  rule: {
    title: 'How do you calculate customer lifetime value?',
    paragraphs: [
      [
        'Shopify uses ',
        { label: 'order value, purchase frequency and the time a customer stays', href: G.shopify },
        ', and offers a second version multiplied by margin. The first shows sales, the second what you can really spend.',
      ],
      ['Keep the units the same: orders per year with years, or orders per month with months.'],
    ],
    example: [
      [
        'Example (made-up numbers): a customer of a pet food shop spends $60 per order, orders 3 times a year and stays 2 years. That is $60 x 3 x 2 = $360 of sales. With a margin of 40% the shop keeps $144.',
      ],
      [
        'A new customer costs $50 in ads. The first order leaves $60 x 40% = $24, so the shop is $26 behind. If you look only at the first order, you stop the campaign. Over two years the same customer leaves $144 - $50 = $94.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'LTV example: a new customer costs $50. The first order leaves $24, so minus $26. Six orders leave $144, so plus $94 after two years',
  },
  share: 'LTV = order value x orders per year x years',
  tables: [
    {
      id: 'good-ltv-cac-ratio',
      title: 'What is a good LTV to CAC ratio?',
      intro: [
        [
          'CAC is what a new customer costs you. Shopify puts a good ratio for online shops at ',
          { label: 'about 3:1 to 4:1', href: G.ratio },
          '. In our example it is $144 / $50 = 2.9.',
        ],
      ],
      head: ['LTV : CAC', 'What it means', 'What to do'],
      rows: [
        ['Below 1', 'Each new customer loses money', 'Stop or repair'],
        ['1 to 3', 'Little stays for fixed costs', 'Lower CAC or raise orders'],
        ['3 to 4', 'Healthy for most shops', 'Keep going'],
        ['Well above 4', 'Maybe you spend too little', 'Test more budget'],
      ],
    },
    {
      id: 'how-much-can-a-new-customer-cost',
      title: 'How much can a new customer cost?',
      intro: [['Same shop: $60 per order and a 40% margin. Only the number of orders changes. At the last column you break even.']],
      head: ['Orders per customer', 'Sales', 'Max cost'],
      rows: [
        ['1', '$60', '$24'],
        ['2', '$120', '$48'],
        ['4', '$240', '$96'],
        ['6', '$360', '$144'],
      ],
      outro: [['The full amount comes back only after the last order. If you need the money sooner, count only the orders of the first 6 or 12 months.']],
    },
  ],
  how: {
    title: 'How do you use LTV in Google Ads?',
    paragraphs: [
      [
        'Google Ads does not calculate LTV for you. It has a goal for new customers. In the mode Google recommends for most advertisers, it ',
        { label: 'adds an extra value to the first purchase of a new customer', href: G.nca },
        ', so bidding pays more for them. The other mode bids only for new customers.',
      ],
      [
        'How big should this extra value be? Google says: ',
        { label: 'together with the first purchase it should come close to what a typical new customer brings over time', href: G.lifecycle },
        '. In sales our example gives $360 - $60 = $300. Start lower if you are not sure that customers come back.',
      ],
      [
        'Be careful with reports after that. The extra value goes into conversion value, so ',
        { label: 'ROAS', href: '/glossary/roas' },
        ' looks higher than the money in your shop. The column "New customer lifetime value" shows this added part. To tell Google who is new, ',
        { label: 'give it a list of your existing customers', href: G.match },
        ', for example with ',
        { label: 'Customer Match', href: '/glossary/customer-match' },
        '.',
      ],
    ],
    bullets: [
      ['You calculate LTV from your past customers.'],
      ['You give Google a list of people who already bought.'],
      ['You set an extra value for a new customer.'],
      ['Bidding pays more for people who are not on the list.'],
      ['You check after months whether these customers came back.'],
    ],
  },
  mistakes: [
    { title: 'Using sales instead of margin', body: ['$360 of sales is not $360 to spend. With a 40% margin, a customer who costs $200 brings a loss of $56 even after six orders.'] },
    { title: 'Guessing the years', body: ['A shop that is one year old cannot know that customers stay for five. Use only the time you can see in your data.'] },
    { title: 'One LTV for everybody', body: ['People who came through a 50% sale often buy once. Calculate LTV for sale buyers separately, or you will pay too much for them.'] },
    { title: 'Using it to excuse bad campaigns', body: ['"They will come back" is a claim you can check. Look at customers from last year: how many ordered again?'] },
  ],
  steps: [
    { title: 'Export your orders', body: ['Take customers whose first order was 12 to 24 months ago. Count all their orders until today.'] },
    { title: 'Calculate three numbers', body: ['Average order value, orders per customer and margin. Multiply them. This is LTV for the time you can prove.'] },
    { title: 'Compare with your cost', body: ['Divide ad cost by the number of new customers, not by all orders. Put it next to LTV and look at the ratio table.'] },
    {
      title: 'Bring it into Google Ads',
      body: ['Turn on the new customer goal with a careful extra value. Watch the number of new customers and the real sales in your shop, not only ROAS.'],
    },
  ],
  faq: [
    { q: 'What is the difference between LTV and CLV?', a: 'None. Both mean customer lifetime value. Some companies use LTV for the average of all customers and CLV for one customer.' },
    { q: 'What is the LTV formula?', a: 'LTV = order value x orders per year x years. For ad decisions multiply the result by your margin.' },
    { q: 'Can I bid on lifetime value in Google Ads?', a: 'Yes. Google names lifetime value as one kind of conversion value. You send it yourself or use the extra value for new customers.' },
    { q: 'What is CAC?', a: 'Customer acquisition cost: what you spend on ads and sales divided by the number of new customers you won.' },
  ],
  bottomLine:
    'LTV tells you how much a new customer may cost when the first order alone does not pay for the ad. Count margin, not sales, use only the time you can prove, and check that people really come back.',
  related: ['contribution-margin', 'customer-match', 'value-based-bidding', 'break-even-roas', 'roas'],
  sources: [
    { label: 'Google Ads Help: Measure your lifecycle goals campaigns', href: G.lifecycle },
    { label: 'Google Ads Help: New customer acquisition parameter', href: G.nca },
    { label: 'Google Ads Help: Define your customer lists', href: G.match },
    { label: 'Google Ads Help: Bid strategies to help you meet your goals', href: G.value },
    { label: 'Shopify: Customer lifetime value', href: G.shopify },
    { label: 'Shopify: What is a good LTV to CAC ratio', href: G.ratio },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

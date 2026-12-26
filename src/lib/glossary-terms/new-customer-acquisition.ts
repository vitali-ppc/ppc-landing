import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  goals: 'https://support.google.com/google-ads/answer/12080169',
  setup: 'https://support.google.com/google-ads/answer/16090064',
  trouble: 'https://support.google.com/google-ads/answer/14005157',
};

const term: GlossaryTerm = {
  slug: 'new-customer-acquisition',
  term: 'New customer acquisition',
  heading: 'What is new customer acquisition in Google Ads?',
  aliases: ['new customer acquisition', 'New customer acquisition', 'NCA', 'new customer acquisition goal', 'customer acquisition goal'],
  short: 'A Google Ads goal that makes bidding pay more for first-time buyers, or only for them',
  seoTitle: 'What Is the New Customer Acquisition Goal in Google Ads?',
  description:
    'The new customer acquisition goal makes Google Ads bid more for first-time buyers. See the three modes and how the extra value changes your ROAS.',
  definition:
    'New customer acquisition is a Google Ads goal that tells Smart Bidding to favor people who have never bought from you. You either add an extra value to purchases from new customers, so bidding pays more for them, or bid only for new customers. Google finds out who is new from your customer lists, your tag and its own detection.',
  takeaways: [
    'Three modes: bid higher for new customers, bid higher for high-value new customers, or bid only for new customers.',
    'The extra value is added to the conversion value in your reports, so ROAS looks higher than your real sales.',
    'Google suggests valuing a new customer at 2x a regular customer as a starting point.',
  ],
  simple:
    'A shop that gives a bonus to the salesperson for each new customer, not only for each sale. The salesperson still sells to regulars, but tries harder with people who walk in for the first time.',
  rule: {
    title: 'How does the new customer value work?',
    paragraphs: [
      [
        'You set an amount for a new customer. It is ',
        { label: 'added to the purchase conversion value', href: G.setup },
        ' when the buyer is new. Smart Bidding then sees a first order as worth more, and bids more for people likely to be new.',
      ],
      [
        'The "Conversion value" column then shows sales plus the extra value. Google adds a "New Customer lifetime value" column so you can see how much of the value is the extra part.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): orders are $80 on average. You set $40 extra for a new customer. With Target ROAS 400%, bidding can pay up to $80 / 4 = $20 for a returning buyer and $120 / 4 = $30 for a new one.',
      ],
      [
        'Watch the report: 10 new and 10 returning orders show $2,000 of conversion value, but only $1,600 came into your bank. The other $400 is the extra value you set.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'New customer acquisition example: an $80 order is worth $80 from a returning buyer and $80 + $40 = $120 from a new one. At Target ROAS 400%, bidding can pay $20 or $30',
  },
  share: 'New customer value: first orders count for more',
  tables: [
    {
      id: 'nca-modes',
      title: 'Which customer acquisition mode should you use?',
      intro: [['Google recommends the first one for all advertisers with purchase goals.']],
      head: ['Mode', 'Bids for', 'Bidding'],
      rows: [
        ['New Customer Value', 'Everyone, more for new', 'tROAS, Max conv. value'],
        ['High Value New Customer', 'More for high-value new', 'tROAS, Max conv. value'],
        ['New Customer Only', 'New customers only', 'Also tCPA, Max conversions'],
      ],
      outro: [
        [
          'New Customer Only is ',
          { label: 'recommended only for strict acquisition budgets or non-purchase goals like leads', href: G.goals },
          '. You then need a separate campaign for existing customers.',
        ],
      ],
    },
    {
      id: 'segment-values',
      title: 'What value should each customer type get?',
      intro: [['Google\'s starting guidance, to adjust later on results.']],
      head: ['Customer', 'Suggested value', 'Goal'],
      rows: [
        ['New customer', '2x a regular customer', 'Customer acquisition'],
        ['High-value new', 'Above new customer', 'Customer acquisition'],
        ['Lapsed customer', 'Below new, above existing', 'Retention'],
        ['Loyalty member', '1.25 to 1.75x regular', 'Retention'],
      ],
      outro: [
        [
          'Google calls this guidance ',
          { label: 'directional', href: G.setup },
          ': your own numbers, like how often a new customer comes back, matter more. ',
          { label: 'Customer lifetime value', href: '/glossary/customer-lifetime-value' },
          ' helps you choose.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do you set up new customer acquisition?',
    paragraphs: [
      [
        'In Goals, Summary, open the "Customer acquisition" panel and choose Set up. Add lists of existing customers and set the value. A primary Purchase conversion from your website is ',
        { label: 'required for every mode except New Customer Only', href: G.setup },
        '. Then turn on customer acquisition in the campaign settings.',
      ],
      [
        'It works in ',
        { label: 'Search, Performance Max, Shopping and Demand Gen', href: G.goals },
        ' for New Customer Value and New Customer Only. High Value New Customer works in Search, Performance Max and Shopping.',
      ],
      [
        'Detection is not perfect. Returning customers can appear as new, for example ',
        { label: 'on a new device or browser', href: G.trouble },
        '. Google advises Customer Match lists with several match keys and the new customer parameter in your tag. Campaigns need 1 to 2 weeks to adjust after you turn the goal on.',
      ],
    ],
    bullets: [
      ['You upload a list of your existing customers.'],
      ['You set an extra value for a new customer.'],
      ['Google guesses for each auction if the person is new.'],
      ['For likely new buyers, bidding counts the order as worth more.'],
      ['Reports split conversions into new, returning and unknown.'],
    ],
  },
  mistakes: [
    { title: 'Reading ROAS with the extra value inside', body: ['Conversion value includes the bonus you set. Use your shop sales for real ROAS.'] },
    { title: 'No customer list', body: ['Without first-party lists Google must guess who is new. Upload and refresh your customer list.'] },
    { title: 'New Customer Only for a shop', body: ['It cuts returning buyers out completely. Google recommends it only for strict budgets or lead goals.'] },
    { title: 'A value pulled from the air', body: ['If a new customer buys once and never returns, a big extra value makes you overpay. Base it on real repeat orders.'] },
  ],
  steps: [
    { title: 'Know your repeat rate', body: ['From your shop: how many first-time buyers order again, and what they spend in a year.'] },
    { title: 'Upload existing customers', body: ['Add a Customer Match list with emails, phone numbers and zip codes, and keep it fresh.'] },
    { title: 'Start with New Customer Value', body: ['Set the extra value close to what repeat orders bring, or Google\'s recommended value.'] },
    {
      title: 'Compare after 2 weeks',
      body: ['Check new vs returning conversions and the real cost per new customer. Raise the value if too many buyers are returning. See ', { label: 'customer match', href: '/glossary/customer-match' }, '.'],
    },
  ],
  faq: [
    { q: 'What is the new customer acquisition goal?', a: 'A Google Ads setting that makes Smart Bidding pay more for first-time buyers, or bid only for them.' },
    { q: 'Does it change my ROAS?', a: 'Yes. The extra value is added to conversion value in reports, so ROAS looks higher than your real sales.' },
    { q: 'Which bid strategies work with it?', a: 'New Customer Value needs Target ROAS or Maximize conversion value. New Customer Only also works with Target CPA and Maximize conversions.' },
    { q: 'Why do returning customers still show up?', a: 'Google cannot always recognize them, for example on a new device. Customer lists help it tell new from existing.' },
  ],
  bottomLine:
    'New customer acquisition tells Google Ads that a first order is worth more than a repeat one. Upload your customer list, start with New Customer Value at a value based on real repeat orders, and judge it on your shop sales, not on the inflated ROAS.',
  related: ['customer-match', 'customer-lifetime-value', 'value-based-bidding', 'performance-max', 'target-roas'],
  sources: [
    { label: 'Google Ads Help: About customer lifecycle goals', href: G.goals },
    { label: 'Google Ads Help: Configure your lifecycle goals', href: G.setup },
    { label: 'Google Ads Help: Troubleshooting the new customer acquisition goal', href: G.trouble },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  measure: 'https://support.google.com/google-ads/answer/15597581',
  goals: 'https://support.google.com/google-ads/answer/12080169',
};

const term: GlossaryTerm = {
  slug: 'customer-acquisition-cost',
  term: 'Customer acquisition cost',
  full: 'CAC',
  heading: 'What is customer acquisition cost (CAC) in Google Ads?',
  aliases: ['customer acquisition cost', 'Customer acquisition cost', 'CAC', 'cost per new customer', 'cost to acquire a customer'],
  short: 'Ad spend on new customers divided by the number of new customers won',
  seoTitle: 'What Is Customer Acquisition Cost (CAC) in Google Ads?',
  description:
    'CAC is what you spend to win one new customer. See how Google Ads calculates its CAC column, a worked example, CAC vs CPA and how to lower it.',
  definition:
    'Customer acquisition cost (CAC) is what you spend to win one new customer. In Google Ads it is a column for campaigns with the customer acquisition goal: the ad spend allocated to new customers divided by the number of unique new customers the campaign acquired. Unlike CPA, it ignores repeat buyers.',
  takeaways: [
    'CAC = spend on new customers / new customers.',
    'New = no purchase in 540 days (auto-detection).',
    'Shown only with the customer acquisition goal.',
  ],
  simple:
    'CPA tells you what each sale cost. CAC tells you what each new face at the till cost.',
  rule: {
    title: 'How does Google Ads calculate CAC?',
    paragraphs: [
      [
        'Google defines the column as ',
        { label: 'the ad spend allocated to new customers divided by the total of unique new customers acquired', href: G.measure },
        ' through a campaign. It is not available for Demand Gen; there Google suggests Total Cost / New Conversions.',
      ],
      ['A customer counts as new when they have not purchased in the last 540 days (Google auto-detection), are not on your existing customer list, or are marked new by your conversion tag.'],
    ],
    example: [
      ['Made-up numbers: a campaign spends $3,000, of which $2,400 is allocated to new customers. It wins 60 unique new customers and 40 repeat orders.'],
      ['CAC = $2,400 / 60 = $40. CPA across all 100 orders = $3,000 / 100 = $30, which hides what a new customer really costs.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: $2,400 of spend allocated to 60 new customers gives a CAC of $40, while CPA over all 100 orders is only $30',
  },
  share: 'CAC = spend on new customers / new customers',
  tables: [
    {
      id: 'cac-vs-cpa',
      title: 'CAC vs CPA',
      intro: [['From the example above.']],
      head: ['Point', 'CAC', 'CPA'],
      rows: [
        ['Counts', 'Unique new customers', 'All conversions'],
        ['Example', '$40', '$30'],
        ['Use for', 'Growth of the customer base', 'Cost per action'],
      ],
      outro: [['See ', { label: 'Target CPA', href: '/glossary/target-cpa' }, '.']],
    },
    {
      id: 'cac-new',
      title: 'Who counts as a new customer',
      intro: [["From Google's lifecycle goals reporting page."]],
      head: ['Method', 'New when'],
      rows: [
        ['Google auto-detection', 'No purchase in last 540 days'],
        ['Existing customer list', 'Not on your list'],
        ['Conversion tag', 'Tag marks them new'],
      ],
    },
  ],
  how: {
    title: 'How to see and lower CAC in Google Ads',
    paragraphs: [
      [
        'Turn on a customer acquisition goal, such as ',
        { label: 'New Customer Value or New Customer Only', href: G.goals },
        ', and optimize for purchase conversions. Then add the Customer Acquisition Cost column; data is not available retroactively.',
      ],
      ['Upload a customer list or send the new-customer parameter in your tag; Google advises defining existing customers with first-party data through a customer list and website tag.'],
    ],
    bullets: [
      ['Activate customer acquisition.'],
      ['Add the CAC column.'],
      ['Upload your existing customers.'],
      ['Compare CAC with customer lifetime value.'],
    ],
  },
  mistakes: [
    { title: 'Reading CPA as CAC', body: ['Repeat buyers make CPA look cheaper.'] },
    { title: 'No customer list', body: ['Detection relies on Google alone.'] },
    { title: 'CAC without LTV', body: ['A high CAC can still pay off.'] },
  ],
  steps: [
    { title: 'Set the goal', body: ['See ', { label: 'new customer acquisition', href: '/glossary/new-customer-acquisition' }, '.'] },
    { title: 'Know what a customer is worth', body: ['See ', { label: 'customer lifetime value', href: '/glossary/customer-lifetime-value' }, '.'] },
    { title: 'Feed your lists', body: ['See ', { label: 'Customer Match', href: '/glossary/customer-match' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'What is CAC in Google Ads?', a: 'A column showing ad spend allocated to new customers divided by unique new customers acquired by the campaign.' },
    { q: 'Why don\'t I see the CAC column?', a: 'It needs an active customer acquisition goal and purchase conversions. It is not available for Demand Gen.' },
    { q: 'How is CAC different from CPA?', a: 'CPA divides cost by all conversions; CAC counts only unique new customers.' },
  ],
  bottomLine:
    'CAC shows what a new customer really costs, which CPA hides. Turn on the customer acquisition goal, feed Google your customer list, and judge CAC against customer lifetime value.',
  related: ['new-customer-acquisition', 'customer-lifetime-value', 'target-cpa', 'customer-match', 'first-party-data'],
  sources: [
    { label: 'Google Ads Help: Measure your lifecycle goals campaigns', href: G.measure },
    { label: 'Google Ads Help: About customer lifecycle goals', href: G.goals },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

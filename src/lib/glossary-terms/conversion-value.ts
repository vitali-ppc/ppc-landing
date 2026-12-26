import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  set: 'https://support.google.com/google-ads/answer/7197048',
  dynamic: 'https://support.google.com/google-ads/answer/6095947',
  best: 'https://support.google.com/google-ads/answer/14791574',
  value: 'https://support.google.com/google-ads/answer/10969287',
  troas: 'https://support.google.com/google-ads/answer/6268637',
};

const term: GlossaryTerm = {
  slug: 'conversion-value',
  term: 'Conversion value',
  heading: 'What is conversion value?',
  aliases: ['conversion value', 'Conversion value', 'conversion values', 'conv. value'],
  short: 'What one conversion is worth to your business, in money: the number behind ROAS',
  seoTitle: 'What Is Conversion Value in Google Ads? With Examples',
  description:
    'Conversion value is what each conversion is worth to you. See static vs dynamic values, how to value leads, and why a wrong value breaks ROAS and bidding.',
  definition:
    'Conversion value is the amount of money a conversion is worth to your business, recorded in Google Ads next to each conversion. For a shop it is usually the order value, for leads an estimate of what a lead brings. ROAS, "Conv. value / cost" and value-based bidding are all calculated from it.',
  takeaways: [
    'Every ROAS number in Google Ads is conversion value divided by cost. A wrong value means a wrong ROAS.',
    'A static value is the same for every conversion. A dynamic value is sent with each conversion, like the order total.',
    'A new value only counts for conversions after the change. Old conversions keep the old value.',
  ],
  simple:
    'Counting conversions is like counting customers who walked out of your shop with a bag. Conversion value is looking into the bag. Ten customers with a pack of gum are not the same day as ten customers with a new sofa.',
  rule: {
    title: 'How is conversion value set?',
    paragraphs: [
      [
        'Each conversion action has a value setting. You can ',
        { label: 'use the same value for every conversion', href: G.set },
        ', or ',
        { label: 'use different values for each conversion', href: G.dynamic },
        '. With different values, your website sends the amount with each conversion, together with the currency. You also set a default value that Google uses when the site sends none.',
      ],
      [
        'Leads have no order total, so you estimate. A simple way: how often does this kind of lead become a customer, and what is a customer worth to you. Google even shows code that ',
        { label: 'gives a lead a value from the answers in the form', href: G.dynamic },
        ', for example more for an urgent kitchen job than for a job "in the future".',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): ads cost $100 and bring 3 orders of $40, $120 and $240. If the value is a static $50 per order, Google Ads records $150 and shows ROAS 150%. With the real order totals it records $400 and shows ROAS 400%.',
      ],
      [
        'Same orders, same cost, and the report is wrong by more than 2.5 times. Worse, bidding cannot tell the $240 order from the $40 one, so it cannot look for more big orders.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Conversion value example: 3 orders of $40, $120 and $240 from $100 of ads. A static $50 value records $150 and ROAS 150%. The real values record $400 and ROAS 400%',
  },
  share: 'Conversion value = what one conversion is worth to you',
  tables: [
    {
      id: 'static-vs-dynamic',
      title: 'Static vs dynamic conversion values',
      intro: [['Which one fits depends on how different your conversions are.']],
      head: ['Point', 'Static value', 'Dynamic value'],
      rows: [
        ['What is sent', 'One fixed amount', 'The amount of each conversion'],
        ['Setup', 'In Google Ads only', 'Website or tag sends it'],
        ['Best for', 'Leads of one kind', 'Shops, different prices'],
        ['Risk', 'All orders look the same', 'Tag sends wrong amount'],
      ],
      outro: [['Many accounts use both: dynamic values for purchases, static values for leads and calls.']],
    },
    {
      id: 'which-value',
      title: 'What value should you send?',
      intro: [['Google lists revenue, profit and lifetime value as possible conversion values. The same idea in practice:']],
      head: ['Business', 'Value to send', 'Note'],
      rows: [
        ['Online shop', 'Order total', 'Or profit, see POAS'],
        ['Lead form', 'Close rate x customer value', 'Update it every few months'],
        ['Phone call', 'Same as a lead', 'Only calls that count'],
        ['Newsletter', 'Small static value', 'Never the same as a sale'],
      ],
      outro: [
        [
          'Google advises measuring ',
          { label: 'at least 2 different values across at least 2 actions, and never a value of zero', href: G.best },
          '. If a sign-up and a sale have the same value, bidding treats them as the same.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Google Ads use conversion value?',
    paragraphs: [
      [
        'In reports it fills the "Conv. value" and "Conv. value / cost" columns. Google calls the second one a way to ',
        { label: 'track your return on investment', href: G.best },
        '. It is the same number as ',
        { label: 'ROAS', href: '/glossary/roas' },
        '.',
      ],
      [
        'In bidding it is what ',
        { label: 'Maximize conversion value and Target ROAS', href: G.troas },
        ' try to get more of. With values, the campaign can pay more for a click that is likely to bring a big order. Without values it can only count conversions.',
      ],
      [
        'When you change a value, ',
        { label: 'it applies only to conversions after the change and usually works within a few hours', href: G.set },
        '. Your old reports do not change, so compare periods carefully.',
      ],
    ],
    bullets: [
      ['Someone clicks your ad and buys or sends a form.'],
      ['Your tag records the conversion and its value.'],
      ['Google Ads adds the value to "Conv. value" for that campaign.'],
      ['Reports divide value by cost: this is your ROAS.'],
      ['Value-based bidding uses these values to choose bids.'],
    ],
  },
  mistakes: [
    { title: 'A static value on a shop', body: ['If every order is "worth $50", a $500 order and a $15 order look the same. Send the real total.'] },
    { title: 'Tax and shipping inside the value', body: ['Some shops send the total the customer paid. Decide once if the value includes tax and shipping, and keep it the same everywhere.'] },
    { title: 'Leads valued like sales', body: ['A lead worth $1,000 "if it closes" is not worth $1,000. Multiply by how often leads really close.'] },
    { title: 'Changing values without changing targets', body: ['If values drop, an old Target ROAS becomes too high and the campaign spends less. Change both together.'] },
  ],
  steps: [
    { title: 'Look at your conversion actions', body: ['In Goals, open each primary action and check its value setting: same value, different values, or no value.'] },
    { title: 'Compare one week with your shop', body: ['Add up "Conv. value" for purchases and compare it with real sales from ads. A big gap means the tag sends the wrong number.'] },
    { title: 'Give leads an honest value', body: ['Take the last 3 months: customers from leads x average customer value / number of leads. Use this as the static value.'] },
    {
      title: 'Then move to value bidding',
      body: ['With correct values, try ', { label: 'value-based bidding', href: '/glossary/value-based-bidding' }, ' on one campaign first.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check looks at your conversion actions: whether purchases record, whether they send real values and which actions are primary.',
  },
  faq: [
    { q: 'What is a conversion value in Google Ads?', a: 'It is the money a conversion is worth to you, like the order total. ROAS is conversion value divided by cost.' },
    { q: 'What is the difference between conversion and conversion value?', a: 'Conversions count how many times something happened. Conversion value adds up what those conversions were worth.' },
    { q: 'Does changing the value fix old data?', a: 'No. A new value only applies to conversions after the change.' },
    { q: 'What value should a lead have?', a: 'How often leads become customers multiplied by what a customer is worth. 1 in 10 leads becoming a $2,000 customer gives $200 per lead.' },
  ],
  bottomLine:
    'Conversion value is the number every ROAS is built on. Send real order totals for sales, honest estimates for leads, and check them against your shop before you trust any ROAS or start value bidding.',
  related: ['roas', 'value-based-bidding', 'conversion-tracking', 'target-roas', 'poas'],
  sources: [
    { label: 'Google Ads Help: Set conversion values', href: G.set },
    { label: 'Google Ads Help: Track transaction-specific conversion values', href: G.dynamic },
    { label: 'Google Ads Help: Conversion values best practices', href: G.best },
    { label: 'Google Ads Help: Bid strategies to help you meet your goals', href: G.value },
    { label: 'Google Ads Help: About Target ROAS bidding', href: G.troas },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

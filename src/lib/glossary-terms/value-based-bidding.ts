import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  vbb: 'https://support.google.com/google-ads/answer/15099424',
  smart: 'https://support.google.com/google-ads/answer/7065882',
  troas: 'https://support.google.com/google-ads/answer/6268637',
  best: 'https://support.google.com/google-ads/answer/14791574',
  rules: 'https://support.google.com/google-ads/answer/10518330',
  impact: 'https://support.google.com/google-ads/answer/10520545',
};

const term: GlossaryTerm = {
  slug: 'value-based-bidding',
  term: 'Value-based bidding',
  heading: 'What is value-based bidding?',
  inline: 'value-based bidding',
  aliases: ['value-based bidding', 'Value-based bidding', 'Value-Based Bidding'],
  short: 'Bidding for the money a conversion brings instead of the number of conversions',
  seoTitle: 'What Is Value-Based Bidding in Google Ads?',
  description:
    'Value-based bidding tells Google Ads what each conversion is worth, so it bids more for better customers. Requirements, a worked example and lead values.',
  definition:
    'Value-based bidding is a way to run Google Ads where each conversion carries an amount of money, and Google bids for the highest total value instead of the highest number of conversions. It runs through two bid strategies: Maximize conversion value and Target ROAS.',
  takeaways: [
    'Google can only look for valuable customers if you send different values. One flat number for every conversion teaches it nothing.',
    'Shops send the order amount. Lead companies calculate a value for each step: close rate x average deal.',
    'Expect fewer conversions and a higher cost per conversion after the switch. Judge it by total value and ROAS.',
  ],
  simple:
    'Two fishermen go out with the same boat. The first is paid per fish and comes back with fifty small ones. The second is paid by weight, so he goes where the big fish are and comes back with thirty. The second one earned more. Value-based bidding changes how you pay the fisherman.',
  rule: {
    title: 'How does value-based bidding choose who to bid on?',
    paragraphs: [
      [
        'In every auction Google estimates how likely a conversion is and how much it would be worth. A person who will probably buy for $400 gets a higher bid than one who will probably buy for $20, even if both are equally likely to buy.',
      ],
      [
        'For this Google needs a difference to learn from. Its rule is ',
        { label: 'at least two different values', href: G.vbb },
        ' in your conversion goals, and they can be real revenue or a stand-in such as a lead score. Its best practices add that ',
        { label: 'the values should not be zero', href: G.best },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a phone shop spends $1,000 a month and sells $20 cases and $400 phones. With bidding for conversions it gets 50 orders: 45 cases and 5 phones, so 45 x $20 + 5 x $400 = $2,900. Cost per order is $20, ROAS is 2.9.',
      ],
      [
        'With bidding for value it gets 30 orders: 20 cases and 10 phones, so $400 + $4,000 = $4,400. Cost per order rises to $33.33, but ROAS is 4.4. If you look only at cost per order, the second month is a failure. If you look at money, it brought $1,500 more for the same budget.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Value-based bidding example: with the same $1,000, bidding for conversions brings 50 orders worth $2,900 and bidding for value brings 30 orders worth $4,400',
  },
  share: 'Bid for money, not for the number of orders',
  tables: [
    {
      id: 'value-vs-conversion-bidding',
      title: 'What is the difference between bidding for value and for conversions?',
      intro: [['Four ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, ' strategies, two questions: how many, or how much?']],
      head: ['What you compare', 'For conversions', 'For value'],
      rows: [
        ['Goal', 'As many as possible', 'As much money as possible'],
        ['No target', 'Maximize conversions', 'Maximize conversion value'],
        ['With a target', 'Target CPA', 'Target ROAS'],
        ['A $20 and a $400 order', 'Count the same', '20 times apart'],
        ['Fits', 'Leads of equal worth', 'Different baskets or deals'],
      ],
      outro: [
        [
          'Use Maximize conversion value when you want ',
          { label: 'the most value from a fixed budget', href: G.vbb },
          ', and Target ROAS when each dollar must return a certain amount.',
        ],
      ],
    },
    {
      id: 'lead-values',
      title: 'What value should a lead have?',
      intro: [['Multiply how often a step becomes a customer by what a customer is worth. Here an average deal is $2,000 (made-up numbers).']],
      head: ['Step', 'Becomes a customer', 'Value to send'],
      rows: [
        ['Price list download', '1 of 100', '$20'],
        ['Phone call', '5 of 100', '$100'],
        ['Demo request', '10 of 100', '$200'],
        ['Signed offer', '50 of 100', '$1,000'],
      ],
      outro: [
        [
          'The proportions matter more than the exact dollars. If a demo is really worth ten downloads, the bidding will act on that. Do not count the same person twice: if you send all four steps as main conversions, one customer adds up to $1,320.',
        ],
      ],
    },
  ],
  how: {
    title: 'What do you need for value-based bidding in Google Ads?',
    paragraphs: [
      [
        'Values first, bidding second. The purchase tag has to send the real order amount, or your sales system has to send back which leads became customers. Google recommends watching the values ',
        { label: 'for 4 weeks or 1-2 conversion cycles', href: G.troas },
        ', whichever is longer, before you set a target.',
      ],
      [
        'Then volume. For Target ROAS in Search and Shopping, Google asks for ',
        { label: 'at least 15 conversions in the last 30 days', href: G.vbb },
        '. Demand Gen needs 50 in 35 days, with 10 of them in the last 7. Below that, start with Maximize conversion value without a target or stay with conversions for now.',
      ],
      [
        'Sometimes the amount alone does not tell the story. ',
        { label: 'Conversion value rules', href: G.rules },
        ' let you raise or lower values by location, device or audience, for example more for new customers in a city where you deliver yourself. ',
        { label: 'Smart Bidding uses the adjusted values', href: G.impact },
        ' in the auction. Your real revenue does not change, so keep the rules few and remember they are there when you read reports.',
      ],
    ],
    bullets: [
      ['A conversion comes in with an amount and a currency.'],
      ['Google adds your value rules, if you have any.'],
      ['It learns which signals go together with high amounts.'],
      ['In a new auction it estimates chance and amount and sets the bid.'],
      ['The report shows the result as conversion value and ROAS.'],
    ],
  },
  mistakes: [
    {
      title: 'The same value for everything',
      body: ['If each purchase sends "1" or "50", bidding for value becomes bidding for conversions under another name. Check that the values in your report are really different.'],
    },
    {
      title: 'Panic because of cost per conversion',
      body: ['It often rises after the switch, as in the example. That is the plan. Look at total value, ROAS and profit instead.'],
    },
    {
      title: 'Sending revenue when margins differ a lot',
      body: [
        'A $400 phone with a 5% margin leaves $20, a $60 case set with 60% leaves $36. Bidding on revenue prefers the phone. Split such products by ',
        { label: 'break-even ROAS', href: '/glossary/break-even-roas' },
        ' or send profit as the value.',
      ],
    },
    {
      title: 'Invented lead values',
      body: ['"A demo feels like $500" is worse than no value. Take last quarter\'s leads and count how many became customers. Repeat it twice a year.'],
    },
  ],
  steps: [
    {
      title: 'Check the values you send today',
      body: ['Add the columns "Conv. value" and "Conv. value/cost" to the campaign table. If the value per conversion is the same everywhere, fix the tag first.'],
    },
    {
      title: 'Set or calculate the values',
      body: [
        'Shops pass the order amount without tax. For leads use the table above and send later steps back with ',
        { label: 'enhanced conversions', href: '/glossary/enhanced-conversions' },
        ' for leads.',
      ],
    },
    {
      title: 'Watch for four weeks',
      body: ['Change nothing in bidding. Compare the total value in Google Ads with your own books once a week and look for doubles.'],
    },
    {
      title: 'Switch one campaign',
      body: [
        'Start with Maximize conversion value, or with a target close to the ROAS the campaign already has. More about this strategy is in our article on ',
        { label: 'Maximize conversion value', href: '/blog/maximize-conversion-value' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check looks at the base for value-based bidding: whether purchases record, whether they send real values, which actions are primary and how they are counted. It does not calculate what a lead is worth for you.',
  },
  faq: [
    {
      q: 'Is value-based bidding a separate bid strategy?',
      a: 'No. It is the common name for bidding on conversion value, which you do with Maximize conversion value or Target ROAS.',
    },
    {
      q: 'Can I use value-based bidding for lead generation?',
      a: 'Yes. Give each step a value: the share of leads that become customers multiplied by an average deal. Google accepts such stand-in values.',
    },
    {
      q: 'How many conversions do I need?',
      a: 'For Target ROAS in Search and Shopping at least 15 in the last 30 days, with at least two different values.',
    },
    {
      q: 'Why did my cost per conversion go up?',
      a: 'Because Google now pays more for people who are likely to spend more. Compare total value and ROAS before you change anything back.',
    },
  ],
  bottomLine:
    'Value-based bidding is only as smart as the numbers you send. Make sure conversions carry real and different values, watch them for four weeks, switch one campaign, and judge the result in money and not in the number of orders.',
  related: ['target-roas', 'smart-bidding', 'bid-strategy', 'break-even-roas', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: About Smart Bidding using value-based bidding for Search and Shopping', href: G.vbb },
    { label: 'Google Ads Help: About Smart Bidding', href: G.smart },
    { label: 'Google Ads Help: About Target ROAS bidding', href: G.troas },
    { label: 'Google Ads Help: Conversion values best practices', href: G.best },
    { label: 'Google Ads Help: About conversion value rules', href: G.rules },
    { label: 'Google Ads Help: Impact of conversion value rules on Smart Bidding', href: G.impact },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

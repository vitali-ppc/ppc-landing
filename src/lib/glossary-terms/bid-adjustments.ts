import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/2732132',
  add: 'https://support.google.com/google-ads/answer/6262954',
  faq: 'https://support.google.com/google-ads/faq/10286469',
  tcpa: 'https://support.google.com/google-ads/answer/6268632',
  maxconv: 'https://support.google.com/google-ads/answer/7381968',
  smart: 'https://support.google.com/google-ads/answer/7065882',
};

const term: GlossaryTerm = {
  slug: 'bid-adjustments',
  term: 'Bid adjustments',
  heading: 'What are bid adjustments in Google Ads?',
  inline: 'bid adjustments',
  aliases: ['bid adjustments', 'Bid adjustments', 'bid adjustment', 'Bid adjustment'],
  short: 'Percentages that raise or lower your bid by device, place, time or audience',
  seoTitle: 'What Are Bid Adjustments? Formula and Smart Bidding',
  description:
    'Bid adjustments raise or lower your Google Ads bid by device, location, time or audience. The formula, an example, and which ones Smart Bidding ignores.',
  definition:
    'Bid adjustments are percentages that raise or lower your bid when an ad could show in a certain situation: on a phone, in a city, on a Saturday or to a certain audience. With a $2 bid and -30% for mobile, you bid $1.40 on phones and $2 everywhere else.',
  takeaways: [
    'They are made for manual bidding. Smart Bidding sets bids by itself and ignores almost all of them.',
    'Several adjustments are multiplied, not added. The total increase cannot go above +900%.',
    'The one setting that works almost everywhere is -100% for a device: it switches that device off.',
  ],
  simple:
    'Think of a taxi with a base fare. At night the price goes up, in the suburbs it goes down, and on a holiday it goes up again. Bid adjustments are your own list of such rules. If you use Smart Bidding, there is already a driver who sets the price for each ride and does not read your list.',
  rule: {
    title: 'How do you calculate bid adjustments?',
    paragraphs: [
      [
        'Turn each percentage into a multiplier: +20% is 1.2, -30% is 0.7. Then multiply the bid by all that apply. ',
        { label: 'Google caps the combined increase at 900%', href: G.about },
        ', so a $1 bid with +900% for a device and +900% for a place becomes $10 and not $100.',
      ],
      [
        'Two locations are the exception: they do not multiply. If you set +50% for France and +100% for Paris, a person in Paris gets ',
        { label: 'only the Paris adjustment', href: G.about },
        ', because it is more specific.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a dentist bids $2.00 by hand. Mobile has -30%, Chicago has +20%, Saturday has +25%. A person in Chicago searches on a phone on Saturday: $2.00 x 0.7 x 1.2 x 1.25 = $2.10.',
      ],
      [
        'Many people add the percentages instead: -30 + 20 + 25 = +15%, which would be $2.30. The real bid is lower. It also shows how three rules can cancel each other out: after all that work the bid is 5% away from where it started.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Bid adjustment example: a $2.00 bid times 0.7 for mobile, 1.2 for Chicago and 1.25 for Saturday gives $2.10',
  },
  share: 'Bid x device x location x time = your bid in that auction',
  tables: [
    {
      id: 'bid-adjustments-smart-bidding',
      title: 'Do bid adjustments work with Smart Bidding?',
      intro: [['Mostly no. This is what happens to the ones you have already set.']],
      head: ['Bid strategy', 'Device', 'Others'],
      rows: [
        ['Manual CPC', 'Used', 'Used'],
        ['Target CPA', 'Changes the target', 'Ignored'],
        ['Target ROAS', 'Only -100%', 'Ignored'],
        ['Maximize conversions', 'Only -100%', 'Ignored'],
        ['Maximize conversion value', 'Only -100%', 'Ignored'],
        ['Target impression share', 'Only -100%', 'Ignored'],
      ],
      outro: [
        [
          'With ',
          { label: 'Target CPA', href: '/glossary/target-cpa' },
          ' a device adjustment moves the target and not the bid: +40% for mobile on a $10 target means ',
          { label: 'a $14 target on phones', href: G.tcpa },
          '. The ad schedule itself is still respected: ads do not run in hours you left out, only the percentages for hours are ignored.',
        ],
      ],
    },
    {
      id: 'bid-adjustments-calculate',
      title: 'How do you find the right percentage?',
      intro: [
        [
          'For manual bidding use this: adjustment = CPA you want / CPA you have - 1. Here the wanted cost per conversion is $40.',
        ],
      ],
      head: ['Device', 'CPA now', 'Adjustment'],
      rows: [
        ['Computers', '$40', '0%'],
        ['Phones', '$50', '-20%'],
        ['Tablets', '$80', '-50%'],
      ],
      outro: [
        [
          'It is a starting point, because a lower bid also changes which auctions you win. Use it only when each row has enough conversions. Two orders on tablets prove nothing.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do bid adjustments work in Google Ads?',
    paragraphs: [
      [
        'The base bid sits on the keyword or ad group. Adjustments sit on top and wait for their situation. Most go ',
        { label: 'from -90% to +900%', href: G.faq },
        ', and only devices can go down to -100%, which means no ads there at all.',
      ],
      [
        'For devices the closer setting wins. If the campaign says -20% for mobile and the ad group says +10%, the ad group counts. The exception is -100% on the campaign: then the ad group setting ',
        { label: 'is not used', href: G.about },
        '.',
      ],
      [
        { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
        ' looks at device, place, time and audience in every auction, so your fixed percentages would only repeat its work with less information. That is why Google ',
        { label: 'does not use them', href: G.smart },
        '. If you want it to value some customers more, tell it through conversion values, not through bids.',
      ],
    ],
    bullets: [
      ['You set a base bid and percentages for devices, places, hours or audiences.'],
      ['A search happens, and Google Ads sees which situations apply.'],
      ['It multiplies the bid by each matching percentage.'],
      ['The result goes into the auction, together with ad quality.'],
      ['You compare the cost per conversion by segment and correct the percentages.'],
    ],
  },
  mistakes: [
    {
      title: 'Setting them on a Smart Bidding campaign',
      body: [
        'The table accepts +20% for Saturday and nothing happens. If you see such percentages in an account, find out the bid strategy before you spend an hour on them.',
      ],
    },
    {
      title: 'Switching to Smart Bidding and leaving -100%',
      body: [
        'This one still works. A forgotten -100% for mobile keeps phones closed under ',
        { label: 'Maximize conversions', href: G.maxconv },
        ' too, and nobody understands why volume is low.',
      ],
    },
    {
      title: 'Counting the same thing twice',
      body: [
        'People in the city centre search on phones in the evening. Lowering place, device and hour for one weak group cuts the bid three times.',
      ],
    },
    {
      title: 'Adjusting on small numbers',
      body: [
        'One order more or less turns a good hour into a bad one. Take at least 90 days, and join hours into blocks such as morning, day and evening.',
      ],
    },
  ],
  steps: [
    {
      title: 'Look at the bid strategy first',
      body: [
        'Open the campaign settings. With an automated ',
        { label: 'bid strategy', href: '/glossary/bid-strategy' },
        ' check only the devices for a forgotten -100% and stop there.',
      ],
    },
    {
      title: 'Read the cost per conversion by segment',
      body: ['Devices, locations and ad schedule each have their own table. Use a period with at least 30 conversions in the rows you compare.'],
    },
    {
      title: 'Set one type at a time',
      body: [
        'Calculate the percentage as in the table above, take half of it as the first step, and ',
        { label: 'add it in the bid adjustment column', href: G.add },
        '.',
      ],
    },
    {
      title: 'Check after two to four weeks',
      body: ['Compare conversions and cost for the whole campaign, not only for the row you changed: cheaper phones are no win if total orders fell.'],
    },
  ],
  faq: [
    {
      q: 'Does Smart Bidding use bid adjustments?',
      a: 'No, with two exceptions. A device adjustment of -100% still switches the device off, and with Target CPA device adjustments change the CPA target.',
    },
    {
      q: 'Are bid adjustments added or multiplied?',
      a: 'Multiplied. +20% and +25% give 1.2 x 1.25 = 1.5, which is +50% and not +45%.',
    },
    {
      q: 'What is the maximum bid adjustment?',
      a: '+900%, for one adjustment and for all of them together. The lowest is -90%, or -100% for devices.',
    },
    {
      q: 'How do I stop ads on mobile phones?',
      a: 'Set the mobile device adjustment to -100% on the campaign. It works with manual and automated bidding.',
    },
  ],
  bottomLine:
    'Bid adjustments are a manual bidding tool: multiply them, base them on cost per conversion, and change one type at a time. If the campaign runs on Smart Bidding, leave them alone and only check for a forgotten -100% on a device.',
  related: ['bid-strategy', 'smart-bidding', 'target-cpa', 'target-roas', 'customer-match'],
  sources: [
    { label: 'Google Ads Help: About bid adjustments', href: G.about },
    { label: 'Google Ads Help: Add or remove a bid adjustment', href: G.add },
    { label: 'Google Ads Help: Bidding questions and answers', href: G.faq },
    { label: 'Google Ads Help: About Target CPA bidding', href: G.tcpa },
    { label: 'Google Ads Help: About Maximize conversions bidding', href: G.maxconv },
    { label: 'Google Ads Help: About Smart Bidding', href: G.smart },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

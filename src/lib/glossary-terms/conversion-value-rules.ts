import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  about: 'https://support.google.com/google-ads/answer/10518330',
  setup: 'https://support.google.com/google-ads/answer/10520348',
};

const term: GlossaryTerm = {
  slug: 'conversion-value-rules',
  term: 'Conversion value rules',
  heading: 'What are conversion value rules in Google Ads?',
  aliases: ['conversion value rules', 'conversion value rule', 'value rules', 'CVR Google Ads'],
  short: 'Rules that raise or lower conversion values by audience, location or device, used in reports and value-based bidding',
  seoTitle: 'What Are Conversion Value Rules in Google Ads?',
  description:
    'Conversion value rules adjust conversion values by audience, location or device. See Google\'s $5 to $10 example, Add vs Multiply and which rule wins.',
  definition:
    'Conversion value rules let you adjust the value of conversions in Google Ads based on who converted: their audience, location or device. The adjusted values show in your conversion value reporting and are used in real time by Target ROAS and Maximize conversion value. They express what you know about some customers being worth more, without changing your tag.',
  takeaways: [
    'Conditions: audience, location, device, or none for store goals.',
    'Add a fixed amount, or multiply by 0.5 to 10.',
    'Only one rule applies to each conversion.',
  ],
  simple:
    'Your tag says every lead is worth $5. You know leads from one region are worth twice as much. A value rule tells Google that, so its bidding chases the leads that are really worth more.',
  rule: {
    title: 'How do conversion value rules work?',
    paragraphs: [
      [
        'Value rules let you add information ',
        { label: 'that isn\'t already reflected in your account, such as different margins or lifetime value', href: G.about },
        ', and optimize to it in real time.',
      ],
      [
        'Each rule has a primary condition and an optional secondary one of a different type. All value rules in an account must use the same condition types.',
      ],
    ],
    example: [
      ['Google\'s example: a leads business values every lead at $5, but knows Californian leads are worth $10.'],
      ['A rule multiplies conversions from California by 2, and Google Ads reports $10 for those users.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google example: every lead is valued at $5, a conversion value rule multiplies California leads by 2, so they report $10 and value-based bidding favors them',
  },
  share: 'Conversion value rules: tell Google which customers are worth more',
  tables: [
    {
      id: 'value-adjustments',
      title: 'Ways to adjust value',
      intro: [['From Google\'s setup page.']],
      head: ['Option', 'What it does', 'Limit'],
      rows: [
        ['Add', 'Adds a positive amount', 'Greater than 0'],
        ['Multiply', 'Multiplies the value', '0.5 to 10'],
        ['Set', 'Sets a specific value', 'Beta'],
      ],
      outro: [['To lower a value, multiply by less than 1 (down to 0.5). Adjustments can use integers or percentages.']],
    },
    {
      id: 'which-rule-wins',
      title: 'Which rule wins when several match?',
      intro: [['Only one rule applies to a conversion.']],
      head: ['Situation', 'Winning rule', 'Example'],
      rows: [
        ['Two locations', 'The most precise', 'California beats United States'],
        ['Several audiences', 'Audience hierarchy', 'Customer Match first'],
        ['Store visits vs location', 'Store visits or sales rule', 'Store rule beats London'],
        ['Tie, Add vs Multiply', 'Multiply', 'Then highest multiplier'],
      ],
      outro: [['Audience order: Customer Match, your data segments, affinity and in-market, detailed demographics.']],
    },
  ],
  how: {
    title: 'How to set up conversion value rules',
    paragraphs: [
      [
        'Go to Goals, Conversions, ',
        { label: 'Value rules', href: G.setup },
        ', and select Create conversion value rule. Pick the primary condition (audience, device or location), an optional secondary one, and the adjustment.',
      ],
      [
        'Selecting several options in one condition works as "or": two cities means either city. With cross-account conversion tracking, set rules in the manager account.',
      ],
      [
        'Rules apply to Search, Shopping, Display, Hotel and Performance Max campaigns. Results show in the conversion value column of the conversion actions table.',
      ],
    ],
    bullets: [
      ['Start from real data: which segment is worth more?'],
      ['Use Multiply for proportional differences.'],
      ['Keep the same condition types across rules.'],
      ['Check the value rules report.'],
      ['Pair with value-based bidding.'],
    ],
  },
  mistakes: [
    { title: 'Guessing multipliers', body: ['Base the number on margin or close-rate data.'] },
    { title: 'Mixed condition types', body: ['All rules must use the same primary and secondary types.'] },
    { title: 'Expecting stacking', body: ['Only one rule applies per conversion.'] },
    { title: 'Using it without value bidding', body: ['Rules change bids only with Target ROAS or Maximize conversion value.'] },
  ],
  steps: [
    {
      title: 'Track values',
      body: ['See ', { label: 'conversion value', href: '/glossary/conversion-value' }, '.'],
    },
    {
      title: 'Bid on value',
      body: ['See ', { label: 'value-based bidding', href: '/glossary/value-based-bidding' }, '.'],
    },
    {
      title: 'Set a ROAS target',
      body: ['See ', { label: 'target ROAS', href: '/glossary/target-roas' }, '.'],
    },
    {
      title: 'Know customer worth',
      body: ['See ', { label: 'customer lifetime value', href: '/glossary/customer-lifetime-value' }, '.'],
    },
  ],
  faq: [
    { q: 'What are conversion value rules?', a: 'Rules that adjust conversion values by audience, location or device, used in reporting and value-based bidding.' },
    { q: 'How much can a value rule multiply?', a: 'Between 0.5 and 10. You can also add a positive fixed amount.' },
    { q: 'What if a conversion matches two rules?', a: 'Only one applies: the most precise location, the audience hierarchy, and Multiply over Add on ties.' },
    { q: 'Do I need to change my tag?', a: 'No. Value rules are set in Google Ads without changing tagging code.' },
  ],
  bottomLine:
    'Conversion value rules tell Google that some conversions are worth more than your tag says. Base multipliers on real data, keep condition types consistent, and use them with value-based bidding.',
  related: ['conversion-value', 'value-based-bidding', 'target-roas', 'customer-lifetime-value', 'customer-match'],
  sources: [
    { label: 'Google Ads Help: About conversion value rules', href: G.about },
    { label: 'Google Ads Help: Set up conversion value rules', href: G.setup },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

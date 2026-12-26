import type { GlossaryTerm } from '../glossary-types';

// "Macro conversion" is a marketing term, not a Google Ads setting. The Google Ads mechanics below
// (primary vs secondary actions, goals) are from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  primary: 'https://support.google.com/google-ads/answer/11461796',
  goals: 'https://support.google.com/google-ads/answer/10995103',
  custom: 'https://support.google.com/google-ads/answer/9143218',
};

const term: GlossaryTerm = {
  slug: 'macro-conversions',
  term: 'Macro conversions',
  heading: 'What are macro conversions?',
  aliases: ['macro conversions', 'macro conversion', 'main conversion', 'primary conversion'],
  short: 'The main action that makes you money, such as a purchase or a qualified lead, as opposed to small steps toward it',
  seoTitle: 'What Are Macro Conversions? Macro vs Micro in Google Ads',
  description:
    'A macro conversion is the main action that makes money, like a purchase. See how it maps to primary conversion actions in Google Ads and why it matters.',
  definition:
    'A macro conversion is the main action your business exists for, such as a purchase, a booked call or a qualified lead. Small steps toward it, like a newsletter sign-up, are micro conversions. Macro conversion is a marketing term, not a Google Ads setting; in Google Ads it usually maps to a primary conversion action used for bidding.',
  takeaways: [
    'Macro = the money action. Micro = a step on the way.',
    'In Google Ads, make macro conversions primary so bidding optimizes for them.',
    'Keep micro conversions secondary: visible in All conversions, not used for bidding.',
  ],
  simple:
    'In a shop, the macro conversion is the customer paying at the till. Picking up a basket or trying on shoes are micro conversions: good signs, but not money yet.',
  rule: {
    title: 'How do macro conversions fit Google Ads?',
    paragraphs: [
      [
        'Google Ads has no "macro" setting. What it has is ',
        { label: 'primary actions, reported in Conversions and used for bidding, and secondary actions, observation only', href: G.primary },
        '.',
      ],
      [
        'For bidding, two things must be true: the action is primary, and ',
        { label: 'the campaign uses the goal that contains it', href: G.primary },
        '. Actions in a custom goal are used for bidding whether primary or secondary.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): an online shop tracks purchases (40 a month), add-to-cart (600) and newsletter sign-ups (300).',
      ],
      [
        'Purchase is the macro conversion: set it primary. Add-to-cart and sign-ups stay secondary. If all three were primary, Smart Bidding would see 940 "conversions" and chase cheap sign-ups instead of sales.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Macro conversions example: purchases (40) set as primary for bidding; add-to-cart (600) and sign-ups (300) secondary; all primary would show 940 conversions and mislead bidding',
  },
  share: 'Macro conversion: the action that makes money',
  tables: [
    {
      id: 'macro-vs-micro',
      title: 'Macro vs micro conversions',
      intro: [['How the two map to Google Ads settings.']],
      head: ['Point', 'Macro', 'Micro'],
      rows: [
        ['Example', 'Purchase, qualified lead', 'Add-to-cart, sign-up'],
        ['Google Ads setting', 'Primary', 'Secondary'],
        ['Column', 'Conversions', 'All conversions'],
        ['Used for bidding', 'Yes', 'No'],
      ],
      outro: [
        [
          'More on the small steps: ',
          { label: 'micro conversions', href: '/glossary/micro-conversions' },
          '.',
        ],
      ],
    },
    {
      id: 'macro-by-business',
      title: 'Typical macro conversions by business',
      intro: [['Examples, not Google rules.']],
      head: ['Business', 'Macro conversion', 'Often micro'],
      rows: [
        ['Online shop', 'Purchase', 'Add-to-cart'],
        ['B2B service', 'Qualified lead', 'Form start'],
        ['Local business', 'Booked call or visit', 'Directions click'],
      ],
      outro: [['If your main action is rare, Smart Bidding gets little data; that is when a strong micro conversion can help, through a custom goal.']],
    },
  ],
  how: {
    title: 'How to set macro conversions up in Google Ads',
    paragraphs: [
      [
        'Go to Goals, Conversions, Summary, open the goal and ',
        { label: 'set each action to Primary or Secondary (observe only)', href: G.primary },
        '. Google warns that a wrong setting can stop Smart Bidding from optimizing well.',
      ],
      [
        'Conversions created from Google Analytics ',
        { label: 'are secondary by default', href: G.primary },
        '. If your purchase comes from GA4, check that it is set to primary.',
      ],
      [
        'After a big change to what bidding optimizes for, Google says to ',
        { label: 'give it 1 to 2 conversion cycles to adapt', href: G.primary },
        '.',
      ],
    ],
    bullets: [
      ['Name your one money action.'],
      ['Set it primary in its goal.'],
      ['Set the small steps to secondary.'],
      ['Make sure campaigns bid on that goal.'],
      ['Wait 1 to 2 conversion cycles after changes.'],
    ],
  },
  mistakes: [
    { title: 'Everything primary', body: ['Bidding chases cheap steps instead of sales.'] },
    { title: 'GA4 purchase left secondary', body: ['GA4 conversions are secondary by default.'] },
    { title: 'Judging success on micro', body: ['More add-to-carts is not more revenue.'] },
    { title: 'Changing goals often', body: ['Each change needs 1 to 2 cycles to settle.'] },
  ],
  steps: [
    { title: 'Audit primary actions', body: ['List what is primary in each goal.'] },
    { title: 'Keep one money action primary', body: ['Per campaign goal.'] },
    { title: 'Add value', body: ['See ', { label: 'conversion value', href: '/glossary/conversion-value' }, '.'] },
    { title: 'Check GA4 imports', body: ['Switch the purchase to primary if needed.'] },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows which actions are primary and used for bidding, so you can see if your macro conversion leads.',
  },
  faq: [
    { q: 'What is a macro conversion?', a: 'The main action that makes money, such as a purchase or a qualified lead, as opposed to small steps toward it.' },
    { q: 'What is the difference between macro and micro conversions?', a: 'Macro is the money action; micro is a step on the way, like add-to-cart or a newsletter sign-up.' },
    { q: 'Is "macro conversion" a Google Ads setting?', a: 'No. In Google Ads it usually maps to a primary conversion action used for bidding.' },
    { q: 'Should micro conversions be primary?', a: 'Usually not. Secondary actions are reported in All conversions but not used for bidding.' },
  ],
  bottomLine:
    'Your macro conversion is what Smart Bidding should chase. Make it primary, keep small steps secondary, and check that GA4 imports did not leave your purchase as secondary.',
  related: ['micro-conversions', 'conversion-tracking', 'conversion-value', 'key-events', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: About primary and secondary conversion actions', href: G.primary },
    { label: 'Google Ads Help: About conversion goals', href: G.goals },
    { label: 'Google Ads Help: About campaign-specific conversion goals', href: G.custom },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/3419678',
  def: 'https://support.google.com/google-ads/answer/6317098',
};

const term: GlossaryTerm = {
  slug: 'all-conversions',
  term: 'All conversions',
  heading: 'What is "All conversions" in Google Ads?',
  aliases: ['All conversions', 'all conversions', 'All conv.', 'all conv value', 'all conversions vs conversions'],
  short: 'A Google Ads column with every conversion, including secondary actions, view-through conversions and store visits',
  seoTitle: 'All Conversions vs Conversions in Google Ads',
  description:
    'The All conversions column adds secondary actions, view-through conversions, store visits and some calls to your Conversions. See what it includes and how to use it.',
  definition:
    'All conversions is a Google Ads column that shows every conversion your campaigns drive. It includes the Conversions column plus conversion actions you chose not to include there, such as secondary actions, and also view-through conversions, store visits and certain phone calls. Smart Bidding uses the Conversions column, not All conversions.',
  takeaways: [
    'All conversions = Conversions + the rest.',
    'Secondary actions show only here.',
    'Bidding uses Conversions, not All conversions.',
  ],
  simple:
    'Conversions is the sales you count; All conversions also adds the newsletter sign-ups and store visits you watch but do not bid on.',
  rule: {
    title: 'What is in All conversions?',
    paragraphs: [
      [
        'It ',
        { label: 'includes the data in your "Conversions" column, conversion actions you\'ve chosen not to include, store visits, certain phone calls, and more', href: G.about },
        '. View-through conversions appear only in View-through conversions and All conversions.',
      ],
    ],
    example: [
      ['Made-up numbers: a campaign has 80 purchases (primary) and 220 newsletter sign-ups (secondary). Conversions = 80, All conversions = 300.'],
      ['Cost $4,000: cost per conversion = $50, cost per all conversions = $13.33.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 80 primary purchases in Conversions plus 220 secondary sign-ups gives 300 All conversions',
  },
  share: 'All conversions: everything, not only what you bid on',
  tables: [
    {
      id: 'all-conv-sources',
      title: 'What only All conversions includes',
      intro: [["From Google's All conversions article."]],
      head: ['Source', 'Note'],
      rows: [
        ['Secondary conversion actions', 'Observation only'],
        ['View-through conversions', 'Not in Conversions'],
        ['Store visits', 'Eligible advertisers'],
        ['Calls from tablet and computer', 'Via Google forwarding numbers'],
      ],
    },
    {
      id: 'conv-vs-all',
      title: 'Conversions vs All conversions',
      intro: [['Two columns, two jobs.']],
      head: ['Point', 'Conversions', 'All conversions'],
      rows: [
        ['Includes', 'Primary actions', 'Primary plus everything else'],
        ['Used for bidding', 'Yes', 'No, except custom goals'],
        ['Use for', 'Optimizing', 'Seeing the full picture'],
      ],
    },
  ],
  how: {
    title: 'How to use it',
    paragraphs: [
      [
        'Segment All conversions by conversion action, device or conversion source. Google says it lets you ',
        { label: 'report on which campaigns, ads, and keywords are leading to valuable actions', href: G.about },
        ' without adding those actions to the Conversions column used by Smart Bidding.',
      ],
      [
        'Find it as "All conv." in the Columns menu; it may not show by default. Related columns, such as All conv. value, are based on it.',
      ],
    ],
    bullets: [
      ['Bid on Conversions.'],
      ['Watch All conversions for context.'],
      ['Segment by conversion action.'],
      ['Do not report it as sales.'],
    ],
  },
  mistakes: [
    { title: 'Reporting All conversions as sales', body: ['It mixes in soft actions.'] },
    { title: 'Making every action primary', body: ['Bidding then chases soft actions.'] },
    { title: 'Cost per all conversions as CPA', body: ['It looks cheaper than reality.'] },
  ],
  steps: [
    { title: 'Primary or secondary', body: ['See ', { label: 'primary and secondary conversions', href: '/glossary/primary-secondary-conversions' }, '.'] },
    { title: 'Views', body: ['See ', { label: 'view-through conversions', href: '/glossary/view-through-conversions' }, '.'] },
    { title: 'Stores', body: ['See ', { label: 'store visits', href: '/glossary/store-visits' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'Why is All conversions higher than Conversions?', a: 'It adds secondary actions, view-through conversions, store visits and certain calls.' },
    { q: 'Does Smart Bidding use All conversions?', a: 'No. It uses the Conversions column. Secondary actions count for bidding only inside a custom goal.' },
    { q: 'Where do I find All conversions?', a: 'Add the "All conv." column from the Columns menu.' },
  ],
  bottomLine:
    'All conversions shows everything your ads drive; Conversions shows what you bid on. Optimize on Conversions and use All conversions for context.',
  related: ['primary-secondary-conversions', 'view-through-conversions', 'store-visits', 'conversion-tracking', 'cross-device-conversions'],
  sources: [
    { label: 'Google Ads Help: About "All conversions"', href: G.about },
    { label: 'Google Ads Help: All conversions: Definition', href: G.def },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up.
const G = {
  ps: 'https://support.google.com/google-ads/answer/11461796',
  all: 'https://support.google.com/google-ads/answer/3419678',
  data: 'https://support.google.com/google-ads/answer/6270625',
};

const term: GlossaryTerm = {
  slug: 'primary-secondary-conversions',
  term: 'Primary and secondary conversion actions',
  heading: 'What are primary and secondary conversion actions?',
  aliases: ['primary and secondary conversion actions', 'primary conversion actions', 'secondary conversion actions', 'primary conversion action', 'secondary conversion action'],
  short: 'Primary actions feed bidding and the Conversions column; secondary ones are for observation only',
  seoTitle: 'Primary vs Secondary Conversion Actions in Google Ads',
  description:
    'Primary conversion actions feed Smart Bidding and the Conversions column; secondary ones only All conversions. See the custom goal exception and an example.',
  definition:
    'In Google Ads, primary conversion actions are the key actions used for bidding and reported in the Conversions column. Secondary conversion actions are for observation only: they appear in the All conversions column but are not used for bidding, unless they are part of a custom goal assigned to a campaign.',
  takeaways: [
    'Primary: Conversions column and bidding.',
    'Secondary: All conversions column, no bidding.',
    'In a custom goal, secondary actions do bid.',
  ],
  simple:
    'Primary actions are the score Smart Bidding plays for. Secondary actions are stats you keep in a notebook: useful to read, but they do not change the game.',
  rule: {
    title: 'What is the difference between primary and secondary?',
    paragraphs: [
      [
        'Primary actions are ',
        { label: 'reported in the "Conversions" column and used for bidding', href: G.ps },
        ' as long as the standard goal they belong to is used for bidding. Secondary actions are reported in "All conversions" only.',
      ],
      ['The exception: a conversion action inside a custom goal is used for bidding whether it is primary or secondary.'],
    ],
    example: [
      ['Made-up numbers: a shop tracks purchases as primary and newsletter sign-ups as secondary. In a month it gets 40 purchases and 200 sign-ups.'],
      ['The Conversions column shows 40 and Smart Bidding optimizes for those 40. All conversions shows 40 + 200 = 240.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 40 purchases set as primary feed Conversions and bidding; 200 sign-ups set as secondary appear only in All conversions, 240 in total',
  },
  share: 'Primary bids, secondary observes',
  tables: [
    {
      id: 'primary-vs-secondary',
      title: 'Primary vs secondary conversion actions',
      intro: [["From Google's page on primary and secondary actions."]],
      head: ['Point', 'Primary', 'Secondary'],
      rows: [
        ['Conversions column', 'Yes', 'No'],
        ['All conversions column', 'Yes', 'Yes'],
        ['Used for bidding', 'Yes, if its goal bids', 'No, unless in a custom goal'],
        ['Typical use', 'Purchases, qualified leads', 'Sign-ups, page actions'],
      ],
    },
    {
      id: 'ps-which',
      title: 'Which actions should be primary?',
      intro: [['A rule of thumb: primary only for what you would pay for directly.']],
      head: ['Action', 'Usually'],
      rows: [
        ['Purchase', 'Primary'],
        ['Qualified lead or call', 'Primary'],
        ['Add to cart', 'Secondary'],
        ['Newsletter sign-up', 'Secondary'],
      ],
      outro: [['See ', { label: 'micro-conversions', href: '/glossary/micro-conversions' }, ' for small actions.']],
    },
  ],
  how: {
    title: 'How to set an action as primary or secondary',
    paragraphs: [
      [
        'Go to Summary in the Conversions menu under Goals, edit the goal, and in the "Conversion action optimization" section choose ',
        { label: 'Primary or Secondary (observe only)', href: G.ps },
        '. Google calls getting this right critical, because Smart Bidding relies on these signals.',
      ],
      [
        'Conversions created from Google Analytics events are secondary by default and can only be made primary in Google Ads. After a big change in what Smart Bidding optimizes for, give it 1 to 2 conversion cycles to adapt.',
      ],
      [
        'The "Conversions" column is ',
        { label: 'generally used for bidding optimization', href: G.data },
        '; use "All conversions" to see secondary actions and view-through conversions too.',
      ],
    ],
    bullets: [
      ['Open Goals, Conversions, Summary.'],
      ['Edit the goal.'],
      ['Set each action to Primary or Secondary.'],
      ['Save and allow 1 to 2 conversion cycles.'],
    ],
  },
  mistakes: [
    { title: 'Everything primary', body: ['Cheap actions pull bids away from sales.'] },
    { title: 'Forgetting custom goals', body: ['Secondary actions in them still drive bids.'] },
    { title: 'Changing often', body: ['Each change sends Smart Bidding back to adapting.'] },
  ],
  steps: [
    {
      title: 'Check what records',
      body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'],
    },
    {
      title: 'Value the main actions',
      body: ['See ', { label: 'conversion value', href: '/glossary/conversion-value' }, '.'],
    },
    {
      title: 'Keep GA4 in step',
      body: ['See ', { label: 'key events', href: '/glossary/key-events' }, '.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'What is a primary conversion action?', a: 'A key action reported in the Conversions column and used for bidding when its standard goal is used for bidding.' },
    { q: 'Do secondary conversions affect bidding?', a: 'No, unless the secondary action is part of a custom goal assigned to the campaign.' },
    { q: 'Why is All conversions higher than Conversions?', a: 'All conversions adds secondary actions and other sources such as view-through conversions.' },
  ],
  bottomLine:
    'Make primary only the actions you would pay for, like purchases or qualified leads, and keep the rest secondary. Then the Conversions column and Smart Bidding chase what really earns money.',
  related: ['conversion-tracking', 'micro-conversions', 'macro-conversions', 'key-events', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: About primary and secondary conversion actions', href: G.ps },
    { label: 'Google Ads Help: About "All conversions"', href: G.all },
    { label: 'Google Ads Help: Understand your conversion tracking data', href: G.data },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  about: 'https://support.google.com/google-ads/answer/19888',
  review: 'https://support.google.com/google-ads/answer/2454137',
};

const term: GlossaryTerm = {
  slug: 'change-history',
  term: 'Change history',
  heading: 'What is change history in Google Ads?',
  aliases: ['change history', 'Change history', 'Google Ads change history', 'account history', 'undo changes'],
  short: 'A Google Ads log of every change to the account, campaigns and ad groups in the last 2 years',
  seoTitle: 'Google Ads Change History: See and Undo Changes',
  description:
    'Change history lists every change in your Google Ads account for 2 years: who made it, when and with which tool. See how to filter it and undo changes.',
  definition:
    'Change history is a Google Ads tool that lists the changes made to your account, campaigns and ad groups during the past 2 years: budgets, bids, keywords, ads, targeting and more. It shows who made each change and with which tool, maps changes against performance, and lets you undo most changes from the last 30 days.',
  takeaways: [
    'Covers the last 2 years.',
    'Shows who changed what and with which tool.',
    'Most changes can be undone within 30 days.',
  ],
  simple:
    'Change history is the logbook of your account: every edit, the time and the person, next to the results that followed.',
  rule: {
    title: 'What does it record?',
    paragraphs: [
      [
        'Change history ',
        { label: 'lists the changes made to your account, campaigns, and ad groups during the past 2 years', href: G.about },
        '. It also records changes made through automated rules, the Google Ads API and Google Ads Editor. Password changes are not tracked.',
      ],
    ],
    example: [
      ['Made-up example: conversions fall on Tuesday. Change history shows a colleague lowered the target CPA on Monday.'],
      ['The change is 1 day old, so it can still be undone in one click.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Change history: a change, who made it and with which tool, mapped to performance, undo possible within 30 days',
  },
  share: 'Change history: who changed what and when',
  tables: [
    {
      id: 'change-types',
      title: 'Types of changes it shows',
      intro: [["From Google's account history article."]],
      head: ['Type', 'Examples'],
      rows: [
        ['Budget and bidding', 'Budgets, bid strategies, targets, keyword bids'],
        ['Ads, assets, keywords', 'Create, edit, pause, remove'],
        ['Targeting', 'Audiences, languages, locations, networks'],
        ['Other', 'Billing, payment methods, notifications'],
      ],
    },
    {
      id: 'change-users',
      title: 'Who made the change',
      intro: [['What the User column shows.']],
      head: ['Source', 'Shown as'],
      rows: [
        ['Google Ads interface', 'The person\'s email'],
        ['Google systems', '"Google Ads system" or similar'],
        ['API or third-party tool', '"Google Ads API" or the tool name'],
      ],
    },
  ],
  how: {
    title: 'How to undo a change',
    paragraphs: [
      [
        'You can ',
        { label: 'undo most types of changes that were made in the last 30 days', href: G.review },
        ': find the row and click Undo in the "User / Date & Time" column. Some changes cannot be undone, for example if a related item was removed.',
      ],
      [
        'If an undone change comes back, check auto-apply recommendations. The page shows limited details per change; Google suggests changes affecting fewer than 2,000 entities.',
      ],
    ],
    bullets: [
      ['Check it first when results jump.'],
      ['Filter by user, tool and change type.'],
      ['Undo within 30 days.'],
      ['Watch for auto-applied changes.'],
    ],
  },
  mistakes: [
    { title: 'Guessing the cause of a drop', body: ['Check change history first.'] },
    { title: 'Waiting too long to undo', body: ['Most undo options last 30 days.'] },
    { title: 'Ignoring auto-apply', body: ['Undone changes can come back.'] },
  ],
  steps: [
    { title: 'Bulk edits', body: ['See ', { label: 'Google Ads Editor', href: '/glossary/google-ads-editor' }, '.'] },
    { title: 'Agency accounts', body: ['See ', { label: 'manager account', href: '/glossary/manager-account' }, '.'] },
    { title: 'Tools', body: ['See ', { label: 'Google Ads API', href: '/glossary/google-ads-api' }, '.'] },
  ],
  faq: [
    { q: 'How far back does Google Ads change history go?', a: 'Two years. Older data is not available.' },
    { q: 'Can I see who made a change?', a: 'Yes. The User column shows the email for interface changes, or the system or tool name.' },
    { q: 'Can every change be undone?', a: 'Most changes from the last 30 days can, but not all.' },
  ],
  bottomLine:
    'Change history shows every edit for 2 years and who made it. Check it first when performance moves, and undo mistakes within 30 days.',
  related: ['google-ads-editor', 'manager-account', 'google-ads-api', 'daily-budget', 'quality-score'],
  sources: [
    { label: 'Google Ads Help: About change history', href: G.about },
    { label: 'Google Ads Help: Review your account history', href: G.review },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

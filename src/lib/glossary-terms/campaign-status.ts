import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  status: 'https://support.google.com/google-ads/answer/1722131',
  limited: 'https://support.google.com/google-ads/answer/2684542',
};

const term: GlossaryTerm = {
  slug: 'campaign-status',
  term: 'Campaign status',
  heading: 'What is campaign status in Google Ads?',
  aliases: ['campaign status', 'campaign statuses', 'Eligible (limited)', 'not eligible campaign', 'bid strategy status'],
  short: 'The Status column label that tells you whether a Google Ads campaign can show ads, and what is holding it back',
  seoTitle: 'What Is Campaign Status in Google Ads?',
  description:
    'Campaign status shows whether a Google Ads campaign can show ads. See what Eligible, Eligible (limited), Not eligible, Paused and Learning mean.',
  definition:
    'Campaign status is the label in the Status column of Google Ads that shows the current state of each campaign: whether it can show ads and, if not, why. Statuses include Eligible, Eligible (limited), Not eligible, Paused, Removed, Pending and Ended. The same column also flags bid strategy problems such as Limited, Misconfigured or Learning.',
  takeaways: [
    'Eligible means the campaign can show ads, not that it does.',
    'Eligible (limited) on a campaign usually means budget or bid strategy limits.',
    'Removed is permanent; pause instead if you may return.',
  ],
  simple:
    'Campaign status is like the light on a shop sign: open, open with short hours, closed for the day, or closed for good. It tells you at a glance whether customers can find you.',
  rule: {
    title: 'What do the campaign statuses mean?',
    paragraphs: [
      [
        'Eligible: ',
        { label: 'your campaign is active and can show ads', href: G.status },
        '. Eligible (limited): active, but showing ads only occasionally due to budget constraints or a limited bid strategy.',
      ],
      [
        'Not eligible: no ad groups, or all ad groups, ads or keywords are paused or deleted. Paused: you stopped it, and ads do not show or cost money until resumed.',
      ],
    ],
    example: [
      [
        'Google\'s note: "Eligible (Misconfigured): Your website is missing a Google tag" often means the campaign ',
        { label: 'has not recorded any biddable conversions in the last 28 days', href: G.status },
        '.',
      ],
      ['So the fix is in conversion tracking, not in the campaign itself.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Ads campaign statuses: Eligible shows ads, Eligible (limited) shows them only occasionally, Paused and Not eligible show none, Removed cannot be resumed',
  },
  share: 'Campaign status: can your campaign show ads?',
  tables: [
    {
      id: 'campaign-statuses',
      title: 'Campaign statuses',
      intro: [['From Google\'s page on campaign statuses.']],
      head: ['Status', 'Meaning', 'What to do'],
      rows: [
        ['Eligible', 'Active, can show ads', 'If no ads appear, find out why'],
        ['Eligible (limited)', 'Shows ads only occasionally', 'Review budget'],
        ['Not eligible', 'No active ad groups, ads or keywords', 'Check ad group and ad status'],
        ['Paused', 'Stopped by you', 'Resume when ready'],
        ['Removed', 'Permanently deleted', 'Create a new campaign'],
        ['Pending', 'Starts at a future date', 'Change start date if needed'],
        ['Ended', 'Past its end date', 'Change end date to restart'],
      ],
      outro: [['Find the status in the Status column, next to Daily budget, in the Campaigns table.']],
    },
    {
      id: 'bid-strategy-statuses',
      title: 'Bid strategy statuses',
      intro: [['Shown in the same Status column.']],
      head: ['Status', 'Meaning', 'What to do'],
      rows: [
        ['Limited', 'May be held back by daily budget', 'Find what limits it'],
        ['Misconfigured', 'Conversion strategy lacks right conversions', 'Check tracking settings'],
        ['Learning', 'After big changes, up to 7 days', 'Wait, check tracking'],
      ],
      outro: [['See ', { label: 'learning phase', href: '/glossary/learning-phase' }, '.']],
    },
  ],
  how: {
    title: 'How to use campaign status',
    paragraphs: [
      [
        'Check the Status column in the Campaigns table and filter by status to find problems fast. Misconfigured applies to ',
        { label: 'Enhanced CPC, Target CPA and Target ROAS', href: G.status },
        ' when their conversions are not set up right.',
      ],
      [
        'Do not confuse campaign and ad statuses. On an ad, ',
        { label: 'Eligible (limited) means policy limits', href: G.limited },
        ', such as alcohol, gambling, healthcare or trademarks, restrict where or when it can show.',
      ],
      ['An ad under re-review also shows Eligible (limited) and pauses until the review ends, typically within 48 hours.'],
    ],
    bullets: [
      ['Filter the Campaigns table by status.'],
      ['Eligible (limited): check budget first.'],
      ['Misconfigured: check conversion tracking.'],
      ['Learning: avoid more big changes for now.'],
      ['Pause rather than remove.'],
    ],
  },
  mistakes: [
    { title: 'Reading Eligible as "running well"', body: ['It only means the campaign can show ads.'] },
    { title: 'Removing instead of pausing', body: ['Removed campaigns cannot be resumed.'] },
    { title: 'Mixing campaign and ad limits', body: ['On ads, "limited" is about policy, not budget.'] },
    { title: 'Ignoring Misconfigured', body: ['Smart Bidding without conversions bids blind.'] },
  ],
  steps: [
    {
      title: 'Check the budget',
      body: ['See ', { label: 'budget pacing', href: '/glossary/budget-pacing' }, '.'],
    },
    {
      title: 'Fix tracking',
      body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'],
    },
    {
      title: 'Respect learning',
      body: ['See ', { label: 'learning phase', href: '/glossary/learning-phase' }, '.'],
    },
    {
      title: 'Review the strategy',
      body: ['See ', { label: 'bid strategy', href: '/glossary/bid-strategy' }, '.'],
    },
  ],
  faq: [
    { q: 'What does Eligible (limited) mean for a campaign?', a: 'The campaign is active but shows ads only occasionally, due to budget constraints or a limited bid strategy.' },
    { q: 'What does Not eligible mean?', a: 'The campaign has no active ad groups, ads or keywords: they are missing, paused or deleted.' },
    { q: 'Can I restore a removed campaign?', a: 'No. Removing a campaign permanently deletes it; pause it instead if you may return.' },
    { q: 'How long does the Learning status last?', a: 'After major changes such as a new campaign or bid strategy, it can show for up to 7 days.' },
  ],
  bottomLine:
    'Campaign status is the first place to look when ads are not showing. Eligible (limited) points to budget or bidding, Misconfigured points to tracking, and Removed cannot be undone, so pause instead.',
  related: ['bid-strategy', 'learning-phase', 'conversion-tracking', 'budget-pacing'],
  sources: [
    { label: 'Google Ads Help: About campaign statuses', href: G.status },
    { label: 'Google Ads Help: Eligible (limited): Definition', href: G.limited },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

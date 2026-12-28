import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/10995103',
  smart: 'https://support.google.com/google-ads/answer/7065882',
};

const term: GlossaryTerm = {
  slug: 'conversion-goals',
  term: 'Conversion goals',
  heading: 'What are conversion goals in Google Ads?',
  aliases: ['conversion goals', 'Google Ads conversion goals', 'account-default goals', 'campaign-specific goals', 'custom goals'],
  short: 'Groups of conversion actions by category, like Purchase or Lead, that tell bidding which results to optimize for',
  seoTitle: 'Conversion Goals in Google Ads: Account vs Campaign',
  description:
    'Conversion goals group your conversion actions so bidding knows what to optimize for. See how actions roll into goals, account-default vs campaign-specific goals, and the GA4 import rules.',
  definition:
    'Conversion goals in Google Ads organize conversion actions so you can optimize toward your advertising objectives. Actions are grouped by category: the "Purchase" goal automatically includes every purchase action, online or in an app. Goals you set as account-default are used for bidding across all campaigns; others can be used in specific campaigns.',
  takeaways: [
    'Goals are groups of conversion actions.',
    'Account-default goals apply to every campaign.',
    'Bidding optimizes toward the chosen goals.',
  ],
  simple:
    'A conversion goal is a folder: all the "Purchase" actions go in one folder, all the "Lead" actions in another, and you tell Google which folders matter.',
  rule: {
    title: 'How do actions become goals?',
    paragraphs: [
      [
        'Google groups them by category. The "Purchase" goal ',
        { label: 'automatically includes all conversion actions', href: G.about },
        ' in the Purchase category, such as buying online or through an app.',
      ],
    ],
    example: [
      ['Set Purchase as an account-default goal, and every campaign bids toward purchases.'],
      ['A lead campaign can use a different goal just for itself.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Conversion goals: conversion actions grouped by category into goals, account-default goals apply to all campaigns, campaign-specific goals to one',
  },
  share: 'Conversion goals: what bidding aims at',
  tables: [
    {
      id: 'goal-levels',
      title: 'Account-default vs campaign-specific',
      intro: [["From Google's About conversion goals."]],
      head: ['Type', 'Used for'],
      rows: [
        ['Account-default goals', 'Bidding in all campaigns by default'],
        ['Campaign-specific goals', 'Bidding in chosen campaigns only'],
        ['Set when creating a campaign', 'Select and edit goals per campaign'],
      ],
    },
    {
      id: 'goal-ga4-import',
      title: 'Importing conversions from Google Analytics',
      intro: [['Requirements from the same article.']],
      head: ['Requirement', 'Detail'],
      rows: [
        ['Permissions', 'Admin in Google Ads, Edit in Analytics'],
        ['Events', 'Only events marked as key events'],
        ['Accounts', 'The right property linked to Google Ads'],
      ],
    },
  ],
  how: {
    title: 'Why it matters for bidding',
    paragraphs: [
      [
        'Account-default goals make sure all valuable conversions are counted across campaigns for Smart Bidding, which gives Google AI more data. Smart Bidding ',
        { label: 'uses advanced machine learning', href: G.smart },
        ' to set bids toward those conversions.',
      ],
      ['You can select and edit goals when you create a campaign, so each campaign optimizes for the results that matter to it.'],
    ],
    bullets: [
      ['Pick goals that match real business value.'],
      ['Use campaign-specific goals for different funnels.'],
      ['Check which goals each campaign uses.'],
    ],
  },
  mistakes: [
    { title: 'Weak actions in default goals', body: ['Bidding chases page views instead of sales.'] },
    { title: 'One goal for every campaign', body: ['Lead and sales campaigns need different goals.'] },
    { title: 'Importing non-key events', body: ['Only GA4 key events can be imported.'] },
  ],
  steps: [
    { title: 'Track first', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Primary or secondary', body: ['See ', { label: 'primary and secondary conversions', href: '/glossary/primary-secondary-conversions' }, '.'] },
    { title: 'Bidding on goals', body: ['See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, '.'] },
  ],
  faq: [
    { q: 'What is the difference between a goal and an action?', a: 'An action is one thing you count, like an online purchase. A goal groups related actions by category, like Purchase.' },
    { q: 'What is an account-default goal?', a: 'A goal used for bidding optimization across all campaigns in the account by default.' },
    { q: 'Can one campaign use a different goal?', a: 'Yes. Goals not set as account-default can still be used in specific campaigns.' },
  ],
  bottomLine:
    'Conversion goals tell Google Ads what success means. Put only real business results in account-default goals, and give campaigns with a different job their own goal.',
  related: ['conversion-tracking', 'primary-secondary-conversions', 'smart-bidding', 'conversion-value', 'maximize-conversions'],
  sources: [
    { label: 'Google Ads Help: About conversion goals', href: G.about },
    { label: 'Google Ads Help: About Smart Bidding', href: G.smart },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

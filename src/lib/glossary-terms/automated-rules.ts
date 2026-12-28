import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  setup: 'https://support.google.com/google-ads/answer/2472779',
  tips: 'https://support.google.com/google-ads/answer/16719424',
};

const term: GlossaryTerm = {
  slug: 'automated-rules',
  term: 'Automated rules',
  heading: 'What are automated rules in Google Ads?',
  aliases: ['automated rules', 'Google Ads automated rules', 'Google Ads rules', 'rules in Google Ads', 'scheduled rules'],
  short: 'Rules that change status, budgets or bids, or send emails, automatically when conditions you set are met',
  seoTitle: 'Automated Rules in Google Ads: Setup and Safe Use',
  description:
    'Automated rules change ad status, budgets and bids on a schedule when your conditions are met. See where to create them, the tips Google gives and why two rules on the same items clash.',
  definition:
    'Automated rules in Google Ads make account changes automatically based on settings and conditions you choose. A rule can change ad status, budgets or bids, or send an email when something happens, for example raising a keyword bid when the ad falls off the first page. Rules run once or on a schedule, such as daily or weekly.',
  takeaways: [
    'If this happens, change that, on a schedule.',
    'Can change status, budgets, bids or send emails.',
    'Two rules on the same items both run.',
  ],
  simple:
    'An automated rule is an instruction like "if the budget runs out by noon, tell me," that Google Ads follows for you.',
  rule: {
    title: 'What if two rules clash?',
    paragraphs: [
      [
        'Rules do not wait for each other. ',
        { label: "Rules don't have a way to prioritize themselves", href: G.tips },
        ', so two rules on the same items at the same time both make their changes.',
      ],
    ],
    example: [
      ['Google recommends scheduling such rules at different times of day.'],
      ['Several rules can work together when they run at different times.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Automated rules: a condition such as ad off the first page triggers an action such as raising the bid, run once or on a daily or weekly schedule',
  },
  share: 'Automated rules: if this, then that',
  tables: [
    {
      id: 'rules-tips',
      title: "Google's tips for rules",
      intro: [["From Google's Tips for using automated rules."]],
      head: ['Tip', 'Why'],
      rows: [
        ['Set min and max limits', 'Stops bids and budgets going too high or low'],
        ['Require enough data', 'Add a condition like impressions > X'],
        ['Preview before saving', 'A rule can change a large part of the account'],
        ['Run "one time" first', 'See the real impact before a recurring schedule'],
      ],
    },
    {
      id: 'rules-where',
      title: 'Where to create rules',
      intro: [["From Google's setup article."]],
      head: ['Place', 'How'],
      rows: [
        ['Tools menu', 'Rules, then the plus button'],
        ['Performance Max', 'Asset groups table, Edit, Create an automated rule'],
        ['App campaigns', 'Ad groups table, Edit, Create an automated rule'],
      ],
    },
  ],
  how: {
    title: 'How to size changes',
    paragraphs: [
      [
        'Google suggests matching the size of a change to how far you are from the goal: ',
        { label: 'small increments of 5% when closer to your goal and large increments of 20% otherwise', href: G.tips },
        '.',
      ],
      [
        'Rules can also just ',
        { label: 'trigger automated emails', href: G.setup },
        ' when conditions occur, so you watch without changing anything.',
      ],
    ],
    bullets: [
      ['Set limits on every bid or budget rule.'],
      ['Mind peak hours and weekdays.'],
      ['Do not stack rules on the same items.'],
    ],
  },
  mistakes: [
    { title: 'No limits', body: ['Repeated bid raises push CPCs up.'] },
    { title: 'Too little data', body: ['Add a minimum impressions condition.'] },
    { title: 'Clashing rules', body: ['Both run; schedule them apart.'] },
  ],
  steps: [
    { title: 'More control', body: ['See ', { label: 'Google Ads scripts', href: '/glossary/google-ads-scripts' }, '.'] },
    { title: 'What changed', body: ['See ', { label: 'change history', href: '/glossary/change-history' }, '.'] },
    { title: 'Bid by hand', body: ['See ', { label: 'Manual CPC', href: '/glossary/manual-cpc' }, '.'] },
  ],
  faq: [
    { q: 'What can automated rules change?', a: 'Ad status, budgets, bids and more. They can also send emails when conditions occur.' },
    { q: 'What happens if two rules run at once?', a: 'Both run and make their changes, because rules cannot prioritize themselves. Schedule them at different times.' },
    { q: 'How often can a rule run?', a: 'One time or on a recurring schedule, such as daily or weekly. Google suggests starting with one time.' },
  ],
  bottomLine:
    'Automated rules handle routine changes and alerts for you. Set limits, require enough data, preview first and keep rules on the same items apart.',
  related: ['google-ads-scripts', 'change-history', 'manual-cpc', 'bid-adjustments', 'daily-budget'],
  sources: [
    { label: 'Google Ads Help: Set up automated rules', href: G.setup },
    { label: 'Google Ads Help: Tips for using automated rules', href: G.tips },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

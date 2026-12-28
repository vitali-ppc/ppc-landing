import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The dog-sled example is Google's;
// the $50 budget example is made up.
const G = {
  about: 'https://support.google.com/google-ads/answer/2404244',
  pacing: 'https://support.google.com/google-ads/answer/16913225',
};

const term: GlossaryTerm = {
  slug: 'ad-scheduling',
  term: 'Ad scheduling',
  heading: 'What is ad scheduling in Google Ads?',
  aliases: ['ad scheduling', 'ad schedule', 'dayparting', 'Google Ads ad schedule', 'ad schedule bid adjustments'],
  short: 'A campaign setting that limits ads to chosen days and hours and lets you adjust bids by time',
  seoTitle: 'Ad Scheduling in Google Ads: Hours, Bids and Budget',
  description:
    'Ad scheduling limits when your ads run and lets you change bids by day and hour. See the default setting, how budgets pace with schedules since June 2026 and which campaigns cannot use it.',
  definition:
    'Ad scheduling in Google Ads sets the days and hours when a campaign can show ads, and lets you raise or lower bids for specific times. By default, campaigns run all day. App campaigns do not support it. With a schedule, the campaign still paces toward a monthly spend of 30.4 times the average daily budget.',
  takeaways: [
    'Choose days and hours when ads can run.',
    'Adjust bids up or down by time.',
    'Monthly pacing stays 30.4x the daily budget.',
  ],
  simple:
    'Ad scheduling is opening hours for your ads: they show only when you choose.',
  rule: {
    title: 'What happens to the budget?',
    paragraphs: [
      [
        'Since June 1, 2026, Google ',
        { label: 'will now attempt to spend up to this amount regardless of ad scheduling usage', href: G.pacing },
        ': up to 30.4 times the daily budget per month.',
      ],
    ],
    example: [
      ['Made-up example: a $50 daily budget can spend up to 30.4 x $50 = $1,520 a month.'],
      ['Turn off weekends, and the weekdays can spend more per day, but never over 2 x $50 = $100.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad scheduling made-up example: $50 daily budget, up to $1,520 a month, never more than $100 a day, ads only on chosen days and hours',
  },
  share: 'Ad scheduling: opening hours for your ads',
  tables: [
    {
      id: 'schedule-limits',
      title: 'Spending limits with a schedule',
      intro: [["From Google's budget pacing for Ad Scheduling article."]],
      head: ['Limit', 'Value'],
      rows: [
        ['Per day', 'Never more than 2x the daily budget'],
        ['Per month', 'Never more than 30.4x the daily budget'],
        ['Days turned off', 'No ads run on those days'],
      ],
    },
    {
      id: 'schedule-pacing-change',
      title: 'Who the June 2026 pacing change affects',
      intro: [['From the same article.']],
      head: ['Schedule type', 'Affected'],
      rows: [
        ['Turns campaigns off on some days', 'Yes'],
        ['Turns campaigns off for some hours', 'No'],
        ['Smart, Local Services, Hotel Commission', 'No'],
      ],
    },
  ],
  how: {
    title: 'How to set it',
    paragraphs: [
      [
        'Check "Day and Hour" performance on the Ad schedule page. In Google\'s example, a dog-sled tour business ',
        { label: 'get the best results between 8 and 11 a.m. on Tuesdays', href: G.about },
        ', so on Tuesdays it shows ads only then.',
      ],
      ['If no one searches your keywords during the scheduled time, your ads will not show.'],
    ],
    bullets: [
      ['Look at day and hour data first.'],
      ['Use bid adjustments for weaker hours.'],
      ['Recheck daily budgets after cutting days.'],
    ],
  },
  mistakes: [
    { title: 'Cutting days, same budget', body: ['Remaining days can now spend more.'] },
    { title: 'Using it on App campaigns', body: ['App campaigns do not support it.'] },
    { title: 'Guessing hours', body: ['Use Day and Hour data, not hunches.'] },
  ],
  steps: [
    { title: 'Bid by time', body: ['See ', { label: 'bid adjustments', href: '/glossary/bid-adjustments' }, '.'] },
    { title: 'Daily spend', body: ['See ', { label: 'daily budget', href: '/glossary/daily-budget' }, '.'] },
    { title: 'Spend over time', body: ['See ', { label: 'budget pacing', href: '/glossary/budget-pacing' }, '.'] },
  ],
  faq: [
    { q: 'What is the default ad schedule?', a: 'All day. Ads are eligible to appear throughout each calendar day until you set a schedule.' },
    { q: 'Does a schedule lower my monthly spend?', a: 'Not necessarily. Since June 1, 2026, Google tries to spend up to 30.4 times the daily budget per month even with days turned off.' },
    { q: 'Which campaigns cannot use ad scheduling?', a: 'App campaigns. Search, Display, Video, Shopping and Performance Max support it.' },
  ],
  bottomLine:
    'Ad scheduling decides when your ads run and how much you bid by hour. Since June 2026, turning days off no longer cuts monthly spend, so recheck the daily budget.',
  related: ['bid-adjustments', 'daily-budget', 'budget-pacing', 'campaign-types', 'automated-rules'],
  sources: [
    { label: 'Google Ads Help: About Ad Scheduling', href: G.about },
    { label: 'Google Ads Help: Changes to Google Ads budget pacing for Ad Scheduling', href: G.pacing },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

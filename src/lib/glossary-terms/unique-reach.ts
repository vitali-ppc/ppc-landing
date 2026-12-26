import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  reach: 'https://support.google.com/google-ads/answer/2472714',
  freq: 'https://support.google.com/google-ads/answer/9507337',
  dist: 'https://support.google.com/google-ads/answer/9936975',
};

const term: GlossaryTerm = {
  slug: 'unique-reach',
  term: 'Unique reach',
  heading: 'What is unique reach in Google Ads?',
  aliases: ['unique reach', 'unique users', 'reach and frequency', 'avg. impr. freq. per user'],
  short: 'How many different people saw your ads, counted across devices, and how often each saw them',
  seoTitle: 'What Is Unique Reach in Google Ads? Users and Frequency',
  description:
    'Unique reach counts how many different people saw your ads, across devices and TV co-viewing. See how frequency is calculated and the 92-day limit.',
  definition:
    'Unique reach is how many different people saw your ads in a period, counted as people, not cookies, across devices and including people watching together on connected TVs. Google Ads reports it as "Unique users", with average impression frequency per user. It is available for Display, Demand Gen, Video and App campaigns, not Search, Shopping or Performance Max.',
  takeaways: [
    'Frequency = impressions / unique users. Google\'s example: 1,000 / 200 = 5.',
    'Reach metrics work for date ranges up to 92 days; frequency distribution up to 31.',
    'Not available for Search, Shopping or Performance Max campaigns.',
  ],
  simple:
    'Impressions count how many times the ad was shown. Unique reach counts how many different people saw it. If 200 people saw it 1,000 times, each saw it 5 times on average.',
  rule: {
    title: 'How is frequency calculated?',
    paragraphs: [
      [
        'Average impression frequency per user is ',
        { label: 'total impressions divided by unique users in the same window', href: G.freq },
        '. The 7-day and 30-day versions look back 7 or 30 days from each day.',
      ],
      [
        'Unique users are estimated with ',
        { label: 'statistical models of behavior across browsers and devices', href: G.reach },
        ', and a minimum number of users must be reached before any data is reported.',
      ],
    ],
    example: [
      [
        'Google\'s example: a campaign has 1,000 impressions and 200 unique users in the past 7 days. Average frequency for 7 days is 1,000 / 200 = 5.',
      ],
      [
        'Over two days: 1,400 impressions and 700 users, then 1,000 and 200. Frequency = (1,400 + 1,000) / (700 + 200) = 2.7.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Unique reach example from Google: 1,000 impressions and 200 unique users in 7 days give an average frequency of 5',
  },
  share: 'Unique reach: people, not impressions',
  tables: [
    {
      id: 'reach-metrics',
      title: 'Reach and frequency metrics',
      intro: [['Columns under "Reach and frequency metrics".']],
      head: ['Metric', 'Shows', 'Limit'],
      rows: [
        ['Unique users', 'Different people reached', '92 days max'],
        ['Avg. impr. freq. / user', 'Times each saw the ad', '92 days max'],
        ['Freq. / user (7 days)', 'Rolling weekly frequency', 'Daily after 3 days'],
        ['Frequency distribution', 'People at 1+, 2+ ... 10+', '31 days max'],
      ],
      outro: [
        [
          'Google calls ',
          { label: 'the 7-day frequency the most accurate metric', href: G.freq },
          ' for Target frequency campaigns.',
        ],
      ],
    },
    {
      id: 'reach-limits',
      title: 'When you will not see reach data',
      intro: [['Requirements from Google.']],
      head: ['Case', 'Why', 'Fix'],
      rows: [
        ['Date range over 92 days', 'Reach is capped at 92 days', 'Shorten the range'],
        ['Under 10,000 impressions', 'Brand Report needs more', 'Wait for volume'],
        ['Search, Shopping, PMax', 'Not supported', 'Use Video or Display'],
      ],
      outro: [['Reach and frequency data is kept for 3 years.']],
    },
  ],
  how: {
    title: 'How to use unique reach',
    paragraphs: [
      [
        'Add the columns from "Reach and frequency metrics" on the Campaigns page, or open ',
        { label: 'Brand Report under Insights and reports', href: G.reach },
        ' for reach deduplicated across campaigns.',
      ],
      [
        'In the frequency distribution, ',
        { label: 'the "1+" bucket always equals unique users', href: G.dist },
        '; Google notes the two can differ by about 2% because they come from different sources.',
      ],
      [
        'Do not add unique users across campaigns: one person can be counted in several. Use Brand Report for the combined figure.',
      ],
    ],
    bullets: [
      ['Pick a range of 92 days or less.'],
      ['Add Unique users and Avg. impr. freq. / user.'],
      ['Check the 7-day frequency for weekly pressure.'],
      ['Read the distribution for 3+ and 5+ viewers.'],
      ['Use Brand Report for cross-campaign totals.'],
    ],
  },
  mistakes: [
    { title: 'Ranges over 92 days', body: ['Reach columns go blank, which is not zero reach.'] },
    { title: 'Summing campaigns', body: ['The same person is counted in each.'] },
    { title: 'Using it for Search', body: ['Search, Shopping and PMax are not supported.'] },
    { title: 'Ignoring frequency', body: ['High reach at 10+ views can mean wasted impressions.'] },
  ],
  steps: [
    { title: 'Set the range', body: ['Up to 92 days, or 31 for distribution.'] },
    { title: 'Watch frequency', body: ['Impressions / unique users.'] },
    {
      title: 'Cap if too high',
      body: ['See ', { label: 'frequency capping', href: '/glossary/frequency-capping' }, '.'],
    },
    { title: 'Deduplicate', body: ['Use Brand Report across campaigns.'] },
  ],
  faq: [
    { q: 'What is unique reach?', a: 'The number of different people who saw your ads, counted across devices and connected TV co-viewing.' },
    { q: 'How is average frequency calculated?', a: 'Impressions divided by unique users. Google\'s example: 1,000 / 200 = 5.' },
    { q: 'Why is my unique reach blank?', a: 'Usually the date range is over 92 days, or the campaign is Search, Shopping or Performance Max.' },
    { q: 'Can I add unique users across campaigns?', a: 'No. One person can be counted in several campaigns; use Brand Report for deduplicated reach.' },
  ],
  bottomLine:
    'Unique reach tells you how many people you actually reached and how often. Keep ranges under 92 days, never sum campaigns, and watch frequency as closely as reach.',
  related: ['frequency-capping', 'viewability', 'trueview-ads', 'demand-gen'],
  sources: [
    { label: 'Google Ads Help: Measuring reach and frequency', href: G.reach },
    { label: 'Google Ads Help: About avg. impr. freq. per user (7 or 30 days)', href: G.freq },
    { label: 'Google Ads Help: About frequency distribution', href: G.dist },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

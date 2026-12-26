import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  use: 'https://support.google.com/google-ads/answer/6034106',
  def: 'https://support.google.com/google-ads/answer/117579',
  reach: 'https://support.google.com/google-ads/answer/2472714',
  vrc: 'https://support.google.com/google-ads/answer/10510238',
  groups: 'https://support.google.com/google-ads/answer/17114478',
};

const term: GlossaryTerm = {
  slug: 'frequency-capping',
  term: 'Frequency capping',
  heading: 'What is frequency capping?',
  inline: 'frequency capping',
  aliases: ['frequency capping', 'Frequency capping', 'frequency caps', 'frequency cap', 'Frequency cap'],
  short: 'A limit on how many times one person sees your ad in a day, week or month',
  seoTitle: 'What Is Frequency Capping in Google Ads?',
  description:
    'Frequency capping limits how often one person sees your ad per day, week or month. Where it works in Google Ads, how to choose a cap, and an example.',
  definition:
    'Frequency capping is a limit on how many times the same person can see your ad in a set period, for example 3 times a week. In Google Ads you can set it for Display and Video campaigns. It stops you from paying to show one ad to the same people again and again.',
  takeaways: [
    'Google Ads supports caps in Display and Video campaigns. Demand Gen does not have them.',
    'A cap is a ceiling, not a goal. If you want people to see the ad a certain number of times, that is target frequency.',
    'There is no perfect number. Read the frequency report first, then cut the part where extra views bring nothing.',
  ],
  simple:
    'A song on the radio is nice the first three times. By the twentieth you change the station. Frequency capping is a rule for the DJ: not more than three times a week for the same listener. The other minutes go to people who have not heard it yet.',
  rule: {
    title: 'What does a frequency cap change?',
    paragraphs: [
      [
        'The number behind it is average frequency: impressions / people reached. The average hides a lot. Eight views on average can mean that most people saw the ad twice and a small group saw it forty times.',
      ],
      [
        'A cap removes that tail. Google stops showing the campaign to that person, so the budget can go to other people. If your audience is small, there may be no other people, and then the campaign simply spends less. So the cap and the size of the audience always belong together.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a furniture shop spends $600 on Display at $5 for 1,000 viewable impressions. That buys $600 / $5 x 1,000 = 120,000 impressions. They reach 10,000 people, so the average frequency is 120,000 / 10,000 = 12 a month.',
      ],
      [
        'With a cap of 4 a month the same 120,000 impressions need at least 120,000 / 4 = 30,000 people: three times the reach for the same money. But if the remarketing list has only 10,000 people, the cap allows 10,000 x 4 = 40,000 impressions, and the campaign can spend only $200 of the $600.',
      ],
    ],
  },
  diagram: {
    height: 450,
    alt: 'Frequency capping example: 120,000 impressions reach 10,000 people 12 times each without a cap, or 30,000 people 4 times each with a cap of 4',
  },
  share: 'Frequency = impressions / people reached',
  tables: [
    {
      id: 'frequency-capping-campaigns',
      title: 'Which Google Ads campaigns support frequency capping?',
      intro: [['Google names two campaign types on its help page.']],
      head: ['Campaign', 'Level', 'What counts'],
      rows: [
        ['Display', 'Campaign, ad group or ad', 'Viewable impressions'],
        ['Video', 'Campaign only', 'Impressions, views or both'],
        ['Demand Gen', 'Not supported', '-'],
        ['Search, Shopping, PMax', 'Not on the list', '-'],
      ],
      outro: [
        [
          'In Display an ad that loaded but was never on the screen ',
          { label: 'does not count towards the cap', href: G.use },
          '.',
        ],
      ],
    },
    {
      id: 'frequency-cap-vs-target',
      title: 'What is the difference between a frequency cap and target frequency?',
      intro: [['Both talk about views per person, but they pull in opposite directions.']],
      head: ['', 'Frequency cap', 'Target frequency'],
      rows: [
        ['Meaning', 'Not more than', 'About this many on average'],
        ['Goal', 'Less waste', 'People remember the brand'],
        ['Where', 'Display, Video', 'Video reach campaigns'],
        ['Range', 'You choose', '2 to 7 a week or 4 to 12 a month'],
      ],
      outro: [
        [
          'The range is from the ',
          { label: 'Video reach campaign page', href: G.vrc },
          '. For groups of video campaigns Google recommends ',
          { label: 'a target of 3 a week', href: G.groups },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does frequency capping work in Google Ads?',
    paragraphs: [
      [
        'In a Display campaign you have two choices: ',
        { label: 'let Google Ads optimize how often your ads show', href: G.use },
        ', which Google recommends, or set your own limit per day, week or month. In a Video campaign you set the limit for the whole campaign.',
      ],
      [
        'To count, Google has to recognise the person. In Video the cap applies to signed-in users, or to devices when the user is signed out. In Display it uses third-party cookies by default, and where they are missing it ',
        { label: 'estimates with first-party cookies', href: G.def },
        '. Someone who clears cookies or uses another browser can be counted as a new person, so a cap of 3 is close to 3 and not exact.',
      ],
      [
        'In Display, caps of separate campaigns do not add up: two campaigns with 3 a week each can show the same person six ads. In Video, impressions of the same videos in other Video campaigns count toward the cap.',
      ],
    ],
    bullets: [
      ['You choose a number, a period and, in Display, the level.'],
      ['Google Ads counts viewable impressions, or views, for each person.'],
      ['When a person reaches the limit, the ad skips them.'],
      ['Google stops showing it to them, so the budget can go to others.'],
      ['When the period ends, the count starts again.'],
    ],
  },
  mistakes: [
    {
      title: 'A cap on a tiny audience',
      body: [
        'As in the example, a strict cap on a small remarketing list stops the spend. Make the audience wider or lower the budget at the same time.',
      ],
    },
    {
      title: 'Treating a cap as a goal',
      body: ['A cap of 10 does not mean people will see the ad 10 times. Many will see it once. For a planned number of views use target frequency.'],
    },
    {
      title: 'Fighting boredom with a cap only',
      body: ['If people are tired of the picture, a new picture helps more than a lower number. Change the creative first when the audience is small.'],
    },
    {
      title: 'Reading reach for too long a period',
      body: [
        'Google gives reach and frequency for ',
        { label: '92 days at most', href: G.reach },
        ' for most metrics, and frequency distribution for 31 days at most. A zero or an empty cell for a longer period is not a real result.',
      ],
    },
  ],
  steps: [
    {
      title: 'Read the current frequency',
      body: [
        'Add the columns for unique users and average impression frequency per user, for the last 30 days. For target frequency campaigns Google prefers ',
        { label: 'the 7-day average and the distribution', href: G.reach },
        ' (1+, 2+, 3+ and so on).',
      ],
    },
    {
      title: 'Find where it stops paying',
      body: ['Compare months or campaigns with different frequency. If cost per conversion grows while frequency grows, you have found your zone.'],
    },
    {
      title: 'Set a soft cap first',
      body: ['If the average is 12 a month, start with 6 to 8, not with 2. In Display open campaign settings and look for frequency management.'],
    },
    {
      title: 'Check reach, spend and conversions',
      body: ['After two to four weeks reach should be higher. If spend fell instead, the audience is too small for this cap.'],
    },
  ],
  faq: [
    {
      q: 'What is a good frequency cap?',
      a: 'There is no universal number. Take your current average, lower it by a third or a half, and compare the cost per conversion after a few weeks.',
    },
    {
      q: 'Can I set a frequency cap in Performance Max or Demand Gen?',
      a: 'Google says Demand Gen does not support frequency capping, and Performance Max is not among the campaign types it lists. Caps are for Display and Video campaigns.',
    },
    {
      q: 'Is frequency capping exact?',
      a: 'No. It depends on recognising the same person, through sign-in or cookies, so some people will see the ad more often than the cap says.',
    },
    {
      q: 'Does a frequency cap save money?',
      a: 'It moves money from repeated views to new people. Total spend falls only when there are not enough other people to reach.',
    },
  ],
  bottomLine:
    'Frequency capping keeps a Display or Video budget from circling around the same people. Look at your real average first, set a soft cap, and make sure the audience is big enough to take the views you free up.',
  related: ['demand-gen', 'customer-match', 'performance-max', 'micro-conversions'],
  sources: [
    { label: 'Google Ads Help: Use frequency capping', href: G.use },
    { label: 'Google Ads Help: Frequency capping, definition', href: G.def },
    { label: 'Google Ads Help: Measuring reach and frequency', href: G.reach },
    { label: 'Google Ads Help: Create a Video reach campaign', href: G.vrc },
    { label: 'Google Ads Help: Reach and frequency with video campaign groups', href: G.groups },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

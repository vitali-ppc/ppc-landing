import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  metrics: 'https://support.google.com/google-ads/answer/7029393',
  method: 'https://support.google.com/google-ads/answer/17262722',
};

const term: GlossaryTerm = {
  slug: 'viewability',
  term: 'Viewability',
  heading: 'What is viewability?',
  aliases: ['viewability', 'Viewability', 'viewable impressions', 'Active View', 'viewable rate'],
  short: 'Whether an ad could actually be seen: at least half of it on screen for 1 second, or 2 seconds for video',
  seoTitle: 'What Is Viewability? Viewable Rate and Active View',
  description:
    'Viewability tells you if an ad could be seen at all. See what counts as viewable in Google Ads, how viewable rate works, and the column people misread.',
  definition:
    'Viewability measures whether an ad had a chance to be seen. In Google Ads an impression is viewable when at least 50% of a display ad is on screen for 1 second, or 50% of a video ad for 2 seconds. Google measures this with Active View and reports it as viewable impressions and viewable rate.',
  takeaways: [
    'Display: 50% of the ad in view for 1 second. Video: 50% for 2 seconds. Very large display ads: 30%.',
    'Viewable rate = viewable impressions / measurable impressions, not / all impressions.',
    'Viewable does not mean seen. Active View cannot tell if a person was looking at the screen.',
  ],
  simple:
    'A poster at the bottom of a pile of flyers is "printed" but nobody can see it. Viewability counts only the posters that were on top of the pile long enough for someone to notice them.',
  rule: {
    title: 'How is viewable rate calculated?',
    paragraphs: [
      [
        'Not every impression can be measured. Some sites, apps or devices do not let Active View check. So Google splits impressions into measurable and non-measurable, and calculates ',
        { label: 'viewable rate from the measurable ones only', href: G.metrics },
        '.',
      ],
      [
        'There is a second column that looks similar: viewable impression distribution. It divides by all impressions, measurable or not. Google writes that ',
        { label: 'this is not the viewability rate of your ad', href: G.metrics },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): 10,000 impressions, 8,000 of them measurable, 5,600 viewable. Viewable rate is 5,600 / 8,000 = 70%. Viewable impression distribution is 5,600 / 10,000 = 56%.',
      ],
      [
        'If the impressions cost $40, the CPM is $40 / 10 = $4.00, but you paid $40 / 5.6 = $7.14 per 1,000 viewable impressions. That second number is what attention really cost.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Viewability example: 10,000 impressions, 8,000 measurable, 5,600 viewable. Viewable rate is 5,600 / 8,000 = 70%, distribution is 5,600 / 10,000 = 56%',
  },
  share: 'Viewable rate = viewable / measurable impressions',
  tables: [
    {
      id: 'what-counts',
      title: 'What counts as a viewable impression?',
      intro: [['The rules come from the industry standards of the IAB and MRC. Google uses them in Active View.']],
      head: ['Ad type', 'In view', 'For at least'],
      rows: [
        ['Display', '50% of pixels', '1 second in a row'],
        ['Large display, over 242,500 px', '30% of pixels', '1 second'],
        ['Video in-stream', '50% of the ad', '2 seconds of playback'],
      ],
      outro: [
        [
          'The 30% rule for large ads ',
          { label: 'applies on desktop', href: G.method },
          '. A 970 x 250 banner is exactly 242,500 pixels, so it still needs 50%.',
        ],
      ],
    },
    {
      id: 'rate-vs-distribution',
      title: 'Viewable rate vs viewable distribution',
      intro: [['Two columns, one word in common, different math. With the example above:']],
      head: ['Column', 'Divides by', 'Example'],
      rows: [
        ['Viewable rate', 'Measurable impressions', '70%'],
        ['Viewable impr. distribution', 'All impressions', '56%'],
        ['Measurable rate', 'All impressions', '80%'],
      ],
      outro: [['Compare viewable rate between campaigns. Use distribution only if you want to know about all impressions, including the ones nobody could measure.']],
    },
  ],
  how: {
    title: 'How does Google Ads measure viewability?',
    paragraphs: [
      [
        'Active View code is ',
        { label: 'built into Google ad tags and SDKs', href: G.method },
        ', so you set nothing up. It watches the ad position, scrolling, resizing and tab switches, and sends a signal when the viewable rule is met. Invalid traffic, like bots, is removed before the counts are reported.',
      ],
      [
        'To see the numbers, ',
        { label: 'add the Viewability columns', href: G.metrics },
        ' to your table. For Demand Gen and most Video campaigns, viewable rate shows "--" until you segment by Ad format, because Shorts and in-stream should not be compared.',
      ],
      [
        'Typical reasons for non-viewable impressions, as Google lists them: ',
        { label: 'ads below the fold that nobody scrolls to, tabs opened and left quickly, sites not made for phones', href: G.method },
        '.',
      ],
    ],
    bullets: [
      ['Your ad loads on a page or in a video.'],
      ['Active View checks if it can measure this place.'],
      ['It watches how much of the ad is on screen and for how long.'],
      ['When 50% is visible for 1 second (video: 2), it counts a viewable impression.'],
      ['Google Ads divides viewable by measurable: this is viewable rate.'],
    ],
  },
  mistakes: [
    { title: 'Using the distribution column as the rate', body: ['It divides by all impressions, so it is always lower. 56% distribution can be 70% viewable rate.'] },
    { title: 'Treating non-measurable as unseen', body: ['Non-measurable only means Active View could not check. The ad may or may not have been seen.'] },
    { title: 'Thinking viewable means watched', body: ['Half an ad for one second is the minimum. It says the ad could be seen, not that someone paid attention.'] },
    { title: 'Comparing formats together', body: ['Shorts and in-stream behave differently. Segment by Ad format before you compare viewability.'] },
  ],
  steps: [
    { title: 'Add the columns', body: ['In Columns, Viewability, add viewable impressions, measurable impressions, viewable rate and average viewable CPM.'] },
    { title: 'Find weak placements', body: ['In the placement report, sort by impressions and look at viewable rate. Exclude places with many impressions and a low rate.'] },
    { title: 'Look at viewable CPM', body: ['A cheap CPM with low viewability can cost more per viewable impression than an expensive one.'] },
    {
      title: 'Then look at results',
      body: ['Viewability is a first filter, not a goal. Judge campaigns by ', { label: 'conversions', href: '/glossary/conversion-tracking' }, ' or reach.'],
    },
  ],
  faq: [
    { q: 'What is a viewable impression?', a: 'An impression where at least 50% of the ad was on screen for at least 1 second for display, or 2 seconds for video.' },
    { q: 'How is viewable rate calculated?', a: 'Viewable impressions divided by measurable impressions. 5,600 viewable out of 8,000 measurable is 70%.' },
    { q: 'What is Active View?', a: 'Google technology that checks if an ad was viewable. It is built into Google ad tags and the YouTube player.' },
    { q: 'Does a viewable impression mean someone saw the ad?', a: 'No. It means the ad could be seen. Google says Active View cannot guarantee that a person was looking.' },
  ],
  bottomLine:
    'Viewability tells you how much of what you paid for could be seen at all. Use viewable rate, not the distribution column, compare by format, and look at the cost per 1,000 viewable impressions before you call a placement cheap.',
  related: ['demand-gen', 'bumper-ads', 'contextual-targeting', 'frequency-capping', 'click-through-rate'],
  sources: [
    { label: 'Google Ads Help: Understanding viewability and Active View reporting metrics', href: G.metrics },
    { label: 'Google Ads Help: Active View description of methodology', href: G.method },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

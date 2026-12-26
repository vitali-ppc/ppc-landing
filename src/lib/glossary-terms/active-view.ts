import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26. The metrics side is on the viewability page;
// this page is about the technology and its three buckets.
const G = {
  method: 'https://support.google.com/google-ads/answer/17262722',
  metrics: 'https://support.google.com/google-ads/answer/7029393',
};

const term: GlossaryTerm = {
  slug: 'active-view',
  term: 'Active View',
  heading: 'What is Active View in Google Ads?',
  aliases: ['Active View', 'active view', 'Active View measurement', 'Active View impressions'],
  short: 'Google\'s technology that checks if display and video ads could be seen, built into Google ad tags and YouTube',
  seoTitle: 'What Is Active View in Google Ads? How It Measures',
  description:
    'Active View is the Google technology that checks if an ad was viewable. See how it sorts impressions into three buckets and where it cannot measure.',
  definition:
    'Active View is the technology Google uses on YouTube and on Google Display Network sites and apps to check whether an ad could be seen. It is built into Google ad tags, SDKs and the YouTube player, so you set nothing up. It sorts every impression into viewable, non-viewable or non-measurable, and Google Ads builds its viewability metrics from those three buckets.',
  takeaways: [
    'Active View is the measuring tool. Viewable impressions and viewable rate are the numbers it produces.',
    'Every impression lands in one of three buckets: viewable, non-viewable or non-measurable.',
    'It follows IAB and MRC standards: 50% of a display ad for 1 second, 50% of a video for 2 seconds.',
  ],
  simple:
    'Active View is a small camera inside every Google ad. It checks whether the ad was on the screen long enough to be seen. If the camera cannot see, it says so, instead of guessing.',
  rule: {
    title: 'What are the three Active View buckets?',
    paragraphs: [
      [
        'Active View measures ',
        { label: 'three required buckets: viewable, non-viewable and non-measurable impressions', href: G.method },
        '. All other viewability metrics are calculated from these three.',
      ],
      [
        'When the code cannot measure, ',
        { label: 'it sends a signal that the impression is non-measurable and stops watching', href: G.method },
        '. When it can, it follows the ad position, scrolling, resizing and tab switches until the viewable rule is met.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): 2,000 impressions. Active View puts 1,200 in viewable, 500 in non-viewable and 300 in non-measurable.',
      ],
      [
        'Measurable is 1,200 + 500 = 1,700, so the viewable rate is 1,200 / 1,700 = 70.6%. The 300 non-measurable ones are not counted as unseen, just as unknown.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Active View example: 2,000 impressions sorted into 1,200 viewable, 500 non-viewable and 300 non-measurable. Viewable rate is 1,200 / 1,700 = 70.6%',
  },
  share: 'Active View: viewable, non-viewable, non-measurable',
  tables: [
    {
      id: 'where-active-view-works',
      title: 'Where does Active View measure?',
      intro: [['From Google\'s Active View methodology.']],
      head: ['Ads', 'How it measures', 'Note'],
      rows: [
        ['Display on websites', 'Code in Google ad tags', 'Watches scroll, tabs'],
        ['Display in apps', 'Google Mobile Ads SDK', 'Nearly 100% measurable'],
        ['Video in-stream', 'IMA SDK and YouTube player', 'Watches playback too'],
        ['Offline YouTube playback', 'Not measured', 'Not eligible'],
      ],
      outro: [
        [
          'Active View does not separate ',
          { label: 'autoplay views from click-to-play views', href: G.method },
          ' in viewability reports for video.',
        ],
      ],
    },
    {
      id: 'active-view-vs-viewability',
      title: 'Active View vs viewability',
      intro: [['Two words often used as one.']],
      head: ['Point', 'Active View', 'Viewability'],
      rows: [
        ['What it is', 'The measuring technology', 'The result'],
        ['You see it as', 'Column names', 'Rates and counts'],
        ['You set it up', 'No, built in', 'Add columns'],
      ],
      outro: [
        [
          'For the numbers and how to read them, see our page on ',
          { label: 'viewability', href: '/glossary/viewability' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Active View work?',
    paragraphs: [
      [
        'Google built Active View to measure viewable impressions by ',
        { label: 'IAB and MRC standards', href: G.method },
        '. The code checks two things: how much of the ad is on screen and for how long. On modern browsers it uses the Intersection Observer Web API.',
      ],
      [
        'Before reporting, ',
        { label: 'invalid traffic is removed', href: G.method },
        ' from total, viewable and measurable impressions. Raw viewability data is kept for 30 days so Google can reprocess it if a system issue is found.',
      ],
      [
        'In Google Ads you see the results in the ',
        { label: 'Viewability columns', href: G.metrics },
        ': viewable impressions, measurable impressions, viewable rate and average viewable CPM.',
      ],
    ],
    bullets: [
      ['An ad loads through a Google tag, SDK or the YouTube player.'],
      ['Active View checks if it can measure this place.'],
      ['If not: non-measurable. If yes: it watches the ad on screen.'],
      ['50% for 1 second (video: 2 seconds) makes it viewable.'],
      ['Invalid traffic is removed, then the counts reach your reports.'],
    ],
  },
  mistakes: [
    { title: 'Treating non-measurable as non-viewable', body: ['Non-measurable means unknown. Only non-viewable means the ad did not meet the rule.'] },
    { title: 'Looking for an Active View setting', body: ['There is none. The code is built into Google tags and SDKs.'] },
    { title: 'Expecting it everywhere', body: ['Offline YouTube playback, for example, is not eligible for Active View measurement.'] },
    { title: 'Reading it as attention', body: ['Active View checks if the ad could be seen, not if someone looked at it.'] },
  ],
  steps: [
    { title: 'Add the Viewability columns', body: ['Viewable, measurable and total impressions show all three buckets.'] },
    { title: 'Check measurability', body: ['If many impressions are non-measurable, your viewable rate rests on a small part of traffic.'] },
    { title: 'Compare by placement', body: ['Placements with low viewable rates are candidates for exclusion.'] },
    {
      title: 'Read the rates right',
      body: ['Use viewable rate, not distribution. See ', { label: 'viewability', href: '/glossary/viewability' }, '.'],
    },
  ],
  faq: [
    { q: 'What is Active View in Google Ads?', a: 'Google\'s technology on YouTube and Display Network sites and apps that checks if an ad could be seen, built into Google ad tags and SDKs.' },
    { q: 'What does Active View measure?', a: 'It sorts impressions into viewable, non-viewable and non-measurable, using IAB and MRC standards.' },
    { q: 'Do I need to set up Active View?', a: 'No. The measurement code is built into Google ad tags, SDKs and the YouTube player.' },
    { q: 'Does Active View filter bots?', a: 'Yes. Invalid traffic is removed before Google reports total, viewable and measurable impressions.' },
  ],
  bottomLine:
    'Active View is the measuring tool behind every viewability number in Google Ads. Look at all three buckets, not only the viewable one, and treat non-measurable impressions as unknown, not as unseen.',
  related: ['viewability', 'demand-gen', 'bumper-ads', 'contextual-targeting'],
  sources: [
    { label: 'Google Ads Help: Active View description of methodology', href: G.method },
    { label: 'Google Ads Help: Understanding viewability and Active View reporting metrics', href: G.metrics },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

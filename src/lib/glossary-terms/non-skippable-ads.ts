import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  ns: 'https://support.google.com/google-ads/answer/11462260',
  formats: 'https://support.google.com/google-ads/answer/2375464',
};

const term: GlossaryTerm = {
  slug: 'non-skippable-ads',
  term: 'Non-skippable ads',
  heading: 'What are non-skippable in-stream ads?',
  aliases: ['non-skippable ads', 'non-skippable in-stream ads', 'non skippable ads', 'non-skippable video ads'],
  short: 'YouTube video ads viewers cannot skip, paid per impression, in lengths of 6, 15 or 30 seconds',
  seoTitle: 'What Are Non-Skippable In-Stream Ads on YouTube?',
  description:
    'Non-skippable in-stream ads are YouTube video ads viewers cannot skip. See the 6, 15 and 30 second formats, how you pay (Target CPM) and when they fit.',
  definition:
    'Non-skippable in-stream ads are YouTube video ads that play before, during or after other videos and cannot be skipped, so viewers see the whole message. Google lists three formats: bumper ads up to 6 seconds, standard ads of 7 to 15 seconds, and 16 to 30 second ads on connected TV. You pay per thousand impressions with Target CPM.',
  takeaways: [
    'Three lengths: up to 6 seconds, 7 to 15 seconds, 16 to 30 seconds on TV screens.',
    'Bidding is Target CPM: you pay for impressions, not views.',
    'Objective: "YouTube reach, views, and engagements".',
  ],
  simple:
    'A non-skippable ad is a short TV spot before a YouTube video. There is no skip button, so it has to be short and say its point fast.',
  rule: {
    title: 'How long can a non-skippable ad be?',
    paragraphs: [
      [
        'Google\'s non-skippable page lists ',
        { label: 'bumper up to 6 seconds, standard 7 to 15 seconds, and 16 to 30 seconds on connected TV', href: G.ns },
        ', and says the ad should be 30 seconds or shorter.',
      ],
      [
        'Google\'s video formats overview gives a wider range, ',
        { label: '15 to 60 seconds depending on the campaign subtype', href: G.formats },
        '. Check the limit shown when you build the campaign.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a brand with a 15-second spot runs it as a standard non-skippable ad on phones and computers.',
      ],
      [
        'For TV screens it adds a 30-second cut. Google lets you mix 6, 15 and 30 second videos in one non-skippable campaign.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Non-skippable in-stream formats from Google: bumper up to 6 seconds, standard 7 to 15 seconds, 30-second ads on connected TV; all paid by Target CPM',
  },
  share: 'Non-skippable ads: 6, 15 or 30 seconds',
  tables: [
    {
      id: 'non-skippable-formats',
      title: 'Non-skippable formats',
      intro: [['From Google\'s non-skippable in-stream page.']],
      head: ['Format', 'Length', 'Where'],
      rows: [
        ['Bumper', 'Up to 6 seconds', 'All devices'],
        ['Standard non-skippable', '7 to 15 seconds', 'All devices'],
        ['30-second non-skippable', '16 to 30 seconds', 'Connected TV'],
      ],
      outro: [
        [
          'More on the shortest one: ',
          { label: 'bumper ads', href: '/glossary/bumper-ads' },
          '.',
        ],
      ],
    },
    {
      id: 'skippable-vs-non',
      title: 'Skippable vs non-skippable',
      intro: [['From Google\'s video formats page.']],
      head: ['Point', 'Skippable', 'Non-skippable'],
      rows: [
        ['Skip button', 'After 5 seconds', 'None'],
        ['You pay', 'Per view or impression', 'Per impression'],
        ['Best for', 'Attention, action', 'Full message, reach'],
      ],
      outro: [
        [
          'See ',
          { label: 'skippable in-stream ads', href: '/glossary/skippable-in-stream-ads' },
          ' for the other side.',
        ],
      ],
    },
  ],
  how: {
    title: 'When to use non-skippable ads',
    paragraphs: [
      [
        'Google suggests them when ',
        { label: 'you want viewers to see the entire message without skipping', href: G.formats },
        '. They appear on YouTube, in eligible gaming breaks on YouTube Playables, and on Google video partners.',
      ],
      [
        'Because nobody can skip, a weak or long ad annoys people. Short, clear spots fit best: say the brand and the point in the first seconds.',
      ],
      [
        'On desktop you can add a ',
        { label: 'companion banner', href: '/glossary/companion-banner' },
        ' of 300 x 60 next to the ad.',
      ],
    ],
    bullets: [
      ['Choose the "YouTube reach, views, and engagements" objective.'],
      ['Pick the non-skippable format.'],
      ['Upload a public or unlisted YouTube video.'],
      ['Set a Target CPM bid.'],
      ['Add a 30-second cut for TV screens if you have one.'],
    ],
  },
  mistakes: [
    { title: 'Using a long ad cut', body: ['30 seconds without a skip button feels long.'] },
    { title: 'Judging by clicks', body: ['These ads are bought for reach and full message.'] },
    { title: 'Late branding', body: ['Show the brand early.'] },
    { title: 'No frequency cap', body: ['The same unskippable ad over and over annoys viewers.'] },
  ],
  steps: [
    { title: 'Cut 6 and 15 seconds', body: ['Short versions of your spot.'] },
    { title: 'Add a TV cut', body: ['16 to 30 seconds for connected TV.'] },
    {
      title: 'Cap frequency',
      body: ['See ', { label: 'frequency capping', href: '/glossary/frequency-capping' }, '.'],
    },
    {
      title: 'Measure reach',
      body: ['See ', { label: 'unique reach', href: '/glossary/unique-reach' }, '.'],
    },
  ],
  faq: [
    { q: 'What are non-skippable in-stream ads?', a: 'YouTube video ads that play before, during or after other videos and cannot be skipped.' },
    { q: 'How long can non-skippable ads be?', a: 'Google lists up to 6, 7 to 15, and 16 to 30 seconds on connected TV; its overview page says up to 60 seconds depending on subtype.' },
    { q: 'How do you pay for non-skippable ads?', a: 'With Target CPM bidding, so you pay per thousand impressions.' },
    { q: 'Are bumper ads non-skippable?', a: 'Yes. Bumper ads are the up to 6 second non-skippable format.' },
  ],
  bottomLine:
    'Non-skippable ads buy a guaranteed full message at a cost per impression. Keep them short, show the brand early, and cap frequency so the message does not turn into an irritation.',
  related: ['bumper-ads', 'skippable-in-stream-ads', 'trueview-ads', 'companion-banner', 'frequency-capping'],
  sources: [
    { label: 'Google Ads Help: Non-skippable in-stream ads', href: G.ns },
    { label: 'Google Ads Help: About video ad formats', href: G.formats },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

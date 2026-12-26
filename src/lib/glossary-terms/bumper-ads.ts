import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  formats: 'https://support.google.com/google-ads/answer/2375464',
  nonskip: 'https://support.google.com/google-ads/answer/11462260',
  topics: 'https://support.google.com/google-ads/answer/2497832',
};

const term: GlossaryTerm = {
  slug: 'bumper-ads',
  term: 'Bumper ads',
  heading: 'What are bumper ads?',
  aliases: ['bumper ads', 'Bumper ads', 'bumper ad', 'YouTube bumper ads', '6-second ads'],
  short: 'YouTube video ads of up to 6 seconds that viewers cannot skip, paid per 1,000 impressions',
  seoTitle: 'What Are Bumper Ads on YouTube? Length, Cost, Tips',
  description:
    'Bumper ads are 6-second YouTube ads that cannot be skipped. See how they are paid, how they compare with 15- and 30-second ads, and when to use them.',
  definition:
    'Bumper ads are short video ads of up to 6 seconds that play before, during or after another video and cannot be skipped. They run on YouTube and Google video partners and are paid with Target CPM, per 1,000 impressions. They are made for reach: one short message seen by many people.',
  takeaways: [
    'Up to 6 seconds and not skippable. A video of 6 seconds or less automatically runs as a bumper.',
    'You pay per 1,000 impressions with Target CPM, not per view or click.',
    'View metrics like TrueView views are not available. Judge bumpers by reach, frequency and lift, not by views.',
  ],
  simple:
    'A bumper ad is a road sign, not a brochure. People pass it in a few seconds, so it has room for one idea and a name. It works when many people see it a few times.',
  rule: {
    title: 'How much do bumper ads cost?',
    paragraphs: [
      [
        'Bumpers use ',
        { label: 'Target CPM bidding', href: G.formats },
        ': you set the average amount you want to pay for 1,000 impressions, and Google tries to get as much unique reach as it can. Some impressions cost more, some less.',
      ],
      [
        'So the cost is easy to plan: budget / CPM x 1,000 = impressions. Impressions / frequency = people reached. The frequency is how many times one person sees the ad on average.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a $4,000 budget at a target CPM of $8 gives $4,000 / $8 x 1,000 = 500,000 impressions. If each person sees the bumper 2.5 times on average, it reaches 200,000 people.',
      ],
      [
        'That is 2 cents for each person reached. The same 500,000 impressions at 6 seconds each are 3,000,000 seconds of your brand on screen, without one skip.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Bumper ads example: $4,000 at a target CPM of $8 gives 500,000 impressions. At a frequency of 2.5 that reaches 200,000 people, 2 cents each',
  },
  share: 'Bumper ads: 6 seconds, no skip, paid per 1,000 impressions',
  tables: [
    {
      id: 'bumper-vs-nonskippable',
      title: 'Bumper ads vs other non-skippable ads',
      intro: [['Google has three non-skippable lengths. You can also mix them in one campaign.']],
      head: ['Format', 'Length', 'Where'],
      rows: [
        ['Bumper', 'Up to 6 seconds', 'YouTube and partners'],
        ['Standard non-skippable', '7 to 15 seconds', 'YouTube and partners'],
        ['30-second non-skippable', '16 to 30 seconds', 'Connected TV only'],
      ],
      outro: [
        [
          'The 30-second format ',
          { label: 'must be horizontal', href: G.nonskip },
          '. Square or vertical 30-second videos will not run.',
        ],
      ],
    },
    {
      id: 'bumper-vs-skippable',
      title: 'Bumper ads vs skippable in-stream ads',
      intro: [['Two common YouTube formats with different jobs.']],
      head: ['Point', 'Bumper', 'Skippable'],
      rows: [
        ['Length', 'Up to 6 seconds', 'Longer, skip after 5 s'],
        ['Can skip', 'No', 'Yes'],
        ['Best for', 'Reach, reminder', 'Telling a story, action'],
      ],
      outro: [['Many campaigns use bumpers to remind people of a longer skippable ad they already saw.']],
    },
  ],
  how: {
    title: 'How do bumper ads work in Google Ads?',
    paragraphs: [
      [
        'You upload the video to YouTube as public or unlisted and use it in a Video campaign with Target CPM. If the ad is ',
        { label: '6 seconds or shorter, it runs as a bumper', href: G.nonskip },
        '. Google\'s format page also describes bumpers as ',
        { label: 'lasting between 5 and 6 seconds', href: G.formats },
        ', so do not go below 5.',
      ],
      [
        'Bumpers ',
        { label: 'appear on YouTube and on Google video partners', href: G.formats },
        ', and some on YouTube TV. Topic targeting also works for bumpers on YouTube TV.',
      ],
      [
        'In reports, segment by "Ad format" to see bumpers apart from other non-skippable ads. ',
        { label: 'TrueView views, view rate and CPV are not available', href: G.nonskip },
        ' for non-skippable ads, so plan to measure reach and brand lift instead.',
      ],
    ],
    bullets: [
      ['You make a 5 to 6 second video with one message.'],
      ['You upload it to YouTube and add it to a Video campaign.'],
      ['You set a target CPM: what 1,000 impressions may cost on average.'],
      ['Google shows it before, during or after other videos.'],
      ['You read impressions, reach and frequency, segmented by Ad format.'],
    ],
  },
  mistakes: [
    { title: 'Cutting a long ad to 6 seconds', body: ['A 30-second story cut short is usually a confusing 6 seconds. Make the bumper as its own short message.'] },
    { title: 'Judging by clicks', body: ['Bumpers are bought for reach. Few clicks are normal. Measure reach, frequency and brand lift.'] },
    { title: 'Showing the logo too late', body: ['With 6 seconds there is no "later". Name the brand early.'] },
    { title: 'No frequency limit', body: ['The same 6 seconds ten times a day annoys people. Set a frequency cap.'] },
  ],
  steps: [
    { title: 'Write one sentence', body: ['If the message does not fit in one short sentence, it does not fit in 6 seconds.'] },
    { title: 'Brand in the first seconds', body: ['Show the product and the name early, in case the viewer looks away.'] },
    { title: 'Plan with Target CPM', body: ['Budget / CPM x 1,000 = impressions. Divide by your planned frequency to get people reached.'] },
    {
      title: 'Cap the frequency',
      body: ['Set a limit per person per week. See ', { label: 'frequency capping', href: '/glossary/frequency-capping' }, '.'],
    },
  ],
  faq: [
    { q: 'How long are bumper ads?', a: 'Up to 6 seconds. Google also describes them as 5 to 6 seconds, so keep them at least 5.' },
    { q: 'Can viewers skip bumper ads?', a: 'No. Bumper ads are non-skippable.' },
    { q: 'How do you pay for bumper ads?', a: 'With Target CPM: an average price for 1,000 impressions.' },
    { q: 'Where do bumper ads show?', a: 'On YouTube and Google video partners, before, during or after other videos, and some on YouTube TV.' },
  ],
  bottomLine:
    'Bumper ads buy many short, unskippable moments for little money each. Make one clear 6-second message with the brand up front, plan reach with Target CPM, cap frequency, and judge them by reach and lift, not clicks.',
  related: ['frequency-capping', 'viewability', 'demand-gen', 'contextual-targeting'],
  sources: [
    { label: 'Google Ads Help: About video ad formats', href: G.formats },
    { label: 'Google Ads Help: Non-skippable in-stream ads', href: G.nonskip },
    { label: 'Google Ads Help: About topic targeting', href: G.topics },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

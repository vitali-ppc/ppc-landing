import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26. "Creative fatigue" is an industry term;
// Google's guidance on it is the Demand Gen refresh page and frequency capping.
const G = {
  refresh: 'https://support.google.com/google-ads/answer/17025280',
  freq: 'https://support.google.com/google-ads/answer/6034106',
};

const term: GlossaryTerm = {
  slug: 'creative-fatigue',
  term: 'Creative fatigue',
  heading: 'What is creative fatigue?',
  aliases: ['creative fatigue', 'Creative fatigue', 'ad fatigue', 'ad creative fatigue', 'creative refresh'],
  short: 'When the same people see the same ad so often that it stops working, and results drop',
  seoTitle: 'What Is Creative Fatigue? How to Refresh Ads Right',
  description:
    'Creative fatigue is when an ad stops working because people saw it too often. See how to spot it and how Google says to refresh ads without losing results.',
  definition:
    'Creative fatigue is when an ad stops working as well as before because the same people have seen it too many times. It is an industry term, not a Google setting. It shows up mostly in display, video and Demand Gen campaigns, where people see ads without searching, and you fix it by refreshing creative and limiting frequency.',
  takeaways: [
    'Fatigue is about the same people seeing the same ad. It shows as rising frequency and falling results.',
    'Google says to add new assets first, then remove old ones, and to change only a small part at a time.',
    'Remove an asset only after it had at least 14 days and still underperforms your goal, Google advises for Demand Gen.',
  ],
  simple:
    'The first time you hear a joke, you laugh. The tenth time, you stop listening. Creative fatigue is your ad becoming that joke for the people who keep seeing it.',
  rule: {
    title: 'How do you refresh ads without hurting results?',
    paragraphs: [
      [
        'Google\'s Demand Gen guidance says to ',
        { label: 'add new creative assets first', href: G.refresh },
        ', before you remove or replace old ones, and to change only a small part of your assets at a time, so the system keeps learning on stable ground.',
      ],
      [
        'Keep your best assets running. Google names two conditions before removing one: it ',
        { label: 'had at least 14 days to ramp up and underperforms your campaign goal', href: G.refresh },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a campaign has 10 image assets. Two have run for 30 days and now perform far below your goal. Week 1: you add 2 new images, so there are 12.',
      ],
      [
        'Week 3, after the new ones have run 14 days: you remove the 2 weak old ones and are back at 10. Only 20% of the assets changed, and the 8 best ones never stopped.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Creative fatigue example: 10 assets, 2 tired. Add 2 new ones first (12), wait 14 days, then remove the 2 tired ones (10). Only 20% changed and the 8 best kept running',
  },
  share: 'Refresh: add new first, then remove the tired ones',
  tables: [
    {
      id: 'fatigue-signs',
      title: 'Signs of creative fatigue',
      intro: [['Check them together. One alone can have other causes.']],
      head: ['Sign', 'Where to see it', 'Could also be'],
      rows: [
        ['Frequency goes up', 'Reach and frequency columns', 'Small audience'],
        ['CTR falls', 'Asset or ad report', 'Season, competitors'],
        ['Cost per result rises', 'Campaign report', 'Auction changes'],
      ],
      outro: [['If all three move together while the audience stays the same, fatigue is the likely reason.']],
    },
    {
      id: 'refresh-by-campaign',
      title: 'How to refresh creative by campaign type',
      intro: [['From Google\'s Demand Gen refresh guidance.']],
      head: ['Campaign', 'What to do', 'Why'],
      rows: [
        ['Evergreen', 'Small, gradual changes', 'Keeps learning stable'],
        ['Seasonal (flighted)', 'New campaign for new creative', 'Faster exploration'],
        ['Big creative test', 'Test in a new campaign first', 'Every asset gets spend'],
      ],
      outro: [
        [
          'A new campaign has an initial learning period that ',
          { label: 'requires about 50+ conversions', href: G.refresh },
          ', so plan new seasonal creative early.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do you prevent creative fatigue?',
    paragraphs: [
      [
        'Limit how often one person sees your ads. A ',
        { label: 'frequency cap works in Display and Video campaigns, not in Demand Gen', href: G.freq },
        '. In Demand Gen, fresh and varied creative is the main tool.',
      ],
      [
        'Give the system variety. Google advises to focus on ',
        { label: 'creative quality and diversity over quantity', href: G.refresh },
        ': a set of thematically different ads works better than many copies of one idea. Too many new assets at once may not get enough budget to be tested.',
      ],
    ],
    bullets: [
      ['The same people see your ad again and again.'],
      ['Frequency rises, clicks and results fall.'],
      ['You add new, different assets.'],
      ['After 14 days you remove the old ones that underperform.'],
      ['In Display and Video, a frequency cap slows it down.'],
    ],
  },
  mistakes: [
    { title: 'Replacing everything at once', body: ['A full swap throws away what the campaign learned. Change a small part at a time.'] },
    { title: 'Removing before adding', body: ['Removing first leaves fewer assets to show. Google says to add new ones first.'] },
    { title: 'Pulling a new asset too early', body: ['Give new assets at least 14 days before judging them.'] },
    { title: 'Calling every drop fatigue', body: ['A drop can come from season or competitors. Check frequency before blaming the creative.'] },
  ],
  steps: [
    { title: 'Look at frequency', body: ['Add reach and frequency columns. Rising frequency with a flat audience is the first sign.'] },
    { title: 'Find tired assets', body: ['In the asset report, look for assets that ran long and now underperform.'] },
    { title: 'Add, wait, remove', body: ['Add new assets, give them 14 days, then remove the tired ones.'] },
    {
      title: 'Cap frequency',
      body: ['In Display and Video, set a limit per person. See ', { label: 'frequency capping', href: '/glossary/frequency-capping' }, '.'],
    },
  ],
  faq: [
    { q: 'What is creative fatigue?', a: 'When an ad works worse because the same people have seen it too often. It is an industry term, not a Google setting.' },
    { q: 'How do I know if my ads have creative fatigue?', a: 'Frequency rises while CTR falls and cost per result rises, with the same audience.' },
    { q: 'How should I refresh creative in Google Ads?', a: 'Add new assets first, change only a small part at a time, and keep top performers running.' },
    { q: 'When should I remove an old asset?', a: 'Google advises for Demand Gen: after at least 14 days of ramp-up, and only if it underperforms your goal.' },
  ],
  bottomLine:
    'Creative fatigue is your audience tuning out an ad they have seen too often. Watch frequency, add new and different assets before removing old ones, change a little at a time, and in Display and Video use a frequency cap to slow it down.',
  related: ['frequency-capping', 'demand-gen', 'click-through-rate', 'bumper-ads', 'responsive-search-ads'],
  sources: [
    { label: 'Google Ads Help: Demand Gen creative assets refresh guidance', href: G.refresh },
    { label: 'Google Ads Help: Use frequency capping', href: G.freq },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

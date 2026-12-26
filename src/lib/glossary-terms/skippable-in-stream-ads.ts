import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  formats: 'https://support.google.com/google-ads/answer/2375464',
  banner: 'https://support.google.com/google-ads/answer/6293542',
};

const term: GlossaryTerm = {
  slug: 'skippable-in-stream-ads',
  term: 'Skippable in-stream ads',
  heading: 'What are skippable in-stream ads?',
  aliases: ['skippable in-stream ads', 'skippable ads', 'skippable video ads', 'in-stream ads'],
  short: 'YouTube video ads viewers can skip after 5 seconds; with CPV bidding you pay at 30 seconds watched or a click',
  seoTitle: 'What Are Skippable In-Stream Ads on YouTube?',
  description:
    'Skippable in-stream ads are YouTube video ads viewers can skip after 5 seconds. See when you pay (30 seconds or a click), bidding and when they fit.',
  definition:
    'Skippable in-stream ads are YouTube video ads that play before, during or after other videos, and viewers can skip them after 5 seconds. With CPV bidding you pay only when someone watches 30 seconds, the whole ad if shorter, or interacts with it. With Target CPM, Target CPA or Maximize conversions you pay per impression.',
  takeaways: [
    'Skip button after 5 seconds: the first 5 seconds must hook.',
    'CPV: pay at 30 seconds, the full ad if shorter, or a click, whichever comes first.',
    'No maximum length; Google recommends under 3 minutes.',
  ],
  simple:
    'A skippable ad gives you 5 seconds to make people care. If they skip early and you bid per view, you pay nothing.',
  rule: {
    title: 'When do you pay for a skippable ad?',
    paragraphs: [
      [
        'With CPV bidding you pay ',
        { label: 'when a viewer watches 30 seconds, the entire video if shorter, or interacts with it, whichever comes first', href: G.formats },
        '.',
      ],
      [
        'With Target CPM, Target CPA and Maximize conversions you pay based on impressions. Paid views show in the "TrueView views" column, the new name of "Views" since October 2025.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a 45-second ad on CPV bidding. One viewer skips at 6 seconds, one watches 32 seconds, one watches 10 seconds and clicks.',
      ],
      [
        'You pay for 2 views: the 32-second watch and the click. The skip at 6 seconds is free.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Skippable in-stream example: a 45-second ad on CPV bidding; skip at 6 seconds is free, a 32-second watch and a click at 10 seconds are paid views',
  },
  share: 'Skippable ads: 5 seconds to hook',
  tables: [
    {
      id: 'skippable-billing',
      title: 'How you pay, by bidding',
      intro: [['From Google\'s video formats page.']],
      head: ['Bidding', 'You pay for', 'Fits'],
      rows: [
        ['CPV', '30 seconds, full ad or click', 'Views'],
        ['Target CPM', 'Impressions', 'Reach'],
        ['Target CPA, Max conversions', 'Impressions', 'Sales and leads'],
      ],
      outro: [['Objectives: Sales, Leads, Website traffic, or YouTube reach, views, and engagements.']],
    },
    {
      id: 'skippable-vs-non-skippable',
      title: 'Skippable vs non-skippable',
      intro: [['Both from Google\'s formats page.']],
      head: ['Point', 'Skippable', 'Non-skippable'],
      rows: [
        ['Skip', 'After 5 seconds', 'Never'],
        ['Max length', 'None, under 3 min advised', 'Up to 30 or 60 seconds'],
        ['Payment', 'Views or impressions', 'Impressions'],
      ],
      outro: [
        [
          'See ',
          { label: 'non-skippable ads', href: '/glossary/non-skippable-ads' },
          ' for the length rules.',
        ],
      ],
    },
  ],
  how: {
    title: 'Where skippable ads run',
    paragraphs: [
      [
        'They appear ',
        { label: 'on YouTube watch pages, in YouTube Playables games and on Google video partner sites and apps', href: G.formats },
        '.',
      ],
      [
        'On desktop, a ',
        { label: 'companion banner', href: G.banner },
        ' can show next to the ad; a click on it counts as a view.',
      ],
      [
        'Skippable ads are the classic ',
        { label: 'TrueView', href: '/glossary/trueview-ads' },
        ' format: skips are free signals of what does not hold attention.',
      ],
    ],
    bullets: [
      ['Put the brand and hook in the first 5 seconds.'],
      ['Pick bidding by goal: CPV, Target CPM or conversions.'],
      ['Add a companion banner for desktop.'],
      ['Watch view rate and where people skip.'],
      ['Refresh the creative when view rate drops.'],
    ],
  },
  mistakes: [
    { title: 'Slow openings', body: ['Most viewers decide in 5 seconds.'] },
    { title: 'Brand only at the end', body: ['Skippers never see it.'] },
    { title: 'Wrong bidding for goal', body: ['CPV buys views, not sales.'] },
    { title: 'Ignoring skips', body: ['They show which creative fails.'] },
  ],
  steps: [
    { title: 'Hook in 5 seconds', body: ['Problem, product or face first.'] },
    { title: 'Match bidding to goal', body: ['Views, reach or conversions.'] },
    {
      title: 'Watch fatigue',
      body: ['See ', { label: 'creative fatigue', href: '/glossary/creative-fatigue' }, '.'],
    },
    {
      title: 'Measure reach',
      body: ['See ', { label: 'unique reach', href: '/glossary/unique-reach' }, '.'],
    },
  ],
  faq: [
    { q: 'What are skippable in-stream ads?', a: 'YouTube video ads that play before, during or after videos and can be skipped after 5 seconds.' },
    { q: 'When do you pay for a skippable ad?', a: 'With CPV, at 30 seconds watched, the whole ad if shorter, or an interaction, whichever comes first.' },
    { q: 'How long can a skippable ad be?', a: 'There is no maximum length; Google recommends under 3 minutes.' },
    { q: 'Where do skippable ads show?', a: 'On YouTube watch pages, YouTube Playables and Google video partner sites and apps.' },
  ],
  bottomLine:
    'Skippable in-stream ads give you 5 seconds to earn attention, and on CPV you pay only for people who stay. Lead with the hook and the brand.',
  related: ['trueview-ads', 'non-skippable-ads', 'bumper-ads', 'companion-banner', 'creative-fatigue'],
  sources: [
    { label: 'Google Ads Help: About video ad formats', href: G.formats },
    { label: 'Google Ads Help: Create a companion banner for a video ad', href: G.banner },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

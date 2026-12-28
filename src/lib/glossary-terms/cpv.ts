import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  cpv: 'https://support.google.com/google-ads/answer/2382888',
  vvc: 'https://support.google.com/google-ads/answer/13982458',
  watch: 'https://support.google.com/google-ads/answer/7293870',
};

const term: GlossaryTerm = {
  slug: 'cpv',
  term: 'CPV',
  full: 'Cost per view',
  heading: 'What is CPV (cost per view) in Google Ads?',
  aliases: ['CPV', 'cost per view', 'cost-per-view', 'target CPV', 'tCPV'],
  short: 'A video bidding method where you pay for a view: 30 seconds watched or a click on in-stream, 10 seconds on in-feed and Shorts',
  seoTitle: 'What Is CPV (Cost Per View) in Google Ads?',
  description:
    'CPV is a video bidding method where you pay per view. See what counts as a view for each format, how target CPV works and a worked cost example.',
  definition:
    'CPV, cost per view, is a bidding method for video campaigns where you pay for a view, not for an impression. What counts as a view depends on the format: 30 seconds watched or an interaction for in-stream ads, 10 seconds or a thumbnail click for in-feed ads, and 10 seconds or a CTA click for Shorts ads.',
  takeaways: [
    'In-stream view: 30 seconds watched or a click.',
    'Target CPV is the average you are willing to pay.',
    'Bumper and non-skippable ads cannot earn views.',
  ],
  simple:
    'CPV is paying a street performer only if you stopped and watched, not for walking past.',
  rule: {
    title: 'What counts as a paid view?',
    paragraphs: [
      [
        'For in-stream ads, a view is counted when someone ',
        { label: 'watches 30 seconds of your video ad (or the duration if shorter) or interacts with the ad', href: G.cpv },
        ', whichever comes first. Clicks on CTA overlays, cards and companion banners count as interactions.',
      ],
      ['In-feed ads count a view on a thumbnail click or 10 seconds of autoplay. Shorts ads count 10 seconds or a CTA click.'],
    ],
    example: [
      ['Made-up numbers: a skippable ad is watched past 30 seconds or clicked 2,500 times and costs $125. CPV = $125 / 2,500 = $0.05.'],
      ['Viewers who skipped at 20 seconds without clicking were not counted as views and cost nothing under CPV.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: $125 for 2,500 paid views gives a CPV of $0.05; a skip at 20 seconds without a click is not a paid view',
  },
  share: 'CPV: pay per view, not per showing',
  tables: [
    {
      id: 'cpv-view-rules',
      title: 'What counts as a view',
      intro: [["From Google's CPV definition."]],
      head: ['Format', 'Counted as a view when'],
      rows: [
        ['In-stream', '30 seconds watched or an interaction'],
        ['In-feed', 'Thumbnail click or 10 seconds autoplay'],
        ['Shorts', '10 seconds watched or a CTA click'],
        ['Bumper, non-skippable', 'Not eligible for views'],
      ],
    },
    {
      id: 'cpv-vs-cpm',
      title: 'CPV vs CPM on YouTube',
      intro: [['Two ways to buy video.']],
      head: ['Point', 'CPV', 'CPM'],
      rows: [
        ['You pay for', 'Views', '1,000 impressions'],
        ['Skips before 30 s', 'Free', 'Paid as impressions'],
        ['Campaign', 'Video views', 'Reach and awareness'],
      ],
      outro: [['See ', { label: 'CPM', href: '/glossary/cpm' }, '.']],
    },
  ],
  how: {
    title: 'How target CPV bidding works',
    paragraphs: [
      [
        'You set a target CPV: the average amount you are willing to pay per view. Google ',
        { label: 'optimizes bids to help you get as many views as possible', href: G.cpv },
        '; some views may cost more or less than the target. Target CPV is only available in Video views campaigns.',
      ],
      [
        'Video views campaigns mix in-feed, skippable in-stream and Shorts ads. Target CPV ',
        { label: 'optimizes and bills exclusively on TrueView views', href: G.vvc },
        ', which exclude TV co-viewing.',
      ],
    ],
    bullets: [
      ['Pick the Video views goal.'],
      ['Set a target CPV.'],
      ['Use all 3 formats for more views.'],
      ['Read watch time next to views.'],
    ],
  },
  mistakes: [
    { title: 'CPV for bumpers', body: ['Bumpers cannot earn views.'] },
    { title: 'Judging only by cheap views', body: ['Check watch time and conversions too.'] },
    { title: 'Counting skips as views', body: ['A skip before 30 seconds without a click is not a view.'] },
  ],
  steps: [
    { title: 'Know the formats', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
    { title: 'What a view is', body: ['See ', { label: 'TrueView ads', href: '/glossary/trueview-ads' }, '.'] },
    { title: 'Measure attention', body: ['See ', { label: 'watch time', href: '/glossary/watch-time' }, '.'] },
  ],
  faq: [
    { q: 'What does CPV mean?', a: 'Cost per view: you pay when a viewer watches your video ad long enough or interacts with it.' },
    { q: 'How long is a view on YouTube ads?', a: '30 seconds (or the full ad if shorter) for in-stream; 10 seconds for in-feed autoplay and Shorts.' },
    { q: 'Can I use CPV for bumper ads?', a: 'No. Bumper and non-skippable in-stream ads are not eligible for views.' },
  ],
  bottomLine:
    'CPV charges only for real views. Use target CPV in Video views campaigns, and judge it with watch time and conversions, not the price alone.',
  related: ['youtube-ads', 'trueview-ads', 'skippable-in-stream-ads', 'cpm', 'watch-time'],
  sources: [
    { label: 'Google Ads Help: Cost-per-view (CPV)', href: G.cpv },
    { label: 'Google Ads Help: About Video views', href: G.vvc },
    { label: 'Google Ads Help: About watch time data for video campaigns', href: G.watch },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

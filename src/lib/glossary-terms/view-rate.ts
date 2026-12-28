import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The 1,000 impressions example is made up.
const G = {
  metrics: 'https://support.google.com/google-ads/answer/2375431',
  views: 'https://support.google.com/google-ads/answer/13982458',
};

const term: GlossaryTerm = {
  slug: 'view-rate',
  term: 'View rate',
  heading: 'What is view rate in Google Ads?',
  aliases: ['view rate', 'TrueView view rate', 'VTR', 'view-through rate', 'video view rate'],
  short: 'The share of video ad impressions that turned into a view: views divided by impressions',
  seoTitle: 'View Rate in Google Ads: Formula and What Is Normal',
  description:
    'View rate shows what share of video ad impressions became views. See the formula, what counts as a view, the 10-15% in-stream average Google mentions and what a low rate tells you.',
  definition:
    'View rate, now called TrueView view rate and previously view-through rate (VTR), is the share of video ad impressions that resulted in a view. The formula is views divided by impressions. It shows how compelling the start of your video ad is. Google reports it per format too: in-stream, in-feed and Shorts.',
  takeaways: [
    'View rate = views / impressions.',
    'Around 10-15% is average for in-stream, per Google.',
    'A low rate points to a weak opening.',
  ],
  simple:
    'View rate is how many people stayed to watch out of everyone who saw your video ad start.',
  rule: {
    title: 'How is it calculated?',
    paragraphs: [
      [
        "Google's formula: ",
        { label: 'TrueView view rate = views / impressions', href: G.metrics },
        '.',
      ],
    ],
    example: [
      ['Made-up example: 1,000 impressions and 120 views.'],
      ['120 / 1,000 = 12% view rate.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'View rate made-up example: 1,000 impressions, 120 views, 120 divided by 1,000 equals a 12 percent view rate',
  },
  share: 'View rate: views divided by impressions',
  tables: [
    {
      id: 'what-counts-as-view',
      title: 'What counts as a view (skippable in-stream)',
      intro: [["From Google's YouTube view metrics article."]],
      head: ['Scenario', 'Counts as a view'],
      rows: [
        ['Watched 30 seconds', 'Yes'],
        ['Watched to the end of a shorter video', 'Yes'],
        ['Clicked an element such as a call-to-action', 'Yes'],
      ],
    },
    {
      id: 'view-rate-reading',
      title: 'How to read view rate',
      intro: [["Based on Google's guidance."]],
      head: ['Signal', 'What it suggests'],
      rows: [
        ['Low view rate', 'The opening of the creative was not compelling'],
        ['About 10-15% for in-stream', 'Average across industries, varies a lot'],
        ['Different by format', 'Each format defines impressions and views differently'],
      ],
    },
  ],
  how: {
    title: 'How to use it',
    paragraphs: [
      [
        'Compare view rate within a format. Google offers separate columns, VTR (in-stream), VTR (in-feed) and VTR (shorts), because ',
        { label: 'the individual formats have different criteria', href: G.metrics },
        ' for what counts as an impression or a view.',
      ],
      [
        'Video view campaigns let you set the average bid you will pay for a view and ',
        { label: 'find as many TrueView views as we can', href: G.views },
        ' across in-feed, in-stream and Shorts ads.',
      ],
    ],
    bullets: [
      ['Compare formats separately.'],
      ['Work on the first seconds of the video.'],
      ['Read it next to cost per view.'],
    ],
  },
  mistakes: [
    { title: 'Mixing formats', body: ['In-stream and Shorts count views differently.'] },
    { title: 'Treating 10-15% as a target', body: ['It is an average that varies a lot.'] },
    { title: 'Ignoring the opening', body: ['A low rate often starts in the first seconds.'] },
  ],
  steps: [
    { title: 'Price of a view', body: ['See ', { label: 'CPV', href: '/glossary/cpv' }, '.'] },
    { title: 'How long they watch', body: ['See ', { label: 'watch time', href: '/glossary/watch-time' }, '.'] },
    { title: 'Video formats', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
  ],
  faq: [
    { q: 'How do you calculate view rate?', a: 'Views divided by impressions. 120 views from 1,000 impressions is a 12% view rate.' },
    { q: 'What is a good view rate?', a: 'Google says about 10-15% is average for in-stream across industries, but it varies significantly.' },
    { q: 'Is view rate the same as VTR?', a: 'Yes. TrueView view rate was previously called view-through rate (VTR).' },
  ],
  bottomLine:
    'View rate tells you how many people who saw your video ad chose to watch it. Compare it within one format and fix the opening first when it is low.',
  related: ['cpv', 'watch-time', 'youtube-ads', 'trueview-ads', 'impressions'],
  sources: [
    { label: 'Google Ads Help: About YouTube ads and view metrics', href: G.metrics },
    { label: 'Google Ads Help: About Video views', href: G.views },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

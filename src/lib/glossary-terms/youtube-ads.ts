import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  video: 'https://support.google.com/google-ads/answer/6340491',
  formats: 'https://support.google.com/google-ads/answer/2375464',
};

const term: GlossaryTerm = {
  slug: 'youtube-ads',
  term: 'YouTube ads',
  heading: 'What are YouTube ads in Google Ads?',
  aliases: ['YouTube ads', 'youtube ads', 'YouTube advertising', 'Video campaigns', 'video ads'],
  short: 'Video ads bought in Google Ads that run on YouTube and on Google video partner sites and apps',
  seoTitle: 'What Are YouTube Ads? Formats and Costs in Google Ads',
  description:
    'YouTube ads are video ads bought in Google Ads. See the six formats, where each shows, how you pay with CPV or CPM, and a worked cost example.',
  definition:
    'YouTube ads are video ads you buy in Google Ads that show on YouTube and on websites and apps of Google video partners. There are six formats: skippable and non-skippable in-stream, in-feed, bumper, Shorts and Masthead. Depending on format and bidding, you pay per view (CPV) or per thousand impressions (CPM).',
  takeaways: [
    'Six formats, from 6-second bumpers to Masthead.',
    'Video must be hosted on YouTube.',
    'CPV pays at 30 seconds or an interaction.',
  ],
  simple:
    'YouTube ads are TV commercials you can aim at the exact people watching videos about your topic, and pay for only when they watch.',
  rule: {
    title: 'How do you pay for YouTube ads?',
    paragraphs: [
      [
        'For skippable in-stream ads with CPV bidding you pay when a viewer ',
        { label: 'watches 30 seconds of your video, or the entire duration if shorter, or interacts with it', href: G.formats },
        ', whichever comes first. With Target CPM, Target CPA or Maximize conversions you pay based on impressions.',
      ],
      ['Non-skippable in-stream ads use Target CPM, so you always pay per impression.'],
    ],
    example: [
      ['Made-up numbers: 20,000 people see a skippable ad; 1,000 watch 30 seconds or click. At a $0.05 average CPV, cost = 1,000 x $0.05 = $50.'],
      ['The 19,000 who skipped before 30 seconds without clicking cost nothing under CPV.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 20,000 impressions of a skippable ad, 1,000 paid views at $0.05 CPV cost $50; skips before 30 seconds are free',
  },
  share: 'YouTube ads: 6 formats, pay per view or per 1,000',
  tables: [
    {
      id: 'youtube-formats',
      title: 'YouTube ad formats',
      intro: [["From Google's page on video ad formats."]],
      head: ['Format', 'Skippable', 'Length'],
      rows: [
        ['Skippable in-stream', 'After 5 seconds', 'No max, under 3 min recommended'],
        ['Non-skippable in-stream', 'No', '15 to 60 seconds'],
        ['Bumper', 'No', 'Up to 6 seconds'],
        ['In-feed', 'Viewer clicks to watch', 'No max'],
        ['Shorts', 'Yes', 'Under 60 seconds recommended'],
        ['Masthead', 'Home feed placement', 'No max, over 10 s recommended'],
      ],
    },
    {
      id: 'youtube-where',
      title: 'Where YouTube ads show',
      intro: [["From Google's format table."]],
      head: ['Format', 'Shows on'],
      rows: [
        ['In-stream and bumper', 'YouTube videos, Playables, video partners'],
        ['In-feed', 'Home feed, search, Watch Next'],
        ['Shorts', 'YouTube Shorts feed'],
        ['Masthead', 'YouTube Home feed'],
      ],
    },
  ],
  how: {
    title: 'How to run YouTube ads',
    paragraphs: [
      [
        'Create a Video campaign. You can reach people ',
        { label: 'by targeting topics, keywords, demographics, and more', href: G.video },
        ', and use videos from your own YouTube channel.',
      ],
      [
        'Since October 2025 the "Views" metric is called ',
        { label: '"TrueView views"', href: G.formats },
        '; billing did not change. Formats also run in Demand Gen and Performance Max.',
      ],
    ],
    bullets: [
      ['Upload the video to YouTube.'],
      ['Pick the goal and the format.'],
      ['Set targeting and bidding.'],
      ['Read TrueView views and conversions.'],
    ],
  },
  mistakes: [
    { title: 'Weak first 5 seconds', body: ['Skippable ads lose viewers there.'] },
    { title: 'Wrong format for the goal', body: ['Bumpers build reach, not sales.'] },
    { title: 'Judging by clicks', body: ['Video viewers often convert later.'] },
  ],
  steps: [
    { title: 'Pick a format', body: ['See ', { label: 'skippable in-stream ads', href: '/glossary/skippable-in-stream-ads' }, '.'] },
    { title: 'Count later buyers', body: ['See ', { label: 'engaged-view conversions', href: '/glossary/engaged-view-conversions' }, '.'] },
    { title: 'Short reach ads', body: ['See ', { label: 'bumper ads', href: '/glossary/bumper-ads' }, '.'] },
  ],
  faq: [
    { q: 'How do YouTube ads charge?', a: 'With CPV you pay at 30 seconds watched, the whole ad if shorter, or an interaction; with CPM-type bidding you pay per impression.' },
    { q: 'Where do YouTube ads show?', a: 'On YouTube and on websites and apps of Google video partners, depending on the format.' },
    { q: 'Are YouTube ads managed in Google Ads?', a: 'Yes. You create them as Video, Demand Gen or Performance Max campaigns.' },
  ],
  bottomLine:
    'YouTube ads are Google Ads video campaigns. Match the format to the goal, hook viewers in the first seconds, and judge results by views and conversions, not clicks.',
  related: ['skippable-in-stream-ads', 'non-skippable-ads', 'bumper-ads', 'trueview-ads', 'engaged-view-conversions'],
  sources: [
    { label: 'Google Ads Help: About Video campaigns', href: G.video },
    { label: 'Google Ads Help: About video ad formats', href: G.formats },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

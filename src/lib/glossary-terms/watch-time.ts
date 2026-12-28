import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  watch: 'https://support.google.com/google-ads/answer/7293870',
  cpv: 'https://support.google.com/google-ads/answer/2382888',
};

const term: GlossaryTerm = {
  slug: 'watch-time',
  term: 'Watch time',
  heading: 'What is watch time in Google Ads?',
  aliases: ['watch time', 'Watch time', 'avg. watch time per impression', 'average watch time', 'Avg. watch time/impr.'],
  short: 'Total seconds people spent watching your video ads, counted even when they skip',
  seoTitle: 'What Is Watch Time in Google Ads Video Campaigns?',
  description:
    'Watch time is the total seconds viewers spend on your video ads, even after a skip. See the two metrics, how Google counts them and how to use them.',
  definition:
    'Watch time in Google Ads is the total time viewers spend on your video ads, in seconds, over a given period. It is counted from the moment a person starts the ad until it completes, is skipped or stops. A second metric, Avg. watch time/impr., divides it by impressions, so you can compare ads even when viewers skip.',
  takeaways: [
    'Counts seconds watched, even after a skip.',
    'Avg. watch time/impr. compares ads fairly.',
    'For in-stream, non-skippable, bumper and Shorts.',
  ],
  simple:
    'Views tell you who stayed to the end of the song. Watch time tells you how much of the song everyone heard.',
  rule: {
    title: 'How is watch time counted?',
    paragraphs: [
      [
        'Each time a person starts your ad, Google ',
        { label: 'measures the time until the ad completes, skips, or stops playback', href: G.watch },
        '. When time cannot be measured, for example after a browser crash, Google fills it with the average of measured impressions.',
      ],
      ['Data appears only after a minimum number of measured impressions; until then the report shows "--".'],
    ],
    example: [
      ['Made-up numbers: an ad gets 10,000 impressions and 80,000 seconds of watch time. Avg. watch time/impr. = 80,000 / 10,000 = 8 seconds.'],
      [
        "Google's example: a person who skips after 20 seconds without clicking is ",
        { label: 'not counted as a view', href: G.watch },
        ', but those 20 seconds still count as watch time.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 80,000 seconds of watch time over 10,000 impressions is 8 seconds per impression; a skip at 20 seconds still adds 20 seconds',
  },
  share: 'Watch time counts seconds, even after a skip',
  tables: [
    {
      id: 'watch-time-metrics',
      title: 'Watch time metrics',
      intro: [["From Google's watch time page."]],
      head: ['Metric', 'What it measures'],
      rows: [
        ['Watch time', 'Total seconds on your video ads'],
        ['Avg. watch time/impr.', 'Average seconds per impression'],
        ['Shown as "--"', 'Too few measured impressions'],
      ],
    },
    {
      id: 'watch-time-vs-views',
      title: 'Watch time vs views',
      intro: [['Using the 20-second skip example.']],
      head: ['Point', 'Views', 'Watch time'],
      rows: [
        ['Skip at 20 seconds', 'No view', '20 seconds counted'],
        ['Bumper ads', 'Not eligible', 'Counted'],
        ['Use', 'What you pay for with CPV', 'How long ads hold attention'],
      ],
      outro: [['See ', { label: 'CPV', href: '/glossary/cpv' }, '.']],
    },
  ],
  how: {
    title: 'How to use watch time',
    paragraphs: [
      [
        'Add the watch time columns from the Performance category of your video campaign report. In multi-format campaigns, only supported formats are used: ',
        { label: 'in-stream, non-skippable in-stream, and bumper ads', href: G.watch },
        '.',
      ],
      [
        'Segment totals can differ slightly from the campaign total, because the minimum is applied to each segment separately. In-stream views, by contrast, need ',
        { label: '30 seconds or an interaction', href: G.cpv },
        '.',
      ],
    ],
    bullets: [
      ['Compare two ads in the same setup.'],
      ['Test one ad in two targeting setups.'],
      ['Put the message where people still watch.'],
    ],
  },
  mistakes: [
    { title: 'Comparing totals of different sizes', body: ['Use the per-impression average.'] },
    { title: 'Adding up segments', body: ['They may not match the total.'] },
    { title: 'Reading only views', body: ['Skipped ads still get watched.'] },
  ],
  steps: [
    { title: 'Know what you pay for', body: ['See ', { label: 'CPV', href: '/glossary/cpv' }, '.'] },
    { title: 'Spot tired creative', body: ['See ', { label: 'creative fatigue', href: '/glossary/creative-fatigue' }, '.'] },
    { title: 'Pick formats', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
  ],
  faq: [
    { q: 'What is watch time in Google Ads?', a: 'The total seconds viewers spend on your video ads, counted until the ad completes, is skipped or stops.' },
    { q: 'Does watch time count skipped ads?', a: 'Yes. The seconds before a skip are counted, even when no view is.' },
    { q: 'Why does my report show "--"?', a: 'There are not yet enough measured impressions to report watch time.' },
  ],
  bottomLine:
    'Watch time shows how long your video ads hold attention, skips included. Compare ads with Avg. watch time/impr., and put your key message where people still watch.',
  related: ['cpv', 'youtube-ads', 'skippable-in-stream-ads', 'bumper-ads', 'creative-fatigue'],
  sources: [
    { label: 'Google Ads Help: About watch time data for video campaigns', href: G.watch },
    { label: 'Google Ads Help: Cost-per-view (CPV)', href: G.cpv },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

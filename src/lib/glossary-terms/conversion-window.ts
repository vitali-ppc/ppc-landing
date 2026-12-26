import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  window: 'https://support.google.com/google-ads/answer/3123169',
  def: 'https://support.google.com/google-ads/answer/3046555',
  manual: 'https://support.google.com/google-ads/answer/12718882',
};

const term: GlossaryTerm = {
  slug: 'conversion-window',
  term: 'Conversion window',
  heading: 'What is a conversion window in Google Ads?',
  aliases: ['conversion window', 'conversion windows', 'click-through conversion window', 'lookback window'],
  short: 'How many days after a click or view Google Ads still counts a conversion for that ad',
  seoTitle: 'What Is a Conversion Window in Google Ads?',
  description:
    'A conversion window is how long after a click or view Google Ads still counts a conversion. See the defaults (30, 3 and 1 day), limits and how to pick.',
  definition:
    'A conversion window is the period after an ad interaction, such as a click or a video view, during which Google Ads records a conversion for that ad. You set it per conversion action. The default is 30 days for clicks, 3 days for engaged views and 1 day for views. A conversion after the window is not counted.',
  takeaways: [
    'Defaults: 30 days after a click, 3 days after an engaged view, 1 day after a view.',
    'Click windows go from 1 to 90 days, depending on the conversion source. Google recommends at least 7.',
    'Changes apply only going forward. Past conversions are never recounted.',
  ],
  simple:
    'A conversion window is a timer that starts when someone clicks your ad. If they buy before the timer runs out, Google gives your ad the credit. After that, the sale still happens, but Google no longer links it to the ad.',
  rule: {
    title: 'How long is the conversion window?',
    paragraphs: [
      [
        'If you do not change it, a new conversion gets ',
        { label: '30 days for clicks, 3 days for engaged views and 1 day for views', href: G.window },
        '.',
      ],
      [
        'Click windows can be set ',
        { label: 'from 1 to 30, 60 or 90 days, depending on the conversion source', href: G.window },
        '. Google recommends at least 7 days, because shorter windows give less conversion data.',
      ],
    ],
    example: [
      [
        'Google\'s example: someone clicks on March 1 with a 30-day window. On March 7 you change it to 10 days, so only conversions before March 10 count for that click.',
      ],
      [
        'On March 16 you set 20 days. A conversion from March 13 is not counted back; only new ones before March 20 count. A change never rewrites the past.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Conversion window example from Google: click on March 1, window cut to 10 days on March 7, raised to 20 days on March 16; a March 13 conversion is not counted back',
  },
  share: 'Conversion window: 30 days click, 1 day view',
  tables: [
    {
      id: 'conversion-window-defaults',
      title: 'Default conversion windows',
      intro: [['From Google\'s conversion windows page.']],
      head: ['Window', 'Default', 'Range'],
      rows: [
        ['Click-through', '30 days', '1 to 90 days'],
        ['Engaged-view', '3 days', '1 to 30 days'],
        ['View-through', '1 day', '1 to 30 days'],
      ],
      outro: [
        [
          'The click range ',
          { label: 'depends on the conversion source', href: G.window },
          ', so some actions stop at 30 or 60 days.',
        ],
      ],
    },
    {
      id: 'conversion-window-choice',
      title: 'Short or long window?',
      intro: [['What changes when you move it.']],
      head: ['Window', 'Effect', 'Fits'],
      rows: [
        ['7 days', 'Fewer, faster conversions', 'One-week promotion'],
        ['30 days', 'Default view', 'Most online shops'],
        ['90 days', 'Catches slow buyers', 'Long buying cycle, B2B'],
      ],
      outro: [
        [
          'With a 7-day window, the ',
          { label: 'time lag report is also capped at 7 days', href: G.window },
          ', so you no longer see later conversions at all.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to choose a conversion window',
    paragraphs: [
      [
        'Open the ',
        { label: 'time lag report in Attribution', href: G.window },
        '. It shows how many days pass between the ad and the conversion. Google\'s example: if 75% of conversions come on days 25 to 30, the window must be at least that long.',
      ],
      [
        'That report only shows time lag for ad interactions on google.com, not on the Display Network or search partners.',
      ],
      [
        'The window also shapes bidding: Smart Bidding learns only from conversions it can see. A window shorter than your real buying cycle hides sales from it. See ',
        { label: 'conversion tracking', href: '/glossary/conversion-tracking' },
        '.',
      ],
    ],
    bullets: [
      ['Open Goals, Conversions, Summary.'],
      ['Pick the conversion action and Edit settings.'],
      ['Set the click-through, engaged-view and view-through windows.'],
      ['Base the click window on your time lag report.'],
      ['Save: the new window applies from today.'],
    ],
  },
  mistakes: [
    { title: 'A window shorter than the buying cycle', body: ['Real sales go unrecorded and Smart Bidding never learns from them.'] },
    { title: 'Changing it often', body: ['Each change applies only from that day, which breaks comparisons.'] },
    { title: 'Long view-through windows', body: ['They credit ads people barely saw.'] },
    { title: 'Ignoring the time lag report', body: ['It is the data Google points to for this choice.'] },
  ],
  steps: [
    { title: 'Read the time lag report', body: ['See how long your buyers take.'] },
    { title: 'Set at least 7 days', body: ['Google\'s own recommendation for click windows.'] },
    { title: 'Keep view-through short', body: ['The 1-day default is a safe start.'] },
    { title: 'Note the change date', body: ['Reports before and after are not directly comparable.'] },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check reviews your conversion actions and their settings, including how they are counted.',
  },
  faq: [
    { q: 'What is a conversion window?', a: 'The period after a click or view during which Google Ads records a conversion for that ad.' },
    { q: 'What is the default conversion window in Google Ads?', a: '30 days for click-through, 3 days for engaged-view and 1 day for view-through conversions.' },
    { q: 'What is the maximum conversion window?', a: '90 days for click-through conversions, depending on the conversion source.' },
    { q: 'Does changing the window change past data?', a: 'No. Changes apply only to conversions from that day forward.' },
  ],
  bottomLine:
    'The conversion window decides which sales Google Ads links to your ads. Set it from your time lag report, keep it at 7 days or more, and change it rarely.',
  related: ['conversion-tracking', 'view-through-conversions', 'attribution-modeling', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: About conversion windows', href: G.window },
    { label: 'Google Ads Help: Conversion window definition', href: G.def },
    { label: 'Google Ads Help: Set up conversions manually', href: G.manual },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

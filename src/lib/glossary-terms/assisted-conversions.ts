import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  reports: 'https://support.google.com/google-ads/answer/1722023',
  window: 'https://support.google.com/google-ads/answer/3123169',
};

const term: GlossaryTerm = {
  slug: 'assisted-conversions',
  term: 'Assisted conversions',
  heading: 'What are assisted conversions in Google Ads?',
  aliases: ['assisted conversions', 'assisted conversion', 'click and view assists', 'conversion assists'],
  short: 'Conversions an ad helped earlier on the path, without being the last interaction before the sale',
  seoTitle: 'What Are Assisted Conversions in Google Ads?',
  description:
    'Assisted conversions count ads that helped earlier on the path to a sale without the last click. See Google\'s YouTube example and where to find the report.',
  definition:
    'An assisted conversion is a conversion that an ad interaction helped with without being the last interaction before it. Google Ads calls these "click and view assists" and shows them in the Assisted conversions report under Goals, Attribution. They reveal keywords and campaigns that start or push journeys that other ads finish.',
  takeaways: [
    'Assist = helped the path, but was not the last interaction.',
    'One conversion can have several assists, so assists can exceed conversions.',
    'Find it under Goals, Attribution, Assisted conversions, with 30, 60 or 90 day lookback.',
  ],
  simple:
    'In football, the player who passes before the goal gets an assist. Assisted conversions give that credit to ads that set up the sale, even if another ad scored.',
  rule: {
    title: 'How are assists counted?',
    paragraphs: [
      [
        'If an ad interaction ',
        { label: 'helped with a conversion but was not the one immediately before it', href: G.reports },
        ', Google counts a "click and view assist". The last one counts as the last click conversion.',
      ],
      [
        'Assisted conversions are shown ',
        { label: 'for 30, 60 and 90 day windows', href: G.window },
        ', whatever conversion window your action uses.',
      ],
    ],
    example: [
      [
        'Google\'s example path: YouTube, then Search, then YouTube, then YouTube, then the conversion.',
      ],
      [
        'YouTube gets 2 click and view assists (the first and third interactions) and 1 last click conversion (the fourth). Judged by last click alone, YouTube\'s first two touches would be invisible.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Assisted conversions example from Google: path YouTube, Search, YouTube, YouTube; YouTube gets 2 assists and 1 last click conversion',
  },
  share: 'Assisted conversions: the pass before the goal',
  tables: [
    {
      id: 'attribution-reports',
      title: 'Attribution reports in Google Ads',
      intro: [['Tabs under Goals, Attribution.']],
      head: ['Report', 'Shows', 'Use it to'],
      rows: [
        ['Conversion paths', 'Common ad sequences', 'See typical journeys'],
        ['Path metrics', 'Days and interactions to convert', 'Size the sales cycle'],
        ['Assisted conversions', 'Assists vs last clicks', 'Find helpers'],
        ['Model comparison', 'Credit by model', 'Compare attribution'],
      ],
      outro: [['Path and credit data older than 2 years is deleted.']],
    },
    {
      id: 'assist-reading',
      title: 'How to read assists',
      intro: [['A rule of thumb.']],
      head: ['Pattern', 'Meaning', 'Consider'],
      rows: [
        ['Many assists, few last clicks', 'Starts journeys', 'Keep, test more budget'],
        ['Few assists, many last clicks', 'Closes journeys', 'Often brand terms'],
        ['Neither', 'Little role', 'Review or cut'],
      ],
      outro: [
        [
          'Google suggests testing more investment in keywords that ',
          { label: 'assist many conversions but close few', href: G.reports },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to use assisted conversions',
    paragraphs: [
      [
        'Open Goals, Attribution, and pick the Assisted conversions tab. By default the reports include your ',
        { label: 'primary conversion actions', href: G.reports },
        ', with a 30-day lookback you can widen to 60 or 90.',
      ],
      [
        'The lookback window here is not your conversion window: it sets how far back interactions can get credit in the report. See ',
        { label: 'conversion window', href: '/glossary/conversion-window' },
        '.',
      ],
      [
        'Assists support the case for upper-funnel campaigns. Data-driven ',
        { label: 'attribution', href: '/glossary/attribution-modeling' },
        ' then turns that path into actual credit for bidding.',
      ],
    ],
    bullets: [
      ['Open Goals, Attribution, Assisted conversions.'],
      ['Set the dimension: campaigns or keywords.'],
      ['Pick a 30, 60 or 90 day lookback.'],
      ['Compare assists with last click conversions.'],
      ['Protect strong assisters before cutting them.'],
    ],
  },
  mistakes: [
    { title: 'Cutting by last click only', body: ['You may cut the ads that start the journeys.'] },
    { title: 'Adding assists to conversions', body: ['One conversion can have several assists.'] },
    { title: 'Mixing up windows', body: ['Report lookback is not the conversion window.'] },
    { title: 'Assist equals cause', body: ['Helping a path is not proof the sale needed it.'] },
  ],
  steps: [
    { title: 'Find top assisters', body: ['Campaigns and keywords with many assists.'] },
    { title: 'Check last clicks', body: ['Low closers may still be valuable.'] },
    {
      title: 'Prove it',
      body: ['See ', { label: 'incrementality', href: '/glossary/incrementality' }, '.'],
    },
    { title: 'Use data-driven attribution', body: ['So bidding sees the assists.'] },
  ],
  faq: [
    { q: 'What are assisted conversions?', a: 'Conversions an ad interaction helped with, without being the last interaction before the conversion.' },
    { q: 'Where is the assisted conversions report?', a: 'In Google Ads under Goals, Attribution, Assisted conversions.' },
    { q: 'Can assists be higher than conversions?', a: 'Yes. One conversion can be preceded by several assisting interactions.' },
    { q: 'What lookback windows are available?', a: '30, 60 or 90 days.' },
  ],
  bottomLine:
    'Assisted conversions show which ads set up sales that other ads close. Read them before you cut anything judged only on last click.',
  related: ['attribution-modeling', 'conversion-window', 'view-through-conversions', 'incrementality', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: About attribution reports', href: G.reports },
    { label: 'Google Ads Help: About conversion windows', href: G.window },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

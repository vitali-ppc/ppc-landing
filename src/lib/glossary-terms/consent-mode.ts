import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  consent: 'https://support.google.com/google-ads/answer/10000067',
  model: 'https://support.google.com/google-ads/answer/10548233',
  impact: 'https://support.google.com/google-ads/answer/11954524',
};

const term: GlossaryTerm = {
  slug: 'consent-mode',
  term: 'Consent mode',
  heading: 'What is Google consent mode?',
  aliases: ['consent mode', 'Google consent mode', 'consent mode v2', 'advanced consent mode', 'basic consent mode'],
  short: 'A Google tag setting that passes each visitor\'s cookie choice to Google, so tags respect it and conversions can be modeled',
  seoTitle: 'What Is Google Consent Mode? Basic vs Advanced',
  description:
    'Consent mode passes each visitor\'s cookie choice from your banner to Google tags. See basic vs advanced mode and what each means for conversions.',
  definition:
    'Consent mode is a Google tag feature that passes each visitor\'s cookie consent choice from your banner to Google. Tags then change how they behave: with consent they measure fully, without it they do not use cookies. It is not a banner itself. Its advanced version sends cookieless pings, which give better conversion modeling.',
  takeaways: [
    'Consent mode is not a banner. It connects your banner to Google tags.',
    'Basic: tags wait for consent. Advanced: tags load and send cookieless pings while consent is denied.',
    'Advanced gives an advertiser-specific conversion model; basic only a general one.',
  ],
  simple:
    'Your cookie banner asks the visitor "yes or no?". Consent mode is the messenger that carries that answer to Google, so Google\'s tags behave the way the visitor chose.',
  rule: {
    title: 'Basic or advanced consent mode?',
    paragraphs: [
      [
        'In basic mode, ',
        { label: 'Google tags do not load until the visitor uses the banner', href: G.consent },
        '. If they refuse, no data reaches Google at all, not even the refusal.',
      ],
      [
        'In advanced mode, tags load at once and, ',
        { label: 'while consent is denied, send cookieless pings', href: G.consent },
        '. Google says this gives an advertiser-specific model instead of a general one.',
      ],
    ],
    example: [
      [
        'Google\'s example: a site where 50% of visitors consent. Reported conversions fell by only 19% (12 of 62), because people who consent convert more often.',
      ],
      [
        'Consent mode modeling then added an 18% conversion rate uplift. Without consent mode, that gap would simply stay empty.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Consent mode: basic mode blocks tags until consent and sends nothing on refusal; advanced mode loads tags and sends cookieless pings, giving an advertiser-specific model',
  },
  share: 'Consent mode: basic waits, advanced sends pings',
  tables: [
    {
      id: 'consent-basic-vs-advanced',
      title: 'Basic vs advanced consent mode',
      intro: [['From Google\'s consent mode page.']],
      head: ['Point', 'Basic', 'Advanced'],
      rows: [
        ['Tags load', 'After banner choice', 'At once'],
        ['If consent denied', 'Nothing sent', 'Cookieless pings'],
        ['Conversion model', 'General', 'Advertiser-specific'],
      ],
      outro: [
        [
          'Google says cookieless pings are ',
          { label: 'never used to track people across sites or build remarketing lists', href: G.model },
          '.',
        ],
      ],
    },
    {
      id: 'consent-modeling-needs',
      title: 'What consent mode modeling needs',
      intro: [['From Google\'s consent mode modeling page.']],
      head: ['Need', 'Detail', 'Why'],
      rows: [
        ['Correct setup', 'Consent mode or IAB TCF v2.0', 'So signals are valid'],
        ['Traffic', '700 ad clicks in 7 days', 'Per country and domain'],
        ['Cookieless pings', 'Advanced mode', 'Advertiser-specific model'],
      ],
      outro: [['Modeled conversions appear in the normal Conversions column and are used by bidding.']],
    },
  ],
  how: {
    title: 'How does consent mode work?',
    paragraphs: [
      [
        'Consent mode ',
        { label: 'receives the choice from your cookie banner and adapts Analytics, Ads and third-party tags', href: G.consent },
        '. It keeps that state as the visitor moves between pages.',
      ],
      [
        'The ad_storage setting controls Google Ads cookies and IDs. If you set its default to "denied", Google Ads does not use them until the visitor agrees.',
      ],
      [
        'After setup, the ',
        { label: 'consent mode impact report', href: G.impact },
        ' shows the uplift from modeling per country and domain. More on the modeling itself: ',
        { label: 'modeled conversions', href: '/glossary/modeled-conversions' },
        '.',
      ],
    ],
    bullets: [
      ['Add a cookie banner that supports consent mode.'],
      ['Set default consent states, for example denied in the EEA.'],
      ['Choose advanced mode so pings are sent.'],
      ['Update consent when the visitor chooses.'],
      ['Check the impact report after about a week.'],
    ],
  },
  mistakes: [
    { title: 'Thinking it is a banner', body: ['You still need a banner; consent mode only carries its answer.'] },
    { title: 'Basic mode by default', body: ['Refusals send nothing, so modeling falls back to a general model.'] },
    { title: 'Wrong default state', body: ['Defaults decide what tags do before the visitor chooses.'] },
    { title: 'No check after launch', body: ['The impact report shows if modeling actually started.'] },
  ],
  steps: [
    { title: 'Check your banner', body: ['Does it pass choices to consent mode?'] },
    { title: 'Pick advanced', body: ['For an advertiser-specific model.'] },
    {
      title: 'Add your own data',
      body: ['Pair it with ', { label: 'enhanced conversions', href: '/glossary/enhanced-conversions' }, '.'],
    },
    {
      title: 'Read the wider picture',
      body: ['See ', { label: 'cookieless tracking', href: '/glossary/cookieless-tracking' }, '.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows how your conversion tracking is set up, which consent mode sits on top of.',
  },
  faq: [
    { q: 'What is consent mode?', a: 'A Google tag feature that passes each visitor\'s cookie consent choice to Google, so tags respect it.' },
    { q: 'Is consent mode a cookie banner?', a: 'No. Consent mode does not provide a banner; it works with your banner to get the visitor\'s choice.' },
    { q: 'What is the difference between basic and advanced consent mode?', a: 'Basic blocks tags until consent; advanced loads tags and sends cookieless pings while consent is denied.' },
    { q: 'What do I need for consent mode modeling?', a: 'A correct consent mode or TCF setup and 700 ad clicks over 7 days per country and domain grouping.' },
  ],
  bottomLine:
    'Consent mode respects the visitor\'s choice and still keeps your measurement working. Use advanced mode with a proper banner, then check the impact report to confirm modeling has started.',
  related: ['cookieless-tracking', 'modeled-conversions', 'enhanced-conversions', 'conversion-tracking', 'first-party-data'],
  sources: [
    { label: 'Google Ads Help: About consent mode', href: G.consent },
    { label: 'Google Ads Help: About consent mode modeling', href: G.model },
    { label: 'Google Ads Help: About consent mode impact results', href: G.impact },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

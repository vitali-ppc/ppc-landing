import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  modeled: 'https://support.google.com/google-ads/answer/10081327',
  consent: 'https://support.google.com/google-ads/answer/10548233',
  where: 'https://support.google.com/google-ads/answer/12442973',
};

const term: GlossaryTerm = {
  slug: 'modeled-conversions',
  term: 'Modeled conversions',
  heading: 'What are modeled conversions in Google Ads?',
  aliases: ['modeled conversions', 'modelled conversions', 'conversion modeling', 'modeled conversion'],
  short: 'Conversions Google links to ads by estimate, when privacy rules or browsers hide the path from click to sale',
  seoTitle: 'What Are Modeled Conversions in Google Ads?',
  description:
    'Modeled conversions are conversions Google links to your ads by estimate when browsers or consent hide the path. See where modeling applies and why.',
  definition:
    'Modeled conversions are conversions Google Ads attributes to your ads by estimate, when it sees the ad interaction and the conversion but cannot see the link between them. Causes include refused cookies, browser limits, Apple\'s ATT and cross-device journeys. Google reports them in the normal Conversions column, together with observed ones.',
  takeaways: [
    'Modeling estimates whether an ad led to a conversion, not whether a conversion happened.',
    'They sit in the Conversions column with observed conversions and feed bidding.',
    'They can take up to 5 days to stabilize, so recent days still grow.',
  ],
  simple:
    'Google sees a click on Monday and a sale on Wednesday, but the thread between them is cut. Modeling looks at similar visitors where the thread is visible and estimates how many of these sales came from the ad.',
  rule: {
    title: 'What exactly does Google model?',
    paragraphs: [
      [
        'Google says modeling ',
        { label: 'determines whether a Google ad interaction led to the online conversion, not whether a conversion happened', href: G.modeled },
        '. The sales are real; the link to the ad is estimated.',
      ],
      [
        'To model a hidden slice, Google ',
        { label: 'uses data from observable slices where behavior is the same or very similar', href: G.modeled },
        ', for example browsers it can measure versus ones it cannot.',
      ],
    ],
    example: [
      [
        'Google\'s example: conversions are not observable on one browser but are on others. Google learns how conversion rates differ between browsers.',
      ],
      [
        'It then applies what it sees on measurable browsers, adjusted for known differences, to estimate the conversions on the hidden one.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Modeled conversions example from Google: conversions visible on some browsers, hidden on one; Google learns the difference and estimates the hidden browser\'s conversions',
  },
  share: 'Modeled conversions: the link is estimated, the sale is real',
  tables: [
    {
      id: 'modeling-cases',
      title: 'Where Google models conversions',
      intro: [['From Google\'s modeled conversions page.']],
      head: ['Case', 'Cause', 'Helps reduce it'],
      rows: [
        ['Third-party cookie limits', 'Safari, Firefox', 'Google tag'],
        ['First-party cookie limits', 'Short cookie life', 'Enhanced conversions'],
        ['No consent', 'EU cookie rules', 'Consent mode'],
        ['iOS ATT', 'No IDFA', 'Modeling, SKAdNetwork'],
        ['Cross-device', 'Phone click, laptop buy', 'Signed-in data'],
      ],
      outro: [
        [
          'Offline conversion imports and accounts with very few weekly conversions ',
          { label: 'may not get some types of modeling', href: G.modeled },
          '.',
        ],
      ],
    },
    {
      id: 'observed-vs-modeled',
      title: 'Observed vs modeled conversions',
      intro: [['How they compare in reports.']],
      head: ['Point', 'Observed', 'Modeled'],
      rows: [
        ['Link to ad', 'Seen directly', 'Estimated'],
        ['Column', 'Conversions', 'Conversions'],
        ['Used for bidding', 'Yes', 'Yes'],
        ['Final after', 'Shortly', 'Up to 5 days'],
      ],
      outro: [['Google reports modeled conversions with the same detail as observed ones, including conversion value.']],
    },
  ],
  how: {
    title: 'Why does Google model conversions?',
    paragraphs: [
      [
        'Without modeling, ',
        { label: 'reports would only show the observable part of conversions', href: G.modeled },
        ', and bidding would learn from incomplete data, which Google says leads to underbidding or overbidding.',
      ],
      [
        'For consent mode, modeling needs ',
        { label: '700 ad clicks over 7 days per country and domain grouping', href: G.consent },
        '. People who consent convert 2 to 5 times more often, so a 50% consent rate does not halve conversions.',
      ],
      [
        'The more real data you give, the less Google has to estimate. See ',
        { label: 'cookieless tracking', href: '/glossary/cookieless-tracking' },
        ' for the full setup.',
      ],
    ],
    bullets: [
      ['Upgrade to the Google tag.'],
      ['Set up consent mode, advanced if possible.'],
      ['Add enhanced conversions.'],
      ['Wait 5 days before reading recent results.'],
      ['Compare trends, not single days.'],
    ],
  },
  mistakes: [
    { title: 'Calling them fake', body: ['The sale happened; only the ad link is estimated.'] },
    { title: 'Reading yesterday as final', body: ['Modeled numbers can grow for up to 5 days.'] },
    { title: 'Expecting modeling on tiny accounts', body: ['Very low weekly conversions may get none.'] },
    { title: 'Relying on it alone', body: ['Real first-party data beats estimates.'] },
  ],
  steps: [
    { title: 'Check the Google tag', body: ['It improves modeling for cookie limits.'] },
    {
      title: 'Turn on consent mode',
      body: ['See ', { label: 'consent mode', href: '/glossary/consent-mode' }, '.'],
    },
    {
      title: 'Add enhanced conversions',
      body: ['See ', { label: 'enhanced conversions', href: '/glossary/enhanced-conversions' }, '.'],
    },
    { title: 'Read with a lag', body: ['Leave the last 5 days out of decisions.'] },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows how your conversion tracking is set up, which decides how much Google has to model.',
  },
  faq: [
    { q: 'What are modeled conversions?', a: 'Conversions Google attributes to your ads by estimate when it cannot see the link between the ad interaction and the conversion.' },
    { q: 'Are modeled conversions real?', a: 'The conversions are real; Google models whether an ad interaction led to them.' },
    { q: 'Where do modeled conversions appear?', a: 'In the Conversions column, together with observed conversions, and they are used for bidding.' },
    { q: 'How long do modeled conversions take?', a: 'Up to 5 days to fully process and stabilize in reports.' },
  ],
  bottomLine:
    'Modeled conversions fill the gap that privacy rules and browsers leave in your data. Give Google as much real data as you can, and do not judge the last 5 days.',
  related: ['cookieless-tracking', 'consent-mode', 'enhanced-conversions', 'conversion-tracking', 'attribution-modeling'],
  sources: [
    { label: 'Google Ads Help: About modeled online conversions', href: G.modeled },
    { label: 'Google Ads Help: About consent mode modeling', href: G.consent },
    { label: 'Google Ads Help: Where Google uses conversion modeling', href: G.where },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

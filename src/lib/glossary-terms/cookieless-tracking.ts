import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  consentModel: 'https://support.google.com/google-ads/answer/10548233',
  modeled: 'https://support.google.com/google-ads/answer/10081327',
  consent: 'https://support.google.com/google-ads/answer/10000067',
};

const term: GlossaryTerm = {
  slug: 'cookieless-tracking',
  term: 'Cookieless tracking',
  heading: 'What is cookieless tracking in Google Ads?',
  aliases: ['cookieless tracking', 'cookieless measurement', 'tracking without cookies', 'cookieless conversion tracking'],
  short: 'Measuring ad results when cookies are blocked or refused, through consent mode, modeling and first-party data',
  seoTitle: 'What Is Cookieless Tracking in Google Ads?',
  description:
    'Cookieless tracking measures ad results when cookies are refused or blocked. See how consent mode and modeled conversions fill the gap, and their limits.',
  definition:
    'Cookieless tracking is measuring ad results when cookies are not available, because a person refused consent or a browser blocks them. In Google Ads it rests on consent mode, which sends cookieless pings, and modeled conversions, which estimate the links Google cannot see. First-party data, such as enhanced conversions, fills more of the gap.',
  takeaways: [
    'Two causes: people refuse cookies, and browsers like Safari and Firefox block third-party cookies.',
    'Modeling estimates whether an ad led to a conversion. It does not invent conversions.',
    'Modeled conversions appear in the normal Conversions column and feed bidding.',
  ],
  simple:
    'Without cookies Google sees the click and sees the sale, but not the string between them. Modeling looks at people it can follow and estimates the string for the rest.',
  rule: {
    title: 'What do modeled conversions estimate?',
    paragraphs: [
      [
        'Google is precise about it: modeling ',
        { label: 'determines whether a Google ad interaction led to the online conversion, not whether a conversion happened', href: G.modeled },
        '.',
      ],
      [
        'For consent mode modeling Google lists ',
        { label: 'a threshold of 700 ad clicks over 7 days, per country and domain grouping', href: G.consentModel },
        ', plus correct consent mode or IAB TCF setup.',
      ],
    ],
    example: [
      [
        'Google\'s example: an advertiser with a 50% consent rate. Without modeling, reported conversions dropped by 12 out of 62, a 19% drop, not 50%.',
      ],
      [
        'Why: people who consent convert more often, Google says 2 to 5 times more likely. Modeling then gave an 18% conversion rate uplift.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Cookieless tracking example from Google: 50% consent rate, reported conversions drop 12 of 62 (19%), modeling brings an 18% conversion rate uplift',
  },
  share: 'Cookieless tracking: consent mode, modeling, own data',
  tables: [
    {
      id: 'cookie-gaps',
      title: 'Where cookies fail and what fills the gap',
      intro: [['From Google\'s modeled conversions page.']],
      head: ['Gap', 'Example', 'What helps'],
      rows: [
        ['No consent', 'EU cookie banner refused', 'Consent mode modeling'],
        ['Third-party cookies blocked', 'Safari, Firefox', 'Google tag, modeling'],
        ['Short first-party cookies', 'Safari limits', 'Enhanced conversions'],
        ['Cross-device', 'Click on phone, buy on laptop', 'Modeling'],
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
      id: 'consent-mode-basic-advanced',
      title: 'Basic vs advanced consent mode',
      intro: [['What Google receives when someone says no.']],
      head: ['Mode', 'If consent is denied', 'Modeling'],
      rows: [
        ['Basic', 'Tags do not load', 'General model'],
        ['Advanced', 'Cookieless pings sent', 'Advertiser-specific'],
        ['None', 'No signal', 'Lost data'],
      ],
      outro: [
        [
          'Without cookieless pings Google ',
          { label: 'cannot build advertiser-specific calibration, which may lower accuracy', href: G.consentModel },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does cookieless measurement work?',
    paragraphs: [
      [
        'When a person refuses ad or analytics cookies, ',
        { label: 'consent mode makes Google tags stop reading and writing cookies', href: G.consentModel },
        '. With advanced setup, tags still send cookieless pings without identifiers.',
      ],
      [
        'Modeling uses ',
        { label: 'observed journeys of consented users and historical trends', href: G.consentModel },
        ' to estimate the missing links. Google says cookieless pings are never used to track people across sites or build remarketing lists.',
      ],
      [
        'Modeled conversions ',
        { label: 'can take up to 5 days to stabilize', href: G.modeled },
        ' in reports, so the last days can still grow.',
      ],
    ],
    bullets: [
      ['Set up a consent banner with consent mode.'],
      ['Use advanced mode so cookieless pings are sent.'],
      ['Upgrade to the Google tag.'],
      ['Add enhanced conversions with hashed first-party data.'],
      ['Wait 5 days before judging recent conversions.'],
    ],
  },
  mistakes: [
    { title: 'Reading modeled as fake', body: ['Modeling links real conversions to ads; it does not add sales.'] },
    { title: 'Basic consent mode only', body: ['Without pings, modeling falls back to a general model.'] },
    { title: 'Judging yesterday', body: ['Modeled numbers keep updating for up to 5 days.'] },
    { title: 'Expecting full recovery', body: ['Google says some real conversions stay unattributed.'] },
  ],
  steps: [
    { title: 'Check consent mode', body: ['Is it on, and basic or advanced?'] },
    {
      title: 'Add enhanced conversions',
      body: ['See ', { label: 'enhanced conversions', href: '/glossary/enhanced-conversions' }, '.'],
    },
    {
      title: 'Consider server-side tagging',
      body: ['See ', { label: 'server-side tagging', href: '/glossary/server-side-tagging' }, '.'],
    },
    { title: 'Read the consent impact report', body: ['It shows the uplift per country and domain.'] },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows how your conversion tracking is set up, the base that cookieless measurement builds on.',
  },
  faq: [
    { q: 'What is cookieless tracking?', a: 'Measuring ad results when cookies are refused or blocked, using consent mode, modeled conversions and first-party data.' },
    { q: 'Are modeled conversions real?', a: 'Google models whether an ad interaction led to a conversion, not whether the conversion happened.' },
    { q: 'What is the threshold for consent mode modeling?', a: 'Google lists 700 ad clicks over 7 days per country and domain grouping, plus a correct consent mode or TCF setup.' },
    { q: 'Where do modeled conversions show?', a: 'In the normal Conversions column, and they are used by bidding.' },
  ],
  bottomLine:
    'Cookieless tracking does not bring cookies back, it estimates what they would have shown. Use advanced consent mode, the Google tag and enhanced conversions to give the models the most real data.',
  related: ['first-party-data', 'enhanced-conversions', 'server-side-tagging', 'conversion-tracking', 'gclid'],
  sources: [
    { label: 'Google Ads Help: About consent mode modeling', href: G.consentModel },
    { label: 'Google Ads Help: About modeled online conversions', href: G.modeled },
    { label: 'Google Ads Help: About consent mode', href: G.consent },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

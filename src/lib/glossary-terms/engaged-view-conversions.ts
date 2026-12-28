import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  evc: 'https://support.google.com/google-ads/answer/10048752',
  metrics: 'https://support.google.com/google-ads/answer/2375431',
};

const term: GlossaryTerm = {
  slug: 'engaged-view-conversions',
  term: 'Engaged-view conversions',
  heading: 'What are engaged-view conversions in Google Ads?',
  aliases: ['engaged-view conversions', 'Engaged-view conversions', 'engaged-view conversion', 'Engaged-view conversion', 'EVCs', 'EVC'],
  short: 'Conversions from people who watched enough of your video ad without clicking, then converted later',
  seoTitle: 'What Are Engaged-View Conversions (EVC)?',
  description:
    'Engaged-view conversions count people who watch 10 seconds of a skippable video ad without clicking, then convert. See the rules per format and windows.',
  definition:
    'An engaged-view conversion (EVC) is a conversion from someone who did not click your video ad but watched enough of it, then converted within the engaged-view conversion window. For skippable in-stream ads that means at least 10 seconds, or the whole ad if it is shorter. EVCs appear in both the Conversions and All conversions columns.',
  takeaways: [
    'Skippable in-stream: watch 10 seconds or the whole ad.',
    'In-feed and Shorts: 5 seconds.',
    'Default window for web conversions: 3 days.',
  ],
  simple:
    'People rarely leave a video to click an ad. They finish watching and buy later. An engaged-view conversion gives the ad credit when someone watched it properly and bought soon after.',
  rule: {
    title: 'When does a conversion count as engaged-view?',
    paragraphs: [
      [
        'For skippable in-stream ads, the viewer ',
        { label: 'watches at least 10 seconds of your ad', href: G.evc },
        ', or the entire ad if it is shorter than 10 seconds. For in-feed ads it is 5 seconds. For Shorts it is 5 seconds, a click on the call-to-action, or a like, comment or share.',
      ],
      ['The conversion counts if that engagement happened and the person converts within the engaged-view conversion window.'],
    ],
    example: [
      ['A viewer watches 12 seconds of your 30-second skippable ad, does not click, and buys on your website 2 days later. The default web window is 3 days, so it counts as an EVC.'],
      ['Another viewer skips at 6 seconds and buys the next day. Fewer than 10 seconds were watched, so it is not an EVC.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Example: watching 12 seconds of a skippable ad and buying 2 days later counts as an engaged-view conversion; skipping at 6 seconds does not',
  },
  share: 'Engaged-view conversion: watched 10 seconds, bought later',
  tables: [
    {
      id: 'evc-formats',
      title: 'Engaged-view rules by ad format',
      intro: [["From Google's page on engaged-view conversions."]],
      head: ['Format', 'Engagement needed'],
      rows: [
        ['Skippable in-stream', '10 seconds, or the whole ad if shorter'],
        ['In-feed', '5 seconds'],
        ['Shorts', '5 seconds, a CTA click, or like, comment, share'],
        ['Display Network video', '5 seconds after skippable, or a rewarded ad'],
      ],
    },
    {
      id: 'evc-windows',
      title: 'Default engaged-view conversion windows',
      intro: [['You can change the window for each conversion action.']],
      head: ['Conversion type', 'Default window'],
      rows: [
        ['Web and offline imports', '3 days'],
        ['App installs (App campaigns)', '2 days'],
        ['App engagement campaigns', '1 day'],
        ['Demand Gen, Performance Max', '1 day'],
        ['Store visits and store sales', '3 days'],
      ],
      outro: [['See ', { label: 'conversion window', href: '/glossary/conversion-window' }, ' for click windows.']],
    },
  ],
  how: {
    title: 'Where to find engaged-view conversions',
    paragraphs: [
      [
        'EVCs are tracked in Video, App, Display, Demand Gen and Performance Max campaigns and are ',
        { label: 'included in both the "Conversions" and the "All conversions" columns', href: G.evc },
        '. To split them from click conversions, segment by Conversions, then Ad event type: clicks show as "Clicks", EVCs as "Interactions".',
      ],
      [
        'Google places EVCs ',
        { label: 'between view-through conversions and conversions', href: G.metrics },
        ' in the funnel: a view-through only needs an impression, an EVC needs an engaged watch.',
      ],
    ],
    bullets: [
      ['Open the campaign table.'],
      ['Segment by Conversions, then Ad event type.'],
      ['Compare Clicks with Interactions.'],
      ['Check the engaged-view window in the conversion action.'],
    ],
  },
  mistakes: [
    { title: 'Counting only clicks', body: ['Video viewers often convert later without clicking.'] },
    { title: 'Mixing up EVC and view-through', body: ['A view-through needs only an impression.'] },
    { title: 'Assuming 10 seconds everywhere', body: ['In-feed and Shorts use 5 seconds.'] },
  ],
  steps: [
    {
      title: 'Know the other non-click metric',
      body: ['See ', { label: 'view-through conversions', href: '/glossary/view-through-conversions' }, '.'],
    },
    {
      title: 'Know the format',
      body: ['See ', { label: 'skippable in-stream ads', href: '/glossary/skippable-in-stream-ads' }, '.'],
    },
    {
      title: 'Test what video adds',
      body: ['See ', { label: 'conversion lift', href: '/glossary/conversion-lift' }, '.'],
    },
  ],
  faq: [
    { q: 'What is an engaged-view conversion?', a: 'A conversion from someone who watched enough of your video ad without clicking and converted within the engaged-view window.' },
    { q: 'How long must someone watch?', a: 'At least 10 seconds of a skippable in-stream ad, or all of it if shorter; 5 seconds for in-feed and Shorts ads.' },
    { q: 'Are EVCs in the Conversions column?', a: 'Yes. They are in both Conversions and All conversions; segment by Ad event type to separate them.' },
  ],
  bottomLine:
    'Engaged-view conversions credit video ads that were watched properly but not clicked. Segment by ad event type to see them apart from click conversions, and check the window on each conversion action.',
  related: ['view-through-conversions', 'skippable-in-stream-ads', 'conversion-window', 'demand-gen'],
  sources: [
    { label: 'Google Ads Help: About engaged-view conversions', href: G.evc },
    { label: 'Google Ads Help: About YouTube ads and view metrics', href: G.metrics },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

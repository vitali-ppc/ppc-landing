import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Google Analytics Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  eng: 'https://support.google.com/google-ads/answer/6156146',
  ga4: 'https://support.google.com/analytics/answer/12195621',
};

const term: GlossaryTerm = {
  slug: 'engagement-rate',
  term: 'Engagement rate',
  heading: 'What is engagement rate in Google Ads?',
  aliases: ['engagement rate', 'Engagement rate', 'engagements', 'average CPE', 'cost per engagement'],
  short: 'Engagements divided by impressions: how often people did more with your ad than just see it',
  seoTitle: 'What Is Engagement Rate in Google Ads? Formula and Meaning',
  description:
    'Engagement rate in Google Ads is engagements divided by impressions. See what counts as an engagement for each ad type and how it differs from GA4 engagement rate.',
  definition:
    'Engagement rate in Google Ads is the number of times people engage with your ad divided by the number of times it is shown. An engagement depends on the ad type: for example, watching 10 seconds of a video ad, or expanding a Gmail or lightbox ad. GA4 has a different engagement rate, based on sessions.',
  takeaways: [
    'Engagement rate = engagements / impressions.',
    'What counts as an engagement depends on the ad type.',
    'GA4 engagement rate is a different, session-based metric.',
  ],
  simple:
    'Impressions count everyone who walked past the shop window. Engagements count the people who stopped and looked closer.',
  rule: {
    title: 'How is engagement rate calculated?',
    paragraphs: [
      [
        'Google defines it as ',
        { label: 'the number of times people engage with your ad divided by the number of times your ad is shown', href: G.eng },
        '. Average CPE is the average amount you were charged per engagement.',
      ],
    ],
    example: [
      ['Made-up numbers: an in-stream ad gets 20,000 impressions and 400 engagements. Engagement rate = 400 / 20,000 = 2%.'],
      ['If those engagements cost $60, average CPE = $60 / 400 = $0.15.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 400 engagements from 20,000 impressions give a 2% engagement rate',
  },
  share: 'Engagement rate: engagements / impressions',
  tables: [
    {
      id: 'engagement-by-format',
      title: 'What counts as an engagement',
      intro: [["From Google's engagements reporting article."]],
      head: ['Ad type', 'Engagement'],
      rows: [
        ['In-stream', '10 seconds watched (or the whole ad if shorter), or a click'],
        ['In-feed video', '10 seconds watched muted, or a thumbnail click'],
        ['Shorts', '5 seconds watched, a CTA click, or Like, Comment, Share'],
        ['Bumper, non-skippable', 'A click'],
        ['Gmail, lightbox', 'Expanding the ad'],
      ],
    },
    {
      id: 'engagement-ads-vs-ga4',
      title: 'Google Ads vs GA4 engagement rate',
      intro: [['Same name, different metrics.']],
      head: ['Point', 'Google Ads', 'GA4'],
      rows: [
        ['Counts', 'Ad engagements', 'Engaged sessions'],
        ['Divided by', 'Impressions', 'All sessions'],
        ['Opposite', 'None', 'Bounce rate'],
      ],
    },
  ],
  how: {
    title: 'Engagement rate in GA4',
    paragraphs: [
      [
        'In GA4, engagement rate is ',
        { label: 'the percentage of engaged sessions', href: G.ga4 },
        '. A session is engaged if it lasts longer than 10 seconds, has a key event, or has 2 or more page or screen views. Bounce rate is the opposite.',
      ],
      ['So a 2% ad engagement rate and a 60% GA4 engagement rate measure different things and cannot be compared.'],
    ],
    bullets: [
      ['Add the Engagements column in Google Ads.'],
      ['Compare engagement rate within one ad type.'],
      ['Use GA4 for what happens on the site.'],
    ],
  },
  mistakes: [
    { title: 'Comparing formats', body: ['A Shorts engagement is 5 seconds, in-stream is 10.'] },
    { title: 'Mixing Ads and GA4', body: ['One divides by impressions, the other by sessions.'] },
    { title: 'Treating engagement as a sale', body: ['Check conversions as well.'] },
  ],
  steps: [
    { title: 'Know the base', body: ['See ', { label: 'impressions', href: '/glossary/impressions' }, '.'] },
    { title: 'Video views', body: ['See ', { label: 'CPV', href: '/glossary/cpv' }, '.'] },
    { title: 'Site side', body: ['See ', { label: 'GA4', href: '/glossary/ga4' }, '.'] },
  ],
  faq: [
    { q: 'What is a good engagement rate?', a: 'Google\'s engagements article gives no benchmark number. Compare ads of the same type in your own account.' },
    { q: 'Is engagement rate the same as CTR?', a: 'No. CTR counts clicks; engagements also count watching, expanding and, on Shorts, likes and shares.' },
    { q: 'What is engagement rate in GA4?', a: 'The share of sessions that lasted over 10 seconds, had a key event, or had 2 or more page or screen views.' },
  ],
  bottomLine:
    'Engagement rate shows how often people do more than see your ad. Compare it within one ad type, and do not confuse it with the GA4 metric of the same name.',
  related: ['impressions', 'click-through-rate', 'cpv', 'ga4', 'youtube-ads'],
  sources: [
    { label: 'Google Ads Help: About engagements reporting', href: G.eng },
    { label: 'Analytics Help: [GA4] Engagement rate and bounce rate', href: G.ga4 },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

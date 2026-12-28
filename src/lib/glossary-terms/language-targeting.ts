import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/1722078',
  settings: 'https://support.google.com/google-ads/answer/1722072',
};

const term: GlossaryTerm = {
  slug: 'language-targeting',
  term: 'Language targeting',
  heading: 'What is language targeting in Google Ads?',
  aliases: ['language targeting', 'Language targeting', 'language settings', 'campaign language', 'target language'],
  short: 'The setting that shows ads to people who understand a language; for Search it now follows the language of the ad itself',
  seoTitle: 'Language Targeting in Google Ads: What Changed in 2026',
  description:
    'Language targeting shows your ads to people who understand a language. See how Google detects languages, and what changed for Search and Performance Max from September 2026.',
  definition:
    'Language targeting lets you reach people on Google products and third-party sites based on the languages they understand. From September 2026 Search campaigns no longer use a campaign language setting: Search ads match by the language of the ad. The setting still applies to Display, YouTube, Discover and Gmail inside Performance Max, and to other campaign types.',
  takeaways: [
    'Search ads now match by the language of the ad.',
    'The setting still applies to Display and YouTube.',
    'Google judges what a person understands, not one setting.',
  ],
  simple:
    'Google tries to show your ad only to people who can read it, and now reads your ad to decide that on Search.',
  rule: {
    title: 'What changed in September 2026?',
    paragraphs: [
      [
        'For Search campaigns, ',
        { label: 'the campaign-level language targeting setting will be removed. Search ads will automatically match based on the language of your ads', href: G.about },
        '. In Performance Max the setting stops applying to the Search Network part but still applies to YouTube, Display, Discover and Gmail. Google says no action is required.',
      ],
    ],
    example: [
      ["Google's example: Pat understands English and Spanish. Her browser is in Spanish, but many of her searches are in English."],
      ['She may see English or Spanish ads, and may search in Spanish and get an English ad.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Language targeting: Search ads match by the language of the ad, while Display, YouTube, Discover and Gmail still use the campaign language setting',
  },
  share: 'Language targeting: Search now reads your ad',
  tables: [
    {
      id: 'language-detection',
      title: 'How Google detects language',
      intro: [["From Google's language targeting article."]],
      head: ['Where', 'Signals'],
      rows: [
        ['Search Network', 'Search term language, language settings, preferences'],
        ['Display Network', 'Language of pages or apps visited now or recently'],
        ['YouTube', 'Homepage language, browser language, location, history'],
      ],
    },
    {
      id: 'language-setting-applies',
      title: 'Where the campaign setting still matters',
      intro: [['After the September 2026 change.']],
      head: ['Campaign or channel', 'Language setting'],
      rows: [
        ['Search campaigns', 'Removed, ad language decides'],
        ['Performance Max on Search', 'No longer applies'],
        ['Performance Max on YouTube, Display, Discover, Gmail', 'Still applies'],
        ['Shopping ads in Performance Max', 'Not affected by language settings'],
      ],
    },
  ],
  how: {
    title: 'What it means for multilingual markets',
    paragraphs: [
      [
        'Google may show an ad in a different language from the search ',
        { label: 'if Google is confident the user understands the language of the ad', href: G.settings },
        ". Google's example: a Spanish search for \"zapatos azules\" can get an English ad for the keyword \"blue shoes\".",
      ],
      [
        'So on Search, the language you write the ad and landing page in is now your language targeting. For searches with a clear language, Google prioritizes the ad that matches it.',
      ],
    ],
    bullets: [
      ['Write ads in the language you want to reach.'],
      ['Match the landing page language.'],
      ['Keep language settings right for YouTube and Display.'],
    ],
  },
  mistakes: [
    { title: 'Relying on the Search setting', body: ['It no longer controls Search ads.'] },
    { title: 'Mixed-language ad groups', body: ['The ad language now decides matching.'] },
    { title: 'Forgetting other channels', body: ['YouTube and Display still use the setting.'] },
  ],
  steps: [
    { title: 'Where', body: ['See ', { label: 'location targeting', href: '/glossary/location-targeting' }, '.'] },
    { title: 'Ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'All channels', body: ['See ', { label: 'Performance Max', href: '/glossary/performance-max' }, '.'] },
  ],
  faq: [
    { q: 'Do I still need to set a language for Search?', a: 'No. From September 2026 Search ads match by the language of the ad, and Google says no action is required.' },
    { q: 'Can someone see my ad in a language they did not search in?', a: 'Yes, if Google is confident they understand the language of your ad.' },
    { q: 'Does language targeting affect Shopping ads in Performance Max?', a: 'No. Google says Shopping ads in Performance Max are not affected by language settings.' },
  ],
  bottomLine:
    'On Search, the language of your ad is now your language targeting. Keep the campaign setting right for YouTube, Display, Discover and Gmail.',
  related: ['location-targeting', 'responsive-search-ads', 'performance-max', 'google-display-network', 'search-network'],
  sources: [
    { label: 'Google Ads Help: About language targeting', href: G.about },
    { label: 'Google Ads Help: Choose your location and language settings', href: G.settings },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

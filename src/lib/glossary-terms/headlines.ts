import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  rsa: 'https://support.google.com/google-ads/answer/7684791',
  best: 'https://support.google.com/google-ads/answer/6167122',
};

const term: GlossaryTerm = {
  slug: 'headlines',
  term: 'Headlines',
  heading: 'What are headlines in Google Ads?',
  aliases: ['headlines', 'headline', 'Google Ads headlines', 'ad headlines', 'RSA headlines', 'responsive search ad headlines'],
  short: 'The short lines at the top of a search ad, up to 30 characters each, that Google mixes and tests',
  seoTitle: 'Google Ads Headlines: 30 Characters, 3 to 15, Pinning',
  description:
    'Headlines are the 30-character lines at the top of a responsive search ad. See how many you need, how many show at once, which positions always show and when Google says to pin.',
  definition:
    'Headlines are the short lines at the top of a Google search ad. In a responsive search ad you enter at least 3 and up to 15 headlines of up to 30 characters each, and Google Ads shows up to 3 of them at a time, testing combinations to learn which work best for each search.',
  takeaways: [
    '3 to 15 headlines, 30 characters each.',
    'Up to 3 show in the headline position.',
    'Only Headline 1 and 2 positions are guaranteed when pinned.',
  ],
  simple:
    'You give Google a pile of short headlines, and it picks the 2 or 3 that best fit each search. The more different ones you give, the more searches your ad can fit.',
  rule: {
    title: 'Which headlines always show?',
    paragraphs: [
      [
        'By default headlines appear in any order. Text pinned to ',
        { label: 'Headline position 1, Headline position 2 or Description position 1 will always show', href: G.rsa },
        '. Text pinned to Headline position 3 is not guaranteed to show in every ad.',
      ],
    ],
    example: [
      ['A legal disclaimer that must appear in every ad goes in Headline position 1, Headline position 2 or Description position 1.'],
      ['If every position is pinned, unpinned headlines do not show at all.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Headlines in a responsive search ad: enter 3 to 15 headlines of 30 characters, Google tests combinations, up to 3 show at a time',
  },
  share: 'Headlines: 3 to 15 lines, up to 3 show',
  tables: [
    {
      id: 'headline-limits',
      title: 'Headline limits in responsive search ads',
      intro: [["From Google's About responsive search ads."]],
      head: ['Rule', 'Value'],
      rows: [
        ['Length', 'Up to 30 characters (double-width characters count as 2)'],
        ['Minimum per ad', '3 headlines'],
        ['Maximum per ad', '15 headlines'],
        ['Shown in the headline position', 'Up to 3'],
        ['Descriptions, for comparison', '2 to 4, up to 90 characters each'],
      ],
    },
    {
      id: 'headline-other-places',
      title: 'Where else a headline can appear',
      intro: [['Google calls this enhanced flexibility. Only active ads and assets are eligible.']],
      head: ['Place', 'What happens'],
      rows: [
        ['Start of the description', 'Headline text can move there when predicted to perform best'],
        ['Link space under the ad', 'Up to 2 unused headlines can show as links, like sitelinks'],
        ['Another ad in the same ad group', 'Its unused headlines can be borrowed as links'],
        ['Headline position', 'Up to one callout, site name or domain URL can show as a headline'],
      ],
    },
  ],
  how: {
    title: 'How to write them',
    paragraphs: [
      [
        "Google's ",
        { label: 'tips for responsive search ads', href: G.best },
        ' come down to variety: as many unique headlines as you can, of different lengths, with at least one of your keywords and with prices, offers or a specific call to action.',
      ],
      ['Write the first 3 headlines as if they will appear together, because headlines and descriptions can show in any order. Each one must make sense on its own.'],
    ],
    bullets: [
      ['Fill as many of the 15 as you can with different messages.'],
      ['Put a keyword in at least one headline.'],
      ['If a keyword is longer than 30 characters, put it in a description.'],
    ],
  },
  mistakes: [
    { title: 'Near-identical headlines', body: ['Similar text gives Google fewer real combinations to test.'] },
    { title: 'Pinning everything', body: ['Pinning reduces combinations; Google does not recommend it for most advertisers.'] },
    { title: 'Headlines that need each other', body: ['Any headline can show alone or in any order.'] },
  ],
  steps: [
    { title: 'The ad format', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Ad rating', body: ['See ', { label: 'Ad strength', href: '/glossary/ad-strength' }, '.'] },
    { title: 'Search words in the headline', body: ['See ', { label: 'dynamic keyword insertion', href: '/glossary/dynamic-keyword-insertion' }, '.'] },
  ],
  faq: [
    { q: 'How long can a Google Ads headline be?', a: 'Up to 30 characters in a responsive search ad. In Korean, Japanese or Chinese each character counts as 2.' },
    { q: 'How many headlines do I need?', a: 'At least 3 and up to 15 per responsive search ad. Google advises adding as many unique headlines as you can.' },
    { q: 'Should I pin headlines?', a: "For most campaigns, no. Google says pinning limits combinations. Pin only text that must appear in every ad, such as a disclaimer, to Headline position 1, Headline position 2 or Description position 1." },
  ],
  bottomLine:
    'Headlines are the first thing people read in your search ad. Give Google up to 15 short, different headlines, keep each one readable on its own, and pin only what legally or commercially must always show.',
  related: ['responsive-search-ads', 'ad-strength', 'dynamic-keyword-insertion', 'ad-customizers', 'text-ad', 'sitelinks'],
  sources: [
    { label: 'Google Ads Help: About responsive search ads', href: G.rsa },
    { label: 'Google Ads Help: Best practices for creating effective responsive search ads', href: G.best },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

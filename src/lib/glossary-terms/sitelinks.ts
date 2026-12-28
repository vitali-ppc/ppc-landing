import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/2375416',
  assets: 'https://support.google.com/google-ads/answer/7331111',
};

const term: GlossaryTerm = {
  slug: 'sitelinks',
  term: 'Sitelink assets',
  heading: 'What are sitelink assets in Google Ads?',
  aliases: ['sitelinks', 'sitelink assets', 'sitelink extensions', 'sitelink asset', 'Google Ads sitelinks'],
  short: 'Extra links under an ad that take people to specific pages, like a product, a sale or store hours',
  seoTitle: 'Sitelink Assets in Google Ads: Limits, Cost, Levels',
  description:
    'Sitelinks add extra links to your ads that lead to specific pages. See the 25-character limit, how clicks are charged, which campaigns support them and what Google says about using 6.',
  definition:
    'Sitelink assets add extra links to Google ads that take people to specific pages on your site, such as a product or store hours. Link text is limited to 25 characters in most languages. Sitelinks are free to add: a sitelink click costs the same as a headline click, and you are not charged for more than 2 clicks per ad impression.',
  takeaways: [
    'Extra links to specific pages.',
    'A sitelink click costs the same as a headline click.',
    'Max 2 charged clicks per impression.',
  ],
  simple:
    'Sitelinks are shortcuts under your ad: instead of the homepage, people can jump straight to "Pricing" or "Contact".',
  rule: {
    title: 'How are sitelink clicks charged?',
    paragraphs: [
      [
        'In Search and Performance Max, the cost of a sitelink click equals the cost of a headline click, and ',
        { label: "you won't be charged for more than 2 clicks per ad impression", href: G.about },
        '.',
      ],
    ],
    example: [
      ['Quick clicks on several links in one ad are treated as duplicate or invalid clicks.'],
      ['Video campaigns are billed by their own format and goal.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Sitelink assets: extra links under an ad, 25 characters each, a sitelink click costs the same as a headline click, at most 2 charged clicks per impression',
  },
  share: 'Sitelinks: shortcuts under your ad',
  tables: [
    {
      id: 'sitelink-rules',
      title: 'Sitelink rules',
      intro: [["From Google's About sitelink assets."]],
      head: ['Rule', 'Value'],
      rows: [
        ['Link text', '25 characters (12 in double-width languages)'],
        ['Levels', 'Account, campaign, ad group or asset group'],
        ['Campaigns', 'Search, Video, Performance Max, Demand Gen'],
        ['Editing', 'Keeps performance statistics'],
      ],
    },
    {
      id: 'sitelink-google-data',
      title: "Google's numbers on sitelinks",
      intro: [['Google internal data, as stated in the article.']],
      head: ['Change', 'Reported result'],
      rows: [
        ['6 sitelinks per campaign', 'Up to 3.5% more conversions on average'],
        ['Ad strength Poor to Excellent (with sitelinks)', '15% more conversions on average'],
        ['6 or more sitelinks', 'Improves Ad strength'],
      ],
    },
  ],
  how: {
    title: 'How to set them up',
    paragraphs: [
      ['Google suggests creating sitelinks at account level first, as long as they fit all campaigns, and keeping link text short so more links can show.'],
      [
        'Sitelinks are one of several ',
        { label: 'assets', href: G.assets },
        '. You can schedule them by dates, days or hours, and edit them without losing data.',
      ],
    ],
    bullets: [
      ['Link to pages people actually want.'],
      ['Add at least 6 per campaign.'],
      ['Keep text under 25 characters.'],
    ],
  },
  mistakes: [
    { title: 'Linking to the homepage', body: ['Each sitelink should go to a specific page.'] },
    { title: 'Account sitelinks that do not fit', body: ['They must suit every campaign.'] },
    { title: 'Too few sitelinks', body: ['Google links 6 or more to better Ad strength.'] },
  ],
  steps: [
    { title: 'All assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'Short selling points', body: ['See ', { label: 'callout assets', href: '/glossary/callout-assets' }, '.'] },
    { title: 'Ad rating', body: ['See ', { label: 'Ad strength', href: '/glossary/ad-strength' }, '.'] },
  ],
  faq: [
    { q: 'Do sitelinks cost extra?', a: 'No. They are free to add. A sitelink click costs the same as a headline click in the same ad.' },
    { q: 'How long can sitelink text be?', a: '25 characters in most languages, or 12 in double-width languages like Chinese, Japanese and Korean.' },
    { q: 'How many sitelinks should I add?', a: 'Google reports that 6 per campaign brought up to 3.5% more conversions on average in its internal data.' },
  ],
  bottomLine:
    'Sitelinks give people direct paths to your best pages at no extra cost per click. Add at least 6, keep them short and relevant, and link each to a specific page.',
  related: ['ad-assets', 'callout-assets', 'ad-strength', 'structured-snippets', 'responsive-search-ads'],
  sources: [
    { label: 'Google Ads Help: About sitelink assets', href: G.about },
    { label: 'Google Ads Help: About assets', href: G.assets },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

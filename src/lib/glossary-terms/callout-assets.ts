import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Examples are Google's.
const G = {
  about: 'https://support.google.com/google-ads/answer/6079510',
  assets: 'https://support.google.com/google-ads/answer/7331111',
};

const term: GlossaryTerm = {
  slug: 'callout-assets',
  term: 'Callout assets',
  heading: 'What are callout assets in Google Ads?',
  aliases: ['callout assets', 'callout asset', 'callouts', 'callout extensions', 'callout extension'],
  short: 'Short phrases under a Search ad that highlight offers like free shipping or 24/7 support',
  seoTitle: 'Callout Assets in Google Ads: Limits, Levels, Examples',
  description:
    'Callout assets add short selling points like "free shipping" to Search ads. See the 25-character limit, how many show, which level wins and when callouts appear as headlines.',
  definition:
    'Callout assets are short phrases added to Google Search ads to promote what makes a business stand out, like free shipping or 24-hour customer service. Each callout is limited to 25 characters in most languages, and up to 10 can show with an ad. Adding them is free; you pay as usual for clicks on the ad.',
  takeaways: [
    'Short selling points under a Search ad.',
    '25 characters each, up to 10 shown.',
    'Free to add; clicks on the ad cost as usual.',
  ],
  simple:
    'Callouts are the small badges on a shop window: "Free delivery", "Open 24/7", "Gift wrapping".',
  rule: {
    title: 'Which level wins?',
    paragraphs: [
      [
        'Callouts at a more specific level block higher ones: ',
        { label: "even if you had only one callout asset at the ad group level, your campaign level callout asset wouldn't be eligible", href: G.about },
        '.',
      ],
    ],
    example: [
      ['Google suggests general callouts like "24/7 phone support" at account or campaign level.'],
      ['Specific ones, like "free gift wrapping", go at ad group level.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Callout assets: Google's examples 24/7 phone support at account level and free gift wrapping at ad group level, where the ad group level wins",
  },
  share: 'Callout assets: short selling points on your ad',
  tables: [
    {
      id: 'callout-limits',
      title: 'Callout limits',
      intro: [["From Google's callout assets article."]],
      head: ['Rule', 'Value'],
      rows: [
        ['Characters per callout', '25 (12 in double-width languages)'],
        ['Shown with one ad', 'Up to 10, depending on space and device'],
        ['Cost to add', 'None; clicks on the ad are charged as usual'],
        ['Campaigns', 'Search, including Search with Display opt-in'],
      ],
    },
    {
      id: 'callout-display',
      title: 'How callouts appear',
      intro: [['Display depends on device and predicted performance.']],
      head: ['Where', 'How'],
      rows: [
        ['Computer', 'One line, separated by dots'],
        ['Mobile and tablet', 'Wrapped as a paragraph'],
        ['Headline position', 'When Google AI predicts better performance'],
      ],
    },
  ],
  how: {
    title: 'How it works',
    paragraphs: [
      [
        'You add callouts at account, campaign or ad group level and can schedule dates, days or hours. Order, length and performance decide how many show. A callout ',
        { label: 'may serve as headlines', href: G.about },
        ' if Google predicts better performance; pin headlines or remove the callout to prevent that.',
      ],
      ['You can edit callout text without resetting its performance statistics.'],
    ],
    bullets: [
      ['Keep each callout under 25 characters.'],
      ['General at account level, specific at ad group level.'],
      ['Pin headlines if callouts must not replace them.'],
    ],
  },
  mistakes: [
    { title: 'One ad group callout', body: ['It blocks all campaign-level callouts.'] },
    { title: 'Repeating the headline', body: ['Use callouts for extra selling points.'] },
    { title: 'Forgetting old offers', body: ['Update or schedule them as offers end.'] },
  ],
  steps: [
    { title: 'All asset types', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'Structured lists', body: ['See ', { label: 'structured snippets', href: '/glossary/structured-snippets' }, '.'] },
    { title: 'The ad itself', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
  ],
  faq: [
    { q: 'How long can a callout be?', a: '25 characters in most languages, or 12 in double-width languages like Chinese, Japanese and Korean.' },
    { q: 'Do callouts cost extra?', a: 'No. There is no cost to add a callout. You are charged as usual for clicks on your ad.' },
    { q: 'Can a callout replace my headline?', a: 'Yes, when Google AI predicts better performance. Pin your headlines or remove the callout to prevent it.' },
  ],
  bottomLine:
    'Callout assets add short selling points to Search ads at no extra cost. Keep them under 25 characters and place them at the right level, since a single ad group callout blocks the campaign ones.',
  related: ['ad-assets', 'structured-snippets', 'responsive-search-ads', 'price-assets', 'promotion-assets'],
  sources: [
    { label: 'Google Ads Help: About callout assets', href: G.about },
    { label: 'Google Ads Help: About assets', href: G.assets },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

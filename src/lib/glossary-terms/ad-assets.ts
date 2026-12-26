import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  assets: 'https://support.google.com/google-ads/answer/7331111',
  boost: 'https://support.google.com/google-ads/answer/7507884',
  callout: 'https://support.google.com/google-ads/answer/6079510',
};

const term: GlossaryTerm = {
  slug: 'ad-assets',
  term: 'Ad assets',
  heading: 'What are ad assets in Google Ads?',
  aliases: ['ad assets', 'ad extensions', 'assets', 'sitelinks', 'callouts', 'extensions'],
  short: 'Extra pieces added to a Google ad, such as sitelinks, callouts, images and call buttons; formerly called extensions',
  seoTitle: 'What Are Ad Assets in Google Ads? (Ex Extensions)',
  description:
    'Ad assets are the extra pieces of a Google ad: sitelinks, callouts, images, calls and more, formerly called extensions. See the types and what they cost.',
  definition:
    'Ad assets are the pieces that make up a Google ad beyond the main text: sitelinks, callouts, structured snippets, images, call buttons, locations, prices and more. Google used to call them ad extensions. Adding them is free, Google shows them only when it predicts they will help, and clicks on them are charged like normal clicks.',
  takeaways: [
    'Assets were called ad extensions. Same thing, new name.',
    'Free to add. Clicks on them cost the same as clicks on the headline.',
    'Google suggests at least 4 sitelinks and 3 images, and 4 or more asset types.',
  ],
  simple:
    'Your ad is a shop window. Assets are the extra signs in it: "Free delivery", "Open till 9", a phone button, links to sections. More useful signs, more reasons to walk in.',
  rule: {
    title: 'What do ad assets cost?',
    paragraphs: [
      [
        'Google says ',
        { label: 'there is no cost to add assets', href: G.assets },
        '. Clicks are charged as usual: on a sitelink, a call button, a directions icon. Clicks on seller ratings are not charged.',
      ],
      [
        'Ads with more assets often have a ',
        { label: 'higher actual CPC because they are more prominent', href: G.assets },
        ', but Google notes the extra cost is often lower than the cost of raising bids for the same effect.',
      ],
    ],
    example: [
      [
        'Example: a shoe shop ad has 2 sitelinks and no images. Google recommends at least 4 sitelinks and 3 unique images.',
      ],
      [
        'Add 2 sitelinks (Sale, Returns), 3 images and 2 callouts ("Free delivery", "30-day returns"). That covers 3 asset types; one more type, such as a price asset, reaches the 4 Google suggests.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad assets example: a shoe shop ad grows from 2 sitelinks to 4 sitelinks, 3 images and 2 callouts, plus one more asset type to reach 4 types',
  },
  share: 'Ad assets: sitelinks, callouts, images, calls',
  tables: [
    {
      id: 'asset-types',
      title: 'Main asset types',
      intro: [['From Google\'s "About assets" page.']],
      head: ['Asset', 'What it adds', 'Example'],
      rows: [
        ['Sitelink', 'Links to pages', '"Sale", "Hours"'],
        ['Callout', 'Short extra text', '"Free delivery"'],
        ['Structured snippet', 'Header plus a list', 'Brands: A, B, C'],
        ['Image', 'A picture', 'Product photo'],
        ['Call', 'Phone number or button', 'Call now'],
        ['Location', 'Address, map', 'Store nearby'],
        ['Price', 'Items with prices', 'Plans from $10'],
      ],
      outro: [['Promotion, lead form, app and text disclaimer assets are also available.']],
    },
    {
      id: 'assets-by-goal',
      title: 'Which assets for which goal?',
      intro: [['Google\'s grouping by advertiser goal.']],
      head: ['Goal', 'Assets', 'Note'],
      rows: [
        ['Store visits', 'Location', 'Shows address and map'],
        ['Calls or chats', 'Call, message', 'Charged per call click'],
        ['Online sales', 'Sitelink, price, promotion', 'Plus images'],
      ],
      outro: [
        [
          'Sitelink count also feeds ',
          { label: 'Ad Strength', href: '/glossary/ad-strength' },
          ', which wants 6 or more.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do ad assets show?',
    paragraphs: [
      [
        'For responsive search ads, Google ',
        { label: 'selects which assets to show for each individual search', href: G.assets },
        '. That is why Google says to add every asset relevant to your business.',
      ],
      [
        'Some assets are ',
        { label: 'added automatically when Google predicts they will help', href: G.assets },
        ' (account-level automated assets). You can turn these off.',
      ],
      [
        'Unused headlines from your ',
        { label: 'responsive search ad', href: '/glossary/responsive-search-ads' },
        ' can also serve in the sitelink space, up to 2 per ad, pointing to the same domain.',
      ],
    ],
    bullets: [
      ['Add at least 4 sitelinks.'],
      ['Add at least 3 unique images.'],
      ['Add callouts and one more type that fits your goal.'],
      ['Check which automated assets Google added.'],
      ['Read the asset report for clicks per asset.'],
    ],
  },
  mistakes: [
    { title: 'Calling them free clicks', body: ['Adding is free; clicks on them are charged.'] },
    { title: 'Only 1 or 2 sitelinks', body: ['Google recommends at least 4.'] },
    { title: 'Vague callouts', body: ['"Great service" says less than "30-day returns".'] },
    { title: 'Ignoring automated assets', body: ['Check what Google added in your name.'] },
  ],
  steps: [
    { title: 'Audit asset types', body: ['Aim for 4 or more types per campaign.'] },
    { title: 'Write specific callouts', body: ['Facts, not adjectives.'] },
    { title: 'Match assets to goal', body: ['Calls, visits or online sales.'] },
    { title: 'Review automated ones', body: ['Keep or turn off account-level assets.'] },
  ],
  faq: [
    { q: 'What are ad assets?', a: 'Extra pieces of a Google ad such as sitelinks, callouts, images, call buttons and locations, formerly called ad extensions.' },
    { q: 'Are ad assets the same as ad extensions?', a: 'Yes. Google renamed ad extensions to assets.' },
    { q: 'Do ad assets cost money?', a: 'Adding them is free; clicks on them are charged as usual, except clicks on seller ratings.' },
    { q: 'How many sitelinks should I add?', a: 'Google recommends at least 4 sitelinks, plus at least 3 unique images.' },
  ],
  bottomLine:
    'Ad assets make your ad bigger and more useful at no setup cost. Add at least 4 sitelinks, 3 images and specific callouts, and check what Google adds on its own.',
  related: ['responsive-search-ads', 'ad-strength', 'text-ad', 'ad-formats', 'ad-rank'],
  sources: [
    { label: 'Google Ads Help: About assets', href: G.assets },
    { label: 'Google Ads Help: Boost your ads with multiple assets', href: G.boost },
    { label: 'Google Ads Help: About callout assets', href: G.callout },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

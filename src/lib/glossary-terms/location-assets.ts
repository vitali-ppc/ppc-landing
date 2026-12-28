import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  about: 'https://support.google.com/google-ads/answer/2404182',
  groups: 'https://support.google.com/google-ads/answer/9288588',
};

const term: GlossaryTerm = {
  slug: 'location-assets',
  term: 'Location assets',
  heading: 'What are location assets in Google Ads?',
  aliases: ['location assets', 'location asset', 'location extensions', 'affiliate location assets', 'affiliate location extensions'],
  short: 'Store address, map, distance and call button added to your ads, from Business Profile or chain store data',
  seoTitle: 'What Are Location Assets in Google Ads?',
  description:
    'Location assets add your store address, map and distance to ads on Search, Maps, YouTube and Display. See the two types, data sources and location groups.',
  definition:
    'Location assets add store information to your ads, such as the address, a map or the approximate distance, so people can find and visit your stores. They come in two types: for stores you own, linked to Google Business Profile or Maps, and affiliate locations for brands sold in other retailers\' stores. They also enable store visit conversions.',
  takeaways: [
    'Two types: your stores or retail chains that sell your products.',
    'Only one type per account.',
    'Fix addresses in Maps or Business Profile, not in Ads.',
  ],
  simple:
    'A location asset is the "find us here" sign on your ad, with the address and how far away it is.',
  rule: {
    title: 'Which type should you use?',
    paragraphs: [
      [
        'Location assets ',
        { label: 'cover 2 use cases: stores you own, and stores you don\'t own that sell your products', href: G.about },
        ', formerly location extensions and affiliate location extensions. You can choose only one type per account.',
      ],
    ],
    example: [
      ['Made-up example: a tyre shop with 3 branches links its Business Profile. A mobile search for "tyre fitting" shows the nearest branch, its distance and a Call button.'],
      ['A tyre brand sold in big chains uses affiliate locations instead, showing the nearest chain store.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Location assets: own stores linked from Business Profile or Maps, or affiliate retail chains, shown with address, distance and directions',
  },
  share: 'Location assets: your address and distance in the ad',
  tables: [
    {
      id: 'location-sources',
      title: 'Where location data comes from',
      intro: [["From Google's location assets article."]],
      head: ['Type', 'Data source'],
      rows: [
        ['You own the stores', 'Business Profile, chain stores or Google Maps'],
        ['Others sell your products', 'Chain stores or Global Location Groups'],
        ['Corrections', 'Made in Google Maps, then flow to Ads'],
      ],
    },
    {
      id: 'location-placements',
      title: 'Where location assets show',
      intro: [['Formats vary by network.']],
      head: ['Network', 'What shows'],
      rows: [
        ['Search', 'Address, distance, Call button on mobile'],
        ['Google Maps', 'Your locations beside or above results'],
        ['YouTube', 'A business teaser on in-stream and bumper ads'],
        ['Display', 'Only via Local campaigns or PMax store goals'],
      ],
    },
  ],
  how: {
    title: 'Assign stores to campaigns with location groups',
    paragraphs: [
      [
        'Location groups are ',
        { label: 'reusable collections of physical locations', href: G.groups },
        ' you apply at account, campaign or ad group level. A change to a group applies everywhere it is used.',
      ],
      [
        'Locations marked closed in Business Profile stop showing in ads. On video ads, locations show unless you opt out.',
      ],
    ],
    bullets: [
      ['Link Business Profile.'],
      ['Verify all locations.'],
      ['Group stores by campaign.'],
      ['Turn on call reporting.'],
    ],
  },
  mistakes: [
    { title: 'Editing addresses in Ads', body: ['Data comes from Maps and Business Profile.'] },
    { title: 'All stores in every campaign', body: ['Use location groups per region.'] },
    { title: 'Forgetting the override', body: ['Campaign-level settings override account-level ones.'] },
  ],
  steps: [
    { title: 'Your listing', body: ['See ', { label: 'Google Business Profile', href: '/glossary/google-business-profile' }, '.'] },
    { title: 'Measure visits', body: ['See ', { label: 'store visits', href: '/glossary/store-visits' }, '.'] },
    { title: 'Calls', body: ['See ', { label: 'call tracking', href: '/glossary/call-tracking' }, '.'] },
  ],
  faq: [
    { q: 'What happened to location extensions?', a: 'They are now location assets, with affiliate location extensions as the second type.' },
    { q: 'Can I use both own and affiliate locations?', a: 'No. You can choose only one location asset type in an account.' },
    { q: 'How do I fix a wrong address in my ad?', a: 'Edit it in Google Maps or Business Profile; updates flow into Google Ads.' },
  ],
  bottomLine:
    'Location assets show people where to find you. Link Business Profile, keep its data right and use location groups to match stores to campaigns.',
  related: ['google-business-profile', 'store-visits', 'ad-assets', 'local-ads', 'call-tracking'],
  sources: [
    { label: 'Google Ads Help: About location assets', href: G.about },
    { label: 'Google Ads Help: About location groups and GBP link filtering', href: G.groups },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

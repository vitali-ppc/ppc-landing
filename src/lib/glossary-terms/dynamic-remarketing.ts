import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/3124536',
  manager: 'https://support.google.com/google-ads/answer/7538811',
};

const term: GlossaryTerm = {
  slug: 'dynamic-remarketing',
  term: 'Dynamic remarketing',
  heading: 'What is dynamic remarketing in Google Ads?',
  aliases: ['dynamic remarketing', 'dynamic retargeting', 'dynamic remarketing ads', 'Google Ads dynamic remarketing', 'dynamic ads for past visitors'],
  short: 'Remarketing that shows past visitors ads with the exact products or services they viewed on your site or app',
  seoTitle: 'Dynamic Remarketing in Google Ads: How It Works',
  description:
    'Dynamic remarketing shows past visitors the products they viewed. See what you need (a feed and a tag), how Google picks products for each ad, and how it helps with abandoned carts.',
  definition:
    'Dynamic remarketing is a Google Ads feature that shows people who visited your website or used your app ads containing the products and services they viewed. It needs a feed of your products or services and a tag with custom parameters on your site. Google picks the best mix of products for each ad based on popularity and what the visitor viewed.',
  takeaways: [
    'Shows visitors what they actually viewed.',
    'Needs a feed and a tag.',
    'Can feature abandoned cart items.',
  ],
  simple:
    'Dynamic remarketing is a shop assistant who remembers the shoes you tried on and shows you those exact shoes again later.',
  rule: {
    title: 'How does Google choose the products?',
    paragraphs: [
      [
        'The Google Ads product recommendation engine pulls items from your feed and ',
        { label: 'determine the best mix of products for each ad', href: G.about },
        ' based on popularity and what the visitor viewed.',
      ],
    ],
    example: [
      ['Someone adds items to a cart and leaves.'],
      ['Dynamic remarketing prominently features those abandoned items in the ads they see.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Dynamic remarketing: a visitor views products, the tag links them to feed item IDs, and later ads show those products',
  },
  share: 'Dynamic remarketing: ads with what they viewed',
  tables: [
    {
      id: 'dynamic-remarketing-needs',
      title: 'What you need',
      intro: [["From Google's About dynamic remarketing."]],
      head: ['Item', 'Detail'],
      rows: [
        ['Feed of products or services', 'Unique ID, price, image and more'],
        ['Feed location', 'Merchant Center for retailers, Business data for others'],
        ['Tag with custom parameters', 'On all pages of your website'],
      ],
    },
    {
      id: 'dynamic-remarketing-why',
      title: 'Reasons Google gives to use it',
      intro: [['Same article.']],
      head: ['Reason', 'What it means'],
      rows: [
        ['Ads that scale', 'Cover your entire inventory'],
        ['Simple feeds', '.csv, .tsv, .xls or .xlsx'],
        ['Predicted layouts', 'Best layout per person and placement'],
        ['Cart abandonment recovery', 'Features the abandoned items'],
      ],
    },
  ],
  how: {
    title: 'How it works',
    paragraphs: [
      [
        'The tag adds your website visitors to remarketing lists and associates them with the unique IDs of the feed items they viewed. Note that Google now uses the term ',
        { label: '"remarketing" is now referred to as "your data"', href: G.manager },
        ' in Google Ads.',
      ],
      ['For apps, you must enable in-app conversion tracking and send event data through the SDK.'],
    ],
    bullets: [
      ['Keep feed IDs matching the IDs your tag sends.'],
      ['Tag every page, not only product pages.'],
      ['Keep prices and images current.'],
    ],
  },
  mistakes: [
    { title: 'IDs do not match', body: ['The tag must send the same IDs as the feed.'] },
    { title: 'Tag on some pages only', body: ['Google asks for all pages.'] },
    { title: 'Stale feed', body: ['Old prices and images go straight into ads.'] },
  ],
  steps: [
    { title: 'The lists', body: ['See ', { label: 'remarketing lists', href: '/glossary/remarketing-lists' }, '.'] },
    { title: 'Retail feed', body: ['See ', { label: 'product feed', href: '/glossary/product-feed' }, '.'] },
    { title: 'Where it runs', body: ['See ', { label: 'Google Display Network', href: '/glossary/google-display-network' }, '.'] },
  ],
  faq: [
    { q: 'How is it different from standard remarketing?', a: 'Standard remarketing shows ads to past visitors. Dynamic remarketing shows them the specific products or services they viewed.' },
    { q: 'What do I need to start?', a: 'A feed of your products or services and the dynamic remarketing tag with custom parameters on all pages.' },
    { q: 'Where do retailers upload the feed?', a: 'To Google Merchant Center. Other businesses upload it to Business data in the Shared library.' },
  ],
  bottomLine:
    'Dynamic remarketing brings visitors back with the products they already looked at. Keep the feed and the tag in sync, and it covers your whole catalogue.',
  related: ['remarketing-lists', 'product-feed', 'merchant-center', 'google-display-network', 'audience-segments'],
  sources: [
    { label: 'Google Ads Help: About dynamic remarketing', href: G.about },
    { label: 'Google Ads Help: About Audience manager', href: G.manager },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-28.
const G = {
  spec: 'https://support.google.com/merchants/answer/7052112',
  start: 'https://support.google.com/merchants/answer/12159157',
};

const term: GlossaryTerm = {
  slug: 'product-feed',
  term: 'Product feed',
  heading: 'What is a product feed in Merchant Center?',
  aliases: ['product feed', 'Google Shopping feed', 'Merchant Center feed', 'primary data source', 'product data source'],
  short: 'The product data you send to Merchant Center, by file or API, that Shopping ads and free listings are built from',
  seoTitle: 'Product Feed (Data Source) in Merchant Center Explained',
  description:
    'A product feed is the product data behind Shopping ads and free listings. See what Merchant Center now calls it, the required attributes, the main rules and how items and variants differ.',
  definition:
    'A product feed is the product data you send to Google Merchant Center, through a text file, an XML file or the API. Merchant Center Help now calls it a data source. Each line in a text data source is one item. Google uses this data to show your products in Shopping ads and free listings, so missing required attributes stop products from serving.',
  takeaways: [
    'Your product list for Google, by file or API.',
    'Merchant Center calls it a data source.',
    'Missing required attributes stop serving.',
  ],
  simple:
    'A product feed is your price list for Google: one row per product with its name, price, photo and link.',
  rule: {
    title: 'What happens if an attribute is missing?',
    paragraphs: [
      [
        'For required attributes, Google is clear: ',
        { label: "If you don't, your product won't be able to serve in ads and free listings", href: G.spec },
        '.',
      ],
    ],
    example: [
      ['An item is one line in your text data source.'],
      ['A shirt in three sizes is one product with three variants.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Product feed: a text file, XML file or API sends items to Merchant Center, which uses them for Shopping ads and free listings',
  },
  share: 'Product feed: your product list for Google',
  tables: [
    {
      id: 'feed-required',
      title: 'Required attributes',
      intro: [['From the Merchant Center product data specification.']],
      head: ['Attribute', 'What it is'],
      rows: [
        ['ID [id]', 'Unique identifier, max 50 characters'],
        ['Title [title]', 'Product name, max 150 characters'],
        ['Link [link]', 'Product landing page'],
        ['Image link [image_link]', 'URL of the main image'],
        ['Availability and Price', 'Stock status and price, e.g. 15.00 USD'],
      ],
    },
    {
      id: 'feed-terms',
      title: 'Key terms',
      intro: [["Google's definitions."]],
      head: ['Term', 'Meaning'],
      rows: [
        ['Product', 'What customers search for on Google'],
        ['Item', 'A product added to your data, one line in a text data source'],
        ['Variant', 'A version of a product, like a size or colour'],
      ],
    },
  ],
  how: {
    title: 'How to keep it clean',
    paragraphs: [
      [
        'Use one language for free-text attributes like title and description ',
        { label: 'for all attributes in a data source', href: G.spec },
        ', and use underscores in multi-word attribute names, such as image_link.',
      ],
      [
        'You can let Merchant Center ',
        { label: 'update product information automatically', href: G.spec },
        ' from structured data on your website.',
      ],
    ],
    bullets: [
      ['Fill every required attribute.'],
      ['Keep data matching your website.'],
      ['Fix item issues in Merchant Center.'],
    ],
  },
  mistakes: [
    { title: 'Conflicting data', body: ['Feed and website data must match.'] },
    { title: 'Missing identifiers', body: ['Incorrect GTINs cause issues.'] },
    { title: 'Mixed languages', body: ['Use one language per data source.'] },
  ],
  steps: [
    { title: 'Where it goes', body: ['See ', { label: 'Merchant Center', href: '/glossary/merchant-center' }, '.'] },
    { title: 'Product codes', body: ['See ', { label: 'GTIN', href: '/glossary/gtin' }, '.'] },
    { title: 'Fix errors', body: ['Use ', { label: 'Merchant Center diagnostics', href: '/glossary/merchant-center-diagnostics' }, '.'] },
  ],
  faq: [
    { q: 'Is a feed the same as a data source?', a: 'Yes. Merchant Center Help now uses the term data source for the product data you submit.' },
    { q: 'How can I send product data?', a: 'Through a text data source, an XML data source or the API. Each line in a text data source is one item.' },
    { q: 'What if a required attribute is missing?', a: 'The product cannot serve in ads and free listings until you submit it.' },
  ],
  bottomLine:
    'The product feed is what Shopping ads and free listings are built from. Fill every required attribute, keep it matching your site and fix issues fast.',
  related: ['merchant-center', 'gtin', 'shopping-ads', 'free-listings', 'merchant-center-diagnostics'],
  sources: [
    { label: 'Google Merchant Center Help: Product data specification', href: G.spec },
    { label: 'Google Merchant Center Help: Get started with Merchant Center', href: G.start },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

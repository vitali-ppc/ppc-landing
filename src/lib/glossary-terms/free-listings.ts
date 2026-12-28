import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-28.
const G = {
  free: 'https://support.google.com/merchants/answer/13889434',
  spec: 'https://support.google.com/merchants/answer/7052112',
};

const term: GlossaryTerm = {
  slug: 'free-listings',
  term: 'Free listings',
  heading: 'What are free listings on Google?',
  aliases: ['free listings', 'Google free listings', 'free product listings', 'free Shopping listings', 'show products for free on Google'],
  short: 'Unpaid product listings from Merchant Center that can appear on Google Search, the Shopping tab, Maps, Images, Lens, YouTube and Gemini',
  seoTitle: 'Free Listings on Google: How They Work and Where They Show',
  description:
    'Free listings show your products on Google at no cost. See where they appear, which product data is required, how to check the status and how they sit next to Shopping ads.',
  definition:
    'Free listings are unpaid product listings that Google builds from your Merchant Center product data. Eligible products can appear at no cost on Google Search, the Shopping tab, Google Maps, Images, Lens, YouTube and Gemini. New Merchant Center accounts are opted in by default. The setting gives permission to show products, but it does not guarantee they will be shown.',
  takeaways: [
    'Product listings on Google at no cost.',
    'On by default for new Merchant Center accounts.',
    'Permission to show, not a guarantee.',
  ],
  simple:
    'Free listings are like a free shelf in Google\'s shop window: you send your product list, Google may show it without charging for clicks.',
  rule: {
    title: 'What does the status control?',
    paragraphs: [
      [
        'The Free listings status ',
        { label: "controls permission to show products for free across Google, but doesn't guarantee", href: G.free },
        ' that they are shown. Google matches your products to searches using the data you send.',
      ],
    ],
    example: [
      ['Free listings help product pages appear, not homepages, shipping and return policies or category pages.'],
      ['Changing the setting needs Admin access in Merchant Center.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Free listings: Merchant Center product data becomes unpaid listings on Search, the Shopping tab, Maps, Images, Lens, YouTube and Gemini',
  },
  share: 'Free listings: products on Google at no cost',
  tables: [
    {
      id: 'free-listings-surfaces',
      title: 'Where free listings can appear',
      intro: [["From Google's Free listings for products article."]],
      head: ['Place', 'What shows'],
      rows: [
        ['Google Search and the Shopping tab', 'Your product with its details'],
        ['Google Maps and Business Profile', 'Products in the products module'],
        ['Images and Lens', 'Products matched to visual searches'],
        ['YouTube and Gemini', 'Your products with their details'],
      ],
    },
    {
      id: 'free-listings-required',
      title: 'Some required product attributes',
      intro: [['From the Merchant Center product data specification.']],
      head: ['Attribute', 'Rule'],
      rows: [
        ['ID [id]', 'Unique identifier, max 50 characters'],
        ['Title [title]', 'Product name, max 150 characters'],
        ['Link and Image link', 'Landing page and main image URL'],
        ['Availability and Price', 'Required for every product'],
      ],
    },
  ],
  how: {
    title: 'How to check and set up',
    paragraphs: [
      [
        'In Merchant Center, open Marketing, then Marketing methods, and check the Free listings card. Add a return policy and set up shipping: shipping is ',
        { label: 'required in countries including the United States and the United Kingdom', href: G.free },
        '.',
      ],
      ['Google may still show products crawled from your online store even if free listings are turned off. Crawl and indexing controls stop that.'],
    ],
    bullets: [
      ['Send complete, accurate product data.'],
      ['Set up shipping and return settings.'],
      ['Check the Free listings card status.'],
    ],
  },
  mistakes: [
    { title: 'Expecting guaranteed visibility', body: ['The status is permission, not a promise.'] },
    { title: 'Skipping shipping settings', body: ['Required in many countries, including the US.'] },
    { title: 'Incomplete product data', body: ['Missing required attributes stop products serving.'] },
  ],
  steps: [
    { title: 'Product data', body: ['Start in ', { label: 'Merchant Center', href: '/glossary/merchant-center' }, '.'] },
    { title: 'Fix issues', body: ['Use ', { label: 'Merchant Center diagnostics', href: '/glossary/merchant-center-diagnostics' }, '.'] },
    { title: 'Add paid reach', body: ['Run ', { label: 'Shopping ads', href: '/glossary/shopping-ads' }, '.'] },
  ],
  faq: [
    { q: 'Do free listings cost anything?', a: 'No. Products can appear at no cost. Paid Shopping ads are a separate option you can run alongside them.' },
    { q: 'Are free listings on by default?', a: 'Yes for new Merchant Center accounts. You can check and change the status on the Free listings card.' },
    { q: 'Why are my products not showing?', a: 'The status allows showing but does not guarantee it. Google matches products to searches using the data you provide.' },
  ],
  bottomLine:
    'Free listings put your products on Google at no cost. Keep product data complete, set up shipping and returns, and treat them as a base under paid Shopping ads.',
  related: ['merchant-center', 'shopping-ads', 'merchant-center-diagnostics', 'gtin', 'performance-max'],
  sources: [
    { label: 'Google Merchant Center Help: Free listings for products', href: G.free },
    { label: 'Google Merchant Center Help: Product data specification', href: G.spec },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-29.
// The "Free mug with purchase" title is Google's example.
const G = {
  spec: 'https://support.google.com/merchants/answer/2906014',
  policy: 'https://support.google.com/merchants/answer/2877565',
};

const term: GlossaryTerm = {
  slug: 'merchant-promotions',
  term: 'Merchant Center promotions',
  heading: 'What are Merchant Center promotions?',
  aliases: ['Merchant Center promotions', 'merchant promotions', 'Google Shopping promotions', 'promotions data source', 'Shopping special offers'],
  short: 'Special offers you submit in Merchant Center that appear with your products in Shopping ads and free listings',
  seoTitle: 'Merchant Center Promotions: Attributes and Rules',
  description:
    'Merchant Center promotions add special offers to your products on Google. See the required attributes, where promotions show, how they link to products and the main policy rules.',
  definition:
    'Merchant Center promotions are special offers you submit to Google Merchant Center that show with your products across Google Search, the Shopping tab and more. You send them through a promotions data source and link them to products with a promotion ID or product filters. Google reviews every promotion against its policies before showing it.',
  takeaways: [
    'Offers shown with your products on Google.',
    'Linked to products by promotion ID or filters.',
    'Every promotion is reviewed first.',
  ],
  simple:
    'A Merchant Center promotion is a sticker on your product in Google Shopping, like "Free mug with purchase".',
  rule: {
    title: 'What counts as a promotion?',
    paragraphs: [
      [
        'It must add value: ',
        { label: 'a monetary discount or an additional good or service', href: G.policy },
        ' not normally associated with the purchase, applied at checkout or point of sale.',
      ],
    ],
    example: [
      ["Google's title example: \"Free mug with purchase\" (max 60 characters)."],
      ['Discount percentages must be whole numbers.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Merchant Center promotions: a promotions data source linked to products by promotion ID, reviewed by Google, shown in Shopping ads and free listings',
  },
  share: 'Promotions: offers on your products in Google',
  tables: [
    {
      id: 'promotion-required',
      title: 'Required promotion attributes',
      intro: [['From the Merchant Center promotions data specification.']],
      head: ['Attribute', 'Rule'],
      rows: [
        ['Promotion ID [promotion_id]', 'Max 50 characters, no spaces or symbols'],
        ['Products [product_applicability]', 'All products or specific products'],
        ['Coupon code [offer_type]', 'No code or generic code'],
        ['Title [long_title]', 'Max 60 characters'],
        ['Destination [promotion_destination]', 'Shopping ads, free listings and more'],
      ],
    },
    {
      id: 'promotion-basics',
      title: 'How promotions work',
      intro: [['Same specification.']],
      head: ['Item', 'Detail'],
      rows: [
        ['File types', 'XML, tab-delimited or Google Spreadsheet'],
        ['Channel [redemption_channel]', 'Online, in store or both; online by default'],
        ['Review', 'Every promotion, before it shows'],
      ],
    },
  ],
  how: {
    title: 'How to target products',
    paragraphs: [
      [
        'Either add product filter attributes in the promotions data source, or ',
        { label: 'map the promotion ID [promotion ID] to products', href: G.spec },
        ' in your product data source. If you use both, the promotion applies to products selected both ways.',
      ],
      ['Upload the promotions source to the same Merchant Center account as your products. There is a limit on the number of active promotions in an account.'],
    ],
    bullets: [
      ['Use the same account as your product feed.'],
      ['Make the title describe the offer fully.'],
      ['Keep the promotion page matching the data.'],
    ],
  },
  mistakes: [
    { title: 'Decimal discounts', body: ['Percentages must be whole numbers.'] },
    { title: 'No real value', body: ['It must be a discount or an extra good or service.'] },
    { title: 'Promotion ID not mapped', body: ['Google cannot tell which products it covers.'] },
  ],
  steps: [
    { title: 'Product data', body: ['See ', { label: 'product feed', href: '/glossary/product-feed' }, '.'] },
    { title: 'Where they show', body: ['See ', { label: 'free listings', href: '/glossary/free-listings' }, '.'] },
    { title: 'Search ad offers', body: ['See ', { label: 'promotion assets', href: '/glossary/promotion-assets' }, '.'] },
  ],
  faq: [
    { q: 'Where do Merchant Center promotions show?', a: 'With your products across Google Search, the Shopping tab, Chrome and more, depending on the destinations you set.' },
    { q: 'How do I link a promotion to products?', a: 'With product filter attributes in the promotions data source or by mapping the promotion ID to products in your product data source.' },
    { q: 'Does Google review promotions?', a: 'Yes. All promotions are reviewed against program policies and editorial requirements before they show.' },
  ],
  bottomLine:
    'Merchant Center promotions put your offers right on your products in Google Shopping. Fill the required attributes, map them to products and keep them within the policies.',
  related: ['merchant-center', 'product-feed', 'free-listings', 'shopping-ads', 'promotion-assets'],
  sources: [
    { label: 'Google Merchant Center Help: Promotions data specification', href: G.spec },
    { label: 'Google Merchant Center Help: Promotions policies', href: G.policy },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-28.
const G = {
  gtin: 'https://support.google.com/merchants/answer/6324461',
  find: 'https://support.google.com/merchants/answer/6219078',
};

const term: GlossaryTerm = {
  slug: 'gtin',
  term: 'GTIN',
  full: 'Global Trade Item Number',
  heading: 'What is a GTIN in Google Merchant Center?',
  aliases: ['GTIN', 'gtin', 'Global Trade Item Number', 'UPC', 'EAN'],
  short: 'The product number next to the barcode (UPC, EAN, JAN, ISBN) that helps Google match and show your Shopping listings',
  seoTitle: 'What Is a GTIN in Google Merchant Center?',
  description:
    'A GTIN is the number next to a product barcode. See the types (UPC, EAN, ISBN), when Merchant Center needs one, the rules and common mistakes.',
  definition:
    'A GTIN, Global Trade Item Number, is a unique, internationally recognized product identifier that appears next to the barcode on the packaging. In Google Merchant Center you submit it in the gtin attribute. It helps Google classify your product and match it, which can make your ads and free listings easier to find.',
  takeaways: [
    'UPC 12 digits, EAN 13, ITF-14 14.',
    'Never guess or invent a GTIN.',
    'Store brands often have none.',
  ],
  simple:
    'A GTIN is a product\'s passport number. Google uses it to know your blue shirt is the same blue shirt sold everywhere else.',
  rule: {
    title: 'When must you submit a GTIN?',
    paragraphs: [
      [
        'Google recommends it ',
        { label: 'for all products with a GTIN assigned by the manufacturer', href: G.gtin },
        '. Products with missing or incorrect GTINs may have limited visibility.',
      ],
      ['If you are the only seller or the product is a store brand, it generally has no GTIN, and you do not need one. Each variant, such as each color or size, has its own GTIN.'],
    ],
    example: [
      ['A shop sells a shirt in blue, red and green. It submits the color attribute and a different GTIN for each of the 3 variants.'],
      ["Google's feed example: <g:gtin>3234567890126</g:gtin>, a 13-digit EAN."],
    ],
  },
  diagram: {
    height: 470,
    alt: 'One shirt in blue, red and green needs three different GTINs, one per variant; a store-brand product without a GTIN submits none',
  },
  share: 'GTIN: the number next to the barcode',
  tables: [
    {
      id: 'gtin-types',
      title: 'Types of GTIN',
      intro: [["From Google's GTIN attribute page."]],
      head: ['Type', 'Where', 'Digits'],
      rows: [
        ['UPC (GTIN-12)', 'North America', '12'],
        ['EAN (GTIN-13)', 'Europe', '13'],
        ['JAN (GTIN-13)', 'Japan', '8 or 13'],
        ['ISBN', 'Books', '13'],
        ['ITF-14 (GTIN-14)', 'Multipacks', '14'],
      ],
    },
    {
      id: 'gtin-rules',
      title: 'GTIN rules',
      intro: [["Google's minimum requirements."]],
      head: ['Rule', 'Why'],
      rows: [
        ['Correct check digit', 'GS1 validation'],
        ['No prefixes 02, 04 or 2', 'Restricted ranges'],
        ['No 05, 98 or 99', 'Coupon ranges'],
        ['One GTIN per variant', 'Each color and size differs'],
      ],
    },
  ],
  how: {
    title: 'How to find and submit a GTIN',
    paragraphs: [
      [
        'Look at the barcode on the product, packaging or book cover. If you cannot find it, ',
        { label: 'contact the product\'s manufacturer', href: G.find },
        '. Not all products have a GTIN.',
      ],
      ['GTIN works best together with MPN and brand. Spaces and dashes are accepted but ignored, and the attribute can repeat up to 10 times.'],
    ],
    bullets: [
      ['Copy the number from the barcode.'],
      ['Add it to the gtin attribute.'],
      ['Add brand and MPN too.'],
      ['Fix GTIN issues in Merchant Center.'],
    ],
  },
  mistakes: [
    { title: 'Making up a GTIN', body: ['When in doubt, do not submit one.'] },
    { title: 'One GTIN for all variants', body: ['Each color and size has its own.'] },
    { title: 'GTIN for a store brand', body: ['It usually has none.'] },
  ],
  steps: [
    { title: 'Set up the account', body: ['See ', { label: 'Merchant Center', href: '/glossary/merchant-center' }, '.'] },
    { title: 'Fix product issues', body: ['See ', { label: 'Merchant Center diagnostics', href: '/glossary/merchant-center-diagnostics' }, '.'] },
    { title: 'Patch the feed', body: ['See ', { label: 'feed rules', href: '/glossary/feed-rules' }, '.'] },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check shows gaps in custom labels, titles and identifiers, and disapproved or limited products. It does not know your margins and does not change your feed.',
  },
  faq: [
    { q: 'What is a GTIN number?', a: 'A unique, internationally recognized product identifier shown next to the barcode: UPC, EAN, JAN, ISBN or ITF-14.' },
    { q: 'Is GTIN required in Google Merchant Center?', a: 'Recommended for every product that has a manufacturer GTIN. Products without one, such as store brands, do not need it.' },
    { q: 'Can I buy or make up a GTIN?', a: 'Do not make one up. Google says to submit only a GTIN you are sure is correct.' },
  ],
  bottomLine:
    'Submit the manufacturer GTIN for every product that has one, one per variant, together with brand and MPN. Never guess: when in doubt, submit none.',
  related: ['merchant-center', 'merchant-center-diagnostics', 'feed-rules', 'shopping-ads', 'supplemental-feed'],
  sources: [
    { label: 'Merchant Center Help: GTIN [gtin]', href: G.gtin },
    { label: 'Merchant Center Help: Find a GTIN', href: G.find },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

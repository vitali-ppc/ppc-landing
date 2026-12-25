import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  create: 'https://support.google.com/merchants/answer/14990942',
  def: 'https://support.google.com/merchants/answer/15624457',
  rules: 'https://support.google.com/merchants/answer/14994083',
  match: 'https://support.google.com/merchants/answer/15000309',
  label: 'https://support.google.com/merchants/answer/6324473',
  api: 'https://developers.google.com/merchant/api/guides/data-sources/api-sources',
  apiProducts: 'https://developers.google.com/merchant/api/guides/products/add-manage',
  spec: 'https://support.google.com/merchants/answer/7052112',
};

const term: GlossaryTerm = {
  slug: 'supplemental-feed',
  term: 'Supplemental feed',
  heading: 'What is a supplemental feed in Google Merchant Center?',
  inline: 'supplemental feed',
  aliases: ['supplemental feed', 'Supplemental feed', 'supplemental feeds', 'supplemental data source', 'supplemental data sources', 'supplemental sources', 'supplemental source'],
  short: 'A second product file in Merchant Center that adds or corrects details of products you already have',
  seoTitle: 'What Is a Supplemental Feed? Merchant Center Guide',
  description:
    'A supplemental feed adds or corrects product data in Merchant Center without touching your main feed. How matching by ID works, how to add one, and uses.',
  definition:
    'A supplemental feed is a second source of product data in Google Merchant Center that adds missing details to products from your main feed or overrides them. Google now calls it a supplemental data source. Rows are matched by product ID, and it cannot add or remove products by itself.',
  takeaways: [
    'It needs only two columns: the product ID and the thing you want to change.',
    'The IDs, feed label and language must match the primary source exactly, or the row does nothing.',
    'You find it only after you switch on the add-on "Advanced data source management".',
  ],
  simple:
    'Your main feed is a printed catalogue that you cannot rewrite, because the shop software prints it. A supplemental feed is a pack of stickers: "sale" here, a better name there. A sticker for a product that is not in the catalogue has nothing to stick to.',
  rule: {
    title: 'How does a supplemental feed change a product?',
    paragraphs: [
      [
        'Google takes the product from the primary source and looks for ',
        { label: 'the same product ID', href: G.create },
        ' in the supplemental one. Where it finds a match, it adds the new attributes. If both have the same attribute, the order of sources decides: the value comes from ',
        { label: 'the first source in the list that has it', href: G.api },
        '.',
      ],
      [
        'You set that order in the ',
        { label: 'attribute rules', href: G.rules },
        ' of the primary source. There you can also write conditions, for example to take the title from the supplemental file only when it is not empty.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a toy shop has 500 products, and the shop software sends them to Merchant Center every night. The owner wants to bid more on products with a good margin, but the software does not know the margin. A Google Sheet with 2 columns is enough: id and custom_label_0, with 120 rows marked "high_margin".',
      ],
      [
        'After the next update 114 products get the label. 6 do not: their IDs in the sheet are written as "toy-88" and in the shop as "TOY-88_US". 114 / 120 = 95% matched. Nothing breaks, those 6 rows are simply ignored, so nobody notices until someone counts. The other 380 products stay as they were.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Supplemental feed: a primary source with 500 products and a sheet with 120 rows are matched by ID; 114 products get the label high_margin, 6 rows with a wrong ID are ignored',
  },
  share: 'Main feed + a small file matched by product ID',
  tables: [
    {
      id: 'primary-vs-supplemental',
      title: 'What is the difference between a primary and a supplemental feed?',
      intro: [['The primary source makes the product exist. The supplemental one only decorates it.']],
      head: ['', 'Primary', 'Supplemental'],
      rows: [
        ['Adds products', 'Yes', 'No'],
        ['Removes products', 'Yes', 'No'],
        ['Works alone', 'Yes', 'No'],
        ['Columns', 'All required attributes', 'ID and what you change'],
        ['If you delete a row', 'Product disappears', 'Only its extra data goes'],
      ],
      outro: [
        [
          'The last row is from the ',
          { label: 'Merchant API guide', href: G.apiProducts },
          ': after you delete supplemental data, the product stays with the data of its other sources.',
        ],
      ],
    },
    {
      id: 'supplemental-feed-uses',
      title: 'What can you use a supplemental feed for?',
      intro: [['Five common jobs and the columns each of them needs.']],
      head: ['Job', 'Columns', 'Why'],
      rows: [
        ['Split bids by margin', 'id, custom_label_0', 'Own campaign for good margins'],
        ['Better titles', 'id, title', 'Match what people search'],
        ['Sale prices', 'id, sale_price', 'Show the discount'],
        ['Hide a product', 'id, excluded_destination', 'Keep it out of ads'],
        ['Promotions', 'id, promotion_id', 'Link it to an offer'],
      ],
      outro: [
        [
          'Custom labels go from 0 to 4, each with up to 100 characters and ',
          { label: '1,000 different values per account', href: G.label },
          '. A sale price must also be on the product page, or Google may disapprove the product.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do you add a supplemental feed in Merchant Center?',
    paragraphs: [
      [
        'First switch the function on: Settings > Add-ons > "Advanced data source management". Without it there is no tab for supplemental sources, and that is why many people think the function was removed.',
      ],
      [
        'Then open Settings > Data sources > Supplemental sources and choose ',
        { label: '"Add supplemental product data"', href: G.create },
        '. The data can come from a file, a Google Sheet or the API. A Google Sheet is the easiest start, because a person without access to the shop can edit it.',
      ],
      [
        'Matching by something else than the ID, for example by brand, exists too. Google opens this ',
        { label: 'custom matching', href: G.match },
        ' only to a limited number of merchants, so plan with the ID.',
      ],
    ],
    bullets: [
      ['The primary source sends the full product list.'],
      ['The supplemental source sends IDs with extra or corrected attributes.'],
      ['Merchant Center matches them by ID, feed label and language.'],
      ['Attribute rules decide which value wins.'],
      [
        'The finished product goes to ',
        { label: 'Shopping ads', href: '/glossary/shopping-ads' },
        ', free listings and Performance Max.',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Copying IDs from the shop screen',
      body: [
        'The ID in Merchant Center can differ from the number in your shop, with a prefix, a country or a variant. Take the IDs from Merchant Center itself.',
      ],
    },
    {
      title: 'Fixing the price in a sheet and forgetting it',
      body: [
        'The shop changes the price, the sheet keeps the old one and wins. The feed no longer matches the page, and products get disapproved. Never keep the regular price in a hand-made file.',
      ],
    },
    {
      title: 'Expecting new products to appear',
      body: ['A row with an unknown ID adds nothing. New products belong in the primary source.'],
    },
    {
      title: 'Labels nobody uses',
      body: [
        'A custom label changes nothing alone. It starts to work when you split a campaign or a listing group by it.',
      ],
    },
  ],
  steps: [
    {
      title: 'Choose one job',
      body: ['Margin labels or better titles for the top 50 products are the best first projects: little work, easy to measure.'],
    },
    {
      title: 'Make the sheet',
      body: ['Two columns, id and one attribute. Use the exact attribute names from the ', { label: 'product data specification', href: G.spec }, '.'],
    },
    {
      title: 'Connect it and count the matches',
      body: ['After processing open a few products and compare: does the new value show? Then compare the number of changed products with the number of rows.'],
    },
    {
      title: 'Use the data',
      body: [
        'Build the campaign split or wait for the new titles to collect impressions. How to write them is in our guide to ',
        { label: 'Google Shopping feed optimization', href: '/blog/google-shopping-feed-optimization' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check shows disapproved and limited products, price and availability mismatches, and gaps in titles, identifiers and custom labels: the list of things a supplemental feed can fix. It does not change your feed.',
  },
  faq: [
    {
      q: 'Can a supplemental feed add new products?',
      a: 'No. It only adds or changes data for products that already exist in the primary source.',
    },
    {
      q: 'Why can I not find supplemental feeds in Merchant Center?',
      a: 'Switch on the add-on "Advanced data source management" under Settings > Add-ons. After that the tab for supplemental sources appears in Data sources.',
    },
    {
      q: 'Does a supplemental feed override the main feed?',
      a: 'It can. The order of sources in the attribute rules decides, and the value is taken from the first source in that order which has it.',
    },
    {
      q: 'What happens if I delete it?',
      a: 'The products stay. They lose only the data that came from the supplemental feed.',
    },
  ],
  bottomLine:
    'A supplemental feed is the quickest way to improve product data without touching your shop software. Match the IDs exactly, count how many rows really worked, and never keep regular prices in a file that a person has to update.',
  related: ['merchant-center', 'shopping-ads', 'performance-max', 'roas'],
  sources: [
    { label: 'Merchant Center Help: Create a product data source', href: G.create },
    { label: 'Merchant Center Help: Supplemental data source', href: G.def },
    { label: 'Merchant Center Help: Set up your attribute rules', href: G.rules },
    { label: 'Merchant Center Help: Custom data source matching', href: G.match },
    { label: 'Merchant Center Help: Custom labels 0-4', href: G.label },
    { label: 'Google for Developers: Manage API data sources', href: G.api },
    { label: 'Google for Developers: Add and manage products', href: G.apiProducts },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

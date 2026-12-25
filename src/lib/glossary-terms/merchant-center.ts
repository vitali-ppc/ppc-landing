import type { GlossaryTerm } from '../glossary-types';

const MC_START = 'https://support.google.com/merchants/answer/12159157?hl=en';
const MC_SPEC = 'https://support.google.com/merchants/answer/7052112?hl=en';
const MC_IMAGE = 'https://support.google.com/merchants/answer/6324350?hl=en';
const MC_SMALL = 'https://support.google.com/merchants/answer/12159030?hl=en';
const MC_AUTO = 'https://support.google.com/merchants/answer/12724659?hl=en';
const MC_LINK = 'https://support.google.com/merchants/answer/12499498?hl=en';
const ADS_SHOPPING_AD = 'https://support.google.com/google-ads/answer/6275294?hl=en';
const ADS_PMAX_FEED = 'https://support.google.com/google-ads/answer/13717096?hl=en';
const MC_UPV = 'https://support.google.com/merchants/answer/19029296?hl=en';

const term: GlossaryTerm = {
  slug: 'merchant-center',
  term: 'Merchant Center',
  full: 'Google Merchant Center',
  aliases: ['Google Merchant Center', 'Merchant Center'],
  short: "Google's free tool for product data that feeds free listings, Shopping ads and Performance Max",
  seoTitle: 'What Is Google Merchant Center? Rules and Setup',
  description:
    'Google Merchant Center holds your product data for free listings, Shopping ads and Performance Max. Required attributes, image rules and linking to Google Ads.',
  definition:
    "Google Merchant Center is Google's free tool for uploading and managing product data, so your products can appear across Google Search, Maps, YouTube and more. Google Ads reads that data from a linked Merchant Center account to build Shopping ads and Performance Max campaigns with products.",
  takeaways: [
    'Merchant Center is free, and Google Ads must be linked to it before you can create Shopping campaigns.',
    "Every product needs Google's required attributes, such as id, title, description, link, image_link, availability and price, or it cannot serve in ads and free listings.",
    'From January 31, 2027, every product image must be at least 500 x 500 pixels, and Google recommends 1500 x 1500 or more.',
  ],
  simple:
    'Merchant Center works like the price tags and shelf labels of your online store, kept in one place Google can read. Google Ads is the shop window, and the window can only show products whose labels are complete and correct.',
  googleChange: {
    date: '2026-12-07',
    note: [
      'Google moved clicks from sale price and price drop badges out of the Promotions report into a new Unified Pricing View at the top of Analytics > Pricing (',
      { label: 'Introducing the Unified Pricing View in Merchant Center', href: MC_UPV },
      ').',
    ],
  },
  rule: {
    title: 'What does Merchant Center require for every product?',
    paragraphs: [
      [
        "Google's ",
        { label: 'Product data specification', href: MC_SPEC },
        ' marks some attributes as Required and says that if you leave one out, "your product won\'t be able to serve in ads and free listings." The attributes required for every product are id (max 50 characters), title (max 150 characters), description (max 5,000 characters), link, image_link, availability and price, given as a number with an ISO 4217 currency code such as 15.00 USD. Brand is required for all new products except movies, books and musical recordings.',
      ],
      [
        'GTIN is marked "It depends" and strongly recommended when your product has one. Google warns that products with a GTIN submitted without it may have limited visibility, and that a product with an incorrect GTIN is disapproved. Other attributes, such as color, size, gender and age group, become required for apparel in some countries or when a product comes in variants.',
      ],
      [
        'Images have hard size limits. The ',
        { label: 'image_link attribute page', href: MC_IMAGE },
        ' sets a minimum of 500 x 500 pixels for all products beginning January 31, 2027, no image larger than 64 megapixels and no file larger than 16 MB. Until that date, ',
        { label: 'How to fix: Image too small', href: MC_SMALL },
        ' allows 100 x 100 pixels for non-clothing and 250 x 250 pixels for clothing products, with warnings on images between those limits and 500 x 500. Google also recommends that the product fills no less than 75% and no more than 90% of the image.',
      ],
    ],
    example: [
      [
        'Example with made-up numbers: a home goods store sends 2,000 products, and 340 of them use supplier photos of 400 x 400 pixels. Today those 340 pass the 100 x 100 minimum but show a warning. After January 31, 2027, they sit below 500 x 500, and Google says it disapproves products whose image lacks the right dimensions, so those items can drop out of Shopping ads and Performance Max with no change in the campaign.',
      ],
      [
        'The upper limit works the same way. A 3000 x 3000 photo is 9 megapixels and passes, while a 9000 x 8000 photo is 72 megapixels and goes over the 64 megapixel ceiling.',
      ],
    ],
  },
  diagram: {
    height: 440,
    alt: 'Merchant Center image sizes: 400 x 400 gets a warning and is disapproved after January 31, 2027, 3000 x 3000 passes, 9000 x 8000 is over 64 megapixels',
  },
  share: 'Product data > Merchant Center > Shopping ads',
  tables: [
    {
      id: 'merchant-center-vs-google-ads',
      title: 'What is the difference between Merchant Center and Google Ads?',
      intro: [
        [
          'You need both to run Shopping ads, and each one does its own half of the work.',
        ],
      ],
      head: ['What you compare', 'Merchant Center', 'Google Ads'],
      rows: [
        ['What it holds', 'Products, prices, photos, stock', 'Campaigns, budgets, bids'],
        ['What it costs', 'Free', 'You pay for the ads'],
        ['Rejected product', 'You fix it here', 'It cannot show until fixed'],
        ['Wrong price or photo', 'You change it here', 'It takes the data from the feed'],
        ['Where products show', 'Free listings', 'Paid Shopping ads'],
      ],
      outro: [
        [
          'The two talk only after you ',
          { label: 'link the accounts', href: MC_LINK },
          '. So when a product disappears from your ads, look in Merchant Center first and in the campaign second.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Merchant Center work with Google Ads?',
    paragraphs: [
      [
        'Merchant Center holds the products and Google Ads runs the campaigns. ',
        { label: 'Link a Google Ads account to Merchant Center', href: MC_LINK },
        ' says you need to link both accounts before you can create Shopping campaigns. Linking connects Google Ads to Business Manager by default, and you can pick "Link to Merchant Center only" instead.',
      ],
      [
        'One Merchant Center account can be linked to up to 500 Google Ads accounts, and a Business Manager to up to 20. A Google Ads manager account cannot be linked, and one campaign uses only one Merchant Center account at a time. After an unlink, campaigns that rely on Merchant Center product information stop using it to serve ads, while other campaign types keep running.',
      ],
    ],
    bullets: [
      [
        'Product data goes in. Google can add product information from your online store at sign-up, you can upload it yourself, or a platform such as Shopify syncs it (',
        { label: 'Get started with Merchant Center', href: MC_START },
        ').',
      ],
      [
        'Merchant Center checks every product against the ',
        { label: 'Product data specification', href: MC_SPEC },
        ', and products with problems appear on the Needs attention tab.',
      ],
      [
        'Google Ads gets access once you link the accounts. If you are an admin in both, the link is approved automatically (',
        { label: 'Google Merchant Center Help', href: MC_LINK },
        ').',
      ],
      [
        'A Shopping or Performance Max campaign uses the Merchant Center account you select and, if needed, a country or feed label, and the account cannot be changed after the campaign is created (',
        { label: 'Google Ads Help', href: ADS_PMAX_FEED },
        ').',
      ],
      [
        'Google builds each Shopping ad from the feed: product image, title, price and your store name (',
        { label: 'What makes up a Shopping ad', href: ADS_SHOPPING_AD },
        ').',
      ],
      [
        'Data flows both ways. Merchant Center shares product titles, descriptions and images, and Google Ads shares clicks and conversions from campaigns, ads and ad groups.',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Guessing GTINs to clear a warning',
      body: [
        'Google says to provide a GTIN only if you are sure it is correct, and that an incorrect value gets the product disapproved (',
        { label: 'Product data specification', href: MC_SPEC },
        '). A made-up or reused barcode swaps a visibility warning for a disapproval.',
      ],
    },
    {
      title: 'Prices that differ from the landing page',
      body: [
        'Google asks you to match the feed price with the price on your landing page, in structured data and at checkout. A sale price changed on the site but not in the feed breaks that match.',
      ],
    },
    {
      title: 'Promotional text on the main image',
      body: [
        'Text like "Free shipping", "Shop now", watermarks or added logos on the main photo cause an image disapproval, according to the ',
        { label: 'image_link requirements', href: MC_IMAGE },
        '. Keep promotions in promotion data and the photo clean.',
      ],
    },
    {
      title: 'Blocking Googlebot-image',
      body: [
        'Google needs robots.txt to allow both Googlebot and Googlebot-image so it can fetch your images. Google notes that a robots.txt change may take 24 to 48 hours to take effect.',
      ],
    },
    {
      title: 'Choosing the wrong country at sign-up',
      body: [
        'The country selected during account setup cannot be changed later, as ',
        { label: 'Get started with Merchant Center', href: MC_START },
        ' states. Check the business address before you finish.',
      ],
    },
  ],
  steps: [
    {
      title: 'Read the Needs attention tab',
      body: [
        'In Merchant Center go to Products and open the Needs attention tab. Use the filter icon to group products by issue, and download the .csv list for bulk fixes. Google says fixes can take 24 to 72 hours to show there.',
      ],
    },
    {
      title: 'Find images at risk before January 31, 2027',
      body: [
        'On the Needs attention tab select "View history" and look for "Image too small for upcoming enforcement". Select "View fix", then "Download impacted products" (',
        { label: 'How to fix: Image too small', href: MC_SMALL },
        ').',
      ],
    },
    {
      title: 'Turn on automatic image improvements',
      body: [
        'Go to Products & shop > Products, open the Automations tab, find Automatic image improvements, select View details and switch the toggle on. The setting is off by default and can remove promotional overlays and upscale small images (',
        { label: 'About automatic image improvements', href: MC_AUTO },
        '). Replace photos on best sellers yourself, since Google says the feature may not resolve every disapproval.',
      ],
    },
    {
      title: 'Link Google Ads and confirm the link',
      body: [
        'In Merchant Center go to Settings > Access and services > Apps and services > Add service, select Google Ads and pick the account. In Google Ads, check Tools > Data manager, where Google Merchant Center should appear under connected products.',
      ],
    },
    {
      title: 'Clean the feed attributes that drive campaigns',
      body: [
        'Fill brand, GTIN and google_product_category where they apply. Only the first product_type value is used to organize bidding and reporting in Shopping campaigns, so put the most useful category path first. For a full walkthrough, see our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'Is Google Merchant Center free?',
      a: 'Yes. Google describes Merchant Center as a free tool, and products can appear in free listings across Search, Maps, YouTube and more at no cost.',
    },
    {
      q: 'Do I need Merchant Center for Performance Max?',
      a: 'For a Performance Max campaign that shows your products, yes: Google Ads needs a linked Merchant Center account, and the account cannot be changed after the campaign is created.',
    },
    {
      q: 'What image size does Merchant Center require?',
      a: 'From January 31, 2027, at least 500 x 500 pixels for all products, no more than 64 megapixels and no more than 16 MB per file; Google recommends 1500 x 1500 pixels or more.',
    },
  ],
  bottomLine:
    'Merchant Center decides which of your products Google Ads can show at all, so feed quality comes before bids and budgets. Check the Needs attention tab every week, fix required attributes first, and replace images under 500 x 500 pixels before January 31, 2027.',
  related: ['performance-max', 'roas', 'target-roas', 'shopping-ads'],
  sources: [
    { label: 'Google Merchant Center Help: Get started with Merchant Center', href: MC_START },
    { label: 'Google Merchant Center Help: Product data specification', href: MC_SPEC },
    { label: 'Google Merchant Center Help: Image link [image_link]', href: MC_IMAGE },
    { label: 'Google Merchant Center Help: How to fix: Image too small', href: MC_SMALL },
    { label: 'Google Merchant Center Help: About automatic image improvements', href: MC_AUTO },
    { label: 'Google Merchant Center Help: Link a Google Ads account to Merchant Center', href: MC_LINK },
    { label: 'Google Ads Help: What makes up a Shopping ad', href: ADS_SHOPPING_AD },
    { label: 'Google Ads Help: Create a Performance Max campaign with products from Merchant Center', href: ADS_PMAX_FEED },
    { label: 'Google Merchant Center Help: Introducing the Unified Pricing View in Merchant Center, December 7, 2026', href: MC_UPV },
  ],
  updated: '2026-12-25',
};

export default term;

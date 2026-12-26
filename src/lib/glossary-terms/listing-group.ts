import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  manage: 'https://support.google.com/google-ads/answer/11596074',
  asset: 'https://support.google.com/google-ads/answer/10724748',
  product: 'https://support.google.com/google-ads/answer/6275317',
  labels: 'https://support.google.com/google-ads/answer/6275295',
  editor: 'https://support.google.com/google-ads/answer/14001432',
  api: 'https://developers.google.com/google-ads/api/performance-max/listing-groups',
};

const term: GlossaryTerm = {
  slug: 'listing-group',
  term: 'Listing group',
  heading: 'What is a listing group in Performance Max?',
  inline: 'listing group',
  aliases: ['listing groups', 'Listing groups', 'listing group', 'Listing group'],
  short: 'The part of a Performance Max asset group that decides which products from your feed it may show',
  seoTitle: 'What Is a Listing Group in Performance Max?',
  description:
    'A listing group decides which products a Performance Max asset group can show. How to split it by custom label, what "Everything else" does, and the limits.',
  definition:
    'A listing group is the product filter inside a Performance Max asset group. It says which items from your Merchant Center feed that asset group may advertise, for example only the brand "Nordic" or only products with the label "bestseller". In standard Shopping campaigns the same idea is called a product group.',
  takeaways: [
    'A listing group in Performance Max only includes or excludes products. You cannot set a bid on it.',
    'Every split also has a row called "Everything else". If you exclude it, new products without the right label never show.',
    'Google allows up to 1,000 listing groups per asset group, but a few groups built on custom labels work better.',
  ],
  simple:
    'Think of a shop window with a guest list. The asset group is the window with its posters and lights, and the listing group is the list of products allowed to stand in it. A product that is on no list stays in the storage room, even if it is your best one.',
  rule: {
    title: 'How do you split a listing group?',
    paragraphs: [
      [
        'You start with one group, "All products", and divide it by something that is already in your feed. Google lets you use attributes such as ',
        { label: 'category, brand, item ID, condition, product type, channel and custom labels', href: G.product },
        '. To combine two of them, for example brand and then price level, you split once and then split the result again.',
      ],
      [
        'Each split creates the values you ticked plus one more row, ',
        { label: '"Everything else"', href: G.editor },
        '. It catches all products that match none of the values. For every row you choose one thing: included or excluded.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop has 500 products and uses custom label 0. 60 products are marked "best", 340 "regular", 80 "clearance", and 20 new ones have no label yet. Asset group A includes "best". Asset group B includes "regular". "Everything else" is excluded in both. So 60 + 340 = 400 products can show, and 100 cannot.',
      ],
      [
        'Leaving out the 80 clearance items was the plan. The 20 new products are an accident: nobody excluded them, they just fell into "Everything else". The fix is to turn group B around: exclude "best" and "clearance", include everything else. Now B shows 340 + 20 = 360 products, and every new item is in from the first day.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Listing group example: of 500 products, 60 "best" go to asset group A and 340 "regular" to asset group B; 80 clearance products are excluded on purpose and 20 new products without a label are left out by accident',
  },
  share: 'A listing group = which products may show',
  tables: [
    {
      id: 'listing-group-vs-product-group',
      title: 'What is the difference between a listing group and a product group?',
      intro: [['They look almost the same on the screen. The job is different.']],
      head: ['What you compare', 'Listing group', 'Product group'],
      rows: [
        ['Campaign', 'Performance Max', 'Standard Shopping'],
        ['Belongs to', 'Asset group', 'Ad group'],
        ['Own bid', 'No', 'Yes, on the lowest level'],
        ['What you decide', 'Show or do not show', 'Show or not, and the bid'],
        ['Limit', '1,000 per asset group', '5,000 per ad group'],
      ],
      outro: [
        [
          'Google\'s developer documentation says it directly: in Performance Max these filters are ',
          { label: 'not used to set bids, only to include or exclude products', href: G.api },
          '. If a product group needs another target, it needs another campaign.',
        ],
      ],
    },
    {
      id: 'split-by',
      title: 'What should you split a listing group by?',
      intro: [['Choose the split that matches a decision you really make.']],
      head: ['Split by', 'Good when', 'Watch out'],
      rows: [
        ['Custom label', 'Margin, season, best sellers', 'New items need a label'],
        ['Brand', 'You sell several brands', 'Spelling must match'],
        ['Product type', 'Your own shop categories', 'Up to 5 levels'],
        ['Category', 'Feed has no product type', 'Google may refine it'],
        ['Item ID', 'A few single products', 'Hard to maintain'],
      ],
      outro: [
        [
          'You can have ',
          { label: 'five custom labels, numbered 0 to 4', href: G.labels },
          ', with one value per product in each. Shoppers never see them.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do listing groups work in Google Ads?',
    paragraphs: [
      [
        'In a Performance Max campaign with a product feed, ',
        { label: 'listing groups are a part of the asset group', href: G.asset },
        '. The asset group brings the texts, images and audience signals, the listing group brings the products. That is why a sensible split follows the message: garden furniture with garden photos, office chairs with office photos.',
      ],
      [
        'Google recommends ',
        { label: 'custom labels or brand instead of picking single items', href: G.api },
        '. On its help page it also warns that ',
        { label: 'more than 1,000 listing groups is not a good practice', href: G.manage },
        ' and that performance may suffer.',
      ],
      [
        'A listing group does not repair a product. If Merchant Center disapproved an item, including it here changes nothing. And the other way round: an approved product with status "Excluded" in Google Ads is simply ',
        { label: 'not part of any active listing group', href: G.product },
        '.',
      ],
    ],
    bullets: [
      ['Merchant Center sends approved products with their attributes to Google Ads.'],
      ['The listing group compares each product with your splits.'],
      ['The product lands in exactly one row, or in "Everything else".'],
      ['If that row is included, the asset group may show the product.'],
      ['Bidding follows the target of the campaign, not the listing group.'],
    ],
  },
  mistakes: [
    {
      title: 'Excluding "Everything else" without a routine for labels',
      body: ['Every new product then waits for somebody to label it. Either include the rest in one group, or fill the label by a feed rule on the day the product is created.'],
    },
    {
      title: 'The same products in several asset groups',
      body: ['If groups A and B both contain all products, the split has no meaning and you cannot tell which message sold. Give each asset group its own products.'],
    },
    {
      title: 'Expecting a higher bid for better products',
      body: [
        'Moving best sellers into their own listing group does not raise their bids. If they need a different ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ', put them in their own campaign.',
      ],
    },
    {
      title: 'Splitting by item ID',
      body: ['A list of 200 IDs is out of date a month later. One custom label does the same job, and you change it in the feed.'],
    },
  ],
  steps: [
    {
      title: 'Decide which products deserve a separate message',
      body: ['Two to four groups are enough for most shops: best sellers, the rest, clearance, seasonal.'],
    },
    {
      title: 'Put that decision into a custom label',
      body: [
        'Add it in the main feed or with a ',
        { label: 'supplemental feed', href: '/glossary/supplemental-feed' },
        ', so you do not touch the shop system.',
      ],
    },
    {
      title: 'Split the listing group',
      body: [
        'Open the campaign, go to the asset group and edit its listing groups. ',
        { label: 'Choose the attribute under "Subdivide by"', href: G.manage },
        ', tick the values and set each row to included or excluded.',
      ],
    },
    {
      title: 'Count the products',
      body: ['Add up the products included in all asset groups and compare the sum with the approved products in Merchant Center. The difference should be only what you left out on purpose.'],
    },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check does not read your listing groups. It covers what they depend on: disapproved and limited products, and gaps in custom labels, titles and identifiers. It does not change your feed.',
  },
  faq: [
    {
      q: 'Is a listing group the same as a product group?',
      a: 'Almost. Both select products from your feed, but a product group in Shopping can have its own bid, and a listing group in Performance Max only includes or excludes.',
    },
    {
      q: 'What does "Everything else" mean in a listing group?',
      a: 'It is the row for all products that match none of the values you chose. If it is excluded, those products do not show from this asset group.',
    },
    {
      q: 'How many listing groups can I have?',
      a: 'Up to 1,000 per asset group in Performance Max. Google advises against large numbers and suggests grouping products with custom labels.',
    },
    {
      q: 'Why is my product marked as Excluded?',
      a: 'Because no active listing or product group includes it. Add it by a split, or include "Everything else" in one asset group.',
    },
  ],
  bottomLine:
    'A listing group is a yes or no list for products, not a bidding tool. Build it on one or two custom labels, keep "Everything else" included somewhere, and count from time to time that no product fell out by accident.',
  related: ['performance-max', 'shopping-ads', 'supplemental-feed', 'merchant-center'],
  sources: [
    { label: 'Google Ads Help: Manage a Performance Max campaign with listing groups', href: G.manage },
    { label: 'Google Ads Help: How asset groups work', href: G.asset },
    { label: 'Google Ads Help: Manage a Shopping campaign with product groups', href: G.product },
    { label: 'Google Ads Help: Use custom labels for Shopping ads', href: G.labels },
    { label: 'Google for Developers: Listing groups for retail', href: G.api },
    { label: 'Google Ads Help: About product groups and listing groups in Google Ads Editor', href: G.editor },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

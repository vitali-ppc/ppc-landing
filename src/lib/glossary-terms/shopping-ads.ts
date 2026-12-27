import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/2454022',
  parts: 'https://support.google.com/google-ads/answer/6275294',
  req: 'https://support.google.com/google-ads/answer/6275312',
  create: 'https://support.google.com/google-ads/answer/3455481',
  groups: 'https://support.google.com/google-ads/answer/6275317',
  priority: 'https://support.google.com/google-ads/answer/6275296',
  spec: 'https://support.google.com/merchants/answer/188494',
  negs: 'https://support.google.com/google-ads/answer/11396330',
};

const term: GlossaryTerm = {
  slug: 'shopping-ads',
  term: 'Shopping ads',
  heading: 'What are Google Shopping ads?',
  aliases: ['Shopping ads'],
  short: 'Product ads with a photo, title, price and store name, built from your Merchant Center feed instead of keywords',
  seoTitle: 'What Are Google Shopping Ads? How They Work',
  description:
    'Google Shopping ads show a product photo, price and store name from your Merchant Center feed. How matching works without keywords, and Shopping vs PMax.',
  definition:
    'Google Shopping ads are product ads that show a photo, title, price and store name, built from the product data you submit to Google Merchant Center. Google matches them to searches with that data, not with keywords, and you run them through a Shopping campaign or a Performance Max campaign.',
  takeaways: [
    'Shopping ads have no keywords. The title, category and other attributes in your product feed decide which searches you show for.',
    'Two campaign types can run them: a Shopping campaign gives more control, Performance Max adds YouTube, Display, Gmail and other channels.',
    'Shoppers see the picture and price before they click, so a wrong price or a weak photo costs you the click or wastes it.',
  ],
  simple:
    'A Shopping ad is like a product on a shelf with a price tag, placed right at the door of the store. The shopper sees what it looks like and what it costs before walking in. You do not choose the exact spot: you write a clear label, and Google puts the product on the shelf where people are looking for it.',
  googleChange: {
    date: '2026-12-16',
    note: [
      'Google temporarily removed Shopping ads, Comparison Shopping Service ads and local inventory ads from Google Search, Google Images and Google Lens in Italy. Other markets run as normal (',
      { label: 'About Shopping ads', href: G.about },
      ').',
    ],
  },
  rule: {
    title: 'How does Google choose which Shopping ad to show?',
    paragraphs: [
      [
        'Google uses ',
        { label: 'your Merchant Center product data, not keywords', href: G.about },
        ', to decide how and where a product shows. That makes the feed your targeting. A title such as "Shoes 4471" gives Google almost nothing to match, while "Women\'s waterproof hiking boots, brown leather" describes the product in the words a shopper would type.',
      ],
      [
        'When the same product sits in several Shopping campaigns, ',
        { label: 'campaign priority', href: G.priority },
        ' decides which one bids. The highest priority goes first, even if a lower priority campaign has a bigger bid. If its budget runs out, the next priority steps in. With equal priority the highest bid is used.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a garden store sells the same lounge chair in two Shopping campaigns. "Summer sale" has High priority and a $0.60 bid. "All furniture" has Low priority and a $1.10 bid. For the chair Google uses $0.60 from "Summer sale", although the other bid is higher.',
      ],
      [
        'At $0.60 a click, 100 clicks cost $60. If 3 of them buy the $150 chair, sales are $450 and the return is $450 / $60 = 7.5, or 750%. When the sale budget is used up in the evening, "All furniture" takes over at $1.10, and the same 100 clicks cost $110. The owner who does not know the rule sees costs jump at night and looks for a problem in the wrong place.',
      ],
    ],
  },
  diagram: {
    height: 500,
    alt: 'Google Shopping campaign priority: Summer sale with High priority and a $0.60 bid bids first, All furniture with Low priority and a $1.10 bid waits until the budget runs out',
  },
  share: 'Photo + price + store, from your product feed',
  tables: [
    {
      id: 'shopping-vs-search',
      title: 'How are Shopping ads different from Search ads?',
      intro: [
        [
          'Both can appear for the same search, side by side. They are built and steered in different ways.',
        ],
      ],
      head: ['What you compare', 'Shopping ads', 'Search ads'],
      rows: [
        ['What triggers them', 'Product data in your feed', 'Keywords you choose'],
        ['What people see', 'Photo, title, price, store name', 'Headlines and descriptions'],
        ['Who writes the ad', 'Google, from your feed', 'You, from your own text'],
        ['What you need', 'Merchant Center account', 'Keywords, ad text, a landing page'],
        ['How you steer', 'Product groups, negatives', 'Keywords, negatives, ad text'],
      ],
      outro: [
        [
          'Shopping suits products people recognize by photo and price. Search suits services, and products that need an explanation first. A store can run both, because Shopping ads show ',
          { label: 'separately from text ads', href: G.about },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do Shopping ads work in Google Ads?',
    paragraphs: [
      [
        'You do not write the ad. ',
        { label: 'Merchant Center creates it', href: G.parts },
        ' from the image, title, price and store name in your product data. You can add promotions, which show a "special offer" note, and product ratings, which need at least 3 reviews for the product.',
      ],
      [
        "The two campaign types differ in reach and control. According to Google's ",
        { label: 'comparison', href: G.about },
        ', a Shopping campaign shows on the Shopping tab, Google Search, Google Images and, if you allow it, search partner sites, and you pay per click. Performance Max adds Search text ads, YouTube, Display, Gmail, Demand Gen and Maps, uses automated bidding only, and also needs text, image and video assets to fill those places. Shopping campaigns still allow manual CPC next to ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ', Maximize clicks and Maximize conversion value.',
      ],
      [
        'In the European Economic Area and Switzerland you take part through a ',
        { label: 'Comparison Shopping Service', href: G.req },
        ', which can be a partner that manages the feed and campaigns or just a tool. Shopping ads are paid. The same product data can also appear in free listings, which cost nothing per click but give you far less control over what shows and where.',
      ],
    ],
    bullets: [
      [
        'You upload products to ',
        { label: 'Merchant Center', href: '/glossary/merchant-center' },
        ' and link it to Google Ads.',
      ],
      ['Google checks the products and the website against the Shopping ads policies, which are separate from the usual Google Ads policies.'],
      [
        'You create a campaign and split the inventory into ',
        { label: 'product groups', href: G.groups },
        ' by brand, category, product type, condition, item ID or custom label.',
      ],
      ['A shopper searches, and Google compares the search with your product data.'],
      ['The ad shows with photo and price. More than one of your products can appear for the same search, and a Shopping ad can appear next to your own text ad.'],
    ],
  },
  mistakes: [
    {
      title: 'Keeping everything in "All products"',
      body: [
        'A new campaign starts with one product group that holds the entire inventory at one bid. Google recommends ',
        { label: 'splitting it into smaller groups', href: G.groups },
        ', so a $9 accessory and a $900 sofa do not share the same price per click. You can subdivide up to 7 levels.',
      ],
    },
    {
      title: 'Treating the feed as a technical file',
      body: [
        'With no keywords, the product title and attributes do the job of keywords and ad text at once. If sales are flat, rewrite the titles of your top products before you touch bids. Our ',
        { label: 'feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ' shows how.',
      ],
    },
    {
      title: 'Letting the data go stale',
      body: [
        'Google requires product data ',
        { label: 'at least every 30 days', href: G.req },
        ', but prices and stock change faster. Data that conflicts with your website ',
        { label: 'can stop a product from showing', href: G.spec },
        ', and until then you pay for clicks from people who find a different price.',
      ],
    },
    {
      title: 'Running overlapping campaigns by accident',
      body: [
        'The same product in three campaigns with Low priority means the highest of three bids wins every time. Set priority on purpose, and Google advises doing so ',
        { label: 'only for a subset', href: G.priority },
        ' such as sale items.',
      ],
    },
  ],
  steps: [
    {
      title: 'Clear product issues in Merchant Center',
      body: [
        'Start with disapproved products that used to sell. A campaign cannot show what Merchant Center has rejected, and no bid fixes that.',
      ],
    },
    {
      title: 'Create the campaign',
      body: [
        'Select the plus button, New campaign, a goal such as Sales, then Shopping, and pick the Merchant Center account (',
        { label: 'Google steps', href: G.create },
        '). The account cannot be changed later. Uncheck Google search partners if you want Google sites only.',
      ],
    },
    {
      title: 'Split product groups by margin or price',
      body: [
        'Use custom labels from the feed for margin, season or bestsellers, and look at cost against sales for each group after two weeks. Products shown as "Excluded" are not part of any active group.',
      ],
    },
    {
      title: 'Read the search terms',
      body: [
        'You cannot add keywords, but ',
        { label: 'negative keywords also apply to Shopping inventory', href: G.negs },
        ', so you can exclude searches that do not fit. If results are weak, follow our ',
        { label: 'Google Shopping diagnosis', href: '/blog/google-shopping-optimization' },
        ' before raising bids.',
      ],
    },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Shopping check reads your Google Ads account and shows disapproved products that had clicks, price and availability issues, weak titles, missing images and purchase values that look like a default number.',
  },
  faq: [
    {
      q: 'Do Google Shopping ads use keywords?',
      a: 'No. Google uses the product data from Merchant Center to match your products to searches. You influence the matching with titles and attributes, and you can add negative keywords.',
    },
    {
      q: 'What is the difference between Shopping ads and Performance Max?',
      a: 'Shopping ads are an ad format, Performance Max is a campaign type. You can run Shopping ads in a Shopping campaign or in Performance Max, which also shows ads on YouTube, Display, Gmail, Demand Gen and Maps.',
    },
    {
      q: 'How do you pay for Shopping ads?',
      a: 'In a Shopping campaign you pay per click, when someone clicks through to your product page or to the Google page for your local inventory.',
    },
    {
      q: 'What do I need to run Shopping ads?',
      a: 'A Merchant Center account linked to Google Ads, product data that meets the Google specification and is updated at least every 30 days, and a website that follows the Shopping ads policies.',
    },
  ],
  bottomLine:
    'Shopping ads turn your product feed into ads with a photo and a price. The feed is the targeting, so fix titles, prices and disapprovals first, split products into sensible groups second, and only then work on bids.',
  related: ['merchant-center', 'performance-max', 'roas', 'target-roas', 'bid-strategy'],
  sources: [
    { label: 'Google Ads Help: About account-level negative keywords', href: G.negs },
    { label: 'Google Ads Help: About Shopping ads', href: G.about },
    { label: 'Google Ads Help: What makes up a Shopping ad', href: G.parts },
    { label: 'Google Ads Help: Requirements for Shopping ads', href: G.req },
    { label: 'Google Ads Help: Create a Shopping campaign', href: G.create },
    { label: 'Google Ads Help: Manage a Shopping campaign with product groups', href: G.groups },
    { label: 'Google Ads Help: Use campaign priority for Shopping campaigns', href: G.priority },
    { label: 'Google Merchant Center Help: Product data specification', href: G.spec },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

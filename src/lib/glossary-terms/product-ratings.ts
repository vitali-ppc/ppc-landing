import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/merchants/answer/14620705',
  elig: 'https://support.google.com/merchants/answer/14549080',
  policy: 'https://support.google.com/merchants/answer/6098512',
};

const term: GlossaryTerm = {
  slug: 'product-ratings',
  term: 'Product ratings',
  heading: 'What are product ratings in Google Shopping?',
  aliases: ['product ratings', 'Product Ratings', 'product reviews', 'Shopping star ratings', 'product rating stars'],
  short: '1 to 5-star ratings with a review count on your Shopping ads and free listings, built from product reviews',
  seoTitle: 'What Are Product Ratings in Google Shopping? 50-Review Rule',
  description:
    'Product ratings show 1 to 5-star reviews on Shopping ads and free listings. See the 50-review minimum, how to join the program and why GTINs matter for matching.',
  definition:
    'Product ratings are 1 to 5-star ratings, with the total number of reviews, shown on your Shopping ads and free listings. Stars are aggregated from businesses, review aggregators, review sites and Google users. To show them on Shopping ads, you share your reviews through Merchant Center or a supported aggregator and need at least 50 reviews across your products.',
  takeaways: [
    'At least 50 reviews across all your products.',
    'Reviews are matched to products mainly by GTIN.',
    'Upload all reviews at least monthly, low stars too.',
  ],
  simple:
    'Product ratings are the stars on the box at the shop shelf, so shoppers see what others thought before they pick it up.',
  rule: {
    title: 'How many reviews do you need?',
    paragraphs: [
      [
        'You need ',
        { label: 'a minimum of 50 reviews across all of your products', href: G.elig },
        '. Below that, ratings do not show on Google Shopping or Google Ads. The reviews data source must be uploaded at least once a month.',
      ],
    ],
    example: [
      ['Made-up numbers: a store has 20 + 15 + 12 = 47 reviews across 3 products. That is below 50, so no stars on Shopping ads.'],
      ['3 more reviews bring it to 50 and make the store eligible.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 47 reviews across three products is below the 50-review minimum; 50 reviews make the store eligible for star ratings',
  },
  share: 'Product ratings: stars on Shopping ads from 50 reviews',
  tables: [
    {
      id: 'ratings-join',
      title: 'Two ways to join',
      intro: [["From Google's eligibility article."]],
      head: ['Route', 'How it works'],
      rows: [
        ['Supported aggregator', 'The aggregator sends reviews to Google'],
        ['Merchant Center', 'Reviews tab, Join Product Reviews, upload a data source'],
        ['No reviews yet', 'Start with Google customer reviews'],
      ],
    },
    {
      id: 'ratings-timing',
      title: 'How long it takes',
      intro: [['Timings Google gives.']],
      head: ['Stage', 'Time'],
      rows: [
        ['Onboarding status "inactive"', 'About 3 to 4 days'],
        ['Reviews live after approval', '2 to 4 weeks'],
        ['New reviews sync', '7 to 10 days'],
      ],
    },
  ],
  how: {
    title: 'How reviews are matched to products',
    paragraphs: [
      [
        'The most important factor is ',
        { label: 'globally unique product identifiers such as GTINs', href: G.about },
        '. Without GTINs, Google tries SKU, brand plus MPN and product URL, but fewer reviews match.',
      ],
      [
        'You must ',
        { label: 'share all your product reviews with Google, including low-star reviews', href: G.policy },
        '. The domain in the review URLs must match your Merchant Center domain.',
      ],
    ],
    bullets: [
      ['Add GTINs to the product feed.'],
      ['Use the same brand and MPN in both feeds.'],
      ['Send every review monthly.'],
      ['Use a standalone account or sub-account, not an MCA.'],
    ],
  },
  mistakes: [
    { title: 'Leaving out bad reviews', body: ['Google requires all reviews.'] },
    { title: 'Missing GTINs', body: ['Fewer reviews match your products.'] },
    { title: 'Uploading once', body: ['Monthly updates keep you eligible.'] },
  ],
  steps: [
    { title: 'Identifiers', body: ['See ', { label: 'GTIN', href: '/glossary/gtin' }, '.'] },
    { title: 'Where stars show', body: ['See ', { label: 'Shopping ads', href: '/glossary/shopping-ads' }, '.'] },
    { title: 'Feed health', body: ['See ', { label: 'Merchant Center diagnostics', href: '/glossary/merchant-center-diagnostics' }, '.'] },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check shows gaps in custom labels, titles and identifiers, and disapproved or limited products. It does not know your margins and does not change your feed.',
  },
  faq: [
    { q: 'How many reviews do I need for Google product ratings?', a: 'At least 50 reviews across all your products.' },
    { q: 'Are product ratings the same as store ratings?', a: 'No. Product ratings rate products; store ratings rate your business as a whole.' },
    { q: 'Can I upload only my best reviews?', a: 'No. Google requires all product reviews, including low-star ones.' },
  ],
  bottomLine:
    'Product ratings put stars on your Shopping ads. Reach 50 reviews, send all of them monthly and match them to products with GTINs.',
  related: ['gtin', 'shopping-ads', 'merchant-center', 'merchant-center-diagnostics', 'price-competitiveness'],
  sources: [
    { label: 'Merchant Center Help: About Product ratings', href: G.about },
    { label: 'Merchant Center Help: Product Ratings eligibility', href: G.elig },
    { label: 'Merchant Center Help: Product Ratings policies', href: G.policy },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

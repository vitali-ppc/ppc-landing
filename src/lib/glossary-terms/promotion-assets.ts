import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/7367521',
  policies: 'https://support.google.com/google-ads/answer/6008942',
};

const term: GlossaryTerm = {
  slug: 'promotion-assets',
  term: 'Promotion assets',
  heading: 'What are promotion assets in Google Ads?',
  aliases: ['promotion assets', 'promotion asset', 'promotion extensions', 'promotion extension', 'automated promotions'],
  short: 'An asset that shows a sale or discount under your ad, with an occasion label like Black Friday',
  seoTitle: 'Promotion Assets in Google Ads: Occasions and Rules',
  description:
    'Promotion assets show your sale or discount under Search ads and on YouTube. See occasions and dates, the 6-month rule, levels and what a click costs.',
  definition:
    'Promotion assets add a sale or discount to your Search text ads and to Shorts and In-stream video ads. You choose a monetary or percentage discount, an optional occasion such as Black Friday, and any conditions like a promo code or minimum spend. The occasion shows as a bold label, with up to 2 lines of promotion details.',
  takeaways: [
    'Shows a sale or discount under the ad.',
    'Occasion promotions stop after 6 months without edits.',
    'A click costs the same as a headline click.',
  ],
  simple:
    'A promotion asset is the "Black Friday: 20% off" sticker on your ad.',
  rule: {
    title: 'Why can a promotion stop showing?',
    paragraphs: [
      [
        'Occasion-specific promotion assets ',
        { label: 'must be created or edited within 6 months of their start date to be eligible to serve', href: G.about },
        '. Ones not modified for 6 months stop serving automatically.',
      ],
    ],
    example: [
      ['Made-up numbers: a "20% off" promotion on a $150 item means $30 off, so the customer pays $120.'],
      ["The Black Friday occasion runs from Oct 15 to Dec 15 in Google's table."],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Promotion assets: choose an occasion, a discount and conditions, and the promotion shows under the ad with a bold occasion label',
  },
  share: 'Promotion assets: the sale sticker on your ad',
  tables: [
    {
      id: 'promotion-occasions',
      title: 'Some occasions and their dates',
      intro: [["From Google's list of promotion occasions."]],
      head: ['Occasion', 'Start', 'End'],
      rows: [
        ['Black Friday', 'Oct 15', 'Dec 15'],
        ['Cyber Monday', 'Oct 15', 'Dec 15'],
        ['Christmas', 'Nov 1', 'Jan 15'],
        ["New Year's", 'Dec 1', 'Feb 28'],
        ["Valentine's Day", 'Jan 15', 'Feb 28'],
      ],
    },
    {
      id: 'promotion-facts',
      title: 'Key facts',
      intro: [['From the same article.']],
      head: ['Point', 'Detail'],
      rows: [
        ['Where', 'Search ads, Shorts, In-stream; Maps for store goals'],
        ['Levels', 'Account, campaign, ad group; most specific wins'],
        ['Cost', 'Free to add; click = headline click'],
        ['Discount', 'Monetary or percentage'],
      ],
    },
  ],
  how: {
    title: 'How to add one',
    paragraphs: [
      [
        'Go to Assets, select the plus button, then Promotion. Pick the occasion, language and currency, the discount type, the item, the final URL and any conditions. ',
        { label: 'Incorrect use of capitalization, symbols, and phone numbers may result in ad disapproval', href: G.about },
        '.',
      ],
      [
        'Automated promotions can also pull deals from your website into Search and Performance Max campaigns that use location assets.',
      ],
    ],
    bullets: [
      ['Pick an occasion when one fits.'],
      ['State the conditions clearly.'],
      ['Edit before the 6-month cutoff.'],
    ],
  },
  mistakes: [
    { title: 'Stale occasion promotions', body: ['They pause after 6 months.'] },
    { title: 'Promotion not on the page', body: ['The offer must be real.'] },
    { title: 'Shouting text', body: ['Caps and symbols get disapproved.'] },
  ],
  steps: [
    { title: 'All assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'Prices', body: ['See ', { label: 'price assets', href: '/glossary/price-assets' }, '.'] },
    { title: 'Seasonal bids', body: ['See ', { label: 'seasonality adjustments', href: '/glossary/seasonality-adjustments' }, '.'] },
  ],
  faq: [
    { q: 'Do promotion assets cost extra?', a: 'No. They are free to add, and a click costs the same as a click on the headline.' },
    { q: 'Can I run a promotion without an occasion?', a: 'Yes. The occasion is optional; you can set your own start and end dates.' },
    { q: 'Do QR code promotions show on Search?', a: 'No. Google says QR code and barcode promotions only serve on Maps.' },
  ],
  bottomLine:
    'Promotion assets put your sale right under the ad. Choose the occasion, state the conditions and refresh them before the 6-month cutoff.',
  related: ['ad-assets', 'price-assets', 'location-assets', 'seasonality-adjustments', 'responsive-search-ads'],
  sources: [
    { label: 'Google Ads Help: About promotion assets', href: G.about },
    { label: 'Advertising Policies Help: Google Ads policies', href: G.policies },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

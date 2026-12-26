import type { GlossaryTerm } from '../glossary-types';

// "Use custom labels for Shopping ads" was read in full (saved copy), checked on 2026-12-25. The Merchant
// Center attribute page only as a search excerpt (Help was blocked).
const G = {
  ads: 'https://support.google.com/google-ads/answer/6275295',
  attr: 'https://support.google.com/merchants/answer/6324473',
  groups: 'https://support.google.com/google-ads/answer/6275317',
};

const term: GlossaryTerm = {
  slug: 'custom-labels',
  term: 'Custom labels',
  heading: 'What are custom labels?',
  inline: 'custom labels',
  aliases: ['custom labels', 'Custom labels', 'custom label', 'Custom label', 'custom_label_0'],
  short: 'Your own tags for products in the feed, used to split campaigns by margin, season or sales',
  seoTitle: 'What Are Custom Labels in Google Shopping?',
  description:
    'Custom labels are up to 5 private tags per product in your feed. See what to put in them, the limits, and how a margin label finds hidden losses.',
  definition:
    'Custom labels are your own tags for products in Merchant Center. Each product has five free fields, custom_label_0 to custom_label_4, where you write things Google does not bid on, such as margin, season or best seller. You then use them in Google Ads to split products, set targets and read reports. Shoppers do not see them.',
  takeaways: [
    'You have 5 labels per product, and each holds one value.',
    'The most useful label for profit is margin, because Google Ads does not bid on your costs.',
    'Labels change nothing by themselves. They work only when you split product groups or campaigns by them.',
  ],
  simple:
    'Think of colored stickers on boxes in your storage room. Customers never see them. But when you say "push the green boxes, leave the red ones", everyone knows what to do. Custom labels are those stickers for Google Ads.',
  rule: {
    title: 'How do custom labels work?',
    paragraphs: [
      [
        'You decide what each of the five labels means and which values it can have. Then you ',
        { label: 'give each product one value per label', href: G.ads },
        '. A product may also have no value.',
      ],
      ['Good labels answer one question: would I treat these products differently? If not, you do not need the label.'],
    ],
    example: [
      [
        'Example (made-up numbers): a shop spends $1,000 on Shopping ads and sells for $4,500. ROAS is 4.5 and everything looks fine. Then it adds a margin label and splits the report.',
      ],
      [
        'High margin (50%): $500 of ads, $2,500 of sales. The shop keeps $1,250 and has $750 left after ads. Low margin (15%): $500 of ads, $2,000 of sales. It keeps $300 and loses $200. The ROAS of the two groups is 5 and 4, almost the same, and still one of them loses money.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Custom label example: $1,000 of ads brings $4,500. High margin products leave $750 profit, low margin products lose $200, although ROAS is 5 and 4',
  },
  share: 'Your private tags for products in the feed',
  tables: [
    {
      id: 'custom-label-ideas',
      title: 'What should you put in custom labels?',
      intro: [
        [
          'The first four are in ',
          { label: 'Google\'s own example', href: G.ads },
          '. Pick those that lead to a different decision in your shop.',
        ],
      ],
      head: ['Label', 'Values', 'What you do with it'],
      rows: [
        ['Margin', 'high, low', 'Different ROAS targets'],
        ['Sales', 'best seller, low seller', 'More budget for winners'],
        ['Season', 'winter, summer', 'Switch off in time'],
        ['Clearance', 'clearance', 'Sell out, lower target'],
        ['Price', 'under 20, 20 to 100', 'Find groups that never pay'],
      ],
    },
    {
      id: 'custom-label-limits',
      title: 'What are the limits of custom labels?',
      intro: [['All numbers are from ', { label: 'Google Ads Help', href: G.ads }, '.']],
      head: ['What', 'Limit', 'Good to know'],
      rows: [
        ['Labels per product', '5', 'Numbered 0 to 4'],
        ['Values per label', '1 per product', 'No lists'],
        ['Length', '1 to 100 characters', 'Short is easier to read'],
        ['Different values', '1,000 per label', 'For the whole account'],
        ['Time to appear', '24 to 48 hours', 'In Google Ads'],
      ],
    },
  ],
  how: {
    title: 'How do you use custom labels in Google Ads?',
    paragraphs: [
      [
        'In a Shopping campaign you ',
        { label: 'split product groups by a custom label', href: G.groups },
        ' and set a different bid for each group. In ',
        { label: 'Performance Max', href: '/glossary/performance-max' },
        ' you do it with ',
        { label: 'listing groups', href: '/glossary/listing-group' },
        ', which decide which products may show. For different targets there, our advice is separate campaigns.',
      ],
      [
        'You can add labels in your main feed, in a ',
        { label: 'supplemental feed', href: '/glossary/supplemental-feed' },
        ' or with rules in Merchant Center. A supplemental feed with two columns, id and custom_label_0, is often the fastest way, because you do not touch the shop system.',
      ],
      [
        'If you go over the limit of 1,000 values, Google ',
        { label: 'ignores the label on products added after that', href: G.attr },
        ' in reports and bidding. So never write exact prices or dates into a label. Use groups.',
      ],
    ],
    bullets: [
      ['You choose what a label means, for example label 0 = margin.'],
      ['You add the value to each product in the feed.'],
      ['Merchant Center reads the feed and passes the label to Google Ads.'],
      ['You split a campaign or a report by the label.'],
      ['You set a target, a bid or an exclusion for each group.'],
    ],
  },
  mistakes: [
    { title: 'Labels that nobody uses', body: ['Five full columns in the feed and no campaign split by them change nothing. Start with one label and one decision.'] },
    { title: 'Values that get old', body: ['"Best seller" from last spring is wrong in winter. Fill sales labels automatically, or set a day each month to update them.'] },
    {
      title: 'Too many small groups',
      body: ['Ten campaigns with five orders each give Google\'s bidding little to learn from. Two or three groups are enough for most shops.'],
    },
    { title: 'Different spelling', body: ['"high", "High margin" and "hi" become different groups. Write down the allowed values once and stick to them.'] },
  ],
  steps: [
    { title: 'Start with margin', body: ['Export your products with price and cost. Give "high" and "low", and set the border where your current ROAS stops being profitable.'] },
    { title: 'Add the label', body: ['Put custom_label_0 in a supplemental feed with the product IDs. Check two or three products in Merchant Center.'] },
    { title: 'Wait and look at the report', body: ['After one or two days split your product report by the label. Compare cost, sales and what is left after costs.'] },
    {
      title: 'Set different targets',
      body: [
        'Calculate the ',
        { label: 'break-even ROAS', href: '/glossary/break-even-roas' },
        ' for each group and give low margin products a higher target, or their own small budget.',
      ],
    },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check shows gaps in custom labels, titles and identifiers, and disapproved or limited products. It does not know your margins and does not change your feed.',
  },
  faq: [
    { q: 'Can shoppers see custom labels?', a: 'No. They are only for your campaigns and reports.' },
    { q: 'Do custom labels improve my ranking?', a: 'No. Google says they are for your internal campaign management. They help you decide where the money goes.' },
    { q: 'Are custom labels required?', a: 'No. They are optional, and a product can have none, one or all five.' },
    { q: 'What is the difference between custom labels and product type?', a: 'Product type describes what the product is, in your own categories. Custom labels describe how you want to treat it, for example by margin or season.' },
  ],
  bottomLine:
    'Custom labels tell Google Ads what only you know about a product. Start with one label for margin, split your report by it, and give each group a target that fits what it earns.',
  related: ['supplemental-feed', 'listing-group', 'shopping-ads', 'break-even-roas', 'merchant-center'],
  sources: [
    { label: 'Google Ads Help: Use custom labels for Shopping ads', href: G.ads },
    { label: 'Merchant Center Help: Custom label 0-4', href: G.attr },
    { label: 'Google Ads Help: Manage a Shopping campaign with product groups', href: G.groups },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

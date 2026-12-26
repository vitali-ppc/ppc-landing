import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-26.
const G = {
  rules: 'https://support.google.com/merchants/answer/14994083',
  test: 'https://support.google.com/merchants/answer/7515330',
};

const term: GlossaryTerm = {
  slug: 'feed-rules',
  term: 'Feed rules',
  heading: 'What are feed rules in Merchant Center?',
  aliases: ['feed rules', 'feed rule', 'attribute rules', 'data source rules', 'Merchant Center rules'],
  short: 'Merchant Center rules, now called attribute rules, that transform product data without changing the source feed',
  seoTitle: 'What Are Feed Rules (Attribute Rules) in Merchant Center?',
  description:
    'Feed rules, now called attribute rules, transform your product data inside Merchant Center. See the operations, the add-on you need and how to test them.',
  definition:
    'Feed rules are Merchant Center rules that transform your product data so it meets Google\'s product data specification, without editing the source file or shop. Google renamed them attribute rules. They fill, combine, clean or replace attribute values, for example building a title from brand plus title, and they run in order, one after another.',
  takeaways: [
    'Now called attribute rules in Merchant Center.',
    'They need the Advanced data source management add-on.',
    'Draft, test, then apply: changes start after reprocessing.',
  ],
  simple:
    'Your shop sends Google a product list with some messy labels. Feed rules are a set of find-and-fix instructions Google applies to that list every time it arrives, so you do not have to fix the shop by hand.',
  rule: {
    title: 'What can feed rules do?',
    paragraphs: [
      [
        'Attribute rules ',
        { label: 'transform your data to match the product data specification requirements', href: G.rules },
        ', resolve errors and help Google read your data source.',
      ],
      [
        'They work in a cascade: with several rules, the first runs, then the second, and so on. The default rule takes each attribute from your supplemental or primary data source.',
      ],
    ],
    example: [
      ['Google\'s examples: Set Condition to "new" for every product.'],
      ['Set title to brand + " " + title, which joins two columns into one title that starts with the brand.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Feed rules: the primary data source passes through attribute rules such as Set to, Extract and Find and replace before Merchant Center uses the cleaned product data',
  },
  share: 'Feed rules: fix product data inside Merchant Center',
  tables: [
    {
      id: 'rule-operations',
      title: 'Main attribute rule operations',
      intro: [['From Google\'s attribute rules page.']],
      head: ['Operation', 'What it does', 'Example'],
      rows: [
        ['Set to', 'Fill from columns or fixed text', 'Condition = "new"'],
        ['Extract', 'Pull a matching value', 'Color from the title'],
        ['Take latest', 'Newest value of 2+ sources', 'Price, availability only'],
        ['Prepend / Append', 'Add text before or after', 'Brand before title'],
        ['Find & Replace', 'Swap text', 'Fix a misspelling'],
        ['Clear', 'Remove a value', 'Delete "n/a"'],
      ],
      outro: [['Also available: Set to multiple, Add repeated field, Optimize URL, Calculate and Split & Choose.']],
    },
    {
      id: 'rules-vs-supplemental',
      title: 'Feed rules vs supplemental feed',
      intro: [['Two ways to change product data in Merchant Center.']],
      head: ['Point', 'Feed rules', 'Supplemental feed'],
      rows: [
        ['Changes data by', 'Logic on existing values', 'Extra file with new values'],
        ['Good for', 'Patterns across many products', 'Values per product ID'],
        ['Adds products', 'No', 'No'],
      ],
      outro: [['See ', { label: 'supplemental feed', href: '/glossary/supplemental-feed' }, '.']],
    },
  ],
  how: {
    title: 'How to set up feed rules',
    paragraphs: [
      [
        'First add the ',
        { label: 'Advanced data source management add-on', href: G.rules },
        ' under Settings, Add-ons. Then open Data sources, choose a primary product source and the Attribute rules tab.',
      ],
      [
        'Add a rule for an attribute, save it as a draft and ',
        { label: 'test the draft to preview how it changes your products', href: G.test },
        ' before you apply it. After applying, reprocess the data source.',
      ],
      [
        'Careful with Clear: once it runs for a product, no further rules act on that product. Rules for the ID attribute go in the separate ID rules section.',
      ],
    ],
    bullets: [
      ['Turn on the add-on.'],
      ['Pick the primary data source.'],
      ['Write the rule as a draft.'],
      ['Test it on real products.'],
      ['Apply and reprocess.'],
    ],
  },
  mistakes: [
    { title: 'No add-on', body: ['Without it the Attribute rules tab does not appear.'] },
    { title: 'Applying untested rules', body: ['Test drafts first; one rule can change every product.'] },
    { title: 'Wrong order', body: ['Rules run in a cascade; order changes the result.'] },
    { title: 'Clear too early', body: ['After Clear, no later rule touches that product.'] },
  ],
  steps: [
    {
      title: 'Find the errors',
      body: ['See ', { label: 'Merchant Center diagnostics', href: '/glossary/merchant-center-diagnostics' }, '.'],
    },
    { title: 'Fix with a rule', body: ['Draft, test, apply.'] },
    {
      title: 'Label products',
      body: ['See ', { label: 'custom labels', href: '/glossary/custom-labels' }, '.'],
    },
    {
      title: 'Check Shopping',
      body: ['See ', { label: 'Shopping ads', href: '/glossary/shopping-ads' }, '.'],
    },
  ],
  faq: [
    { q: 'What are feed rules?', a: 'Merchant Center rules, now called attribute rules, that transform product data to meet Google\'s specification.' },
    { q: 'Why can\'t I see the Attribute rules tab?', a: 'Enable the Advanced data source management add-on under Settings, Add-ons.' },
    { q: 'Can I test feed rules before applying them?', a: 'Yes. Save rules as a draft and use Test rules to preview the changes.' },
    { q: 'Do feed rules change my shop data?', a: 'No. They change the data Merchant Center uses, not your source file or shop.' },
  ],
  bottomLine:
    'Feed rules, now attribute rules, let you fix product data inside Merchant Center instead of in the shop. Turn on the add-on, draft and test each rule, mind the order, and reprocess after applying.',
  related: ['merchant-center', 'supplemental-feed', 'custom-labels', 'merchant-center-diagnostics', 'shopping-ads'],
  sources: [
    { label: 'Google Merchant Center Help: Set up your attribute rules', href: G.rules },
    { label: 'Google Merchant Center Help: Test and preview your attribute rules', href: G.test },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

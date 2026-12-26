import type { GlossaryTerm } from '../glossary-types';

// Facts from Merchant Center Help, 2026-12-25, as search excerpts (Help was blocked): read the pages in
// full when it opens. Google's pages give different review times, so the page says so.
const G = {
  tab: 'https://support.google.com/merchants/answer/15625564',
  issues: 'https://support.google.com/merchants/answer/12153802',
  status: 'https://support.google.com/merchants/answer/12488713',
  review: 'https://support.google.com/merchants/answer/13585221',
};

const term: GlossaryTerm = {
  slug: 'merchant-center-diagnostics',
  term: 'Merchant Center diagnostics',
  heading: 'What is Merchant Center diagnostics?',
  aliases: ['Merchant Center diagnostics', 'Merchant Center Diagnostics', 'Needs attention tab', 'Diagnostics tab'],
  short: 'The place in Merchant Center that shows why products do not appear, now called "Needs attention"',
  seoTitle: 'Merchant Center Diagnostics: Where It Is Now',
  description:
    'Merchant Center diagnostics is now the "Needs attention" tab. See where to find it, what each product status means, and which problem to fix first.',
  definition:
    'Merchant Center diagnostics is the part of Google Merchant Center that lists problems with your products and tells you why some do not show. In the new Merchant Center it is called the "Needs attention" tab: open Products, then "Needs attention". Problems of the whole account are shown separately.',
  takeaways: [
    'The old "Diagnostics" page is now the "Needs attention" tab under Products.',
    'A disapproved product does not show at all. A product with a warning still shows, but may get fewer views.',
    'Fix problems by lost clicks, not by the number of products.',
  ],
  simple:
    'It is the warning light in your car. It does not repair anything, but it tells you what is wrong and how urgent it is. A yellow light means you can still drive. A red one means the car stays where it is.',
  rule: {
    title: 'Which problem should you fix first?',
    paragraphs: [
      [
        'The rule: first problems of the account, then disapproved products that used to get clicks, then warnings. A long list looks frightening, but most of it is often about products nobody searches for.',
      ],
      [
        'Google makes this easier with ',
        { label: '"Prioritized fixes", which hides problems with a low effect', href: G.issues },
        '. Turn it off when you want to see everything.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop with 400 products gets 1,000 clicks a month. The tab shows two problems. Problem 1: 60 products have no GTIN, a warning. They brought 90 clicks last month. Problem 2: 5 products have a different price in the feed and on the site, disapproved. They brought 700 clicks.',
      ],
      [
        'By number of products you would start with the 60. By clicks the 5 are much more important: 700 / 1,000 = 70% of all traffic is gone, while the 60 still show. Correct five prices today and add the GTINs next week.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Diagnostics example: 60 products without GTIN brought 90 clicks and still show. 5 products with a wrong price brought 700 clicks and are off. Fix the 5 first',
  },
  share: 'Now it is the "Needs attention" tab',
  tables: [
    {
      id: 'product-status',
      title: 'What do the product statuses mean?',
      intro: [['Google uses ', { label: 'five statuses', href: G.status }, '. Only one of them means the product is off for good until you act.']],
      head: ['Status', 'What it means', 'What to do'],
      rows: [
        ['Approved', 'Can show', 'Nothing'],
        ['Limited', 'Shows only in some cases', 'Read the reason'],
        ['Not approved', 'Does not show', 'Fix it first'],
        ['Under review', 'Google is checking', 'Wait'],
        ['Processing', 'Data is being read', 'Look again later'],
      ],
    },
    {
      id: 'where-to-find-problems',
      title: 'Where do you find each kind of problem?',
      intro: [['Since the change, product and account problems are in different places.']],
      head: ['Problem', 'Where', 'Example'],
      rows: [
        ['One product', 'Products, Needs attention', 'Wrong price'],
        ['Whole account', 'View setup and policy issues', 'Missing return policy'],
        ['Biggest impact first', 'Needs attention, Priority fixes on', 'Hides low-impact issues'],
      ],
    },
  ],
  how: {
    title: 'How does the "Needs attention" tab work?',
    paragraphs: [
      [
        'Google describes it as ',
        { label: 'the tab formerly known as Diagnostics that shows products with issues', href: G.tab },
        '. You see a list of products, can filter it, and can download all of them as a CSV file. For problems of the whole account click "View setup and policy issues" above the summary.',
      ],
      [
        'A warning and a disapproval are not the same. Products with a warning ',
        { label: 'keep showing, but their performance may be limited', href: G.issues },
        '. Disapproved products stop showing across Google, in ',
        { label: 'Shopping ads', href: '/glossary/shopping-ads' },
        ' and in free listings.',
      ],
      [
        'After a fix some problems disappear when Google reads the new data. For others you ',
        { label: 'ask for a review', href: G.review },
        '. Google\'s help pages give different times for it, from a few business days to two weeks, so do not plan a sale on the exact day. If the second review fails, a cool-down of one week may begin, and it can grow with each failed review. Check everything before you click.',
      ],
    ],
    bullets: [
      ['Google reads your product data from the feed.'],
      ['It compares the data with its rules and with your site.'],
      ['Each product gets a status and, if needed, a reason.'],
      ['Problems appear in "Needs attention".'],
      ['You fix the feed or the site, and Google checks again.'],
    ],
  },
  mistakes: [
    { title: 'Looking for the word "Diagnostics"', body: ['Many guides still say "Products, then Diagnostics". In the new version the tab has another name, but it does the same job.'] },
    { title: 'Reading only the product list', body: ['A problem of the account can stop all products and is not in this list. Open "View setup and policy issues" first.'] },
    { title: 'Asking for a review without a fix', body: ['Each failed try can start or lengthen a cool-down. Fix all products with the same reason, then ask once.'] },
    {
      title: 'Correcting products by hand',
      body: ['If the feed is wrong, the next upload brings the error back. Repair the source: the shop, the feed rule or the ', { label: 'supplemental feed', href: '/glossary/supplemental-feed' }, '.'],
    },
  ],
  steps: [
    { title: 'Check the account first', body: ['Open Products, "Needs attention", then "View setup and policy issues". Anything there comes before single products.'] },
    { title: 'Sort by clicks', body: ['Download the list and put last month\'s clicks per product next to it. The top ten lines are your work for today.'] },
    { title: 'Find the common reason', body: ['Fifty products with one reason are one job. Look at one of them, on the site and in the feed, and compare price, stock and link.'] },
    {
      title: 'Fix the source and look again',
      body: ['Update the feed, wait until Google has read it and check two or three products. More ideas: ', { label: 'Google Shopping feed optimization', href: '/blog/google-shopping-feed-optimization' }, '.'],
    },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check lists disapproved and limited products with the reason, and gaps in titles, identifiers and custom labels. It does not change your feed and does not ask for a review.',
  },
  faq: [
    { q: 'Where is Diagnostics in the new Merchant Center?', a: 'Open Products and choose the "Needs attention" tab. It is the new name of Diagnostics.' },
    { q: 'What is the difference between a warning and a disapproval?', a: 'With a warning the product still shows, maybe less often. A disapproved product does not show until you fix the problem.' },
    { q: 'Why is a product "Limited"?', a: 'It can show only in some cases, for example in some countries or in some formats. Open the product to see the reason.' },
    { q: 'How long does a review take?', a: 'Google\'s own pages name different times, from a few business days to two weeks. Plan with the longer one.' },
  ],
  bottomLine:
    'Diagnostics did not disappear, it is the "Needs attention" tab now. Check account problems first, then sort products by lost clicks, repair the source of the error and ask for a review only once.',
  related: ['merchant-center', 'shopping-ads', 'supplemental-feed', 'custom-labels'],
  sources: [
    { label: 'Merchant Center Help: Needs attention tab', href: G.tab },
    { label: 'Merchant Center Help: Issues in Merchant Center', href: G.issues },
    { label: 'Merchant Center Help: Check product visibility and status', href: G.status },
    { label: 'Merchant Center Help: Request a review of your issues', href: G.review },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below. "Micro conversion" is an industry term:
// Google's own pages speak of upper funnel or lightweight events and of primary/secondary actions.
const G = {
  primary: 'https://support.google.com/google-ads/answer/11461796',
  change: 'https://support.google.com/google-ads/answer/14571185',
  goals: 'https://support.google.com/google-ads/answer/10995103',
  dg: 'https://support.google.com/google-ads/answer/13695777',
  smart: 'https://support.google.com/google-ads/answer/7065882',
  delay: 'https://support.google.com/google-ads/answer/6239119',
};

const term: GlossaryTerm = {
  slug: 'micro-conversions',
  term: 'Micro conversions',
  inline: 'micro conversions',
  heading: 'What are micro conversions?',
  aliases: ['micro conversions', 'Micro conversions', 'micro conversion', 'micro-conversions'],
  short: 'Small steps before a sale, such as add to cart or a price list download, tracked next to the main conversion',
  seoTitle: 'What Are Micro Conversions? Google Ads Guide',
  description:
    'Micro conversions are small steps before a sale, like add to cart. When to bid on them in Google Ads, when to keep them secondary, with a worked example.',
  definition:
    'Micro conversions are small actions that show progress toward a sale, such as adding a product to the cart, starting checkout or downloading a price list. The sale or signed lead itself is the macro conversion. In Google Ads you usually track micro conversions as secondary actions, for observation, and bid on the macro conversion.',
  takeaways: [
    'A micro conversion is a step, not a result. It helps you see where people stop on the way to a purchase.',
    'In Google Ads the difference is made by one setting: secondary actions are only observed, primary actions are used for bidding.',
    'Bidding on a micro step makes sense only when real sales are too rare to learn from, and as a temporary stage.',
  ],
  simple:
    'In a shoe store, trying on a pair is a micro conversion and paying at the till is the macro conversion. Counting fittings tells you a lot about the shop. But if you pay your staff per fitting, they will bring in people who love trying on shoes and never buy.',
  rule: {
    title: 'When should you bid on a micro conversion?',
    paragraphs: [
      [
        'Start from volume. Google recommends judging Smart Bidding on periods with ',
        { label: 'at least 30 conversions, or 50 for Target ROAS', href: G.smart },
        '. If a campaign brings that many real sales or leads in a month, bid on them and keep every smaller step secondary.',
      ],
      [
        'If it does not, a step closer to the start of the funnel can give bidding enough data. Google itself suggests ',
        { label: 'lightweight conversion events such as "add to basket" or "site visit"', href: G.dg },
        ' for new Demand Gen campaigns. Choose the step that is closest to the sale and still frequent enough, and check how often it ends in a purchase.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a mattress store gets 1,000 clicks in a month. 80 people add to cart, 40 start checkout, 12 buy. Twelve purchases are few to learn from. "Start checkout" happens 40 times, and 12 / 40 = 30% of those people buy.',
      ],
      [
        'If a purchase may cost $90, a started checkout may cost $90 x 0.30 = $27. The store sets the target to $27 for checkouts. "Add to cart" would give more data, 80 a month, but only 12 / 80 = 15% of them buy, so the fair price is $90 x 0.15 = $13.50 and the signal is weaker.',
      ],
      [
        'After two months the store reaches 35 purchases a month. Now purchases become primary, and checkouts go back to secondary.',
      ],
    ],
  },
  diagram: {
    height: 520,
    alt: 'Micro conversion funnel: 1,000 clicks, 80 add to cart, 40 start checkout, 12 purchases',
  },
  share: 'Click > cart > checkout > sale',
  tables: [
    {
      id: 'micro-vs-macro',
      title: 'What is the difference between micro and macro conversions?',
      intro: [
        [
          'Ask one question about any action: does it bring money by itself? If yes, it is macro. If it only leads there, it is micro.',
        ],
      ],
      head: ['What you compare', 'Micro conversion', 'Macro conversion'],
      rows: [
        ['What it is', 'A step on the way', 'The result you sell for'],
        ['Online store', 'Add to cart, start checkout', 'Paid order'],
        ['Services', 'Price list download, form started', 'Booked job, signed contract'],
        ['In Google Ads', 'Secondary: only observed', 'Primary: used for bidding'],
        ['Good for', 'Finding where people stop', 'Deciding where money goes'],
      ],
      outro: [
        [
          'The same action can be either. A newsletter signup is a small step for a shoe store and the main result for a paid newsletter. The setting behind it is always ',
          { label: 'primary or secondary', href: G.primary },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do micro conversions work in Google Ads?',
    paragraphs: [
      [
        'Google Ads has no setting named "micro conversion". It has ',
        { label: 'primary and secondary conversion actions', href: G.primary },
        '. Primary actions appear in the "Conversions" column and are used for bidding. Secondary actions appear only in "All conversions" and are for observation. There is one exception: a secondary action placed in a ',
        { label: 'custom goal', href: G.goals },
        ' is used for bidding too.',
      ],
      [
        'Moving between the two has a price. When you switch the campaign from an upper step such as "Add to cart" to "Purchase", or change which actions are primary, Smart Bidding needs ',
        { label: '1 to 2 conversion cycles', href: G.change },
        ' to adapt in most cases. Plan the change for a quiet week, not for the start of a sale.',
      ],
      [
        'Micro conversions are useful even when they never touch bidding. Compare the shares between steps by device, campaign or landing page. If 8 of 100 visitors add to cart on desktop and 7 on mobile, but checkout is started half as often on mobile, the ads are fine and the mobile cart is the problem. No bid change repairs that, and without the small steps you would only see "mobile converts worse".',
      ],
    ],
    bullets: [
      ['You write down the steps between a click and a sale: product view, add to cart, checkout, purchase.'],
      ['Each step you want to see becomes its own conversion action, from the Google tag or an imported GA4 key event.'],
      ['The final result stays primary, the steps before it are set to secondary.'],
      ['Reports show the steps in "All conversions", so you see where people drop out.'],
      ['Only if sales are too rare does one step become primary, until volume grows.'],
    ],
  },
  mistakes: [
    {
      title: 'Several steps primary at the same time',
      body: [
        'One customer adds to cart, starts checkout and buys. With all three as primary, one sale counts as three conversions. Cost per conversion drops to a third on paper, and bidding looks for people who start things.',
      ],
    },
    {
      title: 'Giving a step the value of a sale',
      body: [
        'If add to cart carries the full basket value, ROAS explodes without a cent of new revenue. Give a step the value of a sale multiplied by the share of people who finish it, or no value at all.',
      ],
    },
    {
      title: 'Choosing a step anyone can do by accident',
      body: [
        'Page views, 10 seconds on site and scrolls are easy to reach, and bots reach them too. Bidding will find the cheapest way to get them. A step should cost the visitor some effort, like a filled cart or a completed form page.',
      ],
    },
    {
      title: 'Forgetting to switch back',
      body: [
        'The temporary setup tends to become permanent. Put a date in the calendar and compare monthly how many of the steps turned into sales.',
      ],
    },
  ],
  steps: [
    {
      title: 'See what is primary today',
      body: [
        'Open Goals, then Summary, and read the list of primary actions. For each one ask whether you would pay an invoice for it. If not, it belongs in secondary.',
      ],
    },
    {
      title: 'Move steps to secondary',
      body: [
        'Find the goal that contains the action, click Edit goal, and in "Conversion action optimization" select "Secondary (observe only)" (',
        { label: 'Google steps', href: G.primary },
        '). Conversions imported from Analytics start as secondary by default.',
      ],
    },
    {
      title: 'Count your real conversions',
      body: [
        'Look at a period that ended at least ',
        { label: '30 days ago', href: G.delay },
        ', so late sales are included. If the campaign has 30 or more a month, you do not need a micro step for bidding.',
      ],
    },
    {
      title: 'If you need one, price it',
      body: [
        'Divide sales by the number of times the step happened, multiply by the cost you accept for a sale, and use the result as the target. Repeat the division every month, because the share changes with season and price.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check shows which of your actions are primary right now and flags small steps, such as page views or add to cart, that are used for bidding.',
  },
  faq: [
    {
      q: 'What is an example of a micro conversion?',
      a: 'Adding a product to the cart, starting checkout, signing up for a newsletter, downloading a price list or watching a product video. The purchase or the signed lead is the macro conversion.',
    },
    {
      q: 'Should micro conversions be primary or secondary in Google Ads?',
      a: 'Usually secondary, so they are visible in "All conversions" but do not steer bidding. Make one primary only while real conversions are too rare to learn from.',
    },
    {
      q: 'Is a newsletter signup a micro conversion?',
      a: 'For a store that lives from orders, yes. For a business whose product is the newsletter, the signup is the main conversion, so the answer depends on what you sell.',
    },
    {
      q: 'Do micro conversions improve Smart Bidding?',
      a: 'Only when real conversions are too rare to learn from. With enough sales, adding small steps as primary actions blurs the goal, and bidding starts to buy steps instead of sales.',
    },
  ],
  bottomLine:
    'Micro conversions show where people stop before they buy. Track them as secondary, bid on sales, and use one well-chosen step for bidding only while sales are too few, with a target calculated from how often that step ends in a purchase.',
  related: ['conversion-tracking', 'smart-bidding', 'target-cpa', 'demand-gen'],
  sources: [
    { label: 'Google Ads Help: About primary and secondary conversion actions', href: G.primary },
    { label: 'Google Ads Help: Changing conversion goals and actions used for Smart Bidding', href: G.change },
    { label: 'Google Ads Help: About conversion goals', href: G.goals },
    { label: 'Google Ads Help: About Demand Gen campaigns (lightweight conversion events)', href: G.dg },
    { label: 'Google Ads Help: About Smart Bidding (how to measure performance)', href: G.smart },
    { label: 'Google Ads Help: Find out how long it takes for your customers to convert', href: G.delay },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

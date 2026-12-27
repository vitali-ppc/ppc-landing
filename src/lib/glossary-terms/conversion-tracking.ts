import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/1722022',
  types: 'https://support.google.com/google-ads/answer/1722054',
  windows: 'https://support.google.com/google-ads/answer/3123169',
  count: 'https://support.google.com/google-ads/answer/3438531',
  primary: 'https://support.google.com/google-ads/answer/11461796',
  delay: 'https://support.google.com/google-ads/answer/6239119',
  enhanced: 'https://support.google.com/google-ads/answer/9888656',
};

const term: GlossaryTerm = {
  slug: 'conversion-tracking',
  term: 'Conversion tracking',
  inline: 'conversion tracking',
  heading: 'What is conversion tracking in Google Ads?',
  aliases: ['Conversion tracking', 'conversion tracking'],
  short: 'Measuring which ad clicks lead to a purchase, lead, call or app install, so you and Smart Bidding know what works',
  seoTitle: 'What Is Conversion Tracking in Google Ads?',
  description:
    'Conversion tracking shows which ad clicks lead to sales, leads or calls. How Google Ads counts them, the settings that change the number, and a setup check.',
  definition:
    'Conversion tracking in Google Ads records what people do after they interact with your ad, such as a purchase, a form, a phone call or an app install, and ties that action to the campaign, ad and keyword behind it. Google now also calls it conversion measurement. Smart Bidding relies on this data to set bids.',
  takeaways: [
    'A conversion is any action you decide is valuable. A Google tag, a phone number from Google, an app store or an upload from your CRM can report it.',
    'Three settings change the number you see: the counting method (one or every), the conversion window (30 days by default for clicks) and primary or secondary status.',
    'Smart Bidding bids on primary conversions (and on any action in a custom goal), so a wrong setup does not just spoil the report, it steers your budget.',
  ],
  simple:
    'Conversion tracking is the till receipt for your advertising. Without it you know how many people walked past the shop and how many came in. With it you know who bought, what they bought, and which sign outside brought them.',
  rule: {
    title: 'How does Google Ads count a conversion?',
    paragraphs: [
      [
        'The counting method comes first. With ',
        { label: '"Every"', href: G.count },
        ', each action after an ad click counts, which suits sales. With "One", only one conversion per ad click counts for that action, which suits leads: a person who sends the same form three times is still one lead.',
      ],
      [
        'The ',
        { label: 'conversion window', href: G.windows },
        ' comes second. It is the period after the ad interaction in which an action still counts. The defaults are 30 days after a click, 3 days after an engaged video view and 1 day after an ad was only seen. A click window can be set from 1 day up to 30, 60 or 90 days depending on the source, and Google recommends at least 7.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): one ad click on March 1 leads to 2 orders and 3 quote forms. Orders are counted as "Every", quotes as "One". Google Ads reports 2 + 1 = 3 conversions, not 5.',
      ],
      [
        'The same customer orders again on April 20. With a 30-day window that order is outside and never appears in Google Ads. With a 60-day window it counts, and the click is worth 4 conversions. Nothing changed in the shop, only in the settings, so check them before you compare two accounts or two agencies.',
      ],
    ],
  },
  diagram: {
    height: 430,
    alt: 'Google Ads conversion counting: 2 orders counted as Every plus 3 forms counted as One are reported as 3 conversions',
  },
  share: 'Ad click > action on your site > conversion',
  tables: [
    {
      id: 'sale-vs-lead-settings',
      title: 'Which settings fit a sale and which fit a lead?',
      intro: [
        [
          'The same three settings need different answers for a store and for a business that collects requests.',
        ],
      ],
      head: ['Setting', 'Online order', 'Quote form'],
      rows: [
        ['Count', 'Every', 'One'],
        ['Value', 'The real order total', 'Your estimate, for example $90'],
        ['Status', 'Primary', 'Primary'],
        ['Compare with', 'Orders in your shop', 'Leads in your CRM'],
      ],
      outro: [
        [
          'The $90 is a simple calculation: if 1 of 10 requests becomes a customer who leaves $900 of profit, one request is worth $900 / 10 = $90. Check the count on every form, because Google sets ',
          { label: '"Every" by default for website actions', href: G.count },
          ', and then one person who sends a form twice becomes two leads.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does conversion tracking work in Google Ads?',
    paragraphs: [
      [
        'For a website, you ',
        { label: 'add a Google tag or code snippet', href: G.about },
        ' to your pages. When someone clicks your ad, a temporary cookie is stored in the browser, and when that person completes the action you defined, the tag recognizes it and records a conversion.',
      ],
      [
        'Some conversions need no website tag. Calls from call assets are measured with a Google forwarding number, and app installs from Google Play are recorded automatically. Offline sales are imported later. Google lists ',
        { label: 'separate setups', href: G.types },
        ' for websites, apps, calls, offline sales and partner bookings, and you create one conversion action per type of action.',
      ],
      [
        'If you already use ',
        { label: 'Google Analytics 4', href: '/glossary/ga4' },
        ', you can import its key events. Google suggests the dedicated Google Ads tag if you do not use Analytics or if you want Ads-only features such as ',
        { label: 'enhanced conversions', href: G.enhanced },
        ', which send hashed first-party customer data to make conversion measurement more accurate.',
      ],
      [
        'Two columns cause most of the confusion in reports. "Conversions" holds only your primary actions and is what bidding uses. "All conversions" adds secondary actions and cross-device data. People who saw an ad, did not click and bought later are counted as ',
        { label: 'view-through conversions', href: G.about },
        ', and Google keeps them out of the main column so that bidding learns from real interactions. When two people quote different numbers for the same week, first ask which column they read.',
      ],
    ],
    bullets: [
      ['You create a conversion action, for example "Purchase", and set its value, counting method and window.'],
      ['The tag, a call number, the app or your upload reports the action to Google Ads.'],
      ['Google Ads matches it with an earlier ad interaction inside the conversion window.'],
      [
        'The ',
        { label: 'attribution model', href: '/glossary/attribution-modeling' },
        ' splits the credit between the ads the person clicked.',
      ],
      [
        'Primary actions land in the "Conversions" column and feed bidding. ',
        { label: 'Secondary actions', href: G.primary },
        ' appear only in "All conversions".',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Counting the same sale twice',
      body: [
        'A common setup has a Google Ads purchase tag and an imported GA4 purchase, both set as primary. Every order counts double, ROAS looks great and Smart Bidding pays too much. Keep one of them primary and set the other to secondary.',
      ],
    },
    {
      title: 'Making page views and clicks primary',
      body: [
        'If "contact page visited" is primary next to "order", bidding can hit its goal with visits that never buy. Small steps belong in secondary, see ',
        { label: 'micro conversions', href: '/glossary/micro-conversions' },
        '.',
      ],
    },
    {
      title: 'Panicking over yesterday',
      body: [
        'Conversions can be reported ',
        { label: 'up to 90 days after the click', href: G.delay },
        '. Spend is complete today, conversions are not, so the last days always look worse than they will in two weeks.',
      ],
    },
    {
      title: 'Reading "Inactive" as broken, or never reading it',
      body: [
        'An "Unverified" or "Inactive" status is ',
        { label: 'normal for a new tag', href: G.about },
        ' until the first conversion or test arrives. On an action that used to work, the same status is a reason to check the tag, because conversions may be going unrecorded. Our guide on ',
        { label: 'conversion tracking that stopped working', href: '/blog/google-ads-conversion-tracking-not-working' },
        ' covers the usual causes.',
      ],
    },
  ],
  steps: [
    {
      title: 'List what counts as success',
      body: [
        'Write down the one or two actions that bring money: an order, a signed contract, a booked visit. Those become primary. Everything else you want to watch becomes secondary.',
      ],
    },
    {
      title: 'Create the actions',
      body: [
        'In Goals, open Conversions, then Summary, and create a conversion action. Choose where the conversion happens, add the data source, and create one action per type. If you import from Analytics, you need Admin access in Google Ads, Edit access in the property and a linked account, and the event must be marked as a key event in Analytics (',
        { label: 'requirements', href: G.about },
        ').',
      ],
    },
    {
      title: 'Set value, count and window on purpose',
      body: [
        'Sales: value from the order, count "Every". Leads: count "One" and give a realistic value. Choose the window from the ',
        { label: 'days to conversion report', href: G.delay },
        ' instead of leaving 30 days by habit.',
      ],
    },
    {
      title: 'Place a test order and compare weekly',
      body: [
        'Check the tag with Google Tag Assistant, then place a real test order. Once a week compare conversions in Google Ads with orders in your shop. Our free ',
        { label: 'conversion tracking checklist', href: '/free/conversion-tracking-checklist' },
        ' has all 25 points.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    {
      q: 'What is the default conversion window in Google Ads?',
      a: '30 days after a click, 3 days after an engaged video view and 1 day after an impression without a click. You can change it for each conversion action.',
    },
    {
      q: 'Should I use the Google Ads tag or import from GA4?',
      a: 'Google calls Analytics the efficient choice if you already track events there, and the Google tag the better one for a signal made for Ads bidding. Do not make both primary for the same action.',
    },
    {
      q: 'Why does Google Ads show fewer conversions than my shop?',
      a: 'Google Ads counts only actions after an ad interaction inside the conversion window, and some arrive days later. A lost GCLID, a missing tag or missing consent lowers the number further.',
    },
    {
      q: 'What is the difference between Conversions and All conversions?',
      a: 'Conversions shows only primary actions and is used for bidding. All conversions also includes secondary actions and cross-device data, so it is usually the higher number.',
    },
  ],
  bottomLine:
    'Conversion tracking decides what Google Ads believes about your business. Track few actions, make only the ones that earn money primary, choose counting and window deliberately, and compare the total with your real orders every week.',
  related: ['gclid', 'micro-conversions', 'attribution-modeling', 'ga4', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: About conversion measurement', href: G.about },
    { label: 'Google Ads Help: Different ways to track conversions', href: G.types },
    { label: 'Google Ads Help: About conversion windows', href: G.windows },
    { label: 'Google Ads Help: About conversion counting options', href: G.count },
    { label: 'Google Ads Help: About primary and secondary conversion actions', href: G.primary },
    { label: 'Google Ads Help: Find out how long it takes for your customers to convert', href: G.delay },
    { label: 'Google Ads Help: About enhanced conversions', href: G.enhanced },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

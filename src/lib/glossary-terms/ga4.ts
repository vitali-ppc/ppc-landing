import type { GlossaryTerm } from '../glossary-types';

const GA_INTRO = 'https://support.google.com/analytics/answer/10089681?hl=en';
const GA_KEY_EVENT = 'https://support.google.com/analytics/answer/9355848?hl=en';
const GA_MARK_KEY = 'https://support.google.com/analytics/answer/13128484?hl=en';
const GA_COUNTING = 'https://support.google.com/analytics/answer/13366706?hl=en';
const GA_RETENTION = 'https://support.google.com/analytics/answer/7667196?hl=en';
const GA_LINK_ADS = 'https://support.google.com/analytics/answer/9379420?hl=en';
const ADS_GA_CONV = 'https://support.google.com/google-ads/answer/10632359?hl=en';
const ADS_PRIMARY = 'https://support.google.com/google-ads/answer/11461796';
const GA_NEW = 'https://support.google.com/analytics/answer/9164320?hl=en#12112026';

const term: GlossaryTerm = {
  slug: 'ga4',
  term: 'GA4',
  full: 'Google Analytics 4',
  aliases: ['Google Analytics 4', 'GA4'],
  short: 'The current, event-based Google Analytics, whose key events can become Google Ads conversions',
  seoTitle: 'What Is GA4? Key Events, Retention, Google Ads',
  description:
    'GA4 is the event-based Google Analytics. Key event limits, counting methods, data retention and how to link GA4 to Google Ads and import conversions.',
  definition:
    "GA4 (Google Analytics 4) is the current version of Google Analytics: an event-based property that collects website and app data, which Google's help pages now simply call a Google Analytics property. Linked to Google Ads, GA4 lets you turn its key events into Google Ads conversions for bidding.",
  takeaways: [
    'GA4 records every interaction as an event, and you mark the events that matter to the business as key events.',
    'A standard property can mark up to 30 key events and an Analytics 360 property up to 50, on top of defaults such as purchase.',
    'Event-level data on a standard property is kept for 2 or 14 months, which limits explorations, not standard reports.',
  ],
  simple:
    'GA4 works like a logbook that writes down every action a visitor takes on your site or app. Key events are the lines you highlight because they mean money, such as a sale or a lead. Google Ads can read those highlighted lines and bid for more of them.',
  googleChange: {
    date: '2026-12-11',
    note: [
      'Google Analytics added multi-source event deduplication: uploaded purchase events with matching transaction IDs are reconciled with tag or SDK events, so sales are not counted twice (',
      { label: "What's new in Google Analytics", href: GA_NEW },
      ').',
    ],
  },
  rule: {
    title: 'How does GA4 count key events and keep data?',
    paragraphs: [
      [
        'A ',
        { label: 'key event', href: GA_KEY_EVENT },
        ' is an event that measures an action particularly important to your business. According to ',
        { label: 'Mark events as key events', href: GA_MARK_KEY },
        ', you can mark up to 30 events as key events on a standard property and 50 on an Analytics 360 property. Google also marks purchase as a key event by default, and when you enable ads personalization with a linked Google Ads account, add_to_cart, add_to_wishlist, begin_checkout, session_start, view_item, view_item_list and view_search_results become key events too.',
      ],
      [
        'Each key event has a ',
        { label: 'counting method', href: GA_COUNTING },
        '. "Once per event" (Recommended) counts the key event every time it is triggered, and "Once per session" (Legacy) counts it once per session. Key events created from Universal Analytics goals default to once per session, all others to once per event, and a change applies to future data only.',
      ],
      [
        'Retention is the second rule. ',
        { label: "Google's Data retention page", href: GA_RETENTION },
        ' lets a standard property keep user-level data and key events data for 2 or 14 months, while other event data can go to 26, 38 or 50 months on Analytics 360 only. Age, gender and interest data always stay 2 months. The setting affects explorations and funnel reports, not standard aggregated reports, and Google Ads data inside Analytics is limited to a rolling 36-month window.',
      ],
    ],
    example: [
      [
        'Example with made-up numbers: a B2B site gets 400 sessions in a month with a form submission, and some visitors submit twice, for 520 submissions in total. With "Once per event" GA4 reports 520 key events, and with "Once per session" it reports 400. Neither is wrong, but a lead report that switches between the two shows a 30% jump with no real change.',
      ],
      [
        'Retention works by date range. With retention set to 14 months, an exploration covering the last 18 months shows event-level data only for the most recent 14, while the standard reports still show all 18.',
      ],
    ],
  },
  diagram: {
    height: 400,
    alt: 'GA4 counting methods: 520 form submissions in 400 sessions give 520 key events once per event or 400 once per session',
  },
  share: 'Event > key event > Google Ads conversion',
  tables: [
    {
      id: 'key-event-vs-conversion',
      title: 'What is the difference between a GA4 key event and a Google Ads conversion?',
      intro: [
        [
          'Both can describe the same purchase. They live in different tools and answer different questions.',
        ],
      ],
      head: ['What you compare', 'GA4 key event', 'Google Ads conversion'],
      rows: [
        ['Question it answers', 'What people do on my site', 'What my ads bring'],
        ['Traffic it covers', 'All sources', 'Your Google ads'],
        ['Used for bidding', 'Only after you import it', 'Yes, if it is primary'],
        ['View-through conversions', 'No', 'Yes, with the Google Ads tag'],
        ['Where you mark it', 'Admin > Data display > Events', 'Goals > Conversions > Summary'],
      ],
      outro: [
        [
          'An imported key event becomes a Google Ads conversion, but it still ',
          { label: 'cannot show view-through conversions', href: ADS_GA_CONV },
          '. Use one source as primary for each action, otherwise the same sale is counted twice.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does GA4 work with Google Ads?',
    paragraphs: [
      [
        'Linking is what connects the two. ',
        { label: 'Connect Google Ads to Google Analytics', href: GA_LINK_ADS },
        ' lets you link individual Google Ads accounts and manager accounts, with up to 400 links per property, where a link to a manager account counts as 1. You need the Editor role or above in Analytics and administrative access in Google Ads.',
      ],
      [
        'Imported conversions have their own rules, set out in ',
        { label: 'Create Google Ads conversions based on Google Analytics key events', href: ADS_GA_CONV },
        '. For web conversions you choose which channels get credit, Google Paid Channels or Paid and Organic Channels, and properties linking for the first time since June 2023 default to Google Paid Channels. View-through conversions are not available for conversions imported from Analytics, and cross-device conversions need Google signals turned on.',
      ],
    ],
    bullets: [
      [
        'The Google tag or SDK sends events from your site or app to a Google Analytics property, which collects website and app data in one place (',
        { label: 'Google Analytics Help', href: GA_INTRO },
        ').',
      ],
      [
        'You mark the events that matter as key events in Admin > Data display > Events (',
        { label: 'Mark events as key events', href: GA_MARK_KEY },
        ').',
      ],
      [
        'You link the property to Google Ads under Admin > Product links > Google Ads links, and Google Ads data appears in Analytics reports within 48 hours (',
        { label: 'Google Analytics Help', href: GA_LINK_ADS },
        ').',
      ],
      [
        'You create Google Ads conversions from chosen key events in Advertising > Conversion management, after turning on auto-tagging in Google Ads (',
        { label: 'Google Ads Help', href: ADS_GA_CONV },
        ').',
      ],
      [
        'Smart Bidding then optimizes toward those conversions. Google sets conversions based on Analytics key events to "secondary" when the account already has goals from an Analytics property, to prevent counting the same event twice for bidding.',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Counting one sale twice for bidding',
      body: [
        'A purchase tracked by the Google Ads tag and imported again from GA4 is the same sale. Google sets Analytics-based conversions to secondary when the account already has goals from an Analytics property, to prevent counting the same event twice for bidding. Promoting both to primary inflates the numbers ',
        { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
        ' learns from.',
      ],
    },
    {
      title: 'Leaving retention short and blaming explorations',
      body: [
        'An exploration over a longer range than your retention period simply has no event-level data for the extra time. Google says that if you increase the retention period, the change also applies to data already collected and not yet deleted.',
      ],
    },
    {
      title: 'Mixing counting methods after a migration',
      body: [
        'Key events created from Universal Analytics goals default to once per session, while new ones count once per event. Two lead events with different methods cannot be compared side by side.',
      ],
    },
    {
      title: 'Unlinking Google Ads without a plan',
      body: [
        'After an unlink, Google Ads stops importing key events from Analytics, Analytics audiences stop adding users, and new Google Ads dimensions show (not set) (',
        { label: 'Connect Google Ads to Google Analytics', href: GA_LINK_ADS },
        ').',
      ],
    },
    {
      title: 'Expecting Google Ads conversions in standard reports',
      body: [
        'Google Ads conversions do not appear in standard Google Analytics reports. Look for them in Google Ads or in the Advertising section of Analytics.',
      ],
    },
  ],
  steps: [
    {
      title: 'Set event data retention',
      body: [
        'In Admin, open Data Settings > Data Retention, choose the event data retention period, decide on "Reset user data on new activity" and click Save. You need the Editor role, and Analytics waits 24 hours before applying the change (',
        { label: 'Data retention', href: GA_RETENTION },
        ').',
      ],
    },
    {
      title: 'Audit your key events and counting methods',
      body: [
        'Go to Admin > Data display > Events and open the Key events tab. For each row, click More, then Change counting method, and pick the method that matches how you report leads or sales (',
        { label: 'Change the counting method', href: GA_COUNTING },
        ').',
      ],
    },
    {
      title: 'Link Google Ads and check auto-tagging',
      body: [
        'In Admin > Product links > Google Ads links, click Link, choose the Google Ads accounts, confirm, and review Enable Personalized Advertising (on by default) and Enable Auto-Tagging before you click Submit.',
      ],
    },
    {
      title: 'Create conversions from the right key events',
      body: [
        'In Advertising, under Tools, select Conversion management, click New conversion, choose the Google Ads account and the key events, then Save. If conversions stopped arriving after a change, our guide on ',
        { label: 'Google Ads conversion tracking not working', href: '/blog/google-ads-conversion-tracking-not-working' },
        ' covers the usual causes.',
      ],
    },
    {
      title: 'Check which channels get credit',
      body: [
        'Open Advertising > Conversion management > Conversion Attribution Settings and confirm Google Paid Channels or Paid and Organic Channels. A change applies to conversions from then on. For how models split credit, see our ',
        { label: 'Google Ads attribution models guide', href: '/blog/google-ads-attribution-models-guide' },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'Is GA4 the same as Google Analytics?',
      a: "Yes. Standard Universal Analytics properties stopped processing data on July 1, 2023, and Google's help pages now call GA4 simply a Google Analytics property.",
    },
    {
      q: 'How many key events can I have in GA4?',
      a: 'Up to 30 on a standard property and 50 on an Analytics 360 property, plus defaults such as purchase that Google marks automatically.',
    },
    {
      q: 'How long does GA4 keep data?',
      a: 'A standard property keeps event-level data for 2 or 14 months; Analytics 360 can keep other event data up to 50 months, and standard aggregated reports are not affected.',
    },
  ],
  bottomLine:
    'GA4 is where the actions behind your ad spend get counted, and Google Ads bids on whatever key events you send it. Set retention to the longest period your property allows, keep one counting method per type of key event, and import each sale into Google Ads only once.',
  related: ['smart-bidding', 'target-cpa', 'roas', 'conversion-tracking', 'gclid'],
  sources: [
    { label: 'Google Ads Help: About primary and secondary conversion actions', href: ADS_PRIMARY },
    { label: 'Google Analytics Help: Introducing the next generation of Google Analytics', href: GA_INTRO },
    { label: 'Google Analytics Help: Key event', href: GA_KEY_EVENT },
    { label: 'Google Analytics Help: Mark events as key events', href: GA_MARK_KEY },
    { label: 'Google Analytics Help: Change the counting method of key events', href: GA_COUNTING },
    { label: 'Google Analytics Help: Data retention', href: GA_RETENTION },
    { label: 'Google Analytics Help: Connect Google Ads to Google Analytics', href: GA_LINK_ADS },
    { label: 'Google Ads Help: Create Google Ads conversions based on Google Analytics key events', href: ADS_GA_CONV },
    { label: "Google Analytics Help: What's new in Google Analytics, December 11, 2026", href: GA_NEW },
  ],
  updated: '2026-12-25',
};

export default term;

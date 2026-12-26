import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Analytics Help, pages read in full on 2026-12-26.
const G = {
  mark: 'https://support.google.com/analytics/answer/13128484',
  vs: 'https://support.google.com/analytics/answer/13965727',
  ads: 'https://support.google.com/google-ads/answer/10632359',
};

const term: GlossaryTerm = {
  slug: 'key-events',
  term: 'Key events',
  heading: 'What are key events in GA4?',
  aliases: ['key events', 'Key events', 'key event', 'GA4 key events'],
  short: 'GA4 events you mark as important, like a purchase or a sign-up: the old "conversions" of Google Analytics',
  seoTitle: 'What Are Key Events in GA4? Key Events vs Conversions',
  description:
    'Key events are the GA4 events you mark as important. See how they differ from conversions, which ones GA4 marks itself, and which belong in Google Ads.',
  definition:
    'Key events are the events in Google Analytics 4 that you mark as important for your business, such as purchase or generate_lead. They used to be called conversions in GA4. Now a conversion is only what you use to measure and bid on ads, and it is created from a key event.',
  takeaways: [
    'Event, then key event, then conversion. Every conversion starts as a key event, not every key event should become one.',
    'GA4 marks some events as key events by itself, and more of them when Ads personalization is on.',
    'Marking an event changes reports only from that day. Old data stays as it was.',
  ],
  simple:
    'Your website writes down everything visitors do, like a diary. Key events are the lines you underline because they matter. A conversion is an underlined line you also send to Google Ads, so it can find more people who do the same.',
  rule: {
    title: 'Which events become key events?',
    paragraphs: [
      [
        'Any event can be a key event. You click the star next to it in Admin, Events. A standard property can mark ',
        { label: 'up to 30 key events, Analytics 360 up to 50', href: G.mark },
        '.',
      ],
      [
        'Some come marked already. GA4 marks purchase, and in apps first_open and some subscription events. And ',
        { label: 'when Ads personalization is on with a linked Google Ads account', href: G.mark },
        ', it also marks add_to_cart, add_to_wishlist, begin_checkout, session_start, view_item, view_item_list and view_search_results.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop has 50 purchases in a week, 400 add_to_cart and 3,000 view_item. With Ads personalization on, all three are key events, so the "Key events" column shows 3,450.',
      ],
      [
        'That is 69 times the number of orders. Nothing is broken, but the number means little. Look at the purchase row, and make only purchase a Google Ads conversion for bidding.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Key events example: 50 purchases, 400 add to carts and 3,000 product views give 3,450 key events, 69 times the orders. Only purchase should be the Google Ads conversion',
  },
  share: 'Event > key event > conversion',
  tables: [
    {
      id: 'key-event-vs-conversion',
      title: 'Key events vs conversions',
      intro: [['Since the rename the two words mean different things in GA4.']],
      head: ['Point', 'Key event', 'Conversion'],
      rows: [
        ['Lives in', 'GA4', 'GA4 and Google Ads'],
        ['Made for', 'Behavior and traffic', 'Ad results and bidding'],
        ['How you make it', 'Star on an event', 'From a key event'],
        ['Needs Google Ads', 'No', 'A linked account'],
      ],
      outro: [
        [
          'Google Ads conversions ',
          { label: 'do not appear in standard GA4 reports', href: G.vs },
          '. You find them in the Advertising section.',
        ],
      ],
    },
    {
      id: 'default-key-events',
      title: 'Which events does GA4 mark by itself?',
      intro: [['These count as key events without you clicking the star.']],
      head: ['Event', 'When', 'Use for bidding?'],
      rows: [
        ['purchase', 'Always, web and app', 'Yes, usually'],
        ['first_open', 'Always, app only', 'For app installs'],
        ['add_to_cart, begin_checkout', 'With Ads personalization', 'Rarely, not as primary'],
        ['view_item, session_start', 'With Ads personalization', 'No'],
      ],
      outro: [['If you do not want them as key events, remove the star. Past data keeps the old marking.']],
    },
  ],
  how: {
    title: 'How do key events reach Google Ads?',
    paragraphs: [
      [
        'Google describes it as a chain: ',
        { label: 'Event, Key Event, Conversion', href: G.vs },
        '. You mark the event as a key event in GA4. Then, if you want to bid on it, you ',
        { label: 'create a Google Ads conversion from it', href: G.ads },
        '. For each key event you can make one web and one app conversion in each linked Google Ads account.',
      ],
      [
        'The numbers will not match exactly. Key events are counted for behavior reports. Conversions are ',
        { label: 'event-scoped and can use data-driven attribution', href: G.vs },
        ', so they give credit to ad clicks, not to the start of the session. Different attribution settings and counting methods add more differences.',
      ],
      [
        'After you mark an event, give it ',
        { label: 'up to 24 hours to show in standard reports', href: G.mark },
        '. The Realtime report shows it within minutes.',
      ],
    ],
    bullets: [
      ['Your site sends an event, like generate_lead.'],
      ['You click the star: it becomes a key event.'],
      ['GA4 reports show how many users did it and from which channels.'],
      ['If it matters for ads, you create a Google Ads conversion from it.'],
      ['Google Ads counts it and can bid on it.'],
    ],
  },
  mistakes: [
    { title: 'Reading the total "Key events" number', body: ['With default events turned on, the total mixes product views and orders. Read the row of the event you care about.'] },
    { title: 'Bidding on a soft event', body: ['A scroll or a product view is easy to get. If it is a primary conversion, bidding brings people who scroll, not people who buy.'] },
    { title: 'Expecting GA4 and Google Ads to match', body: ['Different attribution and counting give different numbers. Use Google Ads for ad results, GA4 for behavior.'] },
    { title: 'Marking the same action twice', body: ['If a form sends both form_submit and generate_lead, and both are key events, one lead counts twice.'] },
  ],
  steps: [
    { title: 'Open the list', body: ['In Admin, Data display, Events, look at every event with a star. Remove the ones that are not important.'] },
    { title: 'Choose your real actions', body: ['Usually purchase for a shop, generate_lead for a lead site. These are the key events that matter.'] },
    { title: 'Send only those to Google Ads', body: ['Create Google Ads conversions only from the actions you want more of.'] },
    {
      title: 'Check what Google Ads counts',
      body: ['In Google Ads, Goals, make sure only real actions are primary. Read more in ', { label: 'micro-conversions', href: '/glossary/micro-conversions' }, '.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check looks at Google Ads, not at GA4. It shows which actions Google Ads counts as primary conversions, where an imported key event like add_to_cart can end up.',
  },
  faq: [
    { q: 'Are key events the same as conversions?', a: 'No. Key events are important events in GA4 reports. Conversions are created from key events to measure and bid on ads.' },
    { q: 'How many key events can I have?', a: 'Up to 30 in a standard GA4 property and up to 50 in Analytics 360, plus the events GA4 marks by itself.' },
    { q: 'Why do I see add_to_cart as a key event?', a: 'GA4 marks it, with view_item and others, when Ads personalization is on with a linked Google Ads account.' },
    { q: 'Does marking a key event change past data?', a: 'No. It counts from the day you mark it and takes up to 24 hours to show in standard reports.' },
  ],
  bottomLine:
    'Key events are what GA4 should pay attention to, conversions are what Google Ads should chase. Keep the key event list short, read single rows instead of the total, and send only your real business actions to Google Ads.',
  related: ['ga4', 'conversion-tracking', 'micro-conversions', 'attribution-modeling'],
  sources: [
    { label: 'Analytics Help: Mark events as key events', href: G.mark },
    { label: 'Analytics Help: Conversions vs. key events in Google Analytics', href: G.vs },
    { label: 'Google Ads Help: Create Google Ads conversions based on Google Analytics key events', href: G.ads },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

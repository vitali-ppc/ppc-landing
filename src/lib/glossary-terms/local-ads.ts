import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Search Ads 360 Help, pages read in full on 2026-12-26.
const G = {
  lsa: 'https://support.google.com/google-ads/answer/17213585',
  lco: 'https://support.google.com/google-ads/answer/17198659',
  upgrade: 'https://support.google.com/sa360/answer/12469255',
};

const term: GlossaryTerm = {
  slug: 'local-ads',
  term: 'Local ads',
  heading: 'What are local ads in Google Ads?',
  aliases: ['local ads', 'Local ads', 'local advertising', 'Local Services Ads', 'local campaigns'],
  short: 'Google ads that bring people to a store or a local service: Performance Max for store goals or pay-per-lead',
  seoTitle: 'What Are Local Ads in Google Ads? Types in 2026',
  description:
    'Local ads bring nearby customers to your store or phone. See what replaced Local campaigns and Local Services Ads, and how each type charges you.',
  definition:
    'Local ads are Google ads that aim at people near your business: store visits, calls, directions or service requests. In Google Ads they now run as Performance Max for store goals, or as Performance Max with pay-per-lead goals, which is replacing Local Services Ads in 2026 and 2027.',
  takeaways: [
    'The old Local campaign type is gone. It was upgraded to Performance Max in 2022.',
    'Local Services Ads are moving into Google Ads as Performance Max with pay-per-lead goals. You still pay per lead, not per click.',
    'Pay-per-lead ads show only on Google Search and Maps. Store-goal campaigns can show on all Google channels.',
  ],
  simple:
    'A local ad is a sign at the crossroads that points to your door. It does not try to sell to the whole country. It tries to reach the person who needs a plumber or a pizza near you, today.',
  rule: {
    title: 'How do local ads charge you?',
    paragraphs: [
      [
        'It depends on the type. Pay-per-lead campaigns charge ',
        { label: 'only for valid leads such as calls, messages and bookings', href: G.lsa },
        '. Standard Performance Max, also with store goals, charges for clicks, whether or not the person contacts you.',
      ],
      [
        'When a Local Services Ads account moves to Google Ads, its budget changes from weekly to daily. Google ',
        { label: 'divides the old weekly budget by 7', href: G.lsa },
        ' and promises that monthly spend will not go over the daily budget x 30.4, the average number of days in a month.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a plumber spends $350 a week on Local Services Ads. After the move the daily budget is $350 / 7 = $50. In a month spend can go up to $50 x 30.4 = $1,520.',
      ],
      [
        'Some days cost more than $50, some less, but not the month. At $38 per lead, $1,520 buys 40 leads. Check that $1,520 a month is what you planned before your move date.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Local Services Ads move example: a $350 weekly budget becomes $50 a day, the monthly maximum is $50 x 30.4 = $1,520, which buys 40 leads at $38',
  },
  share: 'Local ads: ads that bring nearby customers to you',
  tables: [
    {
      id: 'local-ad-types',
      title: 'Local ads in Google: which type is which?',
      intro: [['All three are now Performance Max. The difference is what you pay for and where the ads show.']],
      head: ['Type', 'You pay for', 'Shows on'],
      rows: [
        ['Pay-per-lead (was LSA)', 'Valid leads', 'Search and Maps'],
        ['PMax for store goals', 'Clicks', 'All Google channels'],
        ['Store goals + local optimization', 'Clicks', 'Maps, Waze, local Search'],
      ],
      outro: [
        [
          'Local customer optimization is a switch inside store-goal campaigns. It ',
          { label: 'does not work with online goals or Merchant Center products', href: G.lco },
          '.',
        ],
      ],
    },
    {
      id: 'lsa-move',
      title: 'When do Local Services Ads move to Google Ads?',
      intro: [['Google moves accounts in phases. Your account admin gets an email 14 days before.']],
      head: ['When', 'Who', 'Where'],
      rows: [
        ['August 2026', 'Home services with a storefront', 'United States'],
        ['Late 2026', 'Service-area businesses, custom setups', 'United States'],
        ['2027', 'All other accounts', 'Outside the US too'],
      ],
      outro: [['Old reports do not move with the account. Download them before your date.']],
    },
  ],
  how: {
    title: 'How do local ads work in Google Ads now?',
    paragraphs: [
      [
        'Local campaigns were ',
        { label: 'upgraded to Performance Max', href: G.upgrade },
        ' in 2022, automatically by the end of September. Today you choose "Local store visits and promotions" and Performance Max, then goals like store visits, calls or directions. Store-goal campaigns ',
        { label: 'need creative assets', href: G.upgrade },
        ': headlines, descriptions, calls to action and a final URL.',
      ],
      [
        'Pay-per-lead campaigns are ',
        { label: 'keywordless', href: G.lsa },
        ': targeting comes from your service types and areas. Name, address and hours come from your Google Business Profile and sync one way into Google Ads. Manual bidding and different Target CPA per service type are gone. For different targets you need separate campaigns.',
      ],
      [
        'For now you ',
        { label: 'cannot create a new pay-per-lead campaign inside Google Ads', href: G.lsa },
        '. New ones still start on the Local Services page.',
      ],
    ],
    bullets: [
      ['You choose a local goal: visits, calls, directions or leads.'],
      ['Google takes your locations from your Business Profile.'],
      ['Your ads show to people near you or searching your area.'],
      ['You pay per click, or per valid lead with pay-per-lead goals.'],
      ['With pay-per-lead goals, leads appear in Goals, on the Leads page.'],
    ],
  },
  mistakes: [
    { title: 'Judging store goals too early', body: ['Google says to wait 3 to 4 weeks before judging campaigns with store goals, against 1 to 2 weeks for online sales. Store visits come in late.'] },
    { title: 'Losing old LSA reports', body: ['Past impressions, clicks and spend do not move to Google Ads. Only lead history does. Save the reports before the move.'] },
    { title: 'One target for all services', body: ['After the move one campaign has one Target CPA. If a drain repair and a new boiler had different targets, split them into campaigns.'] },
    { title: 'Merchant Center products in a store-goal campaign', body: ['With products linked, local customer optimization does not work, even with the switch on.'] },
  ],
  steps: [
    { title: 'Pick the goal you can measure', body: ['Calls and leads are easy to count. Store visits need enough traffic for Google to measure them.'] },
    { title: 'Fix your Business Profile first', body: ['Address, hours and phone come from there. A wrong phone number means lost leads.'] },
    { title: 'Check the money after a move', body: ['Daily budget x 30.4 is your new monthly maximum. Compare it with your plan.'] },
    {
      title: 'Count real customers',
      body: ['Leads are not sales. Mark which leads became jobs and compare ', { label: 'cost per lead', href: '/glossary/target-cpa' }, ' with what a job earns.'],
    },
  ],
  faq: [
    { q: 'Are Local campaigns still available in Google Ads?', a: 'No. They were upgraded to Performance Max in 2022. Use Performance Max with store goals.' },
    { q: 'What happens to Local Services Ads?', a: 'They move into Google Ads as Performance Max with pay-per-lead goals, from August 2026 in the US and in 2027 elsewhere. You still pay per lead.' },
    { q: 'How is my LSA budget changed?', a: 'Your weekly budget is divided by 7. Monthly spend stays at or below the daily budget x 30.4.' },
    { q: 'Where do pay-per-lead ads show?', a: 'Only on Google Search and Google Maps, in the same places as Local Services Ads.' },
  ],
  bottomLine:
    'Local ads in Google are all Performance Max now. Know if you pay per click or per lead, fix your Business Profile, and if you run Local Services Ads, save your reports and check your new monthly maximum before the move.',
  related: ['performance-max', 'target-cpa', 'conversion-tracking', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: Local Services Ads transition to Performance Max with pay-per-lead goals', href: G.lsa },
    { label: 'Google Ads Help: About Local customer optimization in Performance Max for store goals', href: G.lco },
    { label: 'Search Ads 360 Help: Upgrade of Local campaigns to Performance Max', href: G.upgrade },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

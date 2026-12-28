import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  calls: 'https://support.google.com/google-ads/answer/6100664',
  gfn: 'https://support.google.com/google-ads/answer/2382961',
};

const term: GlossaryTerm = {
  slug: 'call-tracking',
  term: 'Call tracking',
  heading: 'What is call tracking in Google Ads?',
  aliases: ['call tracking', 'phone call conversion tracking', 'call conversions', 'Google forwarding number', 'call reporting'],
  short: 'Counting phone calls from your ads and website as conversions, using Google forwarding numbers and a minimum call length',
  seoTitle: 'What Is Call Tracking in Google Ads? Forwarding Numbers Explained',
  description:
    'Call tracking in Google Ads counts phone calls from ads and your website as conversions. See the call conversion types, how forwarding numbers work and common mistakes.',
  definition:
    'Call tracking in Google Ads measures phone calls that come from your ads and counts them as conversions. Calls from ads and calls to your website number go through a Google forwarding number, which routes the call to your business and records its time, duration, campaign and ad group. You set a minimum call length for a conversion.',
  takeaways: [
    'A call counts if it lasts at least your minimum length.',
    'Google forwarding numbers route and record the calls.',
    'Clicks on a mobile number count clicks, not calls.',
  ],
  simple:
    'Call tracking is giving each ad its own phone line, so you know which ad made the phone ring and for how long.',
  rule: {
    title: 'When does a call become a conversion?',
    paragraphs: [
      [
        'For calls from ads and calls to your website number, ',
        { label: 'you set a minimum call length, and every call that lasts at least that long is counted as a conversion', href: G.calls },
        '. Call reporting must be on in account settings.',
      ],
    ],
    example: [
      ['Made-up numbers: minimum call length 60 seconds. Ads bring 40 calls; 25 last 60 seconds or more. Conversions = 25.'],
      ['The 15 shorter calls still show in call reporting, but not as conversions.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 40 calls from ads with a 60-second minimum give 25 conversions; 15 short calls are reported but not counted',
  },
  share: 'Call tracking: calls from ads as conversions',
  tables: [
    {
      id: 'call-conversion-types',
      title: 'Types of call conversions',
      intro: [['From Google\'s phone call conversion article.']],
      head: ['Type', 'What is tracked'],
      rows: [
        ['Calls from ads', 'Calls from call-only ads, call and location assets'],
        ['Calls to a number on your website', 'Calls to a forwarding number shown after an ad click'],
        ['Clicks on a number on your mobile site', 'Only the click, not the call'],
        ['Imported call conversions', 'Calls you track elsewhere, such as calls that led to a sale'],
      ],
    },
    {
      id: 'forwarding-number-steps',
      title: 'How a Google forwarding number works',
      intro: [['Four steps Google describes.']],
      head: ['Step', 'What happens'],
      rows: [
        ['Display', 'Your ad or site shows the forwarding number'],
        ['Tracking', 'Google records time, duration, campaign, ad group'],
        ['Routing', 'The call goes to your real business number'],
        ['Reporting', 'You see the calls in Google Ads'],
      ],
    },
  ],
  how: {
    title: 'What to know about forwarding numbers',
    paragraphs: [
      [
        'Forwarding numbers try to share your area code; if a local number is not available, a toll-free one is used. They ',
        { label: 'are property of Google and can change or be reassigned', href: G.gfn },
        ', so do not print them anywhere else.',
      ],
      [
        'Tracking calls to your website number needs the Google tag and a website call event snippet. Forwarding numbers ',
        { label: 'are available only in listed countries', href: G.calls },
        '.',
      ],
    ],
    bullets: [
      ['Turn on call reporting.'],
      ['Set a minimum call length that means a real lead.'],
      ['Import calls that became sales.'],
      ['Check your country is supported.'],
    ],
  },
  mistakes: [
    { title: 'Minimum length too short', body: ['Wrong numbers and hang-ups count as leads.'] },
    { title: 'Reusing the forwarding number', body: ['Google can change it.'] },
    { title: 'Counting mobile clicks as calls', body: ['A click on a number is not a completed call.'] },
  ],
  steps: [
    { title: 'Set up conversions', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Import sales', body: ['See ', { label: 'offline conversion imports', href: '/glossary/offline-conversion-imports' }, '.'] },
    { title: 'Add call assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'How does Google Ads track phone calls?', a: 'Through Google forwarding numbers that route calls to your business and record their length, campaign and ad group.' },
    { q: 'What is a good minimum call length?', a: 'Google leaves it to you. Pick the length that usually means a real enquiry for your business.' },
    { q: 'Can I see calls that did not become conversions?', a: 'Yes. Call reporting shows calls, and only those over the minimum length count as conversions.' },
  ],
  bottomLine:
    'Call tracking turns phone calls from ads into conversions. Turn on call reporting, set a sensible minimum call length and import calls that became sales.',
  related: ['conversion-tracking', 'offline-conversion-imports', 'ad-assets', 'local-ads', 'google-tag'],
  sources: [
    { label: 'Google Ads Help: About phone call conversion tracking', href: G.calls },
    { label: 'Google Ads Help: Google forwarding number', href: G.gfn },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

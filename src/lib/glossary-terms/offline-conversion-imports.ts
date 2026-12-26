import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  about: 'https://support.google.com/google-ads/answer/2998031',
  faq: 'https://support.google.com/google-ads/answer/10029210',
};

const term: GlossaryTerm = {
  slug: 'offline-conversion-imports',
  term: 'Offline conversion imports',
  heading: 'What are offline conversion imports in Google Ads?',
  aliases: ['offline conversion imports', 'offline conversion import', 'offline conversions', 'OCI', 'import conversions'],
  short: 'Sending sales that happen offline, by phone or in a CRM, back to Google Ads and linking them to the ad click',
  seoTitle: 'What Are Offline Conversion Imports in Google Ads?',
  description:
    'Offline conversion imports send sales closed by phone or in your CRM back to Google Ads. See the GCLID method, the 90-day limit and Data Manager.',
  definition:
    'Offline conversion imports send conversions that happen outside your website, such as a signed contract or a phone sale, back to Google Ads and link them to the ad click. The classic method stores the click ID (GCLID) with the lead and uploads it later. Google now recommends the upgraded version, enhanced conversions for leads, set up through Data Manager.',
  takeaways: [
    'You can upload a conversion up to 90 days after the click with GCLID, 63 days with customer data.',
    'Since June 15, 2026 uploads go through the Data Manager API, not the Google Ads API.',
    'Upload at least daily so Smart Bidding can react.',
  ],
  simple:
    'Someone clicks your ad, fills a form, and signs the deal a month later by phone. Offline conversion import tells Google "that click turned into a customer", so it can find more like them.',
  rule: {
    title: 'How does the GCLID method work?',
    paragraphs: [
      [
        'Google gives every ad click a ',
        { label: 'unique Google Click ID (GCLID)', href: G.about },
        '. You save it with the lead\'s details, and when the lead converts offline you send the GCLID back with the conversion type and time.',
      ],
      [
        'Google keeps the GCLID ',
        { label: 'for 90 days only', href: G.faq },
        '. A conversion after that cannot be imported, so upload an earlier stage, such as a qualified lead, within 90 days.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a B2B lead clicks an ad on March 1 and fills a form. Sales qualifies the lead on March 10 and closes it on May 20.',
      ],
      [
        'Both stages are within 90 days of the click, so both can be imported as separate actions: qualified lead and converted lead.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Offline conversion import example: click on March 1 with GCLID saved; lead qualified March 10 and closed May 20, both within 90 days, both uploaded to Google Ads',
  },
  share: 'Offline conversion imports: CRM sales back to ads',
  tables: [
    {
      id: 'oci-limits',
      title: 'Offline import limits',
      intro: [['From Google\'s offline conversion FAQ.']],
      head: ['Rule', 'Limit', 'Note'],
      rows: [
        ['Upload with GCLID', 'Up to 90 days after click', 'GCLID kept 90 days'],
        ['Upload with customer data', 'Up to 63 days', 'Enhanced conversions'],
        ['Upload frequency', 'At least daily', 'For Smart Bidding'],
        ['Duplicates', 'Same GCLID, name, time', 'Counted once'],
      ],
      outro: [
        [
          'To check imports, Google suggests the ',
          { label: '"All conv. (by conv. time)" column, segmented by conversion action', href: G.faq },
          '.',
        ],
      ],
    },
    {
      id: 'oci-vs-ecl',
      title: 'Classic import vs enhanced conversions for leads',
      intro: [['Google now recommends the second.']],
      head: ['Point', 'Classic import', 'Enhanced for leads'],
      rows: [
        ['Match key', 'GCLID', 'GCLID plus hashed customer data'],
        ['Setup', 'Files or API', 'Data Manager, Google tag'],
        ['Extra', 'Basic', 'Cross-device, engaged-view'],
      ],
      outro: [
        [
          'Google reports a ',
          { label: 'median 10% more conversions', href: G.about },
          ' for advertisers adding first-party data to GCLID imports.',
        ],
      ],
    },
  ],
  how: {
    title: 'What changed in 2026',
    paragraphs: [
      [
        'Since ',
        { label: 'June 15, 2026, offline imports and enhanced conversions for leads uploads go through the Data Manager API', href: G.about },
        ' and are blocked in the Google Ads API, except for allowlisted legacy access.',
      ],
      [
        'Since April 2026, enhanced conversions for web and for leads are one setting. Google accepts customer data from tags, Data Manager and API connections at the same time.',
      ],
      [
        'You do not need a CRM: Google says any system that captures leads works, even a Google spreadsheet. Pair it with ',
        { label: 'enhanced conversions', href: '/glossary/enhanced-conversions' },
        '.',
      ],
    ],
    bullets: [
      ['Save the GCLID with every lead.'],
      ['Create import conversion actions: qualified and converted lead.'],
      ['Connect your CRM or sheet in Data Manager.'],
      ['Upload at least daily, with values.'],
      ['Check "All conv. (by conv. time)" against your upload.'],
    ],
  },
  mistakes: [
    { title: 'Not saving the GCLID', body: ['Without it, the classic method cannot link the sale.'] },
    { title: 'Uploading after 90 days', body: ['The click is too old to import.'] },
    { title: 'Weekly batches', body: ['Smart Bidding reacts best to daily uploads.'] },
    { title: 'Still on the old API', body: ['Uploads moved to the Data Manager API in June 2026.'] },
  ],
  steps: [
    {
      title: 'Capture the click ID',
      body: ['See ', { label: 'GCLID', href: '/glossary/gclid' }, '.'],
    },
    { title: 'Import funnel stages', body: ['Qualified lead and closed deal as separate actions.'] },
    {
      title: 'Bid on real value',
      body: ['See ', { label: 'value-based bidding', href: '/glossary/value-based-bidding' }, '.'],
    },
    { title: 'Move to Data Manager', body: ['Google\'s current path.'] },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows which conversion actions you track, including import actions, and how they are counted.',
  },
  faq: [
    { q: 'What are offline conversion imports?', a: 'Sending conversions that happen offline, such as phone or CRM sales, back to Google Ads and linking them to the ad click.' },
    { q: 'How long after a click can I import a conversion?', a: 'Up to 90 days with GCLID, and up to 63 days with customer data for enhanced conversions.' },
    { q: 'Do I need a CRM?', a: 'No. Google says any system that captures lead information works, even a Google spreadsheet.' },
    { q: 'What changed in June 2026?', a: 'Offline import uploads moved to the Data Manager API and are blocked in the Google Ads API.' },
  ],
  bottomLine:
    'Offline conversion imports show Google which clicks became real customers. Save the GCLID, upload daily within 90 days, and move to Data Manager with customer data.',
  related: ['gclid', 'enhanced-conversions', 'conversion-tracking', 'value-based-bidding', 'first-party-data'],
  sources: [
    { label: 'Google Ads Help: About offline conversion imports', href: G.about },
    { label: 'Google Ads Help: Offline conversion imports FAQs', href: G.faq },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

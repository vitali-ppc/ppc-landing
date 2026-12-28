import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/6341403',
  assets: 'https://support.google.com/google-ads/answer/2453991',
};

const term: GlossaryTerm = {
  slug: 'call-ads',
  term: 'Call ads',
  heading: 'What are call ads in Google Ads?',
  aliases: ['call ads', 'call-only ads', 'call only ads', 'Google Ads call ads', 'call-only campaigns'],
  short: 'Search ads built to make people phone your business, shown only on devices that can make calls; being retired in favour of call assets',
  seoTitle: 'Call Ads in Google Ads: How They Work and Their End Date',
  description:
    'Call ads make people phone you straight from a Search ad. See how they work, what fields they have, and the 2026 and 2027 dates when Google retires them for call assets.',
  definition:
    'Call ads, often called call-only ads, are Google Search ads designed to make people call your business. They appear only on devices that can make phone calls, and tapping the call button opens the phone dialer with your number. Google removed the option to create new call ads in February 2026, and existing call ads stop receiving impressions in February 2027.',
  takeaways: [
    'Built for phone calls, mobile only.',
    'No new call ads since February 2026.',
    'Existing ones stop showing in February 2027.',
  ],
  simple:
    'A call ad is an ad whose main button is "Call": one tap and the phone starts dialling your business.',
  rule: {
    title: 'What happens to call ads?',
    paragraphs: [
      [
        'Google is retiring them in two steps. In February 2027, ',
        { label: 'existing call ads will stop receiving impressions', href: G.about },
        '. Google recommends moving phone numbers to call assets in responsive search ads.',
      ],
    ],
    example: [
      ['February 2026: all options to create new call ads were removed.'],
      ['February 2027: existing call ads stop showing.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Call ads timeline: no new call ads from February 2026, existing call ads stop showing in February 2027, move to call assets in responsive search ads',
  },
  share: 'Call ads: retired, move to call assets',
  tables: [
    {
      id: 'call-ad-fields',
      title: 'What a call ad contains',
      intro: [["From Google's About call ads."]],
      head: ['Field', 'Note'],
      rows: [
        ['Two headlines', 'Optional, 30 characters each'],
        ['Business name and phone number', 'Required'],
        ['Two description lines', 'Required'],
        ['Final URL', 'Optional; adds a link to your site'],
        ['Verification URL', 'Page with your number; not shown in the ad'],
      ],
    },
    {
      id: 'call-ad-steps',
      title: 'How a call ad works',
      intro: [["Google's four steps."]],
      head: ['Step', 'What happens'],
      rows: [
        ['1', 'The ad wins an auction and shows on Search'],
        ['2', 'Someone taps the Call button'],
        ['3', 'Their phone dialer opens with the number'],
        ['4', 'They tap call to place it'],
      ],
    },
  ],
  how: {
    title: 'How to move off call ads',
    paragraphs: [
      [
        'Add your phone number to responsive search ads as a call asset. Call asset clicks ',
        { label: 'cost the same as headline clicks', href: G.assets },
        ', and people can choose between calling and visiting your site.',
      ],
      ['If a call ad has no final URL, there is no tappable headline: the only action is the call.'],
    ],
    bullets: [
      ['Create call assets in your Search campaigns.'],
      ['Keep the same phone number.'],
      ['Move before February 2027.'],
    ],
  },
  mistakes: [
    { title: 'Waiting for the cutoff', body: ['From February 2027 call ads get no impressions.'] },
    { title: 'No final URL', body: ['Without it, nobody can reach your site from the ad.'] },
    { title: 'Number not on the site', body: ['The verification URL must show your phone number.'] },
  ],
  steps: [
    { title: 'The replacement', body: ['See ', { label: 'call assets', href: '/glossary/call-assets' }, '.'] },
    { title: 'Where they go', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Count the calls', body: ['See ', { label: 'call tracking', href: '/glossary/call-tracking' }, '.'] },
  ],
  faq: [
    { q: 'Can I still create call ads?', a: 'No. Google removed all options to create new call ads in February 2026.' },
    { q: 'When do call ads stop showing?', a: 'Existing call ads stop receiving impressions in February 2027.' },
    { q: 'What should I use instead?', a: 'Call assets in responsive search ads, which Google strongly recommends migrating to now.' },
  ],
  bottomLine:
    'Call ads put a call button first, but Google is retiring them. Move your phone numbers to call assets in responsive search ads before February 2027.',
  related: ['call-assets', 'responsive-search-ads', 'call-tracking', 'ad-assets', 'campaign-types'],
  sources: [
    { label: 'Google Ads Help: About call ads', href: G.about },
    { label: 'Google Ads Help: About call assets', href: G.assets },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  smart: 'https://support.google.com/google-ads/answer/7652860',
  pmax: 'https://support.google.com/google-ads/answer/10724896',
};

const term: GlossaryTerm = {
  slug: 'smart-campaigns',
  term: 'Smart campaigns',
  heading: 'What are Smart campaigns in Google Ads?',
  aliases: ['Smart campaigns', 'Smart campaign', 'Google Ads Smart campaigns', 'Smart campaign Google Ads'],
  short: 'A simplified Google Ads campaign for small businesses, built on one ad, keyword themes and a budget, now upgraded to Performance Max',
  seoTitle: 'Smart Campaigns in Google Ads: How They Work Now',
  description:
    'Smart campaigns were the simplest Google Ads campaign for small businesses. See how they work, where ads show, the ad limits, and what the upgrade to Performance Max means.',
  definition:
    'Smart campaigns are a simplified Google Ads campaign type for small businesses. You write an ad describing your business, choose keyword themes and set a budget, and the ad shows automatically on Google Search, Maps, YouTube, partner websites and the Display Network. Google has upgraded Smart campaigns to Performance Max; existing ones can still be managed.',
  takeaways: [
    'One ad, keyword themes and a budget.',
    'Shows on Search, Maps, YouTube and Display.',
    'Upgraded to Performance Max for new campaigns.',
  ],
  simple:
    'A Smart campaign is Google Ads on autopilot for a small shop: describe your business, set a budget, Google does the rest.',
  rule: {
    title: 'Can you still create one?',
    paragraphs: [
      [
        'Google says ',
        { label: 'Smart campaigns have been upgraded to Performance Max', href: G.smart },
        '. Existing Smart campaigns can still be managed; new campaigns should use Performance Max.',
      ],
    ],
    example: [
      ['You can still edit an existing Smart campaign with the same instructions.'],
      ['For anything new, Google points to creating a Performance Max campaign.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Smart campaigns: an ad, keyword themes and a budget feed ads on Search, Maps, YouTube and Display, now upgraded to Performance Max',
  },
  share: 'Smart campaigns: now Performance Max',
  tables: [
    {
      id: 'smart-ad-limits',
      title: 'Smart campaign ad limits',
      intro: [["From Google's How Smart campaigns work."]],
      head: ['Part', 'Limit'],
      rows: [
        ['Headlines', '3 to 15, up to 30 characters each'],
        ['Descriptions', '2 to 4, up to 90 characters each'],
        ['Business name in Call ads', 'Up to 25 characters'],
      ],
    },
    {
      id: 'smart-where',
      title: 'Where Smart campaign ads show',
      intro: [['Ads show automatically across these places.']],
      head: ['Place', 'Note'],
      rows: [
        ['Google Search and Maps', 'Searches related to your business nearby'],
        ['YouTube', 'Shown automatically'],
        ['Partner sites and Display Network', 'Opt-out may be requested via support'],
      ],
    },
  ],
  how: {
    title: 'How targeting works',
    paragraphs: [
      [
        'Ads can show when people in your area search for phrases related to your business, and to people outside it who include ',
        { label: 'terms related to your business as well as your business location', href: G.smart },
        ' in their searches.',
      ],
      [
        'Performance Max, the replacement, lets you ',
        { label: 'promote your products or services across the Google Network', href: G.pmax },
        ' from one campaign.',
      ],
    ],
    bullets: [
      ['Keep existing Smart campaigns tidy.'],
      ['Use Performance Max for new ones.'],
      ['Check keyword themes match your services.'],
    ],
  },
  mistakes: [
    { title: 'Looking to create a new one', body: ['New campaigns should use Performance Max.'] },
    { title: 'Ignoring placements', body: ['Display opt-out is a request to support.'] },
    { title: 'Vague keyword themes', body: ['Themes decide which searches you reach.'] },
  ],
  steps: [
    { title: 'The replacement', body: ['See ', { label: 'Performance Max', href: '/glossary/performance-max' }, '.'] },
    { title: 'All types', body: ['See ', { label: 'campaign types', href: '/glossary/campaign-types' }, '.'] },
    { title: 'Local presence', body: ['See ', { label: 'Google Business Profile', href: '/glossary/google-business-profile' }, '.'] },
  ],
  faq: [
    { q: 'Do Smart campaigns still exist?', a: 'Existing ones can still be managed, but Google has upgraded Smart campaigns to Performance Max for new campaigns.' },
    { q: 'Where do Smart campaign ads show?', a: 'On Google Search, Google Maps, YouTube, Google partner websites and the Google Display Network.' },
    { q: 'How many headlines can a Smart campaign ad have?', a: 'Between 3 and 15 headlines of up to 30 characters, and 2 to 4 descriptions of up to 90 characters.' },
  ],
  bottomLine:
    'Smart campaigns made Google Ads simple for small businesses, and Google has now moved them to Performance Max. Manage old ones, start new ones in Performance Max.',
  related: ['performance-max', 'campaign-types', 'google-business-profile', 'local-ads', 'google-display-network'],
  sources: [
    { label: 'Google Ads Help: How Smart campaigns work', href: G.smart },
    { label: 'Google Ads Help: Create a Performance Max campaign', href: G.pmax },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

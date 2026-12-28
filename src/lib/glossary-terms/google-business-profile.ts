import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Business Profile Help, pages read in full on 2026-12-28.
const G = {
  def: 'https://support.google.com/google-ads/answer/2382892',
  start: 'https://support.google.com/business/answer/3038063',
  loc: 'https://support.google.com/google-ads/answer/2404182',
};

const term: GlossaryTerm = {
  slug: 'google-business-profile',
  term: 'Google Business Profile',
  heading: 'What is Google Business Profile in Google Ads?',
  aliases: ['Google Business Profile', 'Business Profile', 'Google My Business', 'GBP', 'GMB'],
  short: 'Your free business listing on Google Search and Maps, which powers location assets when linked to Google Ads',
  seoTitle: 'Google Business Profile and Google Ads: How They Link',
  description:
    'Google Business Profile is your free listing on Search and Maps. See who is eligible, how linking it to Google Ads unlocks location assets, and an example.',
  definition:
    'Google Business Profile, formerly Google My Business, is a free listing that shows your address, hours, phone, website and photos on Google Search and Maps. Linking it to Google Ads unlocks location assets, so your ads can show your address, directions and a call button across Search, YouTube and Maps.',
  takeaways: [
    'Free; only for businesses that meet customers face to face.',
    'Linking to Google Ads unlocks location assets.',
    'Fix location data in Maps, not in Google Ads.',
  ],
  simple:
    'Your Business Profile is the sign over your door on Google Maps. Linking it to Google Ads lets your paid ads carry the same sign.',
  rule: {
    title: 'Who can have a Business Profile?',
    paragraphs: [
      [
        'Only businesses that ',
        { label: 'make face-to-face contact with customers', href: G.start },
        ' are eligible: storefronts and service-area businesses. Online-only businesses and properties for rent or sale are not.',
      ],
      [
        'Linking the profile to Google Ads ',
        { label: 'unlocks location assets across your campaigns', href: G.def },
        ': Search, Performance Max for store goals and Smart campaigns.',
      ],
    ],
    example: [
      [
        "Google's example: Clara, a bakery owner, adds a location asset. When people nearby search on mobile for \"best bakery nearby\", her ad ",
        { label: 'can show the distance, her address and a Call button', href: G.loc },
        '.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: a bakery links its Business Profile to Google Ads; its ad then shows distance, address and a call button to people searching nearby",
  },
  share: 'Business Profile + Google Ads = location assets',
  tables: [
    {
      id: 'gbp-eligibility',
      title: 'Is my business eligible for a Business Profile?',
      intro: [["From Google's Business Profile guide."]],
      head: ['Business', 'Eligible?'],
      rows: [
        ['Shop or office customers visit', 'Yes'],
        ['Service that visits customers', 'Yes, as a service area'],
        ['Online-only business', 'No, use Google Ads'],
        ['Property for rent or sale', 'No'],
      ],
    },
    {
      id: 'gbp-in-ads',
      title: 'What a linked profile adds to Google Ads',
      intro: [["From Google's pages on Business Profile and location assets."]],
      head: ['Feature', 'What it does'],
      rows: [
        ['Location assets', 'Address, directions, hours in ads'],
        ['Store visit conversions', 'Counts visits for eligible accounts'],
        ['Smart campaigns', 'Profile can be the landing page'],
      ],
      outro: [['See ', { label: 'local ads', href: '/glossary/local-ads' }, '.']],
    },
  ],
  how: {
    title: 'How to use Business Profile with Google Ads',
    paragraphs: [
      [
        'Verify your profile, then link it in Google Ads as the data source for location assets. Location data in Google Ads is ',
        { label: 'sourced directly from Google Maps and Google Business Profile', href: G.loc },
        ', so corrections are made in Maps.',
      ],
      ['Businesses without a website can use their verified profile as the landing page in Smart campaigns.'],
    ],
    bullets: [
      ['Add or claim your business and verify it.'],
      ['Keep hours, phone and address current.'],
      ['Link the profile in Google Ads.'],
      ['Add location assets to campaigns.'],
    ],
  },
  mistakes: [
    { title: 'Editing addresses in Google Ads', body: ['Fix them in Maps; changes flow to Ads.'] },
    { title: 'Profile for an online-only shop', body: ['It is not eligible.'] },
    { title: 'Unverified profile', body: ['You cannot manage it fully.'] },
  ],
  steps: [
    { title: 'Run local campaigns', body: ['See ', { label: 'local ads', href: '/glossary/local-ads' }, '.'] },
    { title: 'Target the area', body: ['See ', { label: 'location targeting', href: '/glossary/location-targeting' }, '.'] },
    { title: 'Add more assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
  ],
  faq: [
    { q: 'Is Google Business Profile the same as Google My Business?', a: 'Yes. Google My Business was renamed Google Business Profile.' },
    { q: 'Do I need a Business Profile for Google Ads?', a: 'No, but linking one unlocks location assets for local ads.' },
    { q: 'Can an online-only store get a Business Profile?', a: 'No. Only businesses that meet customers face to face are eligible.' },
  ],
  bottomLine:
    'If customers visit you or you visit them, verify a Business Profile and link it to Google Ads. Your ads then show your address, directions and a call button.',
  related: ['local-ads', 'location-targeting', 'ad-assets', 'ad-formats'],
  sources: [
    { label: 'Google Ads Help: Business Profile', href: G.def },
    { label: 'Business Profile Help: Get started with Google Business Profile', href: G.start },
    { label: 'Google Ads Help: About location assets', href: G.loc },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

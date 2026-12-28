import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  hotel: 'https://support.google.com/google-ads/answer/9238461',
  groups: 'https://support.google.com/google-ads/answer/9799727',
  tpa: 'https://support.google.com/google-ads/answer/10266883',
};

const term: GlossaryTerm = {
  slug: 'travel-ads',
  term: 'Travel ads',
  heading: 'What are travel ads (hotel ads) in Google Ads?',
  aliases: ['travel ads', 'hotel ads', 'Hotel Ads', 'hotel campaigns', 'Travel Promotion Ads', 'hotel booking links'],
  short: 'Google Ads formats for hotels: booking links with live prices and Travel Promotion Ads in hotel search on Google and Maps',
  seoTitle: 'What Are Travel Ads (Hotel Ads) in Google Ads?',
  description:
    'Travel ads show hotel prices and booking links on Google Search and Maps. See hotel booking links vs Travel Promotion Ads, bidding options and the move to Search campaigns.',
  definition:
    'Travel ads, also called hotel ads, are Google Ads formats that show hotels with photos, prices and a link to book when travelers search on Google Search or Maps. Prices, hotel lists and landing pages come from a linked Hotel Center account. There are two types: hotel booking links and Travel Promotion Ads.',
  takeaways: [
    'Prices and hotels come from Hotel Center.',
    'Booking links for ready travelers, promotion ads for earlier searches.',
    'Hotel campaigns move to Search campaigns for Travel from Q4 2026.',
  ],
  simple:
    'Travel ads are a stand at a busy hotel fair: your rooms, today\'s price and a booking button, right where travelers compare options.',
  rule: {
    title: 'What do you need to run them?',
    paragraphs: [
      [
        'Ads are dynamic, so you provide ',
        { label: 'a hotel list, up-to-date prices and landing pages', href: G.hotel },
        ' in a Hotel Center account and link it to Google Ads.',
      ],
      [
        'Travel Promotion Ads also need ',
        { label: 'at least one active landing page in Hotel Center and at least one image of the property', href: G.tpa },
        '.',
      ],
    ],
    example: [
      ['Made-up numbers: a hotel pays $1.50 per click for 300 clicks = $450 and gets 12 bookings worth $200 each = $2,400.'],
      ['ROAS = $2,400 / $450 = 5.3.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Travel ads: Hotel Center feeds hotels, prices and landing pages into two types, hotel booking links and Travel Promotion Ads',
  },
  share: 'Travel ads: hotel prices and booking links on Google',
  tables: [
    {
      id: 'travel-ad-types',
      title: 'Two types of travel ads',
      intro: [["From Google's ad group options for Hotel Ads."]],
      head: ['Point', 'Hotel booking links', 'Travel Promotion Ads'],
      rows: [
        ['Traveler', 'Ready to book a specific hotel', 'Searching a city or destination'],
        ['Shows', 'Room prices and availability', 'Your property in hotel listings'],
        ['Good for', 'Reservations', 'Openings, renovations, unsold rooms'],
      ],
    },
    {
      id: 'travel-bidding',
      title: 'Bidding in hotel campaigns',
      intro: [['Options Google lists for hotel campaigns.']],
      head: ['Strategy', 'How it works'],
      rows: [
        ['Commission (per conversion)', 'You pay only when a traveler books'],
        ['Target ROAS', 'Bids to maximize conversion value'],
        ['Max CPC (fixed or percent)', 'You pay when a traveler clicks'],
        ['Enhanced CPC', 'Automates adjustments to Max CPC bids'],
      ],
    },
  ],
  how: {
    title: 'What is changing',
    paragraphs: [
      [
        'Google says that ',
        { label: 'starting Q4 2026, Hotel campaigns will migrate to new Search campaigns for Travel', href: G.groups },
        ', which need AI Max and a linked Hotel Center feed. Check your account notifications for dates.',
      ],
      [
        'In Search campaigns for travel, commission bidding, percent CPC and Enhanced CPC are not available; you get manual CPC and Smart Bidding. Travel Promotion Ads charge for the click that sends the traveler to your site.',
      ],
    ],
    bullets: [
      ['Link Hotel Center to Google Ads.'],
      ['Keep prices accurate.'],
      ['Use promotion ads for low-occupancy dates.'],
      ['Plan the move to Search campaigns for Travel.'],
    ],
  },
  mistakes: [
    { title: 'Stale prices', body: ['Google weighs price accuracy in ad ranking.'] },
    { title: 'Ignoring the migration', body: ['Hotel campaigns move to Search campaigns for Travel.'] },
    { title: 'No property image', body: ['Travel Promotion Ads need at least one.'] },
  ],
  steps: [
    { title: 'New Search setup', body: ['See ', { label: 'AI Max', href: '/glossary/ai-max' }, '.'] },
    { title: 'Return goal', body: ['See ', { label: 'target ROAS', href: '/glossary/target-roas' }, '.'] },
    { title: 'Booking page', body: ['See ', { label: 'landing page', href: '/glossary/landing-page' }, '.'] },
  ],
  faq: [
    { q: 'Are travel ads and hotel ads the same?', a: 'Yes, in Google Ads travel ads for hotels are hotel booking links and Travel Promotion Ads.' },
    { q: 'Where do hotel ads appear?', a: 'On Google Search and Google Maps, in hotel search results with photos, prices and booking links.' },
    { q: 'What happens to Hotel campaigns?', a: 'From Q4 2026 they migrate to Search campaigns for Travel with the closest equivalent settings.' },
  ],
  bottomLine:
    'Travel ads put your hotels, prices and booking links in Google hotel search. Keep Hotel Center prices accurate and prepare for the move to Search campaigns for Travel.',
  related: ['ai-max', 'target-roas', 'cost-per-click', 'landing-page', 'roas'],
  sources: [
    { label: 'Google Ads Help: About hotel campaigns in Google Ads', href: G.hotel },
    { label: 'Google Ads Help: Ad group options for Hotel Ads', href: G.groups },
    { label: 'Google Ads Help: About Travel Promotion Ads', href: G.tpa },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

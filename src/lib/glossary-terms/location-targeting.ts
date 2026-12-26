import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  target: 'https://support.google.com/google-ads/answer/1722043',
  refine: 'https://support.google.com/google-ads/answer/2404184',
};

const term: GlossaryTerm = {
  slug: 'location-targeting',
  term: 'Location targeting',
  heading: 'What is location targeting in Google Ads?',
  aliases: ['location targeting', 'geo targeting', 'geotargeting', 'radius targeting', 'presence or interest'],
  short: 'The campaign setting that decides in which countries, regions, cities or radius around a place your ads can show',
  seoTitle: 'What Is Location Targeting in Google Ads?',
  description:
    'Location targeting decides where your Google ads can show: countries, regions, cities or a radius. See Presence vs Presence or Interest and the 1 km rule.',
  definition:
    'Location targeting is the Google Ads campaign setting that chooses where your ads can appear: whole countries, areas within a country such as regions, cities or postal codes, or a radius around a place. Google decides a person\'s location from signals like settings, device and behavior, so it is a best effort and never 100% accurate.',
  takeaways: [
    'Three levels: countries, areas within a country, or a radius of at least 1 km.',
    '"Presence or Interest" also reaches people interested in your area; "Presence" only people in it.',
    'Target where your customers are, not where your office is: an online shop targets where it ships.',
  ],
  simple:
    'Location targeting is drawing a line on a map and telling Google: show my ads to people inside this line. Google guesses where people are, so a few may slip through from outside.',
  rule: {
    title: 'Presence or Presence or Interest?',
    paragraphs: [
      [
        '"Presence or Interest" reaches people in your locations and ',
        { label: 'people who have shown interest in them', href: G.target },
        '. Google recommends it as best practice on Search.',
      ],
      [
        'Google says to choose "Presence" when you work in a sensitive vertical with strict targeting limits, or when you only want people who are physically in the area.',
      ],
    ],
    example: [
      [
        'Google\'s example: Adrian runs a hotel in Spain and wants English-speaking customers who live in England. He targets England and writes his ads in English.',
      ],
      [
        'If his hotel targeted only Spain with "Presence", he would miss the English travellers planning the trip from home.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Location targeting example from Google: a hotel in Spain targets England, where its English-speaking guests live, instead of Spain where the hotel is',
  },
  share: 'Location targeting: where customers are, not you',
  tables: [
    {
      id: 'location-levels',
      title: 'Location target levels',
      intro: [['From Google\'s location targeting page.']],
      head: ['Level', 'Fits', 'Does not fit'],
      rows: [
        ['Countries', 'National or online shop', 'Business serving a few cities'],
        ['Areas in a country', 'Local or regional business', 'Almost a whole country'],
        ['Radius (1 km min)', 'Delivery zone, local shop', 'Only named cities'],
      ],
      outro: [
        [
          'For "all of the US except Alaska", Google suggests ',
          { label: 'targeting the country and excluding the area', href: G.target },
          '.',
        ],
      ],
    },
    {
      id: 'presence-vs-interest',
      title: 'Presence vs Presence or Interest',
      intro: [['Which people each option reaches.']],
      head: ['Option', 'Reaches', 'Use when'],
      rows: [
        ['Presence or Interest', 'In or interested in area', 'Search best practice'],
        ['Presence', 'In the area only', 'Strict or local business'],
        ['Exclusion', 'Nobody in that area', 'Area does not convert'],
      ],
      outro: [
        [
          'Google reports +5% conversions on Search for travel, real estate and education advertisers who switched to "Presence or Interest" (Google internal data, 2022).',
        ],
      ],
    },
  ],
  how: {
    title: 'How to set and refine location targeting',
    paragraphs: [
      [
        'Set it in the campaign\'s Locations panel. You can paste ',
        { label: 'up to 1,000 locations at a time in bulk', href: G.target },
        '. When you type a city, add the country: Paris, France is not Paris, Texas.',
      ],
      [
        'Google warns that a very small radius or area may show ads only from time to time, or not at all, because it does not meet targeting criteria.',
      ],
      [
        'Then use ',
        { label: 'performance by location', href: G.refine },
        ' to shift budget: split out strong areas into their own campaign and exclude areas that click but do not convert.',
      ],
    ],
    bullets: [
      ['List the places you can actually serve or ship to.'],
      ['Choose countries, areas or a radius.'],
      ['Pick Presence or Presence or Interest.'],
      ['Match language and ad text to the area.'],
      ['Review location reports and exclude weak areas.'],
    ],
  },
  mistakes: [
    { title: 'Targeting your office, not customers', body: ['An online shop should target everywhere it ships.'] },
    { title: 'A tiny radius', body: ['Small targets may serve rarely or not at all.'] },
    { title: 'City without country', body: ['Paris, Texas is not Paris, France.'] },
    { title: 'Never checking location reports', body: ['Weak areas keep spending until you exclude them.'] },
  ],
  steps: [
    { title: 'Map your customers', body: ['Where you can sell, not where you sit.'] },
    { title: 'Check the option', body: ['Presence or Presence or Interest.'] },
    { title: 'Split strong areas', body: ['Own campaign, own budget.'] },
    {
      title: 'Adjust bids by area',
      body: ['See ', { label: 'bid adjustments', href: '/glossary/bid-adjustments' }, '.'],
    },
  ],
  faq: [
    { q: 'What is location targeting?', a: 'The Google Ads setting that chooses where your ads can show: countries, areas within a country, or a radius around a place.' },
    { q: 'What is the minimum radius in Google Ads?', a: '1 km. Google does not allow radius targeting under 1 km around a location.' },
    { q: 'What is the difference between Presence and Presence or Interest?', a: 'Presence reaches people in your locations; Presence or Interest also reaches people interested in them.' },
    { q: 'Is location targeting 100% accurate?', a: 'No. It is based on signals like settings, devices and behavior, and Google calls it a best effort.' },
  ],
  bottomLine:
    'Location targeting decides who can see your ads at all. Target where your customers are, keep "Presence or Interest" unless you have a reason not to, and exclude areas that do not convert.',
  related: ['local-ads', 'bid-adjustments', 'demographic-targeting', 'search-terms-report'],
  sources: [
    { label: 'Google Ads Help: Target ads to geographic locations', href: G.target },
    { label: 'Google Ads Help: Refine your location targeting', href: G.refine },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

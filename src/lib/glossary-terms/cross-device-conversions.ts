import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  data: 'https://support.google.com/google-ads/answer/6270625',
  all: 'https://support.google.com/google-ads/answer/3419678',
  tcpa: 'https://support.google.com/google-ads/answer/6268632',
};

const term: GlossaryTerm = {
  slug: 'cross-device-conversions',
  term: 'Cross-device conversions',
  heading: 'What are cross-device conversions in Google Ads?',
  aliases: ['cross-device conversions', 'Cross-device conversions', 'cross-device conversion', 'Cross-device conv.'],
  short: 'Conversions that start with an ad click on one device and finish on another device or browser',
  seoTitle: 'What Are Cross-Device Conversions in Google Ads?',
  description:
    'Cross-device conversions start with an ad click on one device and end on another device or browser. See how Google counts and models them, with an example.',
  definition:
    'A cross-device conversion starts with a click on your ad on one device and ends with a conversion on another device, or in a different browser on the same device. Google reports observed ones and models the rest from privacy-safe data of signed-in users. They are counted in the Cross-device conversions and All conversions columns.',
  takeaways: [
    'Click on one device, conversion on another.',
    'Partly modeled from signed-in users.',
    'By device, credit goes to the device of the click.',
  ],
  simple:
    'You see a sofa ad on your phone on the bus and buy the sofa on your laptop at home. Without cross-device counting, the phone ad would look like it did nothing.',
  rule: {
    title: 'How are cross-device conversions counted?',
    paragraphs: [
      [
        'They ',
        { label: 'start with selecting an ad on one device and end with a conversion on another', href: G.data },
        ' device or browser. Where Google cannot observe the path, it uses models built from people who signed in to Google services, then combines observed and modeled conversions.',
      ],
    ],
    example: [
      [
        "Google's example: someone ",
        { label: 'clicked an ad on a mobile device, and later converted on a desktop computer', href: G.all },
        '.',
      ],
      ['Segment the report by device and that conversion is counted under mobile, where the click happened.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: a click on mobile and a purchase on desktop is a cross-device conversion, counted under mobile when you segment by device",
  },
  share: 'Cross-device: click on phone, buy on laptop',
  tables: [
    {
      id: 'cross-device-columns',
      title: 'Where cross-device conversions show',
      intro: [["From Google's page on conversion tracking data."]],
      head: ['Column', 'Includes cross-device?'],
      rows: [
        ['Cross-device conv.', 'Yes, all conversion actions'],
        ['All conv.', 'Yes'],
        ['Conversions', 'Primary actions, may include modeled'],
      ],
    },
    {
      id: 'cross-device-cases',
      title: 'Is it a cross-device conversion?',
      intro: [['Applying the definition to common journeys.']],
      head: ['Journey', 'Cross-device?'],
      rows: [
        ['Click on phone, buy on phone, same browser', 'No'],
        ['Click on phone, buy on laptop', 'Yes'],
        ['Click in Chrome, buy in Safari on one laptop', 'Yes'],
      ],
    },
  ],
  how: {
    title: 'How cross-device conversions affect bidding and reports',
    paragraphs: [
      [
        'Cross-device conversions from Display, Video, Search and Shopping campaigns are ',
        { label: 'included by default', href: G.tcpa },
        ' in what Smart Bidding learns from, except in Hotel campaigns.',
      ],
      [
        'In device reports the conversion goes to the device of the click. Cross-device data for call conversions is only available for Search Network campaigns.',
      ],
    ],
    bullets: [
      ['Add the Cross-device conv. column.'],
      ['Segment by device to see where clicks start.'],
      ['Judge mobile campaigns with cross-device included.'],
    ],
  },
  mistakes: [
    { title: 'Cutting mobile for low last-click sales', body: ['Phone clicks may finish on desktop.'] },
    { title: 'Expecting every path observed', body: ['Part of the number is modeled.'] },
    { title: 'Comparing with last-click tools', body: ['Analytics and Google Ads count these differently.'] },
  ],
  steps: [
    {
      title: 'Know modeled data',
      body: ['See ', { label: 'modeled conversions', href: '/glossary/modeled-conversions' }, '.'],
    },
    {
      title: 'Strengthen matching',
      body: ['See ', { label: 'enhanced conversions', href: '/glossary/enhanced-conversions' }, '.'],
    },
    {
      title: 'Check credit rules',
      body: ['See ', { label: 'attribution modeling', href: '/glossary/attribution-modeling' }, '.'],
    },
  ],
  faq: [
    { q: 'What is a cross-device conversion?', a: 'A conversion that starts with an ad click on one device and ends on another device or in a different browser on the same device.' },
    { q: 'Are cross-device conversions real or estimated?', a: 'Both: Google combines observed conversions with modeled ones based on privacy-safe data from signed-in users.' },
    { q: 'Which device gets the credit?', a: 'When you segment by device, the device where the ad click happened.' },
  ],
  bottomLine:
    'Many buyers click on a phone and buy on a computer. Read the Cross-device conversions column and credit the device of the click before you cut mobile budgets.',
  related: ['modeled-conversions', 'enhanced-conversions', 'attribution-modeling', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Understand your conversion tracking data', href: G.data },
    { label: 'Google Ads Help: About "All conversions"', href: G.all },
    { label: 'Google Ads Help: About Target CPA bidding', href: G.tcpa },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

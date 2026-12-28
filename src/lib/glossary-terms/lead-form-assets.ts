import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  create: 'https://support.google.com/google-ads/answer/16726130',
  use: 'https://support.google.com/google-ads/answer/17079814',
};

const term: GlossaryTerm = {
  slug: 'lead-form-assets',
  term: 'Lead form assets',
  heading: 'What are lead form assets in Google Ads?',
  aliases: ['lead form assets', 'lead form asset', 'lead form extensions', 'Google Ads lead forms', 'lead form ads'],
  short: 'A form inside your Google ad where people leave contact details without visiting your site',
  seoTitle: 'What Are Lead Form Assets in Google Ads? Requirements',
  description:
    'Lead form assets let people submit their details in a form inside your ad. See the three formats, the requirements for lead form ads and common mistakes.',
  definition:
    'Lead form assets are forms you build in Google Ads and add to Search or Performance Max campaigns, so people can submit their contact details directly in your ad. You need a privacy policy URL and an eligible, non-sensitive vertical. The form can show as an extension, a button, or, if you meet extra requirements, as the whole ad.',
  takeaways: [
    'Works in Search and Performance Max.',
    'One lead form per campaign.',
    'The full ad format needs spend and verification.',
  ],
  simple:
    'A lead form asset is a sign-up sheet attached to your shop window, so people can leave their number without walking in.',
  rule: {
    title: 'When does the whole ad open a form?',
    paragraphs: [
      [
        'The creative format, where clicking the headline opens the form, needs ',
        { label: 'more than $1,000 spend at the account level or more than $15,000 across all accounts', href: G.use },
        ', advertiser verification, responsive search ads, conversion-focused bidding and the "Submit lead form (Google hosted)" goal.',
      ],
      ['If that goal is your only conversion action, the ad serves as a lead form 100% of the time.'],
    ],
    example: [
      ['Made-up numbers: a campaign spends $1,800 and collects 120 form submissions. Cost per lead = $1,800 / 120 = $15.'],
      ['Check how many of those 120 leads became customers before scaling.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Lead form assets: the form shows as an extension, a button, or the whole ad, and the lead lands in Google Ads',
  },
  share: 'Lead form assets: a contact form inside your ad',
  tables: [
    {
      id: 'lead-form-formats',
      title: 'Three lead form formats in Search',
      intro: [["From Google's lead form article."]],
      head: ['Format', 'Requirements'],
      rows: [
        ['Extension', 'General requirements'],
        ['Button', 'General requirements'],
        ['Creative (whole ad)', 'General plus spend, verification, RSA, lead goal'],
      ],
    },
    {
      id: 'lead-form-fields',
      title: 'What you can ask',
      intro: [['Limits Google gives.']],
      head: ['Field group', 'Limit'],
      rows: [
        ['Contact information', 'Up to 8 fields'],
        ['Work information', 'Up to 4 fields'],
        ['All questions together', 'Up to 18'],
      ],
    },
  ],
  how: {
    title: 'How to set one up',
    paragraphs: [
      [
        'Have your privacy policy URL ready: it ',
        { label: 'is required to collect user information and will appear at the end of your lead form', href: G.create },
        '. The first time, you accept the lead form terms of service.',
      ],
      [
        'In a new campaign choose the Leads objective, add the lead form goal, pick Search or Performance Max and open the lead form editor. Name, email, phone and postal code can be prefilled for signed-in users.',
      ],
    ],
    bullets: [
      ['Ask only what sales needs.'],
      ['Use one form per campaign.'],
      ['Send leads to your CRM fast.'],
      ['Import closed sales back to Google Ads.'],
    ],
  },
  mistakes: [
    { title: 'Too many questions', body: ['Ask only what you will use.'] },
    { title: 'Judging by lead count', body: ['Cheap leads can be poor leads.'] },
    { title: 'No privacy policy', body: ['The form cannot go live without it.'] },
  ],
  steps: [
    { title: 'Other assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'Lead quality', body: ['See ', { label: 'offline conversion imports', href: '/glossary/offline-conversion-imports' }, '.'] },
    { title: 'The ad', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'Which campaigns support lead form assets?', a: 'Search and Performance Max campaigns.' },
    { q: 'How many lead forms can a campaign have?', a: 'One lead form per campaign.' },
    { q: 'Why does my lead form not show as the whole ad?', a: 'The creative format needs extra requirements: spend, verification, responsive search ads, conversion bidding and the lead form goal.' },
  ],
  bottomLine:
    'Lead form assets collect contacts inside the ad. Keep the form short, meet the requirements for the full format and judge it by leads that turn into customers.',
  related: ['ad-assets', 'responsive-search-ads', 'offline-conversion-imports', 'performance-max', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Create lead form assets', href: G.create },
    { label: 'Google Ads Help: How to use lead forms in responsive search ads', href: G.use },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

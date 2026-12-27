import type { GlossaryTerm } from '../glossary-types';

// Facts checked on Google's pages on 2026-12-13.
const ACCESS = 'https://developers.google.com/google-ads/api/docs/api-policy/access-levels';
const TOKEN = 'https://developers.google.com/google-ads/api/docs/api-policy/developer-token';
const SUNSET = 'https://developers.google.com/google-ads/api/docs/sunset-dates';
const QUOTAS = 'https://developers.google.com/google-ads/api/docs/best-practices/quotas';
const INTRO = 'https://developers.google.com/google-ads/api/docs/get-started/introduction';

const term: GlossaryTerm = {
  slug: 'google-ads-api',
  term: 'Google Ads API',
  aliases: ['Google Ads API'],
  short: 'The programmatic interface that lets software read reports from and make changes in Google Ads accounts',
  seoTitle: 'Google Ads API: Access Levels, Limits, Versions',
  description: 'What the Google Ads API is, the four access levels and their daily operation limits, version sunset dates, and what to check before you hire a developer.',
  definition:
    'The Google Ads API is the programmatic interface to Google Ads: software uses it to pull reports and to create or change accounts, campaigns, ads, keywords and bids without the Google Ads web interface. Access belongs to a Google Cloud project at one of four levels (Test, Explorer, Basic, Standard), and the level sets how many operations the project can run per day.',
  takeaways: [
    'Google Ads API access is now tied to a Google Cloud project, not a developer token: Google sunset developer tokens on September 9, 2026.',
    'Daily limits run from 2,880 operations on production accounts with Explorer access, to 15,000 with Basic access, to unlimited with Standard access.',
    'Each major API version lives about 12 months, so any tool built on the API needs up to two upgrades a year or its calls start failing.',
  ],
  simple:
    'Think of the Google Ads web interface as a shop counter where a person handles one request at a time. The Google Ads API is the loading dock behind the shop: software, not a person, picks up reports and drops off changes in bulk, and Google decides how many loads a day each piece of software may move.',
  googleChange: {
    date: '2026-12-09',
    note: [
      'Google released Google Ads API v26.3 on December 9, 2026, a minor version with no breaking changes that added lift measurement outcome metrics and a Partner Match user list report (',
      { label: 'Google Ads API release notes', href: 'https://developers.google.com/google-ads/api/docs/release-notes#v26-3-2026-12-09' },
      ').',
    ],
  },
  rule: {
    title: 'How many operations can the Google Ads API run per day?',
    paragraphs: [
      [
        'Google lists four access levels on its ',
        { label: 'Access levels and permissible use page', href: ACCESS },
        '. Test access works only on test accounts, with 15,000 operations per day. Explorer access reaches real accounts with 2,880 operations per day on production accounts and 15,000 on test accounts. Basic access allows 15,000 operations per day on both, and Standard access has no daily operation limit.',
      ],
      [
        'Google counts a "day" as a sliding 24-hour window, and a project that goes over its limit gets an error. Per the ',
        { label: 'API limits and quotas page', href: QUOTAS },
        ', one report request (Search or SearchStream) counts as one operation, each individual change inside a mutate request counts as one operation, and one mutate request can hold at most 10,000 changes. Paginated requests with a valid page token do not count, while requests rejected with a Google Ads failure still do.',
      ],
    ],
    example: [
      [
        'Example with made-up numbers. An agency tool on Explorer access pulls 3 reports a day for each of 40 client accounts: 120 operations. Every night it also updates 2,000 keyword bids, which is 2,000 operations even when they travel in one request. The total is 2,120, under the 2,880 production limit.',
      ],
      [
        'Now the agency signs 40 more clients. Reports grow to 240 operations and bid updates to 4,000, for 4,240 in total. The project passes 2,880 partway through the night run, the remaining calls fail with a quota error, and some bids never change. Basic access, at 15,000 operations per day, covers this workload with room to spare.',
      ],
    ],
  },
  diagram: {
    height: 350,
    alt: 'Google Ads API daily limit for Explorer access is 2,880 operations: 40 clients use 2,120 and fit, 80 clients use 4,240 and exceed it',
  },
  share: 'Software instead of clicks in Google Ads',
  tables: [
    {
      id: 'access-levels',
      title: 'What are the Google Ads API access levels?',
      intro: [
        [
          'Every project starts at the top row and moves down when it needs more.',
        ],
      ],
      head: ['Level', 'Real accounts, per day', 'How you get it'],
      rows: [
        ['Test', 'None, test accounts only', 'Automatic when you enable the API'],
        ['Explorer', '2,880 operations', 'Apply, automated review in most cases'],
        ['Basic', '15,000 operations', 'Brand verification, review in minutes'],
        ['Standard', 'No daily limit', 'Brand verification, about 10 business days'],
      ],
      outro: [
        [
          'The limits come from ',
          { label: 'Google\'s access levels page', href: ACCESS },
          '. One changed bid is one operation, so count changes, not logins, when you choose a level.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does the Google Ads API work?',
    paragraphs: [
      [
        'Google describes the API as the tool for managing large or complex accounts, from the customer level down to the keyword level. Typical uses on Google\'s ',
        { label: 'introduction page', href: INTRO },
        ' are automated account management, custom reporting through the Google Ads Query Language, campaign management based on inventory, uploading conversions and managing Smart Bidding strategies. The same page points people who do not want to run servers to Google Ads scripts, and people who do not code to automated rules, bulk uploads or Google Ads Editor.',
      ],
      [
        'Access changed in 2026. According to the ',
        { label: 'developer token page', href: TOKEN },
        ', developer tokens were sunset on September 9, 2026, and active access levels moved to the Google Cloud projects that used them in the previous 90 days. A Google Ads manager account is now only needed to link and manage several accounts, and Google may revoke access for a project that goes unused for 90 days.',
      ],
      [
        'Versions expire on a schedule. The ',
        { label: 'deprecation and sunset page', href: SUNSET },
        ' says major versions live around 12 months and that you perform at most two upgrades per year. On December 13, 2026 the latest version is v26, released October 14, 2026, with sunset in November 2027, while v23 sunsets in February 2027.',
      ],
    ],
    bullets: [
      ['A Google Cloud project turns on the Google Ads API and gets Test access automatically (', { label: 'access levels page', href: ACCESS }, ').'],
      ['A user with quota management permissions on the project (by default Owner, Editor, Quota Administrator or Service Usage Admin) applies for a higher level on the Google Ads API Overview page in Google Cloud Console. New Basic and Standard applications need brand verification, and Google reviews Basic automatically, typically within minutes (', { label: 'developer token page', href: TOKEN }, '); Standard involves a manual audit that typically takes 10 business days (', { label: 'access levels page', href: ACCESS }, ').'],
      ['The software signs in with OAuth credentials from that project, and the project\'s access level decides which accounts it can reach (', { label: 'developer token page', href: TOKEN }, ').'],
      ['The software sends report requests and changes to campaigns, ads, keywords and bids; each report request and each single change counts as one operation against the daily limit (', { label: 'API limits and quotas', href: QUOTAS }, ').'],
      ['Every call goes to a numbered version, such as v26, which works until its sunset date and fails after it (', { label: 'sunset timetable', href: SUNSET }, ').'],
    ],
  },
  mistakes: [
    {
      title: 'Applying through the API Center',
      body: [
        'The old API Center page in a Google Ads manager account no longer processes sign-ups or access requests. Google says applications started there will not be processed, so apply on the Google Ads API Overview page in Google Cloud Console instead.',
      ],
    },
    {
      title: 'Pointing a Test project at a live account',
      body: [
        'A project with Test access can only call test accounts. In v25 and later, a call to a production account returns the error CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION. New Cloud projects start at Test access, so a project created for a new client needs its own application.',
      ],
    },
    {
      title: 'Missing a version sunset',
      body: [
        'A tool that still calls v23 stops working in February 2027, because Google returns an error for every request sent to a sunset version. Reports and scheduled changes from that tool fail until someone upgrades the code.',
      ],
    },
    {
      title: 'Planning for the wrong limit',
      body: [
        'Explorer access is enough for basic automation, but its 2,880 production operations per day run out fast when every bid or keyword change counts as one operation. Explorer also blocks account creation and linking, user management, planning services such as keyword ideas, billing and multi-party approvals.',
      ],
    },
    {
      title: 'Building a server when a script would do',
      body: [
        'Google recommends ',
        { label: 'Google Ads scripts', href: '/blog/google-ads-scripts' },
        ' for custom logic without your own infrastructure. A one-account alert or a weekly report rarely needs the full API.',
      ],
    },
  ],
  steps: [
    {
      title: 'Pick the right tool first',
      body: [
        'Use the table on Google\'s introduction page: the API for custom software with your own servers, scripts for lighter custom logic, BigQuery Data Transfer for raw report exports, and Editor or bulk uploads for changes without code. If you buy a ready product instead, our guide to ',
        { label: 'Google Ads management software', href: '/blog/google-ads-management-software' },
        ' covers the options.',
      ],
    },
    {
      title: 'Ask which Cloud project holds the access',
      body: [
        'When a developer or vendor works on your accounts, ask which Google Cloud project makes the calls and what access level the Google Ads API Overview page shows for it. Google says Basic access, at 15,000 operations per day, is sufficient for most developers.',
      ],
    },
    {
      title: 'Check the API version in use',
      body: [
        'In Google Cloud console, open APIs and Services, select Google Ads API and look at the Metrics tab: each method name includes the version, such as v26. Compare it with Google\'s sunset timetable and put the upgrade date in a calendar.',
      ],
    },
    {
      title: 'Estimate daily operations',
      body: [
        'Count reports per account per day plus every single change the tool makes, then compare the total with your access level. If the number sits near the limit, apply for the next level before the busy season, not during it.',
      ],
    },
    {
      title: 'Keep the right people on the project',
      body: [
        'Google is moving compliance emails to the owner and editor users of the Cloud project. Make sure your active developers and account managers hold those roles, so a policy notice does not land in an empty inbox.',
      ],
    },
    {
      title: 'Watch features the API cannot touch yet',
      body: [
        'Not every Google Ads feature is in the API on day one. ',
        { label: 'AI Brief', href: '/glossary/ai-brief' },
        ' is one: Google plans API support for the first half of 2027, so tools cannot manage it until then.',
      ],
    },
  ],
  faq: [
    {
      q: 'Do I still need a developer token for the Google Ads API?',
      a: 'No. Google sunset developer tokens on September 9, 2026, and access levels now belong to the Google Cloud project; sending a token is optional and ignored by the API servers.',
    },
    {
      q: 'How many operations per day does the Google Ads API allow?',
      a: 'Test and Basic access allow 15,000 operations per day, Explorer access allows 2,880 on production accounts, and Standard access is unlimited.',
    },
    {
      q: 'How long is a Google Ads API version supported?',
      a: 'Google gives major versions a lifespan of around 12 months, and requests to a version fail after its sunset date.',
    },
  ],
  bottomLine:
    'Every serious Google Ads tool runs on the Google Ads API, and its limits now sit on a Google Cloud project, not a developer token. Before you hire a developer or buy a tool, ask which project and access level it uses and which API version it calls, then put the next sunset date in your calendar.',
  related: ['ai-brief', 'performance-max', 'smart-bidding'],
  sources: [
    { label: 'Google Ads API: Access levels and permissible use', href: ACCESS },
    { label: 'Google Ads API: Developer token (sunset on September 9, 2026)', href: TOKEN },
    { label: 'Google Ads API: Deprecation and sunset', href: SUNSET },
    { label: 'Google Ads API: API limits and quotas', href: QUOTAS },
    { label: 'Google Ads API: Introduction', href: INTRO },
  ],
  updated: '2026-12-25',
};

export default term;

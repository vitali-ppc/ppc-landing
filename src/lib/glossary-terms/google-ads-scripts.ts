import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Google for Developers, pages read in full on 2026-12-28.
const G = {
  help: 'https://support.google.com/google-ads/answer/188712',
  dev: 'https://developers.google.com/google-ads/scripts/docs/start',
};

const term: GlossaryTerm = {
  slug: 'google-ads-scripts',
  term: 'Google Ads scripts',
  heading: 'What are Google Ads scripts?',
  aliases: ['Google Ads scripts', 'Google Ads script', 'AdWords scripts', 'Ads scripts', 'manager scripts'],
  short: 'JavaScript code that runs inside Google Ads to change bids, pause items, build reports and more on a schedule',
  seoTitle: 'Google Ads Scripts: What They Do and Their Limits',
  description:
    'Google Ads scripts are JavaScript that automates changes and reports inside your account. See what they can do, the 30-minute limit, scheduling and when rules are simpler.',
  definition:
    'Google Ads scripts are JavaScript code you add inside your Google Ads account to automate work: change bids, pause ad groups, add keywords, build reports or pull in outside data. They run in a browser-based editor with no servers to manage, on demand or on a schedule. Manager account scripts can run across many client accounts.',
  takeaways: [
    'JavaScript inside Google Ads, no server needed.',
    'A run stops after 30 minutes.',
    'Script changes cannot be undone.',
  ],
  simple:
    'A script is a small robot inside your account that does the same clicks you would, at 3 a.m., across every campaign.',
  rule: {
    title: 'What can a script do?',
    paragraphs: [
      [
        'Google lists examples: ',
        { label: 'increase the CPC bids by 30% for all keywords that generated over 1000 impressions last week', href: G.help },
        ', pause keywords when stock runs low, or send custom reports to a spreadsheet.',
      ],
    ],
    example: [
      ["Google's example: Liana moves her tulip page to a new URL."],
      ['One script changes the final URL on every tulip keyword across all campaigns.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Ads scripts: JavaScript in the account reads data, makes changes and runs on a schedule, with a 30-minute limit per run',
  },
  share: 'Google Ads scripts: a robot inside your account',
  tables: [
    {
      id: 'scripts-specs',
      title: 'Key limits',
      intro: [["From Google's scripts overview for developers."]],
      head: ['Point', 'Single account', 'Manager account'],
      rows: [
        ['Run time', '30 minutes', 'Up to 60 with executeInParallel'],
        ['Language', 'JavaScript (ES6+)', 'JavaScript (ES6+)'],
        ['Entities per iterator', '50,000', '50,000 per child account'],
      ],
    },
    {
      id: 'scripts-vs-rules',
      title: 'Scripts or automated rules?',
      intro: [["Google's guidance in the Help article."]],
      head: ['Choose', 'When'],
      rows: [
        ['Scripts', 'Large accounts and someone who knows JavaScript'],
        ['Automated rules', 'No coding, simple scheduled changes'],
        ['Google Ads API', 'Your own software and servers'],
      ],
    },
  ],
  how: {
    title: 'How to add one',
    paragraphs: [
      [
        'Go to Tools, Bulk actions, Scripts, and select the plus button. Paste or write the code, authorize it, then Preview before Run. ',
        { label: "Keep in mind that changes to your scripts can't be undone", href: G.help },
        '.',
      ],
      [
        'Scripts can be scheduled hourly, daily, weekly, monthly or on demand, and can connect to Sheets, Drive, BigQuery and other APIs. Google says ',
        { label: 'only entry-level JavaScript familiarity and a Google Ads account are needed', href: G.dev },
        '.',
      ],
    ],
    bullets: [
      ['Start from a Google sample.'],
      ['Always Preview first.'],
      ['Check logs after each run.'],
    ],
  },
  mistakes: [
    { title: 'Running without Preview', body: ['Changes cannot be undone.'] },
    { title: 'Ignoring timeouts', body: ['After 30 minutes some changes may not finish.'] },
    { title: 'Unknown code', body: ['A script can change the whole account.'] },
  ],
  steps: [
    { title: 'Bigger builds', body: ['See ', { label: 'Google Ads API', href: '/glossary/google-ads-api' }, '.'] },
    { title: 'Many accounts', body: ['See ', { label: 'manager account', href: '/glossary/manager-account' }, '.'] },
    { title: 'Audit trail', body: ['See ', { label: 'change history', href: '/glossary/change-history' }, '.'] },
    { title: 'Full guide', body: ['Read our ', { label: 'Google Ads scripts: which ones to run', href: '/blog/google-ads-scripts' }, '.'] },
  ],
  faq: [
    { q: 'Do I need to be a developer to use scripts?', a: 'Google says entry-level JavaScript is enough, and you can start from its sample scripts.' },
    { q: 'How long can a script run?', a: 'Up to 30 minutes; some manager account scripts can run up to 60 minutes.' },
    { q: 'Can I undo what a script changed?', a: 'Google says changes made by scripts cannot be undone, so preview first.' },
  ],
  bottomLine:
    'Google Ads scripts automate repetitive work inside the account for free. Preview every script, watch the 30-minute limit and keep the logs.',
  related: ['google-ads-api', 'manager-account', 'change-history', 'google-ads-editor', 'bid-adjustments'],
  sources: [
    { label: 'Google Ads Help: Using scripts to make automated changes', href: G.help },
    { label: 'Google for Developers: Google Ads scripts overview', href: G.dev },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

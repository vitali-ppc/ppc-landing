import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Google Ads Editor Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/2484521',
  start: 'https://support.google.com/google-ads/editor/answer/9266767',
};

const term: GlossaryTerm = {
  slug: 'google-ads-editor',
  term: 'Google Ads Editor',
  heading: 'What is Google Ads Editor?',
  aliases: ['Google Ads Editor', 'google ads editor', 'Ads Editor', 'AdWords Editor'],
  short: 'A free desktop app to download Google Ads accounts, edit them offline in bulk and upload the changes',
  seoTitle: 'What Is Google Ads Editor? Bulk Edits Offline',
  description:
    'Google Ads Editor is a free desktop app for bulk changes. See how download, edit and post works, what it can do, an example and common mistakes.',
  definition:
    'Google Ads Editor is a free, downloadable application for managing Google Ads campaigns. You download one or more accounts, make changes offline, then upload them to Google Ads. It is built for bulk work: editing many keywords or ads at once, search and replace, copying between campaigns and managing several accounts.',
  takeaways: [
    'Download, edit offline, upload.',
    'Made for bulk changes.',
    'Download recent changes before editing.',
  ],
  simple:
    'Google Ads Editor is a spreadsheet of your account on your own computer. You fix many rows at once, then send them back.',
  rule: {
    title: 'How does Google Ads Editor work?',
    paragraphs: [
      [
        'The basic process: ',
        { label: 'download one or more accounts, make changes offline, then upload the changes', href: G.about },
        ' to Google Ads.',
      ],
      ['You can still edit in the Google Ads web interface. Download recent changes first, so Editor has the latest version of the account.'],
    ],
    example: [
      ['An advertiser renames a product in 40 ad groups. In Editor, search and replace changes the old name in every ad at once.'],
      ['The changes stay as a draft until they are posted, so they can be reviewed and undone before going live.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Ads Editor flow: download the account, edit in bulk offline with search and replace, review, then post changes to Google Ads',
  },
  share: 'Google Ads Editor: download, edit offline, post',
  tables: [
    {
      id: 'editor-features',
      title: 'What Google Ads Editor can do',
      intro: [["From Google's page about Google Ads Editor."]],
      head: ['Feature', 'Use'],
      rows: [
        ['Bulk editing', 'Many changes at once'],
        ['Search and replace', 'Same text across campaigns'],
        ['Copy or move', 'Between ad groups and campaigns'],
        ['Undo and redo', 'Fix mistakes before posting'],
        ['Offline work', 'Edit without a connection'],
      ],
    },
    {
      id: 'editor-vs-web',
      title: 'Google Ads Editor vs the web interface',
      intro: [['When to use which.']],
      head: ['Point', 'Editor', 'Web interface'],
      rows: [
        ['Best for', 'Bulk changes', 'Single changes and reports'],
        ['Works offline', 'Yes', 'No'],
        ['Changes go live', 'After you post', 'Right away'],
      ],
    },
  ],
  how: {
    title: 'How to start with Google Ads Editor',
    paragraphs: [
      [
        'Download Editor for your operating system, then add an account by ',
        { label: 'email address or customer ID', href: G.start },
        ', choose which campaigns to download and open the account.',
      ],
      ['It can manage, edit and view several accounts at the same time, and export or import files to share proposals.'],
    ],
    bullets: [
      ['Install Google Ads Editor.'],
      ['Download the account.'],
      ['Make changes in bulk.'],
      ['Review the draft, then upload.'],
    ],
  },
  mistakes: [
    { title: 'Editing an old copy', body: ['Download recent changes first.'] },
    { title: 'Forgetting to post', body: ['Offline changes are not live.'] },
    { title: 'Bulk replace without review', body: ['Check the changes before posting.'] },
  ],
  steps: [
    { title: 'Manage many accounts', body: ['See ', { label: 'manager account', href: '/glossary/manager-account' }, '.'] },
    { title: 'Automate with code', body: ['See ', { label: 'Google Ads API', href: '/glossary/google-ads-api' }, '.'] },
    { title: 'Edit keywords', body: ['See ', { label: 'keyword match types', href: '/glossary/keyword-match-types' }, '.'] },
  ],
  faq: [
    { q: 'Is Google Ads Editor free?', a: 'Yes. Google describes it as a free, downloadable application.' },
    { q: 'Does Google Ads Editor work offline?', a: 'Yes. You edit offline and upload the changes when you are ready.' },
    { q: 'Can I still use the web interface?', a: 'Yes. Download recent changes into Editor before you edit again.' },
  ],
  bottomLine:
    'Use Google Ads Editor for bulk changes: download the account, edit offline, review and post. Always download recent changes first so you do not overwrite newer edits.',
  related: ['manager-account', 'google-ads-api', 'keyword-match-types', 'responsive-search-ads'],
  sources: [
    { label: 'Google Ads Help: About Google Ads Editor', href: G.about },
    { label: 'Google Ads Editor Help: Get started with Google Ads Editor', href: G.start },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/6139186',
  create: 'https://support.google.com/google-ads/answer/7459399',
};

const term: GlossaryTerm = {
  slug: 'manager-account',
  term: 'Manager account',
  full: 'MCC',
  heading: 'What is a Google Ads manager account (MCC)?',
  aliases: ['manager account', 'Manager account', 'MCC', 'Google Ads manager account'],
  short: 'A separate Google Ads account that lets you view and manage many Google Ads accounts from one sign-in',
  seoTitle: 'What Is a Google Ads Manager Account (MCC)?',
  description:
    'A manager account (MCC) lets you manage many Google Ads accounts from one place. See how linking works, the 20-account limit, billing and ownership.',
  definition:
    'A Google Ads manager account, often called MCC, is a Google Ads account that lets you view and manage multiple Google Ads accounts, including other manager accounts, from one place. It is not an upgrade of your account but a new account you create. Agencies use it to manage clients with one sign-in.',
  takeaways: [
    'A new account, not an upgrade.',
    'One email can hold up to 20 Google Ads accounts.',
    'Clients can unlink at any time.',
  ],
  simple:
    'A manager account is a key ring. Each client keeps their own house, and you carry the keys to all of them on one ring.',
  rule: {
    title: 'How does a manager account work?',
    paragraphs: [
      [
        'Think of it as ',
        { label: 'an umbrella Google Ads account with several individual Google Ads accounts linked to it', href: G.about },
        '. You can link new and existing accounts, and other manager accounts.',
      ],
      ['You cannot change a client account\'s proprietary information, such as its sign-in details. Client users do not see the manager account or other linked accounts.'],
    ],
    example: [
      ['An agency enters a client\'s Customer ID and sends a link request. The client\'s users get an email invitation.'],
      ['When the client accepts, the account is linked automatically, and the agency sees it next to its other clients in one dashboard.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'An agency sends a link request by Customer ID; once the client accepts, the account appears in the manager account next to other clients',
  },
  share: 'MCC: many Google Ads accounts, one sign-in',
  tables: [
    {
      id: 'mcc-can',
      title: 'What a manager account can and cannot do',
      intro: [["From Google's page on manager accounts."]],
      head: ['Can', 'Cannot'],
      rows: [
        ['Manage campaigns in client accounts', "Change a client's sign-in details"],
        ['Compare performance across accounts', 'Stop a client from unlinking'],
        ['Use monthly invoicing for all accounts', 'Show clients other linked accounts'],
      ],
    },
    {
      id: 'mcc-who',
      title: 'Who needs a manager account?',
      intro: [["Google's guidance."]],
      head: ['Situation', 'Manager account?'],
      rows: [
        ['One account', 'Not needed'],
        ['Agency with client accounts', 'Yes'],
        ['More than 20 accounts on one email', 'Yes'],
        ['Monthly invoicing', 'Required'],
      ],
    },
  ],
  how: {
    title: 'How to set up a manager account',
    paragraphs: [
      [
        'Create it on the manager account homepage. The country, ',
        { label: 'time zone', href: G.create },
        ' and currency are permanent; client accounts keep billing in their own currencies.',
      ],
      [
        'Ownership of a client account lets the manager manage its user access, but the client still owns its data and ',
        { label: 'can terminate the relationship', href: G.about },
        ' by unlinking.',
      ],
    ],
    bullets: [
      ['Create the manager account.'],
      ['Link clients by Customer ID.'],
      ['Or create new accounts inside it.'],
      ['Give team members access levels.'],
    ],
  },
  mistakes: [
    { title: 'Expecting an upgrade', body: ['It is a separate new account.'] },
    { title: 'Wrong time zone or currency', body: ['They cannot be changed later.'] },
    { title: 'No ownership of clients', body: ['Without it you cannot manage their user access.'] },
  ],
  steps: [
    { title: 'Edit accounts in bulk', body: ['See ', { label: 'Google Ads Editor', href: '/glossary/google-ads-editor' }, '.'] },
    { title: 'Automate across accounts', body: ['See ', { label: 'Google Ads API', href: '/glossary/google-ads-api' }, '.'] },
    { title: 'Share budgets', body: ['See ', { label: 'shared budgets', href: '/glossary/shared-budgets' }, '.'] },
  ],
  faq: [
    { q: 'What does MCC mean in Google Ads?', a: 'MCC is the short name Google uses for manager accounts, as in "Manager Accounts (MCC)".' },
    { q: 'Do my clients see my other clients?', a: 'No. Client users do not see the manager account or other accounts linked to it.' },
    { q: 'Can a client remove my access?', a: 'Yes. Users with admin access can unlink their account from the manager account at any time.' },
  ],
  bottomLine:
    'A manager account gives one sign-in and one dashboard for many Google Ads accounts. Choose its time zone and currency carefully, and ask clients for ownership if you manage their access.',
  related: ['google-ads-editor', 'google-ads-api', 'shared-budgets', 'portfolio-bid-strategy'],
  sources: [
    { label: 'Google Ads Help: About Google Ads manager accounts', href: G.about },
    { label: 'Google Ads Help: Create a Google Ads manager account', href: G.create },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

import type { GlossaryTerm } from '../glossary-types';

// Facts from Advertising Policies Help, pages read in full on 2026-12-28.
const G = {
  verify: 'https://support.google.com/adspolicy/answer/9703665',
  transparency: 'https://support.google.com/adspolicy/answer/13733850',
};

const term: GlossaryTerm = {
  slug: 'advertiser-verification',
  term: 'Advertiser verification',
  heading: 'What is advertiser verification in Google Ads?',
  aliases: ['advertiser verification', 'Google Ads advertiser verification', 'advertiser identity verification', 'business operations verification', 'verified advertiser'],
  short: 'The Google Ads program where advertisers confirm who they are, after which their name and location appear in ad disclosures',
  seoTitle: 'Advertiser Verification in Google Ads: Why and How',
  description:
    'Advertiser verification confirms who runs your Google Ads account. See why accounts are selected, what happens to ads during verification, what becomes public and how long status updates take.',
  definition:
    'Advertiser verification is a Google Ads program where advertisers complete tasks, such as answering questions about their organization, to confirm their identity or business operations. Google will eventually require it from all advertisers. After verification, the name and location appear in ad disclosures and the Ads Transparency Center. Missing the deadline can restrict ads or pause the account.',
  takeaways: [
    'Confirms who is behind the ads.',
    'All advertisers will eventually need it.',
    'Your name and location become public.',
  ],
  simple:
    'Advertiser verification is showing your ID at the door: Google checks who you are before letting your ads keep running.',
  rule: {
    title: 'What happens when you are selected?',
    paragraphs: [
      [
        'Google notifies you in the account or by email, with a deadline. ',
        { label: 'When your account is selected for verification, some of your ads may be restricted', href: G.verify },
        ' until you finish.',
      ],
    ],
    example: [
      ['In some cases Google pauses the account until verification is complete, for example when it suspects policy violations like misleading representation.'],
      ['A name change or merger means verifying again.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Advertiser verification: Google selects the account, the advertiser completes tasks by a deadline, then name and location appear in ad disclosures',
  },
  share: 'Advertiser verification: show Google who you are',
  tables: [
    {
      id: 'verification-reasons',
      title: 'Why an account may be selected',
      intro: [["From Google's advertiser verification article."]],
      head: ['Reason', 'Example'],
      rows: [
        ['Transparency rollout', 'All advertisers will eventually verify'],
        ['Industry', 'Ads for financial services'],
        ['Behaviour or content', 'Labeled as potentially suspicious'],
        ['Brand queries', 'Running ads on brand-related searches'],
      ],
    },
    {
      id: 'verification-public',
      title: 'What becomes public',
      intro: [['Shown in the Ads Transparency Center.']],
      head: ['Information', 'Where'],
      rows: [
        ['Name and location', 'Ad disclosure'],
        ['Ad creatives, dates and locations served', 'Ads Transparency Center'],
        ['Name change history', 'Ads Transparency Center'],
      ],
    },
  ],
  how: {
    title: 'How it works',
    paragraphs: [
      [
        'Google asks for one or more tasks, like answering questions about your organization or submitting documents. Check progress on the account page; ',
        { label: 'it can take up to 5 business days', href: G.verify },
        ' for the status to update.',
      ],
      [
        'Your information is used to verify your identity or business operations and to show an ',
        { label: 'ad disclosure', href: G.transparency },
        ' with your name and location.',
      ],
    ],
    bullets: [
      ['Watch for the notification and deadline.'],
      ['Check the status on the account page.'],
      ['Verify again after a name change.'],
    ],
  },
  mistakes: [
    { title: 'Ignoring the deadline', body: ['Ads can be restricted or paused.'] },
    { title: 'Skipping re-verification', body: ['A name change or merger needs it again.'] },
    { title: 'Trying to avoid it', body: ['Circumventing verification can pause the account.'] },
  ],
  steps: [
    { title: 'Public ad library', body: ['See ', { label: 'Ads Transparency Center', href: '/glossary/google-ads-transparency-center' }, '.'] },
    { title: 'Ad rules', body: ['See ', { label: 'Google Ads policies', href: '/glossary/google-ads-policies' }, '.'] },
    { title: 'Ad status', body: ['See ', { label: 'ad eligibility', href: '/glossary/ad-eligibility' }, '.'] },
  ],
  faq: [
    { q: 'Do all advertisers need to verify?', a: 'Eventually, yes. Google is rolling it out gradually as part of its transparency efforts.' },
    { q: 'What happens to my ads during verification?', a: 'Some ads may be restricted, and in some cases the account is paused until verification is complete.' },
    { q: 'How long does the status take to update?', a: 'Up to 5 business days. Google notifies you if more information is needed.' },
  ],
  bottomLine:
    'Advertiser verification shows Google and users who is behind the ads. Act on the notification before the deadline, keep names consistent, and verify again after any name change.',
  related: ['google-ads-transparency-center', 'google-ads-policies', 'ad-eligibility', 'brand-safety', 'google-ads-billing'],
  sources: [
    { label: 'Advertising Policies Help: Advertiser verification', href: G.verify },
    { label: 'Advertising Policies Help: Ads transparency', href: G.transparency },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

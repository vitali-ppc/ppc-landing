import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  status: 'https://support.google.com/google-ads/answer/1722129',
  review: 'https://support.google.com/google-ads/answer/1722120',
};

const term: GlossaryTerm = {
  slug: 'ad-eligibility',
  term: 'Ad eligibility',
  heading: 'What is ad eligibility in Google Ads?',
  aliases: ['ad eligibility', 'Ad eligibility', 'ad status', 'ad approval status', 'disapproved ad'],
  short: 'Whether an ad may show after policy review: Eligible, Eligible (limited), Disapproved or Not eligible',
  seoTitle: 'What Is Ad Eligibility in Google Ads? Ad Statuses',
  description:
    'Ad eligibility is whether your ad may show after Google\'s policy review. See every ad status, how long review takes and what to do when an ad cannot run.',
  definition:
    'Ad eligibility is whether a Google Ads ad is allowed to show, shown in the Status column of the Ads page. After policy review an ad is Eligible, Eligible (limited), Disapproved or Not eligible. Most reviews finish within one business day, and any edit to the ad starts the review again.',
  takeaways: [
    'Most reviews take one business day.',
    'Eligible (limited): runs, but not everywhere.',
    'Any edit restarts the review.',
  ],
  simple:
    'Every ad goes through a door check before it goes on stage. Eligible means come in. Limited means only some rooms. Disapproved means not tonight.',
  rule: {
    title: 'How does an ad become eligible?',
    paragraphs: [
      [
        'After you create or edit an ad, review starts automatically and checks the ',
        { label: 'headline, description, keywords, destination, and any images and video', href: G.review },
        '. During review the status is "Under review".',
      ],
      ['If the ad passes, it becomes Eligible and starts to run. If it breaks a policy, it becomes Disapproved and cannot show anywhere.'],
    ],
    example: [
      ['You publish a new ad on Monday morning. It shows "Under review", and most reviews finish within one business day, so expect a result by Tuesday morning.'],
      ['If it comes back "Eligible (limited)" because of trademark use, it runs, but not in all situations.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'A new ad is Under review for about one business day, then becomes Eligible, Eligible (limited) or Disapproved',
  },
  share: 'Ad eligibility: can this ad run?',
  tables: [
    {
      id: 'ad-statuses',
      title: 'Ad statuses after review',
      intro: [["From Google's page on ad status."]],
      head: ['Status', 'Can it run?', 'Why'],
      rows: [
        ['Eligible', 'Yes', 'Complies with policies'],
        ['Eligible (limited)', 'Partly', 'Policy limits, e.g. trademarks'],
        ['Disapproved', 'No', 'Content or site breaks policy'],
        ['Not eligible', 'No', 'Campaign or ad group not active'],
      ],
    },
    {
      id: 'ad-statuses-yours',
      title: 'Ad statuses you control',
      intro: [['Not related to review.']],
      head: ['Status', 'Means'],
      rows: [
        ['Paused', 'You paused it'],
        ['Pending', 'Scheduled to start later'],
        ['Ended', 'Past its end date'],
        ['Removed', 'You removed it'],
      ],
      outro: [['See ', { label: 'campaign status', href: '/glossary/campaign-status' }, ' for the campaign level.']],
    },
  ],
  how: {
    title: 'How ad review works in Google Ads',
    paragraphs: [
      [
        'Find the status in the Status column of the Ads page. ',
        { label: 'Most reviews are completed within one business day', href: G.status },
        ', but complex ones take longer. Paused ads are reviewed too, so they can run as soon as you unpause them.',
      ],
      [
        'Google may re-review an approved ad when the ad, its site or the account is flagged. ',
        { label: 'While an ad is under re-review, the ad doesn\'t serve', href: G.review },
        ', even if the status shows Eligible (limited). A re-review is not a decision and cannot be appealed; a disapproval after it can.',
      ],
    ],
    bullets: [
      ['Open Ads in the Campaigns menu.'],
      ['Read the Status column.'],
      ['For Disapproved, read the policy named.'],
      ['Fix the ad or site, or appeal.'],
    ],
  },
  mistakes: [
    { title: 'Editing during review', body: ['Each change restarts review and adds delay.'] },
    { title: 'Ignoring Eligible (limited)', body: ['The ad misses part of its audience.'] },
    { title: 'Launching on the sale day', body: ['Schedule ads ahead so review finishes first.'] },
    { title: 'Eligible but not running', body: ['Check whether the campaign is paused.'] },
  ],
  steps: [
    {
      title: 'Check the campaign',
      body: ['See ', { label: 'campaign status', href: '/glossary/campaign-status' }, '.'],
    },
    {
      title: 'Check the landing page',
      body: ['See ', { label: 'landing page', href: '/glossary/landing-page' }, '.'],
    },
    {
      title: 'Check ad quality',
      body: ['See ', { label: 'Ad Strength', href: '/glossary/ad-strength' }, '.'],
    },
  ],
  faq: [
    { q: 'What does Eligible (limited) mean?', a: 'The ad can run, but not in all situations because of policy restrictions such as trademark use or gambling content.' },
    { q: 'How long does ad review take?', a: 'Most ads are reviewed within one business day; more complex reviews can take longer.' },
    { q: 'Why is my Eligible ad not showing?', a: 'Check that its campaign is not paused. During a re-review an ad does not serve either.' },
  ],
  bottomLine:
    'Read the Status column before you judge an ad. Publish ahead of key dates so review can finish, avoid edits during review, and fix or appeal anything Disapproved.',
  related: ['campaign-status', 'ad-strength', 'landing-page', 'responsive-search-ads'],
  sources: [
    { label: 'Google Ads Help: Find your ad status', href: G.status },
    { label: 'Google Ads Help: About the ad review process', href: G.review },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

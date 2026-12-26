import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/6379332',
  policy: 'https://support.google.com/adspolicy/answer/6299717',
  guide: 'https://support.google.com/google-ads/answer/10550383',
  data: 'https://support.google.com/google-ads/answer/6334160',
  process: 'https://support.google.com/google-ads/answer/7474263',
  best: 'https://support.google.com/google-ads/answer/10010286',
  size: 'https://support.google.com/google-ads/answer/7476585',
  fix: 'https://support.google.com/google-ads/answer/9377719',
  api: 'https://developers.google.com/google-ads/api/docs/remarketing/audience-segments/customer-match/get-started',
};

const term: GlossaryTerm = {
  slug: 'customer-match',
  term: 'Customer Match',
  heading: 'What is Customer Match in Google Ads?',
  aliases: ['Customer Match'],
  short: 'A way to upload your own customer list to Google Ads and reach, or exclude, those people',
  seoTitle: 'What Is Customer Match in Google Ads? Rules and Uses',
  description:
    'Customer Match uses your own customer emails and phones in Google Ads. Who can use it, how big the list must be, what a normal match rate is, and examples.',
  definition:
    'Customer Match is a Google Ads feature that lets you use contact data your customers gave you, such as emails, phone numbers and addresses. Google compares the list with its signed-in users, and you can then show ads to the people it finds, exclude them, or give the list to automated bidding as a signal.',
  takeaways: [
    'Every account with a clean policy and payment history can use lists for observation and exclusion. Targeting needs 90 days of history and more than $50,000 spent in total.',
    'A list needs at least 100 active members to serve, and a person stays on it for 540 days at most.',
    'Most advertisers see a match rate between 29% and 62%, so expect about half of your list to be found.',
  ],
  simple:
    'You bring a guest list to a big hotel and ask the reception which of these people are staying there tonight. They tell you only how many, not who. Then you can ask them to put a card under those doors, or to skip those doors because these guests already bought.',
  rule: {
    title: 'Who can use Customer Match, and for what?',
    paragraphs: [
      [
        'The rules have two levels. ',
        { label: 'The policy page', href: G.policy },
        ' asks every account for a good history of policy compliance and payments. That opens observation and exclusions. Targeting the list directly and setting manual bid adjustments for it also needs 90 days in Google Ads and more than $50,000 of total spend.',
      ],
      [
        'The data must be yours. It has to come from people who gave it to you directly, for example at checkout or in a sign-up form. Bought lists are not allowed, and neither is data about ',
        { label: 'children under 13', href: G.policy },
        '. For people in the European Economic Area you also need consent: without it Google ',
        { label: 'does not process the record', href: G.api },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a coffee shop online has 5,000 buyers with an email. It uploads the list, and Google finds 2,250 of them: a match rate of 2,250 / 5,000 = 45%. The account has spent $18,000 so far, so it cannot target the list, but it can exclude it.',
      ],
      [
        'Its campaign for new customers costs $3,000 a month, and 12% of the clicks come from people who already buy. After the exclusion $3,000 x 12% = $360 a month goes to new people instead. Only matched buyers are excluded, so in real life the effect is smaller: at 45% it is about $162.',
      ],
    ],
  },
  diagram: {
    height: 460,
    alt: 'Customer Match: 5,000 customer emails are hashed and compared with Google accounts, 2,250 are found, a 45% match rate, then the list is used to exclude, observe or target',
  },
  share: 'Your customer list, matched to Google users',
  tables: [
    {
      id: 'customer-match-access',
      title: 'What does your account need for each use?',
      intro: [['Check your lifetime spend before you plan a campaign around a list.']],
      head: ['Use', 'Clean history', '90 days and $50,000'],
      rows: [
        ['Exclude the list', 'Needed', 'Not needed'],
        ['Observe the list', 'Needed', 'Not needed'],
        ['Target the list', 'Needed', 'Needed'],
        ['Manual bid adjustments', 'Needed', 'Needed'],
      ],
      outro: [
        [
          'With observation nothing changes in who sees the ad. You only see how buyers on the list behave compared with everybody else.',
        ],
      ],
    },
    {
      id: 'customer-match-ideas',
      title: 'Which customer lists are worth uploading?',
      intro: [['One big list of all contacts teaches you little. Split it by what you would do differently.']],
      head: ['List', 'What to do with it', 'Refresh'],
      rows: [
        ['All buyers', 'Exclude from new customer campaigns', 'Weekly'],
        ['Best buyers by profit', 'Signal for finding similar people', 'Monthly'],
        ['Bought once, 6+ months ago', 'Offer to come back', 'Monthly'],
        ['Leads that did not buy', 'Another message on Search', 'Weekly'],
      ],
      outro: [
        ['The refresh periods are our rule of thumb, not a Google requirement. A connected CRM or shop can do it for you.'],
      ],
    },
  ],
  how: {
    title: 'How does Customer Match work in Google Ads?',
    paragraphs: [
      [
        'Contact details are turned into a code with the SHA-256 method before matching. You can do it yourself, or Google Ads does it during the upload. Google then compares the codes with those of its own accounts. You see the size of the list and the match rate, never the names.',
      ],
      [
        'Google says it uses the file ',
        { label: 'only for matching and policy checks', href: G.data },
        ', does not share it with other advertisers, and deletes it afterwards. Matching can take ',
        { label: 'up to 48 hours', href: G.process },
        ', so upload the list a few days before the sale starts.',
      ],
      [
        'With ',
        { label: 'Smart Bidding', href: '/glossary/smart-bidding' },
        ' and optimized targeting in YouTube campaigns (Google says in-feed and Search ads will follow), Google can use all Customer Match lists in the account by itself, even those you never added to a campaign. You can switch this off in the account settings. With manual bidding the lists ',
        { label: 'are not used this way', href: G.guide },
        '.',
      ],
    ],
    bullets: [
      ['You export emails, phones or names with addresses from your shop or CRM.'],
      ['The data is hashed and uploaded as a file, through the API or a connected partner.'],
      ['Google matches it with signed-in users and builds the segment.'],
      ['When at least 100 members are active, the list can serve on Search, YouTube, Gmail and Display.'],
      ['After 540 days without a refresh a member drops out.'],
    ],
  },
  mistakes: [
    {
      title: 'Uploading once and forgetting',
      body: [
        'People stay on the list for ',
        { label: '540 days at most', href: G.fix },
        ', and new buyers do not add themselves. After a year of silence you exclude old customers and pay for the recent ones.',
      ],
    },
    {
      title: 'Judging a list by its match rate',
      body: [
        'The rate tells you whether the data is complete and well formatted, not whether the list will sell. Google puts most advertisers ',
        { label: 'between 29% and 62%', href: G.best },
        '. Add phone and address to raise it.',
      ],
    },
    {
      title: 'Starting with a tiny list',
      body: [
        'Of 150 contacts maybe 70 are matched and fewer are active, so nothing serves. Upload the widest useful list first and split it later.',
      ],
    },
    {
      title: 'Forgetting consent',
      body: [
        'A purchase is not automatically permission for ads. Check your privacy policy and the consent field, above all for customers in Europe.',
      ],
    },
  ],
  steps: [
    {
      title: 'Check what your account may do',
      body: ['Look at lifetime spend and account age. Below the threshold, plan for exclusion and observation only.'],
    },
    {
      title: 'Prepare a clean file',
      body: ['Emails in lower case without spaces, phones with the country code, names and addresses in separate columns. Remove people who refused marketing.'],
    },
    {
      title: 'Upload it as a customer list in Google Ads',
      body: ['Create a customer list, choose the file, confirm the policy, wait up to two days and read the match rate.'],
    },
    {
      title: 'Exclude buyers from one campaign first',
      body: [
        'It is the simplest use with a clear result. Watch new orders and ',
        { label: 'ROAS', href: '/glossary/roas' },
        ' for a month: ROAS may fall a little, because easy repeat orders leave the campaign.',
      ],
    },
  ],
  faq: [
    {
      q: 'How big must a Customer Match list be?',
      a: 'At least 100 active members for lists uploaded or refreshed after February 1, 2024. Because only part of a file is matched, a few hundred contacts are a realistic minimum.',
    },
    {
      q: 'What is a good match rate?',
      a: 'Google says most advertisers are between 29% and 62%. A lower rate usually means old contacts, one type of data only, or bad formatting.',
    },
    {
      q: 'Is Customer Match the same as remarketing?',
      a: 'No. Remarketing collects visitors with a tag on your site. Customer Match uses contact data people gave you, so it also reaches buyers who never came through the site.',
    },
    {
      q: 'Can I use a bought email list?',
      a: 'No. The policy allows only data that customers shared with you directly.',
    },
  ],
  bottomLine:
    'Customer Match turns your own buyer list into something Google Ads can act on. Start with excluding existing customers, refresh the list regularly, and use targeting later, when the account has the history and spend for it.',
  related: ['demand-gen', 'smart-bidding', 'performance-max', 'bid-adjustments', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: About Customer Match', href: G.about },
    { label: 'Google Advertising Policies: Customer Match policy', href: G.policy },
    { label: 'Google Ads Help: Your guide to Customer Match', href: G.guide },
    { label: 'Google Ads Help: How Google uses Customer Match data', href: G.data },
    { label: 'Google Ads Help: About the customer matching process', href: G.process },
    { label: 'Google Ads Help: Customer Match best practices', href: G.best },
    { label: 'Google Ads Help: About your data segment compatibility (list size)', href: G.size },
    { label: 'Google Ads Help: Fix issues with Customer Match lists', href: G.fix },
    { label: 'Google for Developers: Get started with Customer Match', href: G.api },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

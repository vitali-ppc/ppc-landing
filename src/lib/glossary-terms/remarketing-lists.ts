import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  how: 'https://support.google.com/google-ads/answer/2472738',
  about: 'https://support.google.com/google-ads/answer/2453998',
};

const term: GlossaryTerm = {
  slug: 'remarketing-lists',
  term: 'Remarketing lists',
  heading: 'What are remarketing lists in Google Ads?',
  aliases: ['remarketing lists', 'remarketing list', 'Remarketing lists', 'your data segments', 'data segments'],
  short: 'Lists of people who visited your site or used your app, now called "your data" segments',
  seoTitle: 'What Are Remarketing Lists in Google Ads?',
  description:
    'Remarketing lists, now "your data" segments, collect past visitors so you can show them ads again. See sizes, membership duration and an example.',
  definition:
    'A remarketing list is a group of people who visited your website or used your app, collected by the Google tag under rules you set, so you can show them ads again. Google Ads now calls remarketing "your data" and these lists "data segments". Each person stays on the list for a membership duration you choose.',
  takeaways: [
    'Needs at least 100 active users in 30 days to serve.',
    'Membership: 30 days by default, 540 days at most.',
    'Pick a duration close to your sales cycle.',
  ],
  simple:
    'A shop assistant remembers who looked at the sofa last week and waves when they walk past again. A remarketing list is that memory, with an end date you choose.',
  rule: {
    title: 'How does a remarketing list fill up?',
    paragraphs: [
      [
        'Visitors join ',
        { label: 'within seconds after visiting a page', href: G.how },
        ' with the Google tag that matches your rule. Each new visit resets their clock, so they stay for the full membership duration again.',
      ],
      ['A new list starts empty. It only grows as people visit after you create it.'],
    ],
    example: [
      [
        "Google's example: an airline creates a \"Flight deals\" segment with a ",
        { label: '30-day membership and a rule for URLs ending in flight-deals.html', href: G.how },
        '.',
      ],
      ['Everyone who opens that page joins, and the airline shows them flight deal ads for 30 days after their last visit.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: visitors to a page ending in flight-deals.html join a Flight deals segment for 30 days and see flight deal ads",
  },
  share: 'Remarketing lists: past visitors, a set number of days',
  tables: [
    {
      id: 'list-size',
      title: 'How big must a remarketing list be?',
      intro: [["Minimum sizes from Google's page on how data segments work."]],
      head: ['Network', 'Minimum to serve', 'Max. duration'],
      rows: [
        ['Display Network', '100 active users, 30 days', '540 days'],
        ['Google Search', '100 active users, 30 days', '540 days'],
        ['YouTube', '100 active users, 30 days', 'Not listed'],
      ],
      outro: [
        ['Customer lists uploaded before February 1, 2024 still need 1,000 matched users. See ', { label: 'Customer Match', href: '/glossary/customer-match' }, '.'],
      ],
    },
    {
      id: 'list-duration',
      title: 'What membership duration should you choose?',
      intro: [["Google's guidance: about the length of your sales cycle."]],
      head: ['Business', 'Google example', 'Why'],
      rows: [
        ['Movie tickets', 'A few days', 'Quick decision'],
        ['Cars', 'A few months', 'Long decision'],
        ['Valentine gifts', 'A year plus a few days', 'Reach them next year'],
      ],
    },
  ],
  how: {
    title: 'How are remarketing lists used in Google Ads?',
    paragraphs: [
      [
        'You can ',
        { label: 're-engage people who have previously interacted with your brand', href: G.about },
        ': website visitors, app users, YouTube viewers, people who sent your lead form, and Customer Match lists of your own contacts. Dynamic remarketing shows them the products they viewed.',
      ],
      [
        'If you change the duration, it applies to everyone already on the list: shortening 60 days to 30 removes people who joined 31 to 60 days ago. A list not used in targeting for 540 days is closed automatically, and a campaign that targets a closed or revoked list stops serving.',
      ],
      ['In Performance Max and other optimized targeting, your lists act as signals, so ads can reach people outside them.'],
    ],
    bullets: [
      ['Install the Google tag on every page.'],
      ['Create a segment with a rule, such as a URL.'],
      ['Set the membership duration.'],
      ['Wait for 100 active users.'],
      ['Add the segment to campaign targeting.'],
    ],
  },
  mistakes: [
    { title: 'One list for everyone', body: ['A cart abandoner and a blog reader need different ads.'] },
    { title: 'Default 30 days for a long sale', body: ['Match the duration to the sales cycle.'] },
    { title: 'Shortening an active list', body: ['Everyone older than the new duration drops off at once.'] },
    { title: 'Leaving lists unused', body: ['After 540 days unused they close.'] },
  ],
  steps: [
    {
      title: 'Add your contacts',
      body: ['Use ', { label: 'Customer Match', href: '/glossary/customer-match' }, ' for buyers and leads.'],
    },
    {
      title: 'Cap how often they see you',
      body: ['See ', { label: 'frequency capping', href: '/glossary/frequency-capping' }, '.'],
    },
    {
      title: 'Use lists as signals',
      body: ['See ', { label: 'audience signals', href: '/glossary/audience-signals' }, ' in Performance Max.'],
    },
  ],
  faq: [
    { q: 'What is a remarketing list?', a: 'A group of people who visited your site or used your app, collected under rules you set, so you can show them ads again.' },
    { q: 'What are remarketing lists called now?', a: 'Google Ads now calls remarketing "your data" and the lists "data segments".' },
    { q: 'How long does someone stay on a list?', a: '30 days by default and up to 540 days on Display and Search, reset every time they visit again.' },
    { q: 'Why is my list not serving?', a: 'It needs at least 100 active users in the last 30 days, and a closed or revoked list stops the campaign.' },
  ],
  bottomLine:
    'Build remarketing lists by intent, set the duration to your sales cycle, and wait for 100 active users before you judge them. In Performance Max they guide the AI rather than fence it.',
  related: ['customer-match', 'first-party-data', 'audience-signals', 'frequency-capping'],
  sources: [
    { label: 'Google Ads Help: How your data segments work', href: G.how },
    { label: 'Google Ads Help: About your data segments', href: G.about },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;

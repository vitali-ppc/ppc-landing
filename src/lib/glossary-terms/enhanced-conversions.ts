import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below. The hash in the example is the real
// SHA-256 of anna@example.com.
const G = {
  about: 'https://support.google.com/google-ads/answer/9888656',
  tag: 'https://support.google.com/google-ads/answer/13258081',
  gtm: 'https://support.google.com/google-ads/answer/13262500',
  policy: 'https://support.google.com/adspolicy/answer/9755941',
  impact: 'https://support.google.com/google-ads/answer/10868881',
  api: 'https://developers.google.com/google-ads/api/docs/conversions/enhanced-conversions/overview',
};

const term: GlossaryTerm = {
  slug: 'enhanced-conversions',
  term: 'Enhanced conversions',
  heading: 'What are enhanced conversions in Google Ads?',
  inline: 'enhanced conversions',
  aliases: ['enhanced conversions', 'Enhanced conversions', 'Enhanced Conversions'],
  short: 'Sending a customer\'s hashed email or phone with a conversion, so Google can match more sales to ads',
  seoTitle: 'What Are Enhanced Conversions in Google Ads?',
  description:
    'Enhanced conversions send a hashed email or phone with each sale, so Google Ads finds conversions that cookies miss. How it works, web vs. leads, and setup.',
  definition:
    'Enhanced conversions are an addition to Google Ads conversion tracking. When someone buys or fills in a form, your site also sends their email, phone or address in a coded form (a hash). Google compares it with signed-in accounts that clicked or saw your ad, and finds sales that the normal tag missed.',
  takeaways: [
    'They do not create new sales. They show sales that already happened and were not connected to an ad.',
    'The data is hashed with SHA-256 before Google gets it: the code cannot be turned back into an email.',
    'Since April 2026 web and leads share one setting, so you no longer choose between separate methods.',
  ],
  simple:
    'You and a friend want to know if you have the same person in your phone books, but you do not want to show each other the names. So both of you turn every name into a secret code by the same rule and compare only the codes. If two codes are equal, it is the same person. Nobody read a name.',
  rule: {
    title: 'How does Google match a sale to an ad click?',
    paragraphs: [
      [
        'The normal tag depends on a cookie that was saved when the person clicked the ad. If the cookie is gone, or the person clicked on the phone and bought on a laptop, the link can break. Enhanced conversions add a second way: the email the customer typed at checkout.',
      ],
      [
        'Before it leaves, the email is cleaned and ',
        { label: 'hashed with a one-way algorithm called SHA256', href: G.about },
        '. For example, anna@example.com becomes a code that starts with f7d54c22dda5. The same email always gives the same code, so Google can compare it with the codes of ',
        { label: 'signed-in Google accounts that engaged with your ads', href: G.about },
        '.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): ads bring a shop 100 orders of $100 in a month and cost $2,000. The normal tag connects 82 of them. Google Ads shows $8,200 / $2,000 = a ROAS of 4.1. With enhanced conversions 11 more orders are matched, 93 in total, and ROAS shows 4.65.',
      ],
      [
        'The shop did not earn one dollar more: it was 100 orders before and after. What changed is the picture. The campaign that looked weak because its buyers use two devices now gets its credit, and automatic bidding learns from 93 sales instead of 82.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Enhanced conversions example: of 100 orders from ads the normal tag finds 82, the hashed email matches 11 more, and 7 stay unmatched, so Google Ads reports 93',
  },
  share: 'Email > secret code > match with an ad click',
  tables: [
    {
      id: 'web-vs-leads',
      title: 'Enhanced conversions for web or for leads?',
      intro: [['The idea is the same. The difference is where the sale happens.']],
      head: ['What you compare', 'For web', 'For leads'],
      rows: [
        ['The sale happens', 'On your site', 'Later: phone, office, contract'],
        ['Data comes from', 'The checkout page', 'The form, then your CRM'],
        ['What you send', 'Hashed email with the order', 'Hashed email with the closed deal'],
        ['Typical user', 'Online shop', 'Services, B2B, real estate'],
        ['It improves', 'Online sales in reports', 'Which leads became customers'],
      ],
      outro: [
        [
          'In April 2026 Google ',
          { label: 'put both into a single setting', href: G.gtm },
          ', and it accepts data from the website tag, Data Manager and the API at the same time.',
        ],
      ],
    },
    {
      id: 'what-to-hash',
      title: 'Which customer data is hashed?',
      intro: [['Email is the most useful field. The others help when there is no email.']],
      head: ['Field', 'Hashed?', 'Prepare it like this'],
      rows: [
        ['Email', 'Yes', 'Small letters, no spaces'],
        ['Phone', 'Yes', 'With country code: +1...'],
        ['First and last name', 'Yes', 'Small letters, no spaces around'],
        ['Street address', 'Yes', 'Together with name and zip'],
        ['City, state, zip, country', 'No', 'Send as plain text'],
      ],
      outro: [
        [
          'The list is from ',
          { label: 'Google\'s policy page on enhanced conversion data', href: G.policy },
          '. If you use the Google tag, it can clean and hash the fields for you, so the table matters mostly when a developer sends the data by hand.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do enhanced conversions work in Google Ads?',
    paragraphs: [
      [
        'They work on top of conversion tracking, not instead of it. You still need a working tag and a conversion action. In the ',
        { label: 'Google tag', href: G.tag },
        ' or in Google Tag Manager you say where on the page the email is, and the tag sends its hash together with the conversion.',
      ],
      [
        'You will not see a jump the next morning. Google needs ',
        { label: 'up to 30 days', href: G.impact },
        ' before the effect shows in your reports. Then the Status of the conversion action shows, on hover, when enhanced conversions started counting and what share of reported conversions they added. That card stays for 30 days. If you compare months later on, remember that part of the growth is better counting and not better sales.',
      ],
      [
        'Two conditions are not technical. You have to ',
        { label: 'accept the customer data terms', href: G.api },
        ' in Google Ads, and you need the right to share the data: say it in your privacy policy, and in countries that require it, ask for consent first. Hashing makes the data safer, but it does not replace permission. For new connections through the API there is one more detail: since June 15, 2026 they ',
        { label: 'have to use the Data Manager API', href: G.api },
        '.',
      ],
    ],
    bullets: [
      ['A person sees or clicks your ad while signed in to Google.'],
      ['Later they buy on your site and type their email.'],
      ['Your tag turns the email into a code and sends it with the order.'],
      ['Google compares the code with the codes of its own users.'],
      ['If one matches and that person engaged with your ad, the sale is added to the campaign.'],
    ],
  },
  mistakes: [
    {
      title: 'Reading more conversions as more sales',
      body: ['The first month after setup looks better because fewer sales are lost in tracking. Check your shop\'s own order count before you raise budgets.'],
    },
    {
      title: 'The email is not on the page where the tag fires',
      body: ['Many shops have a thank-you page without the email. The tag then sends nothing, and no error is visible in the campaign. The diagnostics report shows it.'],
    },
    {
      title: 'Hashing without cleaning first',
      body: ['"Anna@Example.com" and "anna@example.com" give completely different codes. Small letters and no spaces first, hash second.'],
    },
    {
      title: 'Turning it on over a broken base',
      body: [
        'If purchases are counted twice, enhanced conversions do not repair that. Fix ',
        { label: 'conversion tracking', href: '/glossary/conversion-tracking' },
        ' first.',
      ],
    },
  ],
  steps: [
    {
      title: 'Check that your purchase action works',
      body: ['Compare last week\'s orders in the shop with the conversions in Google Ads. If the numbers are far apart in either direction, solve this first.'],
    },
    {
      title: 'Accept the terms and turn it on',
      body: [
        'In Google Ads open Goals, then Settings, find the customer data terms and enhanced conversions. ',
        { label: 'Google\'s guide for the Google tag', href: G.tag },
        ' has the screens.',
      ],
    },
    {
      title: 'Point the tag to the email',
      body: [
        'Automatic detection is the quickest way. A variable from your shop system is more reliable. Our guide to ',
        { label: 'enhanced conversions in Google Ads', href: '/blog/enhanced-conversions-google-ads' },
        ' compares the methods.',
      ],
    },
    {
      title: 'Look at diagnostics after about three days',
      body: ['Open the conversion action and its Diagnostics tab. Then wait for a full month before you compare results or change targets.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check shows whether enhanced conversions are turned on in your account, together with your primary actions, the counting setting, purchase values and auto-tagging. It does not see any customer data.',
  },
  faq: [
    {
      q: 'Where do I turn on enhanced conversions?',
      a: 'It is a setting inside Google Ads conversion tracking, under Goals, Settings.',
    },
    {
      q: 'Can Google read my customers\' emails?',
      a: 'It receives a code made with SHA-256, not the email. The code can be compared with other codes but not turned back.',
    },
    {
      q: 'How long until enhanced conversions work?',
      a: 'Diagnostics fill within a few days. For the effect in reports Google gives up to 30 days.',
    },
    {
      q: 'Do I need consent for enhanced conversions?',
      a: 'You need the right to share the data under your local law and Google\'s customer data terms. In countries with consent rules, ask before the tag sends anything.',
    },
  ],
  bottomLine:
    'Enhanced conversions give Google Ads a second way to recognise a buyer: a coded email instead of a cookie. Fix basic tracking first, turn them on once, check diagnostics, and treat the higher number as better counting and not as growth.',
  related: ['conversion-tracking', 'attribution-modeling', 'gclid', 'customer-match', 'value-based-bidding'],
  sources: [
    { label: 'Google Ads Help: About enhanced conversions', href: G.about },
    { label: 'Google Ads Help: Set up enhanced conversions for web using the Google tag', href: G.tag },
    { label: 'Google Ads Help: Set up enhanced conversions for web using Google Tag Manager', href: G.gtm },
    { label: 'Google Ads Help: Enhanced conversions for web impact results', href: G.impact },
    { label: 'Google Advertising Policies: How Google uses enhanced conversion data', href: G.policy },
    { label: 'Google for Developers: Offline and enhanced conversions', href: G.api },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

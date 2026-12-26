import type { GlossaryTerm } from '../glossary-types';

// Facts from Tag Manager Help and Google Ads Help, pages read in full on 2026-12-26.
const G = {
  sst: 'https://support.google.com/tagmanager/answer/13387731',
  gateway: 'https://support.google.com/google-ads/answer/16214371',
};

const term: GlossaryTerm = {
  slug: 'server-side-tagging',
  term: 'Server-side tagging',
  heading: 'What is server-side tagging?',
  aliases: ['server-side tagging', 'Server-side tagging', 'server side tagging', 'server-side GTM', 'sGTM', 'server-side tracking'],
  short: 'Sending tracking data from the browser to your own server first, which then passes it on to Google and others',
  seoTitle: 'What Is Server-Side Tagging? Client vs Server-Side',
  description:
    'Server-side tagging sends tracking data to your own server first, then on to Google. See how it differs from client-side tagging and what it gives you.',
  definition:
    'Server-side tagging is a Google Tag Manager setup where the website sends tracking data to a server container you own in the cloud, instead of straight to Google and other vendors. The server then cleans the data and sends it on. It means less code in the browser, more control over personal data and better data quality.',
  takeaways: [
    'Two containers: a web container on the site and a server container in the cloud.',
    'The browser sends one request per event; the server sends one to each vendor.',
    'You can remove personal data on the server before anything reaches a vendor.',
  ],
  simple:
    'Without it, your website posts a letter to every company itself. With it, your website gives one letter to your own post office, which checks it and sends copies to each company.',
  rule: {
    title: 'How does server-side tagging differ from client-side?',
    paragraphs: [
      [
        'In client-side tagging ',
        { label: 'one container sits on the website', href: G.sst },
        ', and the browser sends a separate request to each Google product or partner. In server-side tagging the web container sends everything to a server container, and the server sends it on.',
      ],
      [
        'Google names three benefits: ',
        { label: 'less load on the browser, control over what data is shared, and better data quality', href: G.sst },
        '.',
      ],
    ],
    example: [
      [
        'Example: a shop sends each purchase to Google Ads, Google Analytics and two other partners. Client-side, the shopper\'s browser sends 4 requests for that one purchase.',
      ],
      [
        'Server-side, the browser sends 1 request to the shop\'s server, and the server sends the 4. Three fewer requests in the browser for every event, and the shop sees all data before it leaves.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Server-side tagging example: one purchase goes to 4 vendors. Client-side the browser sends 4 requests. Server-side the browser sends 1 request to your server, and the server sends the 4',
  },
  share: 'Browser to your server, your server to Google',
  tables: [
    {
      id: 'client-vs-server',
      title: 'Client-side vs server-side tagging',
      intro: [['From Google Tag Manager Help.']],
      head: ['Point', 'Client-side', 'Server-side'],
      rows: [
        ['Containers', 'One, on the site', 'Web plus server'],
        ['Requests per event', 'One per vendor', 'One to your server'],
        ['Control over data', 'Low', 'Full, on the server'],
        ['Needs a cloud server', 'No', 'Yes'],
      ],
      outro: [['Server-side does not replace the web container. It adds a server behind it.']],
    },
    {
      id: 'sst-vs-gateway',
      title: 'Server-side tagging vs Google tag gateway',
      intro: [['Two ways to run Google tags through your own domain.']],
      head: ['Point', 'Server-side tagging', 'Google tag gateway'],
      rows: [
        ['What it does', 'Server processes the data', 'Loads tags via your domain'],
        ['Setup', 'Server container in the cloud', 'Your CDN or web server'],
        ['Works with', 'Many vendors', 'Google tags'],
      ],
      outro: [
        [
          'Google tag gateway ',
          { label: 'works with client-side or server-side tags', href: G.gateway },
          ', so the two can be used together.',
        ],
      ],
    },
  ],
  how: {
    title: 'What does server-side tagging do for Google Ads?',
    paragraphs: [
      [
        'When the server container works in a first-party context, ',
        { label: 'website data and cookies stay within your domain', href: G.sst },
        ', and vendors cannot use third-party cookies. You can remove personal data before passing data to marketing partners.',
      ],
      [
        'If you send Google Ads conversions through server-side Tag Manager with several containers, Google says you ',
        { label: 'must initialize consent in each container', href: G.sst },
        ', or send conversions through one container to avoid conflicts.',
      ],
      [
        'Google also offers ',
        { label: 'Google tag gateway for advertisers', href: G.gateway },
        ', which serves Google tags from your own domain through a CDN, load balancer or web server, to make measurement more accurate.',
      ],
    ],
    bullets: [
      ['A visitor buys on your site.'],
      ['The web container sends one request to your server container.'],
      ['The server checks the data and removes what should not be shared.'],
      ['The server sends the event to Google Ads, Analytics and partners.'],
      ['Cookies stay on your domain in a first-party setup.'],
    ],
  },
  mistakes: [
    { title: 'Expecting more data by magic', body: ['Server-side changes the path of data, not what the browser can collect. Consent rules still apply.'] },
    { title: 'Forgetting consent in every container', body: ['With several containers sending to Google Ads, consent must be set in each one.'] },
    { title: 'Different containers across domains', body: ['Cross-domain tracking breaks when domains send data to different container IDs.'] },
    { title: 'No owner for the server', body: ['A server container runs in your cloud and costs money. Someone has to watch it.'] },
  ],
  steps: [
    { title: 'List your tags', body: ['Count how many vendors each event goes to. The more, the more server-side helps.'] },
    { title: 'Create a server container', body: ['In Tag Manager, create a server container and host it in the cloud.'] },
    { title: 'Send tags through it', body: ['Point the web container to your server, then set up vendor tags on the server.'] },
    {
      title: 'Check conversions',
      body: ['Compare conversions before and after. See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows what Google Ads counts after tags fire, which is how you see if a server-side setup still delivers your conversions.',
  },
  faq: [
    { q: 'What is server-side tagging?', a: 'A Tag Manager setup where the site sends data to a server container you own, which then sends it to Google and other vendors.' },
    { q: 'What is the difference between client-side and server-side tagging?', a: 'Client-side, the browser sends data to each vendor. Server-side, it sends one request to your server, which sends it on.' },
    { q: 'Why use server-side tagging?', a: 'Less code in the browser, control over personal data before it is shared, and better data quality.' },
    { q: 'Is server-side tagging the same as Google tag gateway?', a: 'No. The gateway serves Google tags from your domain, and works with client-side or server-side tags.' },
  ],
  bottomLine:
    'Server-side tagging puts your own server between the browser and the vendors, so you control and clean the data before it leaves. It is worth it when many vendors get the same events, as long as someone owns the server and consent is set in every container.',
  related: ['conversion-tracking', 'enhanced-conversions', 'gclid', 'ga4', 'first-party-data'],
  sources: [
    { label: 'Tag Manager Help: Client-side tagging vs. server-side tagging', href: G.sst },
    { label: 'Google Ads Help: Google tag gateway for advertisers', href: G.gateway },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;

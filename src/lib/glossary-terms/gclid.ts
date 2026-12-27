import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  def: 'https://support.google.com/google-ads/answer/9744275',
  auto: 'https://support.google.com/google-ads/answer/3095550',
  test: 'https://support.google.com/analytics/answer/2938246',
  setup: 'https://support.google.com/google-ads/answer/7012522',
  oci: 'https://support.google.com/google-ads/answer/2998031',
  conv: 'https://support.google.com/google-ads/answer/1722022',
  ios: 'https://support.google.com/google-ads/answer/10417364',
};

const term: GlossaryTerm = {
  slug: 'gclid',
  term: 'GCLID',
  full: 'Google Click ID',
  aliases: ['Google Click ID', 'GCLID', 'gclid'],
  short: 'The tag Google Ads adds to your page address after an ad click, so the click can be tied to a conversion',
  seoTitle: 'What Is GCLID? Google Click ID Explained',
  description:
    'GCLID is the click ID Google Ads adds to your URL. What it does, how to test that it survives redirects, and how to use it for offline sales.',
  definition:
    'GCLID (Google Click ID) is a URL parameter that Google Ads adds to your page address when someone clicks your ad. It identifies the campaign and other details of that click, so Google Ads and Google Analytics can connect a later purchase or lead to the ad that brought it. Auto-tagging switches it on.',
  takeaways: [
    'GCLID appears as "?gclid=..." at the end of your page address after an ad click, and it is created by the auto-tagging setting.',
    'Google calls it required for Google Ads website conversion tracking. If a redirect removes it, the sale can happen while the report shows nothing.',
    'Save the GCLID with every lead, and you can later tell Google Ads which clicks turned into real sales offline.',
  ],
  simple:
    'GCLID works like a cloakroom ticket. When a visitor walks in from your ad, Google hands them a numbered ticket. When they buy, the number shows which ad they came from. Lose the ticket at the door, and nobody can say whose coat it is.',
  googleChange: {
    date: '2026-06-15',
    note: [
      'Offline conversion imports, including those matched by GCLID, started moving to the Data Manager API and are blocked in the Google Ads API for developer tokens without recent use (',
      { label: 'About offline conversion imports', href: G.oci },
      ').',
    ],
  },
  rule: {
    title: 'What does a GCLID look like in a URL?',
    paragraphs: [
      [
        "After an ad click, auto-tagging adds the parameter to the address the person lands on. Google's own example turns www.example.com into ",
        { label: 'www.example.com/?gclid=123xyz', href: G.auto },
        '. Real values are much longer, and they are case sensitive, so "Abc" and "abc" are two different clicks.',
      ],
      [
        'Two placement rules matter when a developer looks at the page. If the address already has a question mark, the parameter is joined with "&" instead of "?". And it always goes before a "#" fragment, as in ',
        { label: 'example.com/foo?a=b&gclid=Tester123#xyz', href: G.test },
        '. A site that drops unknown parameters or rewrites the address breaks both cases.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a kitchen studio gets 200 ad clicks and 10 quote requests in a month. The form saves the GCLID in a hidden field next to the name and phone number. Three of the ten people sign a contract in the showroom two weeks later.',
      ],
      [
        'The studio sends those three GCLIDs back to Google Ads with the type of conversion and the date. Now the account shows that two contracts came from "kitchen renovation cost" and one from a brand search. Without the saved IDs, Google Ads would see ten equal leads and could not tell the three that paid from the seven that did not.',
      ],
    ],
  },
  diagram: {
    height: 596,
    alt: 'How GCLID works: ad click, gclid added to the URL, ID saved with the quote form, contract signed offline, ID sent back to Google Ads',
  },
  share: 'example.com/?gclid=123xyz',
  tables: [
    {
      id: 'gclid-gbraid-wbraid',
      title: 'What is the difference between GCLID, GBRAID and WBRAID?',
      intro: [
        [
          'All three are parameters that Google adds to your page address after an ad click. They differ in how much they can say about that click.',
        ],
      ],
      head: ['Parameter', 'When you see it', 'What it tells Google'],
      rows: [
        ['gclid', 'Most ad clicks, with auto-tagging on', 'The exact click'],
        ['wbraid', 'Some iPhone clicks from Google apps', 'The campaign, for web conversions'],
        ['gbraid', 'iPhone clicks, iOS 14.5 and later', 'The campaign, for app conversions'],
      ],
      outro: [
        [
          'The last two exist because of ',
          { label: 'Apple\'s tracking rules', href: G.ios },
          '. If your website drops unknown parameters, it loses all three, so ask your developer to allow gclid, wbraid and gbraid together.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does GCLID work in Google Ads?',
    paragraphs: [
      [
        'The parameter comes from ',
        { label: 'auto-tagging', href: G.auto },
        ', which is on by default in new accounts. Google says auto-tagging is needed to track conversions on all browsers, to bring Google Analytics key events into Google Ads, and to show campaign and cost data in Google Analytics. In GA4 it also takes priority over manual UTM tags.',
      ],
      [
        'One GCLID does not always equal one click. Sometimes the ID is created when the ad is shown, and if the same person clicks that ad again, the same GCLID is used. Google counts those as multiple clicks in one row of the click view report, so do not treat repeated IDs in your CRM as an error.',
      ],
      [
        'Not every ad click carries a GCLID either. Because of Apple\'s App Tracking Transparency rules, Google stopped sending it for some iPhone traffic from ',
        { label: 'a handful of its own iOS apps', href: G.ios },
        '. Those clicks can carry another parameter, "wbraid", which helps tie conversions to campaigns without identifying the single click. Let your forms store that parameter too, or part of your iPhone leads will look as if they came from nowhere.',
      ],
    ],
    bullets: [
      ['A person clicks your ad, and Google Ads adds gclid to the final address of your page.'],
      [
        'The Google tag or Google Analytics tag on the page reads the parameter and stores it in a cookie on your domain (',
        { label: 'About auto-tagging', href: G.auto },
        ').',
      ],
      ['The person buys or sends a form, and the tag reports the conversion together with the stored click.'],
      ['Google Ads finds the click by its ID and credits the campaign, ad group and keyword behind it.'],
      [
        'For sales that close offline, you store the GCLID with the lead and ',
        { label: 'send it back later', href: G.setup },
        ' with the type of conversion and when it happened.',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Losing the parameter in a redirect',
      body: [
        'An ad points to example.com, the server forwards to www.example.com/en/, and the parameter is gone. Google asks you to make sure the GCLID ',
        { label: 'is passed to the final landing page', href: G.auto },
        ', because the tag looks for it on the page where it loads.',
      ],
    },
    {
      title: 'Switching auto-tagging off because of "ugly" URLs',
      body: [
        'Turning it off removes the link between clicks and conversions. A small share of websites do return an error on unknown parameters. In that case Google advises turning the setting off only until your developer allows arbitrary URL parameters, then turning it back on.',
      ],
    },
    {
      title: 'Changing the letters when saving it',
      body: [
        'The GCLID is ',
        { label: 'case sensitive', href: G.setup },
        '. A CRM field that lowercases text or cuts it at 50 characters makes every ID useless, and the upload cannot find the click.',
      ],
    },
    {
      title: 'Uploading offline sales too late',
      body: [
        'Google says GCLIDs in an offline import ',
        { label: 'must be within 90 days', href: G.conv },
        '. If your deals take longer, import an earlier step, such as a qualified lead, that happens inside the window.',
      ],
    },
  ],
  steps: [
    {
      title: 'Check that auto-tagging is on',
      body: [
        'Click the Admin icon, open Account settings, then Auto-tagging. The box "Tag the URL that people click through from my ad" should be checked (',
        { label: 'Google steps', href: G.auto },
        '). With cross-account conversion tracking you check each child account separately.',
      ],
    },
    {
      title: 'Test your landing pages by hand',
      body: [
        'Paste your final URL into the browser, add "?gclid=TeSter-123" to the end (or "&gclid=TeSter-123" if there is already a question mark) and load the page. When it has fully loaded, the parameter should still be in the address (',
        { label: "Google's test", href: G.test },
        '). Repeat for every domain and language version your ads use.',
      ],
    },
    {
      title: 'Save the GCLID with every lead',
      body: [
        'Add a hidden field to each form and keep the value next to the contact in your CRM, unchanged. Google\'s setup asks you to store each GCLID with the prospect\'s information as it is collected.',
      ],
    },
    {
      title: 'Consider enhanced conversions for leads',
      body: [
        'For new setups Google recommends ',
        { label: 'enhanced conversions for leads', href: G.oci },
        ', which matches on hashed customer data such as email, alone or together with the GCLID. We explain when it is worth it in ',
        { label: 'our enhanced conversions guide', href: '/blog/enhanced-conversions-google-ads' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check tells you whether auto-tagging is on and opens the top landing pages of your ads with a test gclid to see if it survives the redirects.',
  },
  faq: [
    {
      q: 'What does GCLID stand for?',
      a: 'GCLID stands for Google Click ID, also written Google Click Identifier. It is the parameter Google Ads adds to your URL after an ad click.',
    },
    {
      q: 'Is GCLID the same as UTM parameters?',
      a: 'No. UTM tags are labels you write yourself, while the GCLID is created by Google for the click. In GA4, auto-tagging takes priority over manual tags.',
    },
    {
      q: 'Can I remove the gclid from my URLs?',
      a: 'You can switch auto-tagging off, but Google calls the GCLID required for website conversion tracking, so your reports and bidding would lose data.',
    },
    {
      q: 'How long can I use a GCLID for offline conversions?',
      a: 'Google says GCLIDs in an offline import must be within 90 days, so upload sales regularly instead of once a quarter.',
    },
  ],
  bottomLine:
    'The GCLID is the thread between an ad click and a sale. Keep auto-tagging on, test that the parameter survives to your final page, and store it with every lead. Then a sale has a path back to the click that started it.',
  related: ['conversion-tracking', 'attribution-modeling', 'ga4', 'micro-conversions'],
  sources: [
    { label: 'Google Ads Help: Google Click Identifier (GCLID): Definition', href: G.def },
    { label: 'Google Ads Help: About auto-tagging', href: G.auto },
    { label: 'Google Analytics Help: Check if Google Ads auto-tagging works', href: G.test },
    { label: 'Google Ads Help: Set up offline conversions using Google Click ID (GCLID)', href: G.setup },
    { label: 'Google Ads Help: About offline conversion imports', href: G.oci },
    { label: 'Google Ads Help: About conversion measurement', href: G.conv },
    { label: 'Google Ads Help: Updates to iOS 14 campaign measurement (wbraid)', href: G.ios },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;

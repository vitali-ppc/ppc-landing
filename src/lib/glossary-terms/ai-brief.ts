import type { GlossaryTerm } from '../glossary-types';

// Facts checked on Google's pages on 2026-12-13.
const ABOUT = 'https://support.google.com/google-ads/answer/17092784?hl=en';
const CREATE = 'https://support.google.com/google-ads/answer/18961866?hl=en';
const BEST = 'https://support.google.com/google-ads/answer/18958800?hl=en';
const TEXT_GUIDELINES = 'https://support.google.com/google-ads/answer/16489313?hl=en';

const term: GlossaryTerm = {
  slug: 'ai-brief',
  term: 'AI Brief',
  aliases: ['AI Brief'],
  short: 'A Google Ads beta where you describe in plain words what AI-written ads say and which searches they reach',
  seoTitle: 'AI Brief in Google Ads: Limits, Setup, Mistakes',
  description: 'What AI Brief in Google Ads is, its limits (25 term exclusions, 40 guidelines), how it replaces text guidelines in 2027, and how to write one that works.',
  definition:
    'AI Brief is a Google Ads beta, powered by Gemini, where you describe in your own words what your ads should say and which searches they should reach; Google AI turns that brief into campaign-level messaging and matching guidelines for AI Max and eligible Performance Max campaigns. AI Brief replaces text guidelines, and Google targets the first half of 2027 for the automatic upgrade of every remaining account with active text guidelines.',
  takeaways: [
    'AI Brief holds up to 25 term exclusions and up to 40 messaging guidelines per campaign, plus matching guidelines that steer which searches you show for.',
    'Messaging guidelines take up to 4 hours to apply and matching guidelines up to 48 hours, so judge results after that window, not before.',
    'Google Ads Editor and the Google Ads API cannot manage AI Brief yet; Google plans support for the first half of 2027.',
  ],
  simple:
    'AI Brief works like the note you hand a new copywriter on day one: what to say, what never to say, and which customers to go after. Google\'s AI reads the note, turns it into a list of rules, and writes and places your ads within them, and you check its reading before anything goes live.',
  rule: {
    title: 'What limits does AI Brief have?',
    paragraphs: [
      [
        'Google\'s ',
        { label: 'About AI Brief page', href: ABOUT },
        ' sets the numbers. Term exclusions ("Words to avoid") take up to 25 words or phrases that must never appear in your ad copy, and Google always enforces them. Messaging guidelines take up to 40 rules in one list of do\'s and don\'ts. If Google interprets your prompt into 15 guidelines, you can add 25 more by hand.',
      ],
      [
        'Wording decides how strict a rule is. Absolute words such as "always" or "never" make a rule apply to every generated asset, while directional words such as "emphasize" or "highlight" make it prioritized guidance. Messaging guidelines take up to 4 hours to reach generated assets, matching guidelines take up to 48 hours, and the preview shows 3 to 5 example searches your guidelines would include or exclude.',
      ],
    ],
    example: [
      [
        'Example with made-up details. A residential cleaning company writes a prompt, and Google interprets it into 18 messaging guidelines. The team adds 4 more by hand (22 in total, 18 below the cap of 40) and fills 12 of the 25 term exclusions with words such as "cheap" and "commercial".',
      ],
      [
        'The team saves the brief on Monday at 9:00. New ad copy should follow the messaging rules by 13:00 the same day, and the matching rule "avoid searches for office or industrial cleaning" can take until Wednesday at 9:00. A search terms check on Monday afternoon may still show the old matching, so the team reviews it on Wednesday.',
      ],
    ],
  },
  diagram: {
    height: 400,
    alt: 'AI Brief timing: saved Monday 9:00, ad copy rules work within 4 hours, search matching rules within 48 hours',
  },
  share: 'Your rules in plain words > Google AI writes the ads',
  tables: [
    {
      id: 'ai-brief-vs-text-guidelines',
      title: 'What is the difference between AI Brief and text guidelines?',
      intro: [
        [
          'AI Brief replaces text guidelines. The limits stay the same, and control over searches is new.',
        ],
      ],
      head: ['What you compare', 'Text guidelines', 'AI Brief'],
      rows: [
        ['Words to avoid', 'Up to 25', 'Up to 25'],
        ['Rules for ad text', 'Up to 40', 'Up to 40'],
        ['Rules for searches', 'No', 'Yes, matching guidelines'],
        ['How you write them', 'One rule at a time', 'A prompt or single rules'],
        ['Editor and API', 'Yes', 'Not yet, planned for 2027'],
      ],
      outro: [
        [
          'If your team manages ',
          { label: 'text guidelines', href: TEXT_GUIDELINES },
          ' in Google Ads Editor or through the API, the last line is the reason not to hurry with a voluntary upgrade.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does AI Brief work?',
    paragraphs: [
      [
        'AI Brief is a beta for allowlisted advertisers only. Per the ',
        { label: 'About AI Brief page', href: ABOUT },
        ', you need at least one AI Max for Search campaign, eligible AI Max for Shopping campaign or eligible Performance Max campaign serving. Messaging guidelines work in all languages, while matching guidelines work in English, Spanish, Italian, French, Portuguese, Japanese, German and Dutch.',
      ],
      [
        'You set AI Brief in campaign settings only, not while building a campaign, according to ',
        { label: 'Create or manage an AI brief', href: CREATE },
        '. In Performance Max and Shopping campaigns, saving guidelines turns AI Brief on and removing them turns it off. In Performance Max without a Merchant Center feed, the guidelines apply only to Search text ads; with a feed, they apply to Shopping ads and text ads.',
      ],
      [
        'Text guidelines move to AI Brief in 2 stages: a voluntary closed beta requested through your account team, then an automatic upgrade of all remaining accounts targeted for the first half of 2027, with full Editor and API support. After the upgrade, term exclusions and messaging restrictions move into Messaging guidelines, the standalone text guidelines and asset preview tools disappear, and you cannot switch back. Until then, a change to AI Brief or migrated text guidelines sent through Google Ads Editor or the Google Ads API returns an error.',
      ],
    ],
    bullets: [
      ['You open the settings of an AI Max or Performance Max campaign and find the AI Brief section: the "AI Max settings" panel, or Other settings in Performance Max (', { label: 'Create or manage an AI brief', href: CREATE }, ').'],
      ['You write a prompt in your own words about your business, your ad messages and the searches you want, or you add guidelines by hand (', { label: 'Create or manage an AI brief', href: CREATE }, ').'],
      ['Google AI, powered by Gemini, turns the prompt into structured messaging and matching guidelines, listed on the left panel, where you can also add term exclusions yourself (', { label: 'Create or manage an AI brief', href: CREATE }, ').'],
      ['You check sample ads and searches on the right panel, edit anything misread, fix flagged rules and select Save (', { label: 'Create or manage an AI brief', href: CREATE }, ').'],
      ['Google applies messaging guidelines to generated ads when Text customization is on, and matching guidelines when Search term matching is on, weighing them together with your keywords, negative keywords, brand settings and bids (', { label: 'About AI Brief', href: ABOUT }, ').'],
    ],
  },
  mistakes: [
    {
      title: 'Asking AI Brief to do a bid strategy\'s job',
      body: [
        'Google lists unsupported guidelines: bidding and budgets, reporting, performance goals, time-bound offers such as a sale that ends April 30, ad format rules, and lexical matching rules like "only match searches that start with buy". Unsupported rules get an inline error, and you must remove or edit them.',
      ],
    },
    {
      title: 'Pasting a keyword list',
      body: [
        'A line like "Exclude: A, B, C, D" works poorly, says Google\'s ',
        { label: 'best practices page', href: BEST },
        '. One rule such as "Exclude searches related to job openings or careers" describes the whole category; Google also advises saying why it should not match.',
      ],
    },
    {
      title: 'Hedging with "if possible"',
      body: [
        'Phrases like "whenever possible" leave the intent unclear. Write "always" or "never" for hard rules and "emphasize" for soft ones.',
      ],
    },
    {
      title: 'Expecting term exclusions to translate',
      body: [
        'Term exclusions match exact words in the language you type. Excluding the English word "cheap" does not block its Japanese equivalent, so add each language separately.',
      ],
    },
    {
      title: 'Editing in Editor after an early upgrade',
      body: [
        'Teams that upgrade early through their account team lose Editor and API control of these rules until Google adds support. Bulk edits to AI Brief or old text guidelines come back as errors.',
      ],
    },
  ],
  steps: [
    {
      title: 'Back up your text guidelines',
      body: [
        'If your campaigns use ',
        { label: 'text guidelines', href: TEXT_GUIDELINES },
        ', copy every term exclusion and messaging restriction into a document before any upgrade. You cannot return to text guidelines afterwards, and flagged rules are easier to fix against a written list.',
      ],
    },
    {
      title: 'Turn on the switches AI Brief needs',
      body: [
        'Confirm that Text customization is on for messaging guidelines and Search term matching is on for matching guidelines. Google also strongly recommends Final URL expansion with messaging guidelines. If ',
        { label: 'AI Max', href: '/glossary/ai-max' },
        ' is new to you, start with our ',
        { label: 'Google Ads AI Max guide', href: '/blog/google-ads-ai-max' },
        '.',
      ],
    },
    {
      title: 'Write the brief like a briefing to a copywriter',
      body: [
        'Describe the customer and their intent, say why some searches should not match, give the exact brand spelling, list products that are out of scope and state pricing rules plainly. Use plain words instead of acronyms such as OEM.',
      ],
    },
    {
      title: 'Review the interpretation and previews',
      body: [
        'Read each guideline Google extracted on the left panel, edit or delete anything it misread, and check the sample ads and searches on the right. Fix every inline error before you select Save.',
      ],
    },
    {
      title: 'Wait, then check reports',
      body: [
        'Give messaging rules 4 hours and matching rules 48 hours. Then review generated assets and the search terms report, and keep pinning for any line that must always show, as Google advises.',
      ],
    },
    {
      title: 'Keep tool-based teams in the interface',
      body: [
        'If your team relies on Editor, scripts or the ',
        { label: 'Google Ads API', href: '/glossary/google-ads-api' },
        ', manage AI Brief in the Google Ads web interface until Google ships Editor and API support.',
      ],
    },
  ],
  faq: [
    {
      q: 'Is AI Brief available to every Google Ads advertiser?',
      a: 'Not yet. AI Brief is a beta for allowlisted advertisers, and Google targets the first half of 2027 for the automatic upgrade of accounts that still use text guidelines.',
    },
    {
      q: 'How many guidelines can an AI Brief hold?',
      a: 'Up to 40 messaging guidelines and up to 25 term exclusions per campaign, plus matching guidelines for the searches you want to reach or avoid.',
    },
    {
      q: 'Can I manage AI Brief in Google Ads Editor or the API?',
      a: 'No. Google plans Editor and API support for the first half of 2027, and until then changes sent through either tool return an error.',
    },
  ],
  bottomLine:
    'AI Brief is where Google Ads text rules and search matching rules will live, and every account still on text guidelines moves there in the first half of 2027 with no way back. Save your current rules now, write the brief in clear "always" or "never" language, and wait 48 hours before you judge the search terms.',
  related: ['ai-max', 'performance-max', 'google-ads-api'],
  sources: [
    { label: 'Google Ads Help: About AI Brief in Google Ads (beta)', href: ABOUT },
    { label: 'Google Ads Help: Create or manage an AI brief', href: CREATE },
    { label: 'Google Ads Help: Best practices for writing an AI brief prompt', href: BEST },
    { label: 'Google Ads Help: Use text guidelines with Performance Max and Search campaigns (beta)', href: TEXT_GUIDELINES },
  ],
  updated: '2026-12-25',
};

export default term;

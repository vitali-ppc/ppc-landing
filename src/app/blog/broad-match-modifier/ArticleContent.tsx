'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import ResponsiveTable from '../../../components/blog/ResponsiveTable';
import { Callout, CompareGrid, KeyTakeaways, Steps, Step } from '../../../components/blog/primitives';

const SLUG = 'broad-match-modifier';
const TITLE = 'Broad Match Modifier in Google Ads: What It Was, What Replaced It, and What to Do With Old +Keywords';
const DESCRIPTION =
  'Broad match modifier (+keyword) was retired in 2021. See how it worked, how legacy +keywords serve today, and how to migrate them to phrase match.';
const PUBLISHED = '2026-12-10T00:00:00.000Z';

const DEV_BLOG = 'https://ads-developers.googleblog.com/2021/02/changes-to-phrase-match-and-broad-match.html';
const H_CHANGES = 'https://support.google.com/google-ads/answer/10286719?hl=en';
const H_MATCH = 'https://support.google.com/google-ads/answer/7478529?hl=en';
const H_AI_MAX = 'https://support.google.com/google-ads/answer/15910366?hl=en';
const H_EDITOR = 'https://support.google.com/google-ads/editor/answer/47635?hl=en';
const WAYBACK = 'https://web.archive.org/web/20201023085420/https://support.google.com/google-ads/answer/7478529';
const DASHBOARD = 'https://dashboard.kampaio.com/';

const ID_AUDIT = 'how-to-audit-and-migrate-legacy-keywords-to-phrase-match';
const ID_PHRASE = 'how-updated-phrase-match-took-over-bmms-job-and-what-it-dropped';

// An FAQ answer is a run of plain strings, inline code and links. The visible answer and the
// FAQPage schema are both built from these parts, so the markup says exactly what the page says.
type Cite = { label: string; href: string };
type Code = { code: string };
type Part = string | Cite | Code;
type Faq = { q: string; parts: Part[] };

const FAQS: Faq[] = [
  {
    q: 'What symbol do you use to add a broad match modifier?',
    parts: [
      'The plus sign, placed directly before each word you wanted locked, as in ',
      { code: "+women's +hats" },
      '. You can no longer create new BMM keywords in Google Ads, though existing ones still run.',
    ],
  },
  {
    q: 'Does broad match modifier still work in Google Ads?',
    parts: [
      'Existing +keywords still serve, but as phrase match. Google announced the change on Feb 4, 2021, began it Feb 18, 2021, and blocked new BMM keywords from July 2021 (',
      { label: 'Google Ads Help, 2026', href: H_CHANGES },
      ').',
    ],
  },
  {
    q: 'What is the difference between phrase match and broad match?',
    parts: [
      'Phrase match, written ',
      { code: '"tennis shoes"' },
      ', matches the meaning of your keyword and respects word order where it changes meaning. Broad match is typed plain and reaches more related searches, so Google says to pair it with Smart Bidding.',
    ],
  },
  {
    q: 'Should I convert my old BMM keywords to phrase match?',
    parts: [
      'Not for performance: Google says there are no performance benefits to converting. Convert for hygiene, and accept that keyword history resets. See the ',
      { label: 'audit steps', href: `#${ID_AUDIT}` },
      '.',
    ],
  },
  {
    q: 'What replaced broad match modifier?',
    parts: [
      "Updated phrase match absorbed BMM's behavior in 2021. Today the options are phrase match for control, or broad match with Smart Bidding for reach, as of 2026-12-10.",
    ],
  },
  {
    q: 'Which searches can an ad show for broad match?',
    parts: [
      "Related searches whose words need not appear in your keyword. Google says broad match may also consider the user's recent search activity, landing page content, and other keywords in the ad group (",
      { label: 'Google Ads Help, 2026', href: H_MATCH },
      ').',
    ],
  },
  {
    q: 'What is phrase match in Google Ads?',
    parts: [
      'A match type written in quotation marks that shows your ad on searches that include the meaning of your keyword. Since 2021 it also covers what BMM did, as the ',
      { label: 'comparison table above', href: `#${ID_PHRASE}` },
      ' shows.',
    ],
  },
];

const partText = (p: Part) => (typeof p === 'string' ? p : 'code' in p ? p.code : p.label);
const faqText = (f: Faq) => f.parts.map(partText).join('');

const SOURCES: { label: string; href: string }[] = [
  { label: 'Google Ads Developer Blog: Changes to phrase match and broad match modifier, 2021-02-04', href: DEV_BLOG },
  { label: 'Google Ads Help 10286719: About changes to phrase match and broad match modifier, 2026', href: H_CHANGES },
  { label: 'Google Ads Help 7478529: About keyword matching options, 2026', href: H_MATCH },
  { label: 'Google Ads Help 15910366: AI Max for Search campaigns, 2026', href: H_AI_MAX },
  { label: 'Google Ads Editor Help 47635', href: H_EDITOR },
  { label: 'Wayback Machine: Google Ads Help 7478529, archived 2020-10-23', href: WAYBACK },
];

// Syntax card rows: keyword as typed, what had to be in the search, searches that matched.
const SYNTAX_ROWS: { kw: string; rule: string; matched: string[] }[] = [
  { kw: "+women's +hats", rule: 'both terms, any order, extra words allowed', matched: ['winter hats for women', "women's scarves and hats"] },
  { kw: "women's +hats", rule: '"hats" or close variant, "women\'s" stays loose', matched: ['hats for stylish ladies'] },
  { kw: 'tennis +shoes', rule: '"shoes" or close variant, "tennis" stays loose (partial)', matched: ['shoe searches related to tennis ("tennis" need not appear)'] },
];
const CONTRAST_ROWS: { kw: string; type: string }[] = [
  { kw: "women's hats", type: 'broad: related searches, words need not appear' },
  { kw: '"women\'s hats"', type: 'phrase' },
  { kw: '[red shoe]', type: 'exact' },
];

// Timeline: the three dates (plus the quarter in between) from the Google Ads Developer Blog.
const TIMELINE: { date: string; title: string; body: string; tone: 'teal' | 'amber' | 'red' }[] = [
  { date: 'Feb 4, 2021', title: 'announcement', body: 'Google announced upcoming changes to phrase match and BMM, bringing "behaviors of broad match modifier (BMM) into phrase match."', tone: 'teal' },
  { date: 'Feb 18, 2021', title: 'first wave', body: 'Keywords using phrase or BMM notation began using updated phrase behavior in English, German, Spanish, French, Italian, Dutch, Portuguese and Russian.', tone: 'teal' },
  { date: 'Q2 2021', title: 'other languages', body: 'Google began "the same process for all other Google Ads languages." The pages give no exact dates here.', tone: 'amber' },
  { date: 'July 2021', title: 'creation blocked', body: 'Once all languages had the updated behavior, advertisers were prevented from creating new BMM keywords, while legacy ones kept working.', tone: 'red' },
];
const TONE: Record<'teal' | 'amber' | 'red', { dot: string; chipBg: string; chipText: string }> = {
  teal: { dot: '#0A7C8C', chipBg: '#ECF5F6', chipText: '#075E6A' },
  amber: { dot: '#f59e0b', chipBg: '#fffbeb', chipText: '#92400e' },
  red: { dot: '#ef4444', chipBg: '#fef2f2', chipText: '#b91c1c' },
};

const visualCss = `
.bmm-syntax-row { display: grid; grid-template-columns: 1fr 1.3fr 1.4fr; gap: 16px; padding: 14px 0; border-top: 1px solid #1f2a3d; }
.bmm-syntax-head { display: grid; grid-template-columns: 1fr 1.3fr 1.4fr; gap: 16px; padding-bottom: 10px; }
.bmm-syntax-label { display: none; }
.bmm-contrast-row { display: grid; grid-template-columns: 1fr 2.7fr; gap: 16px; padding: 8px 0; }
@media (max-width: 640px) {
  .bmm-syntax-head { display: none; }
  .bmm-syntax-row { grid-template-columns: 1fr; gap: 6px; }
  .bmm-syntax-head + .bmm-syntax-row { border-top: none; padding-top: 0; }
  .bmm-syntax-label { display: block; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #94a3b8; }
  .bmm-contrast-row { grid-template-columns: 1fr; gap: 2px; }
}
`;

export default function ArticleContent() {
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `https://www.kampaio.com/blog/${SLUG}#article`,
    headline: TITLE,
    description: DESCRIPTION,
    image: `https://www.kampaio.com/og/${SLUG}.png`,
    author: {
      '@type': 'Person',
      '@id': 'https://www.kampaio.com/#person-vitalii-chornyi',
      name: 'Vitali Chornyi',
      url: 'https://www.kampaio.com/author/vitalii-chornyi',
      worksFor: { '@id': 'https://www.kampaio.com/#organization' },
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://www.kampaio.com/#organization',
      name: 'Kampaio',
      url: 'https://www.kampaio.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.kampaio.com/logo.png',
      },
    },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.kampaio.com/blog/${SLUG}`,
    },
    keywords:
      'broad match modifier, bmm google ads, +keyword, broad match modifier example, phrase match, broad match, legacy bmm keywords, match types, smart bidding, Kampaio Dashboard',
    inLanguage: 'en',
    wordCount: 2001,
    articleSection: 'Google Ads',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: faqText(f) },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.kampaio.com/blog' },
      { '@type': 'ListItem', position: 3, name: TITLE, item: `https://www.kampaio.com/blog/${SLUG}` },
    ],
  };

  const tableOfContents = [
    { id: 'quick-answer-broad-match-modifier-is-gone-but-your-old-keywords-still-serve-as-phrase-match', title: 'Quick Answer: Broad Match Modifier Is Gone, but Your Old +Keywords Still Serve (as Phrase Match)', level: 1 },
    { id: 'what-broad-match-modifier-was-the-keyword-syntax-with-examples', title: 'What Broad Match Modifier Was: The +Keyword Syntax With Examples', level: 1 },
    { id: 'how-and-when-google-retired-bmm-the-2021-timeline', title: 'How and When Google Retired BMM: The 2021 Timeline', level: 1 },
    { id: ID_PHRASE, title: "How Updated Phrase Match Took Over BMM's Job (and What It Dropped)", level: 1 },
    { id: 'what-happens-to-keywords-still-sitting-in-your-account-today', title: 'What Happens to +Keywords Still Sitting in Your Account Today', level: 1 },
    { id: ID_AUDIT, title: 'How to Audit and Migrate Legacy +Keywords to Phrase Match', level: 1 },
    { id: 'what-to-use-instead-in-2026-phrase-match-vs-broad-match-with-smart-bidding', title: 'What to Use Instead in 2026: Phrase Match vs Broad Match With Smart Bidding', level: 1 },
    { id: 'frequently-asked-questions-about-broad-match-modifier', title: 'Frequently Asked Questions About Broad Match Modifier', level: 1 },
    { id: 'check-your-keywords-before-you-touch-them', title: 'Check Your Keywords Before You Touch Them', level: 1 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkStyle: React.CSSProperties = { color: '#0A7C8C', textDecoration: 'underline' };
  const paragraphStyle: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' };
  const h2Style: React.CSSProperties = { fontSize: '30px', fontWeight: 700, color: '#1e293b', marginBottom: '24px', marginTop: '56px', scrollMarginTop: '24px' };
  const listStyle: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px', paddingLeft: '24px' };
  const codeStyle: React.CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '0.88em', background: '#f1f5f9', border: '1px solid #e5e7eb', borderRadius: '5px', padding: '1px 6px', color: '#0f172a', whiteSpace: 'nowrap' };
  const mono = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace';

  const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} style={linkStyle} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );

  const Int = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} style={linkStyle}>
      {children}
    </a>
  );

  const C = ({ children }: { children: React.ReactNode }) => <code style={codeStyle}>{children}</code>;

  const renderPart = (p: Part, i: number) => {
    if (typeof p === 'string') return <span key={i}>{p}</span>;
    if ('code' in p) return <C key={i}>{p.code}</C>;
    return p.href.startsWith('http') ? (
      <Ext key={i} href={p.href}>
        {p.label}
      </Ext>
    ) : (
      <Int key={i} href={p.href}>
        {p.label}
      </Int>
    );
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: visualCss }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          <Breadcrumbs />
          <ArticleHero slug={SLUG} />
        </div>

        {/* Article Header */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: mono, fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Google Ads · Match Types
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>
              {TITLE}
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: 500 }}>
              {DESCRIPTION}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, fontSize: '16px' }}>
                  VC
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  <span style={{ color: '#64748b', fontSize: '16px', fontWeight: 600 }}>By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitali Chornyi</a></span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>December 10, 2026 · 10 min read</span>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', marginBottom: '40px' }}>
              <button
                onClick={() => setIsTableOfContentsOpen(!isTableOfContentsOpen)}
                style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 600, color: '#1e293b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'space-between' }}
              >
                Table of Contents
                <span style={{ transform: isTableOfContentsOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>▼</span>
              </button>
              {isTableOfContentsOpen && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  {tableOfContents.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      style={{ padding: '8px 0', paddingLeft: `${(item.level - 1) * 20}px`, cursor: 'pointer', color: '#64748b', fontSize: '16px', lineHeight: '1.4', borderBottom: '1px solid transparent', transition: 'all 0.2s ease' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#0A8294';
                        e.currentTarget.style.borderBottomColor = '#0A8294';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#64748b';
                        e.currentTarget.style.borderBottomColor = 'transparent';
                      }}
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* Intro */}
            <section id="intro">
              <p style={paragraphStyle}>
                Broad match modifier (BMM) was a Google Ads match type that forced chosen words in a keyword to appear in the search, marked with a plus sign (+women&apos;s +hats). Google retired it in 2021. Legacy +keywords still run today, but exactly as phrase match.
              </p>
            </section>

            {/* Quick answer */}
            <section id="quick-answer-broad-match-modifier-is-gone-but-your-old-keywords-still-serve-as-phrase-match">
              <h2 style={h2Style}>Quick Answer: Broad Match Modifier Is Gone, but Your Old +Keywords Still Serve (as Phrase Match)</h2>
              <p style={paragraphStyle}>
                BMM is gone, your old +keywords are not. Google&apos;s Help page says existing BMM keywords &quot;will behave exactly as if they were phrase keywords&quot; and that you can no longer create new ones (<Ext href={H_CHANGES}>Google Ads Help, 2026</Ext>).
              </p>

              {/* VISUAL 1: KeyTakeaways, the TL;DR */}
              <KeyTakeaways
                title="TL;DR (as of 2026-12-10)"
                items={[
                  <>BMM marked required words with a <C>+</C> placed directly before each locked word.</>,
                  <>Three separate dates: announced Feb 4, 2021; new phrase behavior from Feb 18, 2021; no new <C>+keywords</C> from July 2021.</>,
                  <>Legacy <C>+keywords</C> keep serving as phrase match. Google states: &quot;there are no performance benefits to converting your BMM keywords.&quot;</>,
                  <>Today, use phrase match, or broad match with Smart Bidding.</>,
                ]}
              />

              {/* VISUAL 2: Callout, scope note */}
              <Callout variant="tip" title="This article is about Google Ads.">
                Other ad platforms, Amazon Ads included, run their own match-type rules, so check their documentation separately.
              </Callout>

              <p style={paragraphStyle}>
                Your old +keywords are not broken, just not what you think they are: they now behave as a different match type. If you want the full picture of the other match types, see <Int href="/blog/google-ads-keyword-match-types-explained">the full match-type overview</Int>.
              </p>
            </section>

            {/* What BMM was */}
            <section id="what-broad-match-modifier-was-the-keyword-syntax-with-examples">
              <h2 style={h2Style}>What Broad Match Modifier Was: The +Keyword Syntax With Examples</h2>
              <p style={paragraphStyle}>
                A <C>+</C> before a word meant &quot;this word, or a close variation, must be in the search.&quot; Words without a plus stayed loose. Google&apos;s 2020 help page described it as showing ads only &quot;in searches that include the words with a plus sign&quot; in front of them, &quot;or close variations&quot; (<Ext href={WAYBACK}>Google Ads Help, archived 2020-10-23</Ext>).
              </p>

              {/* VISUAL 3: Syntax card, keyword as typed vs what had to be in the search */}
              <figure style={{ margin: '32px 0 40px', background: '#0D1320', borderRadius: '14px', padding: '22px 22px 18px', color: '#e2e8f0', fontFamily: mono, fontSize: '14px', lineHeight: 1.55 }} aria-label="Broad match modifier syntax: keyword as typed, what had to be in the search, and searches that matched">
                <div className="bmm-syntax-head" style={{ fontSize: '11px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#94a3b8' }}>
                  <span>Keyword as typed</span>
                  <span>Must be in the search</span>
                  <span>Matched (examples)</span>
                </div>
                {SYNTAX_ROWS.map((r) => (
                  <div key={r.kw} className="bmm-syntax-row">
                    <div>
                      <span className="bmm-syntax-label">Keyword as typed</span>
                      <span style={{ color: '#5eead4', fontWeight: 700 }}>{r.kw}</span>
                    </div>
                    <div>
                      <span className="bmm-syntax-label">Must be in the search</span>
                      <span style={{ color: '#cbd5e1' }}>{r.rule}</span>
                    </div>
                    <div>
                      <span className="bmm-syntax-label">Matched (examples)</span>
                      {r.matched.map((m) => (
                        <div key={m} style={{ color: '#fde68a' }}>{m}</div>
                      ))}
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px dashed #334155' }}>
                  <div style={{ fontSize: '11px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '6px' }}>Contrast</div>
                  {CONTRAST_ROWS.map((r) => (
                    <div key={r.kw} className="bmm-contrast-row">
                      <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{r.kw}</span>
                      <span style={{ color: '#94a3b8' }}>{r.type}</span>
                    </div>
                  ))}
                </div>
                <figcaption style={{ marginTop: '14px', fontSize: '12px', color: '#94a3b8', fontFamily: mono }}>
                  Source: Google Ads Help 7478529 as archived 2020-10-23 (Wayback Machine)
                </figcaption>
              </figure>

              <p style={paragraphStyle}>
                In a partial modifier like <C>tennis +shoes</C>, only &quot;shoes&quot; (or a close variation) was locked. &quot;Tennis&quot; behaved like broad match, so the search did not have to contain it, but it should relate to it. Advertisers liked BMM because it gave broad reach with a tripwire on the words that mattered, and it ignored word order. Plain broad match, by contrast, is just the keyword typed as is: <C>women&apos;s hats</C>.
              </p>
            </section>

            {/* Timeline */}
            <section id="how-and-when-google-retired-bmm-the-2021-timeline">
              <h2 style={h2Style}>How and When Google Retired BMM: The 2021 Timeline</h2>
              <p style={paragraphStyle}>
                &quot;Deprecated in February 2021&quot; is a simplification. Three different things happened on three dates, per the <Ext href={DEV_BLOG}>Google Ads Developer Blog</Ext>:
              </p>

              {/* VISUAL 4: Vertical stepper timeline, 4 nodes */}
              <ol style={{ listStyle: 'none', margin: '8px 0 40px', padding: 0, position: 'relative' }} aria-label="The 2021 broad match modifier timeline">
                {TIMELINE.map((t, i) => (
                  <li key={t.date} style={{ position: 'relative', paddingLeft: '44px', paddingBottom: i === TIMELINE.length - 1 ? 0 : '26px' }}>
                    {i < TIMELINE.length - 1 && (
                      <span aria-hidden="true" style={{ position: 'absolute', left: '13px', top: '28px', bottom: 0, width: '2px', background: '#e5e7eb' }} />
                    )}
                    <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: '2px', width: '28px', height: '28px', borderRadius: '50%', background: TONE[t.tone].dot, color: 'white', fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {i + 1}
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ background: TONE[t.tone].chipBg, color: TONE[t.tone].chipText, fontFamily: mono, fontSize: '13px', fontWeight: 700, padding: '2px 8px', borderRadius: '6px' }}>{t.date}</span>
                      <strong style={{ fontSize: '18px', color: '#1e293b' }}>{t.title}</strong>
                    </div>
                    <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#334155', margin: 0 }}>{t.body}</p>
                  </li>
                ))}
              </ol>

              <MascotQuote mascot="sage">
                Google&apos;s announcement of February 4, 2021 named eight languages for the first wave, live February 18. Check when your account&apos;s language switched before you compare old and new search terms.
                <span style={{ fontStyle: 'normal', fontSize: '14px', color: '#64748b', display: 'block', marginTop: '10px' }}>
                  Source: <Ext href={DEV_BLOG}>Google Ads Developer Blog, 2021-02-04</Ext>.
                </span>
              </MascotQuote>

              <p style={paragraphStyle}>
                That matters when you read old reports: search term data from before February 2021 describes a different matching system, so comparing it with today&apos;s numbers is comparing two rule sets.
              </p>
            </section>

            {/* Updated phrase match */}
            <section id={ID_PHRASE}>
              <h2 style={h2Style}>How Updated Phrase Match Took Over BMM&apos;s Job (and What It Dropped)</h2>
              <p style={paragraphStyle}>
                Updated phrase match combines &quot;the control of phrase match, and the expanded reach of the discontinued broad match modifier.&quot; Google calls it &quot;more expansive than the former phrase match, and slightly more restrictive than the discontinued BMM&quot; (<Ext href={H_CHANGES}>Google Ads Help, 2026</Ext>). In plain English: wider than old phrase, tighter than BMM.
              </p>

              <ResponsiveTable
                headers={['Aspect', 'Old phrase', 'Old BMM', 'Updated phrase (today)']}
                rows={[
                  [<strong key="p1">Reach</strong>, 'Narrow', 'Widest of the three', 'Between old phrase and BMM'],
                  [<strong key="p2">Word order</strong>, 'Mattered', 'Ignored', 'Matters where it changes meaning'],
                  [<strong key="p3">Partial modifiers</strong>, 'n/a', <span key="p3b">Yes (<C>tennis +shoes</C>)</span>, 'No: "behave entirely as a phrase match"'],
                ]}
              />

              <p style={paragraphStyle}>
                Google&apos;s word-order example: &quot;moving services NYC to Boston&quot; matches &quot;affordable moving services NYC to Boston&quot;, but not people moving from Boston to New York City.
              </p>
              <p style={paragraphStyle}>
                Partial modifiers are the one thing phrase cannot do, and that is where any traffic loss comes from. In 2021 Google expected phrase-heavy advertisers to see &quot;an incremental increase in clicks and conversions&quot; and BMM-heavy ones &quot;a slight decrease,&quot; mostly from partial keywords like <C>tennis +shoes</C>. Those were expectations, not measured results.
              </p>
              <p style={paragraphStyle}>
                Phrase match is written with quotes, <C>&quot;tennis shoes&quot;</C>, and matches on meaning. The broad comparison lives in <Int href="/blog/google-ads-keyword-match-types-explained">the match-type overview</Int>.
              </p>
            </section>

            {/* Legacy keywords today */}
            <section id="what-happens-to-keywords-still-sitting-in-your-account-today">
              <h2 style={h2Style}>What Happens to +Keywords Still Sitting in Your Account Today</h2>
              <p style={paragraphStyle}>
                Legacy +keywords still serve with the updated phrase behavior; you need not re-add them as phrase (<Ext href={H_CHANGES}>Google Ads Help, 2026</Ext>).
              </p>

              <ResponsiveTable
                headers={['Pattern in your account', 'How it serves today', "Traffic vs 2020 (Google's direction)", 'Action']}
                rows={[
                  [<C key="k1">+a +b</C>, 'Updated phrase match', 'Slight decrease expected for BMM-heavy accounts', 'Leave, or convert for hygiene'],
                  [<span key="k2"><C>a +b</C>, <C>+a b c</C> (partial)</span>, 'Entirely phrase match', 'Decrease expected', 'Check search terms'],
                  [<span key="k3"><C>&quot;a b&quot;</C> (old phrase)</span>, 'Updated phrase match, wider than before', 'Incremental increase expected', 'Watch budget'],
                  [<span key="k4"><C>a b</C> (plain broad)</span>, "Outside the scope of Google's phrase and BMM change", 'None stated', 'Pair with Smart Bidding'],
                  [<C key="k5">[a b]</C>, "Outside the scope of Google's phrase and BMM change", 'None stated', 'Leave'],
                ]}
              />

              <p style={paragraphStyle}>
                Editing a legacy keyword&apos;s text converts it to phrase notation on save, while editing bids or status does not. Duplicates in one ad group are not preferred over each other; the highest <a href="/glossary/ad-rank" style={{ color: '#0A8294', textDecoration: 'underline' }}>Ad Rank</a> typically wins.
              </p>
              <p style={paragraphStyle}>
                Converting has one real cost. A new keyword is created and the old one removed, so &quot;performance statistics from your former BMM keywords will not carry over.&quot; Old stats stay visible by switching the status filter from &quot;All but removed&quot; to &quot;All&quot;.
              </p>
              <p style={paragraphStyle}>
                There are still reasons to clean up, though none of them is performance: Editor warns next to BMM keywords, match-type reports get cleaner, and the next owner sees no trap. Check partial keywords in the <Int href="/blog/google-ads-search-terms-report"><a href="/glossary/search-terms-report" style={{ color: '#0A8294', textDecoration: 'underline' }}>search terms report</a></Int>.
              </p>
            </section>

            {/* Audit and migrate */}
            <section id={ID_AUDIT}>
              <h2 style={h2Style}>How to Audit and Migrate Legacy +Keywords to Phrase Match</h2>
              <p style={paragraphStyle}>
                If you decide to clean up, the legacy keyword audit takes 15-30 minutes. Menu paths below are as of 2026-12-10 and can drift.
              </p>

              {/* VISUAL 5: Steps, the six-step audit and migration */}
              <Steps>
                <Step title="Find them.">
                  In Google Ads or Google Ads Editor, apply a text filter on your keyword list for the <C>+</C> character. The method is a text search; Google does not document the exact filter menu.
                </Step>
                <Step title="Count and group.">Note how many, in which campaigns, and their clicks and spend over 30 days.</Step>
                <Step title="Check redundancy.">The &quot;Remove redundant keywords&quot; recommendation flags BMM keywords that already exist as phrase in the ad group.</Step>
                <Step title="Decide.">Leave, convert to phrase, or convert to broad (only with Smart Bidding).</Step>
                <Step title="Convert.">
                  Warning: history resets, so export 30 and 90 day stats first. Google&apos;s Help page describes: Search keywords &gt; select keywords &gt; Edit &gt; Change match types &gt; &quot;Change broad match modifier keywords.&quot; In Editor, use the &quot;Fix&quot; prompt next to the warning.
                </Step>
                <Step title="Watch for 2-4 weeks.">
                  Read search terms, add <Int href="/blog/google-ads-negative-keywords">negative keywords</Int> for new junk, and check budget limits: Google notes some phrase keywords may see a volume increase.
                </Step>
              </Steps>

              <p style={paragraphStyle}>
                Kampaio Dashboard (our own product, free during early access) shows the search terms report and negative keywords with preview, and logs every edit. It does not find legacy <C>+keywords</C>; step 1 stays manual. <Ext href={DASHBOARD}>Try Kampaio Dashboard</Ext>.
              </p>
            </section>

            {/* What to use instead */}
            <section id="what-to-use-instead-in-2026-phrase-match-vs-broad-match-with-smart-bidding">
              <h2 style={h2Style}>What to Use Instead in 2026: Phrase Match vs Broad Match With Smart Bidding</h2>
              <p style={paragraphStyle}>
                For tight control use phrase match; for reach use broad match only with Smart Bidding. That is Google&apos;s condition: &quot;It&apos;s critical to use Smart Bidding with broad match&quot; (<Ext href={H_MATCH}>Google Ads Help, 2026</Ext>). Google&apos;s migration page suggests converting phrase and BMM keywords to broad &quot;if you are using Smart Bidding.&quot; Phrase match does not depend on it.
              </p>

              {/* VISUAL 6: CompareGrid, the two replacements side by side (bold-viz) */}
              <CompareGrid
                columns={[
                  {
                    name: 'Phrase match',
                    bestFor: 'tight control',
                    traits: [
                      { label: 'Works without Smart Bidding', has: true },
                      { label: 'Respects word order where it changes meaning', has: true },
                      { label: 'Reaches more related searches', has: false },
                    ],
                  },
                  {
                    name: 'Broad match + Smart Bidding',
                    bestFor: 'reach',
                    highlight: true,
                    traits: [
                      { label: 'Works without Smart Bidding', has: false },
                      { label: 'Respects word order where it changes meaning', has: false },
                      { label: 'Reaches more related searches', has: true },
                    ],
                  },
                ]}
              />
              <p style={{ fontSize: '13px', color: '#64748b', fontFamily: mono, margin: '-8px 0 32px' }}>
                Source: Google Ads Help 7478529 and 10286719, read 2026-12-10
              </p>

              <ResponsiveTable
                headers={['Your situation', 'Pick', 'Basis']}
                rows={[
                  ['You want the old BMM feel without surprises', <strong key="d1">Phrase + negatives</strong>, 'Our judgment'],
                  ['Manual CPC or low conversion volume', <strong key="d2">Phrase, exact for proven terms</strong>, 'Our judgment; Google ties broad to Smart Bidding'],
                  ['Smart Bidding running with solid conversion data', <strong key="d3">Test broad on a split, not a flip</strong>, 'Google states Smart Bidding works best with broad'],
                  ['Brand and high-intent terms you must control', <strong key="d4">Exact</strong>, 'Our judgment'],
                ]}
              />

              <p style={paragraphStyle}>
                To test, run an experiment and compare converting search terms, not just CPA. That is our advice, not a measured result. See <Int href="/blog/google-ads-smart-bidding-strategies">Smart Bidding strategies</Int>.
              </p>
              <p style={paragraphStyle}>
                As of 2026-12-10, &quot;what replaced BMM&quot; is less a single answer than a spectrum. <Int href="/blog/google-ads-ai-max"><a href="/glossary/ai-max" style={{ color: '#0A8294', textDecoration: 'underline' }}>AI Max for Search</a></Int> lets you expand existing keywords &quot;using broad match and keywordless technology,&quot; per Google&apos;s Help page (<Ext href={H_AI_MAX}>Google Ads Help, 2026</Ext>). It builds on broad match.
              </p>
            </section>

            {/* FAQ */}
            <section id="frequently-asked-questions-about-broad-match-modifier">
              <h2 style={h2Style}>Frequently Asked Questions About Broad Match Modifier</h2>
              {FAQS.map((f) => (
                <div key={f.q} style={{ marginBottom: '24px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px', lineHeight: 1.5 }}>{f.q}</p>
                  <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.75, margin: 0 }}>{f.parts.map(renderPart)}</p>
                </div>
              ))}
            </section>

            {/* Next step / CTA */}
            <section id="check-your-keywords-before-you-touch-them">
              <h2 style={h2Style}>Check Your Keywords Before You Touch Them</h2>
              <p style={paragraphStyle}>
                Filter your keyword list for <C>+</C> today, count what you find, and decide leave or convert. Kampaio Dashboard shows search terms and negatives with preview and logs every edit. Free during early access: <Ext href={DASHBOARD}>open Kampaio Dashboard</Ext>.
              </p>
              <p style={paragraphStyle}>
                See <Int href="/blog/google-ads-keyword-match-types-explained">the overview</Int> for all match types and our <Int href="/blog/google-ads-optimization">Google Ads optimization routine</Int> for the wider process.
              </p>
            </section>

            {/* Sources */}
            <section id="sources">
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ ...listStyle, fontSize: '15px', color: '#64748b', marginBottom: '24px', overflowWrap: 'anywhere' }}>
                {SOURCES.map((s) => (
                  <li key={s.href} style={{ marginBottom: '4px' }}>
                    {s.label}: <Ext href={s.href}>{s.href}</Ext>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        <KeepReading slug={SLUG} category="google-ads" />
        <Footer compact={true} />
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import ResponsiveTable from '../../../components/blog/ResponsiveTable';
import { BigStat, Callout, KeyTakeaways, Steps, Step } from '../../../components/blog/primitives';

const SLUG = 'target-cpa';
const TITLE = 'Target CPA in Google Ads: How to Set It, When to Loosen It, When to Drop It';
const DESCRIPTION =
  'Pick a Target CPA from your real CPA and break-even margin, learn when to loosen or drop it, and what changed for tCPA in 2026.';
const PUBLISHED = '2026-12-07T00:00:00.000Z';

const H_ABOUT = 'https://support.google.com/google-ads/answer/6268632';
const H_CHANGES = 'https://support.google.com/google-ads/answer/17061251';
const H_FAQ = 'https://support.google.com/google-ads/answer/17125145';
const H_LABELS = 'https://support.google.com/google-ads/answer/10353027';
const H_CHOOSER = 'https://support.google.com/google-ads/answer/10969287';
const DEV_BLOG = 'https://developers.google.com/ads/blog/posts/2026/06/updates-to-smart-bidding-strategy';
const STORE_GROWERS = 'https://www.storegrowers.com/target-cpa/';
const JYLL = 'https://jyll.ca/insidegoogleads/71';
const DASHBOARD = 'https://dashboard.kampaio.com/';

// An FAQ answer is a run of plain strings and cited links. The visible answer and the
// FAQPage schema are both built from these parts, so the markup says exactly what the page says.
type Cite = { label: string; href: string };
type Faq = { q: string; parts: (string | Cite)[] };

const FAQS: Faq[] = [
  {
    q: 'What does target CPA mean?',
    parts: [
      'Target CPA is a Smart Bidding strategy where you set the average cost per conversion you want and Google bids to get as many conversions as possible at that average. It is an average, not a cap per conversion (',
      { label: 'Google Ads Help, 2026', href: H_ABOUT },
      ').',
    ],
  },
  {
    q: 'How to calculate a target CPA?',
    parts: [
      'Compute break-even CPA (AOV x gross margin %), read your actual 30-day CPA excluding the conversion delay window, then set a target at or slightly above actual and never above break-even.',
    ],
  },
  {
    q: 'How much should Target CPA be?',
    parts: [
      "At or slightly above your actual 30-day CPA, and below break-even. Store Growers suggests starting 10-20% higher; Google's recommended target is the 30-day average CPA adjusted for conversion delay (",
      { label: 'Google Ads Help, 2026', href: H_ABOUT },
      ').',
    ],
  },
  {
    q: 'What is the difference between max conversions and target CPA?',
    parts: [
      'Maximize conversions spends the budget to get the most conversions with no cost goal. Target CPA adds a cost constraint on average cost per conversion. Since June 2026 both are separate options (',
      { label: 'Google Ads Developers blog, 2026', href: DEV_BLOG },
      ').',
    ],
  },
  {
    q: 'Target CPA vs Target ROAS?',
    parts: [
      'Target CPA treats every conversion as equal, so it fits similar order values. Target ROAS optimizes conversion value, so it fits varied order values.',
    ],
  },
  {
    q: 'What is the Target CPA formula?',
    parts: [
      'Break-even CPA equals AOV x gross margin % for e-commerce, or lead-to-customer rate x customer gross profit for lead gen. Your target should sit between actual CPA and that break-even figure.',
    ],
  },
];

const faqText = (f: Faq) => f.parts.map((p) => (typeof p === 'string' ? p : p.label)).join('');

const SOURCES: { label: string; href: string }[] = [
  { label: 'Google Ads Help: About Target CPA bidding, 2026', href: H_ABOUT },
  { label: 'Google Ads Help: Changes to target based bid strategies, 2026', href: H_CHANGES },
  { label: 'Google Ads Help: FAQ on the changes, 2026', href: H_FAQ },
  { label: 'Google Ads Help: Bidding strategy labels, 2026', href: H_LABELS },
  { label: 'Google Ads Developers blog: Updates to Smart Bidding strategy, 16 Jun 2026', href: DEV_BLOG },
  { label: 'Dennis Moons / Store Growers: Target CPA, 2026', href: STORE_GROWERS },
  { label: 'Jyll Saskin Gales / Inside Google Ads ep. 71, June 2025', href: JYLL },
];

// Range visual: illustrative figures from the e-commerce example in the text, on a $0 to $48 scale.
const SCALE_MAX = 48;
const pct = (v: number) => `${(v / SCALE_MAX) * 100}%`;
const ACTUAL = 28;
const START_LOW = 30.8;
const START_HIGH = 33.6;
const BREAK_EVEN = 40;

const visualCss = `
.tcpa-range-labels-top, .tcpa-range-labels-bottom { position: relative; height: 44px; }
.tcpa-range-label { position: absolute; transform: translateX(-50%); text-align: center; font-size: 13px; line-height: 1.3; white-space: nowrap; }
@media (max-width: 520px) {
  .tcpa-range-label { font-size: 12px; }
  .tcpa-range-label.tcpa-floor { transform: translateX(-100%); text-align: right; padding-right: 6px; }
  .tcpa-range-label.tcpa-ceil { left: auto !important; right: 0; transform: none; text-align: right; }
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
      'target cpa, target cpa google ads, how to calculate target cpa, target cpa vs maximize conversions, target cpa vs target roas, break-even cpa, smart bidding, Kampaio Dashboard',
    inLanguage: 'en',
    wordCount: 2398,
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
    { id: 'quick-answer', title: 'Quick Answer: What Target CPA Means and When to Use It', level: 1 },
    { id: 'what-target-cpa-does', title: 'What Target CPA actually does with your bids', level: 2 },
    { id: 'tcpa-vs-max-conversions-vs-troas', title: 'Target CPA vs Maximize Conversions vs Target ROAS: Which One Fits', level: 1 },
    { id: 'how-to-calculate', title: 'How to Calculate a Target CPA: Break-Even First, History Second', level: 1 },
    { id: 'how-to-set-it', title: 'How to set it in Google Ads, step by step', level: 2 },
    { id: 'why-2026-changed', title: 'Why 2026 Changed the Stakes: tCPA Now Delivers Toward the Number You Type', level: 1 },
    { id: 'loosen-hold-tighten-remove', title: 'When to Loosen, Hold, Tighten or Remove Your Target', level: 1 },
    { id: 'common-mistakes', title: 'Common Mistakes That Make Target CPA Look Broken', level: 1 },
    { id: 'faq', title: 'Frequently Asked Questions About Target CPA', level: 1 },
    { id: 'next-step', title: 'Set Your Target With the Numbers in Front of You', level: 1 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkStyle: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline' };
  const paragraphStyle: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' };
  const h2Style: React.CSSProperties = { fontSize: '30px', fontWeight: 700, color: '#1e293b', marginBottom: '24px', marginTop: '56px', scrollMarginTop: '24px' };
  const h3Style: React.CSSProperties = { fontSize: '22px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', marginTop: '40px', scrollMarginTop: '24px' };
  const listStyle: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px', paddingLeft: '24px' };
  const liStyle: React.CSSProperties = { marginBottom: '12px' };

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
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Google Ads · Smart Bidding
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
                  <span style={{ color: '#64748b', fontSize: '15px' }}>December 7, 2026 · 12 min read</span>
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
                Target CPA is a Google Ads Smart Bidding strategy where you set the average cost per conversion you want, and Google bids to win as many conversions as possible at that average. Since August 17, 2026, a budget-limited campaign performs more consistently toward the number you typed, so the figure is no longer a formality. Pick it on purpose.
              </p>
            </section>

            {/* Quick answer */}
            <section id="quick-answer">
              <h2 style={h2Style}>Quick Answer: What Target CPA Means and When to Use It</h2>
              <p style={paragraphStyle}>
                Use Target CPA when a campaign has stable conversion history, one <a href="/glossary/macro-conversions" style={{ color: '#0A8294', textDecoration: 'underline' }}>primary conversion</a> action, and a cost per conversion you can name and afford. If you cannot name that cost yet, the sections below show how to find it. On some surfaces Google still shows the older label &quot;Maximize conversions with a Target CPA&quot;; Google says the bidding behavior is the same (<Ext href={H_LABELS}>Google Ads Help, 2026</Ext>).
              </p>

              {/* VISUAL 1: KeyTakeaways, the four-line short version */}
              <KeyTakeaways
                items={[
                  'Pick the number from two inputs: your actual 30-day CPA and your break-even CPA.',
                  'Type a target between them: not below actual on day one, not above break-even.',
                  'Since Aug 17, 2026, budget-limited campaigns perform more consistently toward the number you typed.',
                  'Loosen, hold, tighten or remove by symptom, using the table in the last third.',
                ]}
              />

              <h3 id="what-target-cpa-does" style={h3Style}>What Target CPA actually does with your bids</h3>
              <p style={paragraphStyle}>
                Google sets each auction bid from the likelihood of a conversion plus real-time signals: device, browser, location, time of day and <a href="/glossary/remarketing-lists" style={{ color: '#0A8294', textDecoration: 'underline' }}>remarketing list</a> (<Ext href={H_ABOUT}>Google Ads Help, 2026</Ext>). The target is an average, not a cap per conversion. Google states that some conversions will cost more than the target and some less, which is exactly why a single expensive day is not a signal.
              </p>
              <p style={paragraphStyle}>
                A commenter in a r/PPC thread dated 2026-09-10 put it bluntly: &quot;A $400 Target CPA doesn&apos;t mean Google caps clicks at $400.&quot; Illustrative example: with a $30 target, a $42 conversion on Tuesday is normal if Thursday&apos;s costs $20. To see where you stand, put the &quot;Avg. target CPA&quot; column next to &quot;Cost / conv.&quot; in the campaign table.
              </p>
            </section>

            {/* tCPA vs Max Conversions vs tROAS */}
            <section id="tcpa-vs-max-conversions-vs-troas">
              <h2 style={h2Style}>Target CPA vs Maximize Conversions vs Target ROAS: Which One Fits</h2>
              <p style={paragraphStyle}>
                Target CPA caps what a conversion should cost, Maximize Conversions spends the budget for volume, and Target ROAS optimizes conversion value. Google&apos;s own strategy chooser frames Target CPA as &quot;as many conversions as possible within a target cost-per-action goal&quot; and Maximize conversions as &quot;within a fixed budget&quot; (<Ext href={H_CHOOSER}>Google Ads Help, 2026</Ext>).
              </p>

              {/* VISUAL 2: Strategy comparison, 4 rows x 3 strategies (ResponsiveTable) */}
              <ResponsiveTable
                headers={['Aspect', 'Target CPA', 'Maximize Conversions (no target)', 'Target ROAS']}
                rows={[
                  [<strong key="r1">You tell Google</strong>, 'Average cost per conversion', 'Only the budget', 'Return per dollar of ad spend'],
                  [<strong key="r2">Best when</strong>, 'Conversions are similar in value and history is stable', 'Launching, no data, or you want the full budget spent', 'Order values vary widely'],
                  [<strong key="r3">Main risk</strong>, 'Target too low starves volume', 'CPA floats with budget', 'Needs value tracking you trust'],
                  [<strong key="r4">Watch</strong>, 'Avg. target CPA vs actual CPA', 'Cost / conv. after budget changes', 'Conversion value accuracy'],
                ]}
              />

              <p style={paragraphStyle}>
                Since June 2026, Maximize conversions and Maximize conversion value stay available as separate options without a target (<Ext href={DEV_BLOG}>Google Ads Developers blog, 2026</Ext>). For the other four strategies, see <Int href="/blog/google-ads-smart-bidding-strategies">all six Smart Bidding strategies</Int>.
              </p>
              <p style={paragraphStyle}>
                Two practitioner rules matter before you choose. <Ext href={JYLL}>Jyll Saskin Gales</Ext> (Inside Google Ads, June 2025) advises against starting a new campaign on Target CPA, except an asset group spun out of an already-working Target CPA Performance Max campaign. Google says Target CPA can start with no conversion history (<Ext href={H_ABOUT}>Google Ads Help, 2026</Ext>), so the two sources disagree and you should know which one is saying what.
              </p>
              <p style={paragraphStyle}>
                The other rule is about order value. When order values differ, Target CPA treats a $20 order and a $200 order as equal wins (Dennis Moons, <Ext href={STORE_GROWERS}>Store Growers</Ext>, 2026). Move those campaigns to <Int href="/blog/target-roas-underperforming-after-google-update">Target ROAS after Google&apos;s update</Int> or read how <Int href="/blog/maximize-conversion-value">Maximize Conversion Value</Int> works.
              </p>
            </section>

            {/* How to calculate */}
            <section id="how-to-calculate">
              <h2 style={h2Style}>How to Calculate a Target CPA: Break-Even First, History Second</h2>
              <p style={paragraphStyle}>
                A Target CPA sits between two numbers: your actual CPA as the floor and your break-even CPA as the ceiling. Our rule is simple: type a figure at or slightly above actual, and never above break-even.
              </p>
              <p style={paragraphStyle}>
                <strong>Ceiling: break-even CPA.</strong> This is profit per conversion before ad spend.
              </p>
              <ul style={listStyle}>
                <li style={liStyle}>E-commerce: AOV x gross margin %</li>
                <li style={liStyle}>Lead gen: lead-to-customer rate x customer gross profit</li>
                <li style={liStyle}>Second route (Store Growers): AOV / required ROAS = max CPA</li>
              </ul>
              <p style={paragraphStyle}>
                Illustrative numbers only: a $100 AOV at 40% margin gives a $40 break-even CPA. If your actual 30-day CPA is $28, a start range 10-20% above actual is $30.80 to $33.60, safely under break-even.
              </p>

              {/* VISUAL 3: Floor-to-ceiling range bar, custom inline JSX */}
              <figure style={{ margin: '32px 0 40px', border: '1px solid #e5e7eb', borderRadius: '12px', background: '#f8fafc', padding: '24px 20px 20px' }} aria-label="Where a Target CPA sits between actual CPA and break-even CPA">
                <div className="tcpa-range-labels-top">
                  <div className="tcpa-range-label" style={{ left: pct((START_LOW + START_HIGH) / 2), bottom: '6px', color: '#047857', fontWeight: 700 }}>
                    Start range
                    <br />
                    $30.80 to $33.60
                  </div>
                </div>
                <div style={{ position: 'relative', height: '28px', borderRadius: '8px', overflow: 'hidden', display: 'flex' }}>
                  <div style={{ width: pct(ACTUAL), background: '#fee2e2' }} />
                  <div style={{ width: pct(BREAK_EVEN - ACTUAL), background: '#fef3c7' }} />
                  <div style={{ flex: 1, background: '#fecaca' }} />
                  <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(START_LOW), width: pct(START_HIGH - START_LOW), background: '#10b981' }} />
                  <div style={{ position: 'absolute', top: '-4px', bottom: '-4px', left: pct(ACTUAL), width: '3px', marginLeft: '-1px', background: '#1e293b' }} />
                  <div style={{ position: 'absolute', top: '-4px', bottom: '-4px', left: pct(BREAK_EVEN), width: '3px', marginLeft: '-1px', background: '#ef4444' }} />
                </div>
                <div className="tcpa-range-labels-bottom">
                  <div className="tcpa-range-label tcpa-floor" style={{ left: pct(ACTUAL), top: '6px', color: '#1e293b', fontWeight: 700 }}>
                    Floor
                    <br />
                    actual $28
                  </div>
                  <div className="tcpa-range-label tcpa-ceil" style={{ left: pct(BREAK_EVEN), top: '6px', color: '#b91c1c', fontWeight: 700 }}>
                    Ceiling
                    <br />
                    break-even $40
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px', marginTop: '16px', fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
                  <span><span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: '#fee2e2', border: '1px solid #fca5a5', marginRight: '6px', verticalAlign: 'middle' }} />Below actual: volume cut</span>
                  <span><span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: '#fef3c7', border: '1px solid #fcd34d', marginRight: '6px', verticalAlign: 'middle' }} />Above the start range: room for CPA to drift</span>
                  <span><span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: '#fecaca', border: '1px solid #f87171', marginRight: '6px', verticalAlign: 'middle' }} />Above break-even: each conversion loses money</span>
                </div>
                <figcaption style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6, marginTop: '14px' }}>
                  Illustrative figures, not benchmarks. Start band uses the Store Growers 10-20% rule (<Ext href={STORE_GROWERS}>Store Growers, 2026</Ext>).
                </figcaption>
              </figure>

              <p style={paragraphStyle}>
                Illustrative lead-gen case: a 20% lead-to-customer rate on $500 gross profit gives $100 break-even per lead. If actual CPA is already above break-even, set the target at break-even, expect a volume cut, and fix conversion rate or tracking first.
              </p>
              <p style={paragraphStyle}>
                <strong>Floor: actual CPA.</strong> Google tells you to review actual CPA over the previous month, excluding the conversion delay period (<Ext href={H_CHANGES}>Google Ads Help, 2026</Ext>). Store Growers recommends starting 10-20% above the 30-day CPA; Saskin Gales says 10-15% on a new spin-off. Both are practitioner rules, not Google&apos;s.
              </p>

              {/* VISUAL 4: BigStat, Google's 30-in-30 evaluation window (bold-viz) */}
              <BigStat
                value="30"
                label="conversions in the last 30 days"
                claim="is the window Google recommends for evaluating a target."
                source="Source: Google Ads Help, About Target CPA bidding (answer 6268632), read 2026-12-07"
              />

              <p style={paragraphStyle}>
                Do not accept the recommended target blindly. It is the 30-day average CPA adjusted for conversion delay (<Ext href={H_ABOUT}>Google Ads Help, 2026</Ext>), so, as Store Growers notes, it includes your worst weeks. Google generates no recommendation for campaigns with fewer than 7 conversions (<Ext href={H_FAQ}>Google Ads Help, 2026</Ext>); that is a limit on the data, not a prerequisite for using the strategy.
              </p>
              <p style={paragraphStyle}>
                Of the 126 public discussion items we analyzed on 2026-12-07 (light mining, many off-topic), &quot;maximize conversions&quot; (16%) and &quot;conversion data&quot; (12%) were the most-raised themes: people argue about strategy before they check their data, which is the wrong order.
              </p>

              <h3 id="how-to-set-it" style={h3Style}>How to set it in Google Ads, step by step</h3>

              {/* VISUAL 5: Steps, the seven-step setup procedure */}
              <Steps>
                <Step title="Confirm the primary conversion action">Check tracking first. Duplicate or micro-conversions as primary make any number meaningless.</Step>
                <Step title="Pull 30-day actual CPA and Avg. target CPA">Exclude the conversion delay window.</Step>
                <Step title="Compute break-even CPA">Use the formula above.</Step>
                <Step title="Choose the number">Between actual and break-even, at or slightly above actual.</Step>
                <Step title="Check budget room">Google says be comfortable spending up to 2 times your average daily budget. Store Growers prefers a daily budget of 3-5x the target.</Step>
                <Step title="Apply it as an experiment">Use &quot;Change bid strategy&quot;, or &quot;Save as experiment&quot;, which Google offers.</Step>
                <Step title="Wait 1-2 conversion cycles">Do not retouch the target inside one cycle (practitioner advice).</Step>
              </Steps>
            </section>

            {/* Why 2026 changed */}
            <section id="why-2026-changed">
              <h2 style={h2Style}>Why 2026 Changed the Stakes: tCPA Now Delivers Toward the Number You Type</h2>
              <p style={paragraphStyle}>
                This is the part most guides skip. As of 2026-12-07, on campaigns marked &quot;Limited by budget&quot;, Target CPA now performs more consistently toward your target, including when you change budgets (<Ext href={H_CHANGES}>Google Ads Help, 2026</Ext>). Google&apos;s wording is soft: performance moves closer to the target, not exactly onto it. The global rollout finished August 27, 2026; campaigns not constrained by budget are unchanged (<Ext href={H_FAQ}>Google Ads Help, 2026</Ext>).
              </p>

              {/* VISUAL 6: Callout, our inference on what the typed number now means */}
              <Callout variant="insight" title="Our inference for the number you type">
                A target far above actual CPA used to be a harmless ceiling on budget-limited campaigns. Now it is where CPA is allowed to drift. A target far below actual cuts volume: Google warns that a target too low may &quot;forgo clicks that could result in conversions&quot;. Typing your break-even CPA is the riskiest version of the first case, because you hand Google your entire margin as room to drift.
              </Callout>

              <p style={paragraphStyle}>
                Google lists five responses, and it &quot;won&apos;t automatically adjust your bidding targets or budgets&quot;:
              </p>
              <ol style={listStyle}>
                <li style={liStyle}>Keep the target.</li>
                <li style={liStyle}>Lower it to your recent actual CPA.</li>
                <li style={liStyle}>Set a custom target.</li>
                <li style={liStyle}>Switch to Maximize conversions.</li>
                <li style={liStyle}>Raise the budget.</li>
              </ol>
              <p style={paragraphStyle}>
                A Bid Target Adjustment Tool has been available since July 6, 2026. For Google&apos;s worked $10/$5 example, week-one data and a reset procedure, read <Int href="/blog/target-roas-underperforming-after-google-update">the Target ROAS diagnostic</Int>. For the status itself, see <Int href="/blog/google-ads-bid-strategy-status-limited"><a href="/glossary/campaign-status" style={{ color: '#0A8294', textDecoration: 'underline' }}>bid strategy status</a> Limited</Int> and <Int href="/blog/google-ads-not-spending-full-budget">campaigns not spending the full budget</Int>.
              </p>

              <MascotQuote mascot="buzz">
                <span style={{ fontStyle: 'normal', fontSize: '13px', fontWeight: 600, color: '#3b82f6', display: 'block', marginBottom: '6px' }}>In development</span>
                Google recommends waiting 1 to 2 conversion cycles before evaluating performance in your bid strategy report. Buzz is still in development, but judging a new target inside one cycle is the mistake I am being built to flag.
                <span style={{ fontStyle: 'normal', fontSize: '14px', color: '#64748b', display: 'block', marginTop: '10px' }}>
                  Source: <Ext href={H_FAQ}>Google Ads Help, FAQ on the changes to target based bid strategies</Ext>, read 2026-12-07.
                </span>
              </MascotQuote>
            </section>

            {/* Loosen / hold / tighten / remove */}
            <section id="loosen-hold-tighten-remove">
              <h2 style={h2Style}>When to Loosen, Hold, Tighten or Remove Your Target</h2>
              <p style={paragraphStyle}>
                Loosen when spend collapses, hold when CPA sits at or below target with budget room, tighten when a budget-limited campaign drifts up toward its target, and remove when data or tracking cannot support a target. Match the symptom to the row.
              </p>

              <ResponsiveTable
                headers={['Symptom', 'Likely cause', 'Action', 'Source']}
                rows={[
                  ['Spend and impression share fall right after setting', 'Target too low vs actual', <strong key="a1" style={{ color: '#047857' }}>Raise 15-20%</strong>, 'Google: low target forgoes clicks; Store Growers: 15-20%'],
                  ['CPA creeps up toward target, budget-limited', 'Aug 17 behavior', <strong key="a2" style={{ color: '#b45309' }}>Lower to recent actual, or accept it on purpose</strong>, 'Google Help 17061251'],
                  ['CPA at or below target, budget room', 'Healthy', <strong key="a3" style={{ color: '#1e293b' }}>Hold; raise budget 20-30%, wait 1-2 weeks</strong>, 'Store Growers'],
                  ['Under 30 conversions per 30 days', 'Thin evaluation basis', <strong key="a4" style={{ color: '#b91c1c' }}>Consolidate, or move to Maximize conversions (our suggestion)</strong>, 'Google Help 6268632 (30-conversion evaluation)'],
                  ['Brand and non-brand in one campaign', 'Blended averages', <strong key="a5" style={{ color: '#1e293b' }}>Split, then adjust</strong>, 'Store Growers'],
                ]}
              />

              <p style={paragraphStyle}>
                One caution on older advice. In March 2026 a r/googleads commenter advised &quot;Leave it alone... your actual CPA is $15 against a $50 target&quot;. That headroom advice predates Aug 17 and does not hold for budget-limited campaigns.
              </p>
              <p style={paragraphStyle}>
                Practitioners report CPC and CPA creep after the update. A r/PPC post dated 2026-09-10 asked: &quot;Anyone else noticing very high cpcs for Target CPA campaigns?&quot; Check it against an aggressive target or thin data before blaming the update. A forum post is not proof.
              </p>
              <p style={paragraphStyle}>
                <strong>Remove Target CPA when:</strong>
              </p>
              <ul style={listStyle}>
                <li style={liStyle}>Conversions are too few for the 30-in-30 window.</li>
                <li style={liStyle}>Tracking is unreliable (duplicates, micro-conversions as primary).</li>
                <li style={liStyle}>The campaign is new and its CPA is unknown (Saskin Gales, Store Growers).</li>
                <li style={liStyle}>Order values vary widely: move to Target ROAS.</li>
                <li style={liStyle}>You plan a big budget increase and prefer volume.</li>
              </ul>
              <p style={paragraphStyle}>
                For raising budget safely, see <Int href="/blog/how-to-scale-google-ads-without-losing-roas">scaling Google Ads without losing ROAS</Int>.
              </p>
              <p style={paragraphStyle}>
                Kampaio Dashboard runs a &quot;CPA above target&quot; check across all your Google Ads accounts on one screen, and lets you change a target with preview and rollback. Free during early access: <Ext href={DASHBOARD}>check which campaigns run above their CPA target</Ext>.
              </p>
              <p style={paragraphStyle}>
                <strong>One-line takeaway: read the symptom first, then change one thing.</strong>
              </p>
            </section>

            {/* Common mistakes */}
            <section id="common-mistakes">
              <h2 style={h2Style}>Common Mistakes That Make Target CPA Look Broken</h2>
              <p style={paragraphStyle}>
                Most &quot;broken&quot; Target CPA campaigns trace back to the inputs, not the strategy itself. Start with these five.
              </p>
              <ol style={listStyle}>
                <li style={liStyle}>
                  <strong>Optimizing on the wrong conversions.</strong> You see a low CPA and no sales. Fix: keep one primary action; check <Int href="/blog/google-ads-conversion-tracking-not-working">conversion tracking problems</Int>.
                </li>
                <li style={liStyle}>
                  <strong>Editing the target repeatedly.</strong> You see unstable CPA. Fix: change once, wait 1-2 conversion cycles.
                </li>
                <li style={liStyle}>
                  <strong>Manual bid adjustments left on.</strong> Only device adjustments apply, and they modify the target: +40% on mobile with a $10 target gives $14 (<Ext href={H_ABOUT}>Google Ads Help, 2026</Ext>).
                </li>
                <li style={liStyle}>
                  <strong>Bid limits.</strong> Google says setting bid limits on a Target CPA strategy is not recommended. Remove them.
                </li>
                <li style={liStyle}>
                  <strong>Blended intents.</strong> Brand and non-brand averages hide each other. Split them.
                </li>
              </ol>
              <p style={paragraphStyle}>
                If you still doubt automation at all, read <Int href="/blog/google-ads-ai-vs-manual-bidding">automated vs manual bidding</Int>.
              </p>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2 style={h2Style}>Frequently Asked Questions About Target CPA</h2>
              {FAQS.map((f) => (
                <div key={f.q} style={{ marginBottom: '24px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px', lineHeight: 1.5 }}>{f.q}</p>
                  <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.75, margin: 0 }}>
                    {f.parts.map((p, i) =>
                      typeof p === 'string' ? (
                        <span key={i}>{p}</span>
                      ) : (
                        <Ext key={i} href={p.href}>
                          {p.label}
                        </Ext>
                      ),
                    )}
                  </p>
                </div>
              ))}
            </section>

            {/* Next step / CTA */}
            <section id="next-step">
              <h2 style={h2Style}>Set Your Target With the Numbers in Front of You</h2>
              <p style={paragraphStyle}>
                Kampaio Dashboard shows CPA against target for every campaign across your accounts, so a stale number stands out before it costs volume. <Ext href={DASHBOARD}>Check which of your campaigns run above their CPA target</Ext>: free during early access. This week, run the number check: break-even, actual 30-day CPA, then the target between them.
              </p>
            </section>

            {/* Sources */}
            <section id="sources">
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ fontSize: '15px', color: '#64748b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '24px', overflowWrap: 'anywhere' }}>
                {SOURCES.map((s) => (
                  <li key={s.href}>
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

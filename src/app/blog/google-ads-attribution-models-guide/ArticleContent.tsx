'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import ComparisonTable from '../../../components/blog/ComparisonTable';
import MermaidDiagram from '../../../components/blog/MermaidDiagram';
import InlineSVG from '../../../components/blog/InlineSVG';

export default function ArticleContent() {
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Google Ads Attribution Models: A 2026 Guide to Picking the Right One (and Why It Affects Smart Bidding)",
    "description": "A senior PPC manager's guide to Google Ads attribution models in 2026. Covers what each model does, why Google deprecated four of them, when data-driven beats last-click, the Model Comparison tool, and how the attribution choice trains Smart Bidding.",
    "image": "https://kampaio.com/og/google-ads-attribution-models-guide.png",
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
    "datePublished": "2026-05-19T00:00:00.000Z",
    "dateModified": "2026-12-12T00:00:00.000Z",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://kampaio.com/blog/google-ads-attribution-models-guide"
    },
    "keywords": "Google Ads attribution model, last-click attribution, data-driven attribution, DDA, attribution window, lookback window, Model Comparison tool, Smart Bidding, tCPA, tROAS, conversion action, GA4 attribution, Performance Max attribution, Kampaio dashboard",
    "wordCount": 3900,
    "articleSection": "Google Ads",
    "inLanguage": "en"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best attribution model for Google Ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For most accounts with multi-touch paths, data-driven attribution is the better default. Google makes it the default for most conversion actions, allows it at any conversion volume, and recommends at least 200 conversions and 2,000 ad interactions within 30 days for the most precise credit. Last click remains the honest answer for single-channel accounts, very short paths, or when a downstream CRM only reads last-click data."
        }
      },
      {
        "@type": "Question",
        "name": "What does 7-day click 1-day view attribution mean?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It is a conversion window setting, not a model. The 7-day click means a conversion can be credited to any ad click that happened in the 7 days before the conversion. The 1-day view means a conversion can be credited to a view (an impression that did not get clicked) in the 1 day before the conversion. The selected model then distributes credit across those eligible interactions."
        }
      },
      {
        "@type": "Question",
        "name": "Why can't I select first-click or linear attribution in Google Ads anymore?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Google stopped offering first click, linear, time decay, and position-based for new selections in June 2023 and moved conversion actions still using them to data-driven attribution from September 2023. Google said fewer than 3 percent of Google Ads web conversions used these four models. They were also removed from the Model comparison report in Google Ads and from GA4 (November 2023). Data-driven, last click, and external attribution remain."
        }
      },
      {
        "@type": "Question",
        "name": "How much data does data-driven attribution need?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "There is no minimum. Google says all conversion actions are eligible for data-driven attribution regardless of conversion or interaction volume. For the most accurate credit, Google recommends at least 200 conversions and 2,000 ad interactions in supported networks within 30 days. With little data, last click and data-driven can produce the same results."
        }
      },
      {
        "@type": "Question",
        "name": "How does the attribution model affect Smart Bidding?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The model decides how conversions are counted in the Conversions column, and Target CPA and Target ROAS optimize against that column. After a switch, Google recommends recalculating each campaign's CPA or ROAS target from the current model columns, otherwise the bid strategy may over-bid or under-bid. Smart Bidding performance typically converges within 1 to 2 conversion cycles."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kampaio.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://www.kampaio.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Google Ads Attribution Models Guide",
        "item": "https://www.kampaio.com/blog/google-ads-attribution-models-guide"
      }
    ]
  };

  const tableOfContents = [
    { id: 'tldr', title: 'TL;DR: Which Google Ads Attribution Model Should You Use?', level: 1 },
    { id: 'what-decides', title: 'What an Attribution Model Actually Decides', level: 1 },
    { id: 'six-models', title: 'The Six Attribution Models (and Which Four Are Gone)', level: 1 },
    { id: 'dda-works', title: 'How Data-Driven Attribution Actually Works', level: 1 },
    { id: 'last-click-right', title: 'When Last-Click Is Still the Right Pick', level: 1 },
    { id: 'model-comparison', title: 'Model Comparison: How to Test Before You Commit', level: 1 },
    { id: 'smart-bidding-loop', title: 'The Smart Bidding Feedback Loop', level: 1 },
    { id: 'what-guides-miss', title: 'What Most Attribution Guides Miss in 2026', level: 1 },
    { id: 'ga4-vs-ads', title: 'Google Ads vs GA4 Attribution: Why the Numbers Disagree', level: 1 },
    { id: 'faq', title: 'FAQ', level: 1 },
    { id: 'cta', title: 'Stop Picking an Attribution Model on Vibes', level: 1 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const h2Style = { fontSize: '32px', fontWeight: 700 as const, color: '#1e293b', marginBottom: '24px', marginTop: '48px', lineHeight: '1.3' };
  const pStyle = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' };
  const linkStyle = { color: '#0A8294', textDecoration: 'underline' };

  // Comparison table: 6 attribution models x dimensions
  const modelRows = [
    {
      model: 'Last-click',
      adsStatus: 'Available',
      ga4Status: 'Available (paid and organic, or Google paid channels)',
      creditLogic: '100% to the final click',
      bestFit: 'Short paths, single-channel accounts, last-click-only CRMs',
    },
    {
      model: 'First-click',
      adsStatus: 'Removed (2023)',
      ga4Status: 'Removed (Nov 2023)',
      creditLogic: '100% to the first click',
      bestFit: 'Historical reference only',
    },
    {
      model: 'Linear',
      adsStatus: 'Removed (2023)',
      ga4Status: 'Removed (Nov 2023)',
      creditLogic: 'Equal credit across all clicks',
      bestFit: 'Historical reference only',
    },
    {
      model: 'Time-decay',
      adsStatus: 'Removed (2023)',
      ga4Status: 'Removed (Nov 2023)',
      creditLogic: 'More credit closer to conversion, ~7-day half-life',
      bestFit: 'Historical reference only',
    },
    {
      model: 'Position-based (U-shape)',
      adsStatus: 'Removed (2023)',
      ga4Status: 'Removed (Nov 2023)',
      creditLogic: '40% first, 40% last, 20% middle',
      bestFit: 'Historical reference only (some CRMs still offer it)',
    },
    {
      model: 'Data-driven (DDA)',
      adsStatus: 'Available (default)',
      ga4Status: 'Available (default)',
      creditLogic: 'Machine-learned per-path fractional credit',
      bestFit: 'Multi-touch paths; Google recommends 200+ conv and 2,000+ interactions in 30 days',
    },
  ];

  // Credit distribution SVG (4-touch path: Display -> YouTube -> Generic Search -> Brand Search)
  const creditDistributionSvg = `
<svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Credit distribution under last-click vs data-driven on a 4-touch path">
  <rect x="0" y="0" width="800" height="360" fill="#f8fafc"/>
  <text x="400" y="30" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="16" font-weight="700" fill="#1e293b">Credit on a 4-touch path: last-click vs data-driven</text>
  <text x="400" y="50" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="#64748b">Path: Display impression &gt; YouTube view &gt; Generic Search click &gt; Brand Search click</text>

  <!-- Last-click row label -->
  <text x="20" y="100" font-family="-apple-system, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Last-click</text>
  <text x="20" y="118" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#64748b">100% to brand</text>

  <!-- Last-click bars (4 segments of fixed width) -->
  <rect x="180" y="80" width="140" height="46" fill="#e2e8f0" stroke="#cbd5e1"/>
  <text x="250" y="108" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="#475569">Display</text>
  <text x="250" y="124" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569">0%</text>

  <rect x="320" y="80" width="140" height="46" fill="#e2e8f0" stroke="#cbd5e1"/>
  <text x="390" y="108" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="#475569">YouTube</text>
  <text x="390" y="124" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569">0%</text>

  <rect x="460" y="80" width="140" height="46" fill="#e2e8f0" stroke="#cbd5e1"/>
  <text x="530" y="108" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="#475569">Generic Search</text>
  <text x="530" y="124" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569">0%</text>

  <rect x="600" y="80" width="140" height="46" fill="#0A7C8C" stroke="#5568d3"/>
  <text x="670" y="108" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="white">Brand Search</text>
  <text x="670" y="124" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="white">100%</text>

  <!-- Data-driven row label -->
  <text x="20" y="200" font-family="-apple-system, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Data-driven</text>
  <text x="20" y="218" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#64748b">Fractional split</text>

  <!-- DDA bars: 10 / 30 / 25 / 35 (illustrative) -->
  <rect x="180" y="180" width="140" height="46" fill="#a3b3f0" stroke="#7c8ee6"/>
  <text x="250" y="208" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="#1e293b">Display</text>
  <text x="250" y="224" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="#1e293b">10%</text>

  <rect x="320" y="180" width="140" height="46" fill="#8597e2" stroke="#5e74d4"/>
  <text x="390" y="208" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="white">YouTube</text>
  <text x="390" y="224" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="white">30%</text>

  <rect x="460" y="180" width="140" height="46" fill="#7488db" stroke="#5468cc"/>
  <text x="530" y="208" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="white">Generic Search</text>
  <text x="530" y="224" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="white">25%</text>

  <rect x="600" y="180" width="140" height="46" fill="#0A7C8C" stroke="#5568d3"/>
  <text x="670" y="208" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="white">Brand Search</text>
  <text x="670" y="224" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" font-weight="700" fill="white">35%</text>

  <!-- Annotation arrows -->
  <line x1="250" y1="142" x2="250" y2="172" stroke="#10b981" stroke-width="2" stroke-dasharray="2 2"/>
  <text x="250" y="262" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#10b981" font-weight="700">+10pts</text>

  <line x1="390" y1="142" x2="390" y2="172" stroke="#10b981" stroke-width="2" stroke-dasharray="2 2"/>
  <text x="390" y="262" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#10b981" font-weight="700">+30pts</text>

  <line x1="530" y1="142" x2="530" y2="172" stroke="#10b981" stroke-width="2" stroke-dasharray="2 2"/>
  <text x="530" y="262" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#10b981" font-weight="700">+25pts</text>

  <line x1="670" y1="142" x2="670" y2="172" stroke="#ef4444" stroke-width="2" stroke-dasharray="2 2"/>
  <text x="670" y="262" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#ef4444" font-weight="700">-65pts</text>

  <!-- Caption -->
  <text x="400" y="305" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="12" fill="#475569" font-style="italic">Under last-click, the brand-search click takes everything. Under data-driven, the upper-funnel touches earn their share.</text>
  <text x="400" y="325" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif" font-size="11" fill="#94a3b8" font-style="italic">Illustrative split; actual DDA weights depend on the account's path data.</text>
</svg>`;

  // When last-click is the right pick (4 cards)
  const lastClickCards = [
    {
      title: 'Thin conversion data',
      body: 'Google lets any conversion action use DDA, but recommends 200 conversions and 2,000 ad interactions in 30 days. With less data, DDA and last click can return the same numbers, and last click is easier to explain.',
      tone: '#f59e0b',
    },
    {
      title: 'Single-channel accounts',
      body: 'Brand-search-only, search-only with no upper funnel, or a lone click-to-call lead-gen campaign. No path for DDA to model. Last-click is the path.',
      tone: '#3b82f6',
    },
    {
      title: 'Legacy CRM reconciliation',
      body: 'Some CRMs and many affiliate platforms only understand last-click. Switching to DDA without aligning the downstream tool creates a phantom mismatch.',
      tone: '#0A7C8C',
    },
    {
      title: 'Decisive last-click verticals',
      body: 'Plumber-emergency search. Open-an-account-now click. Same-day grocery. The last click really is the decisive click. DDA models it correctly but adds no value.',
      tone: '#10b981',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          <Breadcrumbs />
          <ArticleHero slug="google-ads-attribution-models-guide" />
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Google Ads &middot; Measurement
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '800', color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>
              Google Ads Attribution Models: A 2026 Guide to Picking the Right One (and Why It Affects Smart Bidding)
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: '500' }}>
              Google Ads in 2026 only lets you select two of the six classic models. The setting you pick is the conversion column Smart Bidding <a href="/blog/google-ads-optimization" style={linkStyle}>optimizes</a> against, so a model switch changes what your bid strategy is chasing, and Google says your targets should change with it.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '16px' }}>
                  VC
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  <span style={{ color: '#64748b', fontSize: '16px', fontWeight: 600 }}>By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitali Chornyi</a></span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>May 19, 2026 &middot; 17 min read</span>
                </div>
              </div>
            </div>
            <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', marginBottom: '40px' }}>
              <button
                onClick={() => setIsTableOfContentsOpen(!isTableOfContentsOpen)}
                style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: '600', color: '#1e293b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'space-between' }}
              >
                Table of Contents
                <span style={{ transform: isTableOfContentsOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>&#9660;</span>
              </button>
              {isTableOfContentsOpen && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  {tableOfContents.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      style={{ padding: '8px 0', paddingLeft: `${(item.level - 1) * 20}px`, cursor: 'pointer', color: '#64748b', fontSize: '16px', lineHeight: '1.4' }}
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            {/* TL;DR */}
            <section id="tldr">
              <h2 style={h2Style}>TL;DR: Which Google Ads Attribution Model Should You Use?</h2>
              <p style={pStyle}>
                For most accounts with multi-touch paths, data-driven attribution is the right pick: it spreads credit using your account&apos;s actual path data and aligns Smart Bidding with the real conversion journey. Google lets every conversion action use it, whatever the volume, and recommends at least 200 conversions and 2,000 ad interactions within 30 days for the most precise credit (<a href="https://support.google.com/google-ads/answer/6394265" style={linkStyle} target="_blank" rel="noopener noreferrer">About data-driven attribution</a>). Last click stays the honest option for single-channel accounts, very short paths, and CRMs that only read last-click data. Either model only splits credit among conversions that are measured correctly, so check the setup first with our free <a href="/free/conversion-tracking-checklist" style={linkStyle}>conversion tracking checklist</a>.
              </p>
              <p style={pStyle}>
                The catch most senior managers underweight: Google Ads in 2026 only lets you select two of the six classic models. First-click, linear, time-decay, and position-based stopped being selectable in June 2023, and Google moved the conversion actions still using them to data-driven from September 2023 (<a href="https://support.google.com/google-ads/answer/13427716" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s deprecation notice</a>). Google said fewer than 3 percent of Google Ads web conversions used those four models. They are gone from the Model comparison report too, and GA4 dropped them in November 2023. The setting you pick is the conversion column Smart Bidding optimizes against, so a model switch changes the data your bid strategy learns from, and your CPA or ROAS targets need to be recalculated with it.
              </p>

              <InlineSVG
                svg={creditDistributionSvg}
                caption="The model decides where the conversion credit lands. Under last-click, the brand-search click takes 100 percent. Under data-driven, upper-funnel touches earn fractional credit. The bid algorithm consumes whichever column you selected."
                ariaLabel="Credit distribution under last-click versus data-driven on a 4-touch path"
              />
            </section>

            {/* What an attribution model actually decides */}
            <section id="what-decides">
              <h2 style={h2Style}>What an Attribution Model Actually Decides</h2>
              <p style={pStyle}>
                An attribution model is a rule for splitting credit for one conversion across the clicks that preceded it inside a defined <a href="/glossary/conversion-window" style={{ color: '#0A8294', textDecoration: 'underline' }}>lookback window</a>. For a conversion action measured with the Google Ads tag, the creditable channels are Google paid channels only. Not organic. Not direct. Not Meta. Not email. (Conversions imported from GA4 can be set to &quot;paid and organic&quot; creditable channels, which is one more reason the two tools disagree.) Scope is the first place senior PPC managers and their clients talk past each other, and it is worth saying out loud before any model picking starts.
              </p>
              <p style={pStyle}>
                The unit of credit is fractional. A four-touch path can be split 0.1 / 0.3 / 0.2 / 0.4 across the four ads that touched it, and the conversion is reported as the sum, which is exactly one. Different models slice the same total in different ways.
              </p>
              <p style={pStyle}>
                Lookback windows are the second variable. Defaults inside Google Ads: 30 days for clicks, 3 days for engaged views on video, and 1 day for <a href="/glossary/view-through-conversions" style={{ color: '#0A8294', textDecoration: 'underline' }}>view-through conversions</a>. Maximum click lookback is 90 days. A click outside the window never gets credit, regardless of model. If you have a 60-day sales cycle and a 30-day click window, half your funnel is invisible to attribution before the model has a chance to do anything with it. Separate problem from picking a model, worth its own audit. (If your conversion volume looks wrong before you even get to attribution, the foundation is broken: see our guide on <a href="/blog/google-ads-conversion-tracking-not-working" style={linkStyle}>Google Ads conversion tracking not working</a>.)
              </p>
              <p style={pStyle}>
                The point worth holding on to: the model output IS the conversion column Smart Bidding sees. Bidding does not know what happened on the actual user journey. It knows what your attribution model told it. Change the model and you change what the bid strategy is rewarded for.
              </p>
            </section>

            {/* The Six Models */}
            <section id="six-models">
              <h2 style={h2Style}>The Six Attribution Models (and Which Four Are Gone)</h2>
              <p style={pStyle}>
                All six models still exist as concepts and are still taught in every PPC course. Only two are selectable in Google Ads in 2026: last click and data-driven. A third option, external attribution, exists for conversions you import with credit already assigned by another tool, and Google left it untouched when it retired the rule-based models.
              </p>

              <ComparisonTable
                headers={['Model', 'Google Ads (2026)', 'GA4', 'Credit logic', 'Best fit']}
                rows={modelRows.map(r => ({ cells: [r.model, r.adsStatus, r.ga4Status, r.creditLogic, r.bestFit] }))}
                caption="Six classic models, two selectable. The four rule-based models were removed from Google Ads conversion settings, from the Model comparison report, and from GA4 in 2023. Last click and data-driven remain in both tools."
              />

              <p style={pStyle}>
                <strong>Last-click.</strong> One hundred percent of the credit goes to the final click. Still available, often the default for some imported conversion types, and the right pick when path length is short or the last interaction is genuinely decisive. The classic critique is fair: last-click overstates brand-search and retargeting because those clicks tend to close paths that earlier ads opened.
              </p>
              <p style={pStyle}>
                <strong>First-click.</strong> All credit to the first ad interaction. Removed from Google Ads in 2023 and from GA4 in November 2023. Useful conceptually for understanding which keywords introduce people to your brand, but you will not find it in either UI today.
              </p>
              <p style={pStyle}>
                <strong>Linear.</strong> Equal credit across every click in the path. Deprecated in Google Ads. A defensible &quot;we don&apos;t know what to believe, so let&apos;s spread it evenly&quot; answer that almost nobody actually used: Google said fewer than 3 percent of Google Ads web conversions were attributed with the four rule-based models combined.
              </p>
              <p style={pStyle}>
                <strong>Time-decay.</strong> More credit to clicks closer to the conversion, on a roughly 7-day half-life curve. Deprecated in Google Ads. Conceptually a softer version of last-click that still respected earlier touches. Gone from GA4 as well.
              </p>
              <p style={pStyle}>
                <strong>Position-based (U-shape).</strong> Forty percent to the first click, forty percent to the last, twenty percent shared across the middle. Deprecated in Google Ads. Beloved by funnel-thinking marketers, more or less ignored in practice. Removed from GA4 too; it now lives on mainly in CRM and third-party attribution tools.
              </p>
              <p style={pStyle}>
                <strong>Data-driven.</strong> Machine-learned credit based on the account&apos;s path-to-conversion data. Default for most conversion actions, and the only &quot;smart&quot; option left in the Google Ads UI. Google says every conversion action is eligible regardless of volume; the 200 conversions and 2,000 ad interactions per 30 days figure is a recommendation for accuracy, not a gate. With thin data, Google notes that last click and data-driven can produce the same results.
              </p>
              <p style={pStyle}>
                When a 2024-era article tells you to &quot;pick the best of six attribution models in Google Ads,&quot; it is reading from a stale UI. Google&apos;s own <a href="https://support.google.com/google-ads/answer/6259715" style={linkStyle} target="_blank" rel="noopener noreferrer">About attribution models</a> page lists exactly two options: last-click and data-driven.
              </p>
            </section>

            {/* How DDA Works */}
            <section id="dda-works">
              <h2 style={h2Style}>How Data-Driven Attribution Actually Works</h2>
              <p style={pStyle}>
                DDA is not magic. Google describes it as a counterfactual model: it compares the paths of people who converted with the paths of people who did not, and each model is specific to the advertiser and the conversion action. The model asks, in effect: given two paths that look similar but differ on one touchpoint, how much more often did the path containing that touchpoint convert. The output is a per-path fractional credit that sums to one.
              </p>
              <p style={pStyle}>
                Inputs Google lists in its <a href="https://support.google.com/analytics/answer/10596866" style={linkStyle} target="_blank" rel="noopener noreferrer">GA4 attribution documentation</a>: time from the <a href="/glossary/key-events" style={{ color: '#0A8294', textDecoration: 'underline' }}>key event</a>, device type, number of ad interactions, the order of ad exposure, and the type of creative assets. Inside Google Ads, <a href="https://support.google.com/google-ads/answer/6394265" style={linkStyle} target="_blank" rel="noopener noreferrer">DDA covers</a> clicks and video engagements on Search (including Shopping), YouTube, Display, and Demand Gen (the renamed Discovery surface), for website, store visit, and Google Analytics conversions.
              </p>
              <p style={pStyle}>
                Eligibility in 2026 is the part most articles get wrong because Google lowered the bar twice and then removed it. The original 2016 threshold was <a href="https://www.klientboost.com/google/attribution-model-google-ads/" style={linkStyle} target="_blank" rel="noopener noreferrer">15,000 clicks and 600 conversions</a> per conversion action over 30 days. Later the published floor dropped to <a href="https://www.datafeedwatch.com/blog/google-ads-attribution-models" style={linkStyle} target="_blank" rel="noopener noreferrer">3,000 ad interactions and 300 conversions</a>, a number many guides still repeat. Google&apos;s current <a href="https://support.google.com/google-ads/answer/6394265" style={linkStyle} target="_blank" rel="noopener noreferrer">data requirements</a> say something different: all conversion actions are eligible for DDA regardless of conversion or interaction volume, and if you select it, the action uses it. Google recommends at least 200 conversions and 2,000 ad interactions in supported networks within a 30-day period so the model can assign credit precisely. On low-volume actions, expect the DDA columns to look a lot like last click, because Google says the two can produce the same results when data is limited.
              </p>
              <p style={pStyle}>
                When DDA outperforms last-click in practice: long path-length verticals (<a href="/blog/google-ads-for-b2b-saas" style={linkStyle}>B2B SaaS</a>, considered consumer purchases, high-AOV ecommerce), accounts running active upper-funnel campaigns (Display, YouTube, Demand Gen) alongside Search, and accounts where brand search currently gets disproportionate credit. The cleanest signal that DDA will pay off sits in the Attribution reports: if the path reports show most conversions arriving after a single ad interaction, DDA has little to redistribute. If a meaningful share of paths carry several ad touches, run the Model comparison report and see which campaigns last click is undervaluing.
              </p>

              <MascotQuote mascot="sage">
                I am being built to make this call with you: read path length, conversion volume and channel mix, then recommend a model with a written reason. I am in development and not running on live accounts. Until then, the checks above do the job. Look at the path reports before you switch, and expect credit to move away from brand search toward upper-funnel generics if DDA is the right pick.
              </MascotQuote>
            </section>

            {/* When Last-Click Is Still Right */}
            <section id="last-click-right">
              <h2 style={h2Style}>When Last-Click Is Still the Right Pick</h2>
              <p style={pStyle}>
                The reflex in 2026 is to assume data-driven is always better. It is not. Four account profiles where last-click is the correct, honest choice.
              </p>

              <div className="b6-lastclick-grid">
                {lastClickCards.map((card, i) => (
                  <div key={i} style={{ background: '#f8fafc', border: `1px solid #e5e7eb`, borderTop: `4px solid ${card.tone}`, borderRadius: '8px', padding: '20px' }}>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '10px' }}>{card.title}</div>
                    <div style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6' }}>{card.body}</div>
                  </div>
                ))}
              </div>

              <p style={{ ...pStyle, marginTop: '32px' }}>
                &quot;We kept last-click for simplicity&quot; is a fine answer for plenty of mid-market accounts. It becomes the wrong answer the moment the account adds an upper-funnel campaign, reaches Google&apos;s recommended 200 conversions per action, or starts running Performance Max at scale.
              </p>

              <style jsx>{`
                .b6-lastclick-grid {
                  display: grid;
                  grid-template-columns: repeat(4, 1fr);
                  gap: 16px;
                  margin-bottom: 16px;
                }
                @media (max-width: 1100px) {
                  .b6-lastclick-grid { grid-template-columns: repeat(2, 1fr); }
                }
                @media (max-width: 520px) {
                  .b6-lastclick-grid { grid-template-columns: 1fr; }
                }
              `}</style>
            </section>

            {/* Model Comparison */}
            <section id="model-comparison">
              <h2 style={h2Style}>Model Comparison: How to Test Before You Commit</h2>
              <p style={pStyle}>
                The Model comparison report inside Google Ads is the underused safety net for any model switch. Navigation in the current interface, per Google&apos;s <a href="https://support.google.com/google-ads/answer/6259715#attribution_modeling_report" style={linkStyle} target="_blank" rel="noopener noreferrer">Model comparison instructions</a>: Goals &gt; Attribution &gt; Model comparison. Pick a dimension (keywords, ad groups, campaigns, or devices), then use the &quot;Compare&quot; and &quot;With&quot; menus to set last click against data-driven. Use a recent date range: Google notes the report filters out networks or campaigns without enough data, and older ranges can show only partial history.
              </p>

              <MermaidDiagram
                chart={`
flowchart TD
  A[Pick a primary<br/>conversion action] --> B[Open Model comparison<br/>Goals &gt; Attribution]
  B --> C[Compare last click vs<br/>data-driven by campaign]
  C --> D{Does credit shift<br/>between campaigns?}
  D -- Barely --> E[Switch is mostly cosmetic<br/>Targets need small edits]
  D -- Clearly --> F[Recalculate tCPA or tROAS<br/>per campaign from current model columns]
  E --> G[Switch model on the action]
  F --> G
  G --> H[Judge results after avg days<br/>to conversion have passed]
                `}
                caption="The model-switch decision flow. The Model comparison report shows in advance where credit will move, which tells you which campaign targets Google says you should recalculate."
              />

              <p style={pStyle}>
                What to look for in the output:
              </p>
              <ul style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '32px' }}>
                <li style={{ marginBottom: '14px' }}><strong>Rows gaining credit under DDA.</strong> Typically upper-funnel generics, broad-match terms that open paths, Display placements, and YouTube interactions. Google&apos;s own worked example shows a generic campaign gaining conversions and a brand campaign losing them after a switch. The bigger the gain, the more the switch changes what Smart Bidding sees.</li>
                <li style={{ marginBottom: '14px' }}><strong>Rows losing credit under DDA.</strong> Typically brand search, brand-plus-product, retargeting placements, and any term that consistently closes a multi-touch path. A drop here is expected on accounts with active upper-funnel campaigns, and it is the number clients will ask about first.</li>
                <li style={{ marginBottom: '14px' }}><strong>Cost per conversion and ROAS by model.</strong> Google suggests adding the &quot;Cost / conv.&quot; and &quot;Conv. value / cost&quot; columns to the report to find campaigns or keywords that last click undervalues. Those are the campaigns whose targets will need the largest correction.</li>
              </ul>
              <p style={pStyle}>
                One correction to older guides: the four retired models are no longer in the Model comparison report. Google removed them from the Overview page and from Model comparison when it moved conversion actions off them in September 2023. If you need a first-click or linear view today, you have to build it outside Google Ads, for example in a CRM or a warehouse export of path data.
              </p>
            </section>

            {/* Smart Bidding Feedback Loop */}
            <section id="smart-bidding-loop">
              <h2 style={h2Style}>The Smart Bidding Feedback Loop</h2>
              <p style={pStyle}>
                Switching the attribution model changes the data Smart Bidding learns from. Google&apos;s <a href="https://support.google.com/google-ads/answer/6259715" style={linkStyle} target="_blank" rel="noopener noreferrer">About attribution models</a> page is explicit: the setting changes how conversions are counted in the &quot;Conversions&quot; and &quot;All conversions&quot; columns, and any bid strategy that uses the &quot;Conversions&quot; column, such as Target CPA or Target ROAS, will optimize differently as a result. Change the column, and the bid strategy has to adjust to a new definition of a good conversion. Google is also clear that a switch is not a restart: Smart Bidding <a href="https://support.google.com/google-ads/answer/13020501" style={linkStyle} target="_blank" rel="noopener noreferrer">never starts from scratch</a> when the account has past conversion data.
              </p>
              <p style={pStyle}>
                Under last-click, the algorithm gets trained to chase final-click winners. Brand campaigns get high tROAS pushed at them. Retargeting performs well in the algorithm&apos;s eyes. Any upper-funnel generic looks weak because it rarely gets credit. Under DDA, the same algorithm sees fractional credit accruing on upper-funnel touches. Generics get more weight. Display and YouTube earn real credit. The bid algorithm starts reaching higher on those keywords because they now look more profitable. (Auction-mechanics quick reminder: the bid is only one Ad Rank input next to ad quality and the expected impact of assets, see <a href="/blog/the-complete-guide-to-google-ads-quality-score-in-2025" style={linkStyle}>the complete guide to Google Ads Quality Score</a> if you need the auction-side context.)
              </p>

              <MermaidDiagram
                chart={`
sequenceDiagram
  participant S as Sage<br/>(research, planned)
  participant A as Aegis<br/>(risk review, planned)
  participant B as Buzz<br/>(bidding, planned)
  S->>S: Review path reports,<br/>conv volume, channel mix
  S->>A: Recommend model switch<br/>(eg last click to DDA)
  A->>A: Compare current model columns<br/>with live tCPA and tROAS
  A->>B: Flag campaigns that would<br/>over-bid or under-bid
  B->>B: Propose new targets<br/>for owner approval
  B->>S: Report after 1 to 2<br/>conversion cycles
                `}
                caption="The planned Kampaio loop on a model switch. These agents are in development and do not run on live accounts. Sage is designed to recommend, Aegis to check the targets, Buzz to propose the target changes Google recommends after a switch."
              />

              <p style={pStyle}>
                The transition is not free, and the popular advice to &quot;hold targets steady&quot; runs against Google&apos;s own guidance. Google&apos;s <a href="https://support.google.com/google-ads/answer/9203352" style={linkStyle} target="_blank" rel="noopener noreferrer">best practices for attribution model changes</a> say to update your bids and targets after a switch, because otherwise the change in conversion credit &quot;may result in over- or under-bidding.&quot; In Google&apos;s example, a brand campaign at a $5 CPA under last click shows $6.67 under data-driven, while a generic campaign moves from $20 to $10. Leave the old targets in place and the bid strategy under-bids on brand and over-bids on generic. The section below walks through how Google says to recalculate.
              </p>
              <p style={pStyle}>
                Attribution and incrementality answer different questions. Attribution answers &quot;which click got credit on the observed path.&quot; Incrementality answers &quot;would this conversion have happened without the ad at all.&quot; Both are real measurements. Both are useful. They are not substitutes. A campaign can earn last-click credit on a path it did not cause. That is a separate gap and the only way to close it is a controlled experiment: see our companion guide on <a href="/blog/incrementality-testing-google-ads" style={linkStyle}>incrementality testing in Google Ads</a>. Attribution is the within-platform credit story. Incrementality is the does-this-campaign-actually-work story. Picking the right attribution model improves the data Smart Bidding learns from. It does not, on its own, tell you whether your spend is causally driving sales.
              </p>

              <MascotQuote mascot="aegis">
                I am being built to review a model switch before it goes live: line up the current model columns against the targets in place and flag the campaigns that would over-bid or under-bid. I am in development and not running on live accounts. Until then, do that comparison by hand, campaign by campaign, and explain the brand-credit drop to the client as the same conversions redistributed, not lost.
              </MascotQuote>
            </section>

            {/* What most guides miss */}
            <section id="what-guides-miss">
              <h2 style={h2Style}>What Most Attribution Guides Miss in 2026</h2>
              <p style={pStyle}>
                The pages ranking for this topic explain the six models well and stop there. What they skip is the operational part: what Google says happens to your numbers and your bid strategy after you change the setting. Every point below comes from Google&apos;s own documentation, checked in December 2026.
              </p>
              <ul style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '32px' }}>
                <li style={{ marginBottom: '14px' }}><strong>There is no DDA minimum any more.</strong> Google&apos;s <a href="https://support.google.com/google-ads/answer/6394265" style={linkStyle} target="_blank" rel="noopener noreferrer">data requirements</a> state that all conversion actions are eligible for data-driven attribution regardless of volume. The 200 conversions and 2,000 ad interactions per 30 days figure is a recommendation for accuracy. Guides that still quote a 300-conversion floor, or a silent fallback to last click, describe rules Google no longer publishes.</li>
                <li style={{ marginBottom: '14px' }}><strong>Recalculate targets per campaign, using the &quot;current model&quot; columns.</strong> Add &quot;Conversions (current model)&quot; and &quot;Cost / conv. (current model)&quot; (or &quot;Conv. value / cost (current model)&quot; for ROAS) to the Campaigns table, calculate the percentage change against the regular columns, and move each campaign&apos;s target by the same percentage. Google recommends excluding the most recent couple of weeks from that analysis to avoid conversion lag: in its <a href="https://support.google.com/google-ads/answer/9203352" style={linkStyle} target="_blank" rel="noopener noreferrer">worked example</a>, a switch on September 1 uses data from August 4 to 17. If you need the math in detail, our <a href="/blog/target-cpa" style={linkStyle}>Target CPA guide</a> covers how targets drive bids.</li>
                <li style={{ marginBottom: '14px' }}><strong>Expect a temporary dip in recent conversions.</strong> Google Ads reports conversions by the date of the ad interaction. A multi-touch model spreads credit back to earlier clicks, so the last few days can look weaker right after a switch. Google&apos;s advice is to wait until the &quot;Avg. days to conversion&quot; from the Path metrics report has passed before evaluating performance (<a href="https://support.google.com/google-ads/answer/9203352" style={linkStyle} target="_blank" rel="noopener noreferrer">source</a>).</li>
                <li style={{ marginBottom: '14px' }}><strong>&quot;Learning&quot; status is not the signal to watch.</strong> Per Google&apos;s <a href="https://support.google.com/google-ads/answer/13020501" style={linkStyle} target="_blank" rel="noopener noreferrer">Smart Bidding learning page</a>, budget, target, creative and targeting edits never trigger &quot;Learning.&quot; The status (shown for up to 7 days) comes from a new or reactivated bid strategy, a composition change, or a significant change to the conversion goals you optimize toward. Performance typically converges within 1 to 2 conversion cycles, and Google suggests evaluating over 2 conversion cycles or 2 weeks, whichever is longer. We covered that update in <a href="/news/smart-bidding-learning-status-budget-changes" style={linkStyle}>our news note on Learning status and budget changes</a>, and the strategy side in our <a href="/blog/google-ads-smart-bidding-strategies" style={linkStyle}>Smart Bidding strategies guide</a>.</li>
                <li style={{ marginBottom: '14px' }}><strong>Model and window changes only apply going forward.</strong> A new attribution model changes how conversions are counted from that day on (<a href="https://support.google.com/google-ads/answer/6259715" style={linkStyle} target="_blank" rel="noopener noreferrer">source</a>). Conversion window edits are not retroactive either, and Google recommends click-through windows of at least 7 days. If a GA4 conversion uses &quot;paid and organic&quot; creditable channels, its window has to be changed in Google Analytics, not Google Ads (<a href="https://support.google.com/google-ads/answer/3123169" style={linkStyle} target="_blank" rel="noopener noreferrer">About conversion windows</a>).</li>
                <li style={{ marginBottom: '14px' }}><strong>GA4 has three models, not six.</strong> GA4&apos;s <a href="https://support.google.com/analytics/answer/10596866" style={linkStyle} target="_blank" rel="noopener noreferrer">attribution reports</a> offer data-driven, paid and organic last click, and Google paid channels last click. All of them exclude direct visits unless the path is entirely direct, and GA4 can reattribute a conversion for up to 7 days after it happens, so last week&apos;s GA4 numbers can still move.</li>
                <li style={{ marginBottom: '14px' }}><strong>External attribution survived the cleanup.</strong> When Google retired the rule-based models, it confirmed that data-driven, last click and external attribution would not be affected (<a href="https://support.google.com/google-ads/answer/13427716" style={linkStyle} target="_blank" rel="noopener noreferrer">deprecation notice</a>). If your CRM assigns its own fractional credit, importing those conversions with external attribution is still an option.</li>
              </ul>
            </section>

            {/* Google Ads vs GA4 */}
            <section id="ga4-vs-ads">
              <h2 style={h2Style}>Google Ads vs GA4 Attribution: Why the Numbers Disagree</h2>
              <p style={pStyle}>
                The most common client question after any attribution conversation: &quot;Why does GA4 show 80 Google Ads conversions when the Ads UI shows 120?&quot; The answer is scope, not error.
              </p>
              <p style={pStyle}>
                Google Ads sees Google Ads clicks only. It distributes 100 percent of the conversion credit across the Google Ads ad interactions that touched the path. If a path had a Google Ads click and an email click and an organic click, Google Ads attributes the full conversion to its own click. The other touches are invisible to the Ads UI.
              </p>
              <p style={pStyle}>
                GA4 sees every channel that GA4 can identify. Its data-driven model splits credit across all of them, with one exception: direct visits get no credit unless the whole path is direct. So that same conversion might land in GA4 as 0.3 to email, 0.4 to Google Ads, 0.3 to organic. The Ads UI sees one conversion. GA4 sees 0.4 of one.
              </p>
              <p style={pStyle}>
                Both reports are correct inside their respective scopes. The Google Ads UI is telling you &quot;of the Google Ads activity in this account, here is how it shaped the conversion.&quot; GA4 is telling you &quot;of all the marketing activity we can see, here is how each channel contributed.&quot; Default lookbacks are similar (30 days for Google Ads click attribution, 30 days as the GA4 acquisition default), but the model and the scope differ in ways that make a one-to-one match impossible by design.
              </p>
              <p style={pStyle}>
                Explain it once, anchor it in the scope sentence, move on. The reconciliation is not a bug to fix. It is a property of how the two systems define their job. If you reconcile the two through the GA4 Data API, note one upcoming change: from early 2027 GA4 stores missing dimension values as an empty string instead of &quot;(not set)&quot;, so filters on that text will stop matching (see <a href="/news/ga4-not-set-empty-string" style={linkStyle}>our news note on the change</a>). (For accounts where the Ads UI conversion number itself has started drifting, the cause is usually upstream of attribution: see <a href="/blog/google-ads-roas-dropped-suddenly" style={linkStyle}>Google Ads ROAS dropped suddenly</a> for the diagnostic flow.)
              </p>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2 style={h2Style}>FAQ</h2>
              <p style={pStyle}>
                <strong>What is the best attribution model for Google Ads?</strong> For most accounts with multi-touch paths, data-driven attribution is the better default. Google makes it the default for most conversion actions, allows it at any conversion volume, and recommends at least 200 conversions and 2,000 ad interactions within 30 days for the most precise credit. Last click remains the honest answer for single-channel accounts, very short paths, or when a downstream CRM only reads last-click data.
              </p>
              <p style={pStyle}>
                <strong>What does 7-day click 1-day view attribution mean?</strong> It is a conversion window setting, not a model. The 7-day click means a conversion can be credited to any ad click that happened in the 7 days before the conversion. The 1-day view means a conversion can be credited to a view (an impression that did not get clicked) in the 1 day before the conversion. Whichever model you have selected then distributes the credit across those eligible interactions.
              </p>
              <p style={pStyle}>
                <strong>What is 50/50 attribution?</strong> Not a standard Google Ads model. The term usually appears in custom CRM-side attribution where credit is split evenly between two specific touchpoints (first touch and lead creation, for example). The closest standard model was position-based at 40/40/20, which Google removed from Google Ads, the Model comparison report, and GA4 in 2023.
              </p>
              <p style={pStyle}>
                <strong>Why can&apos;t I select first-click or linear attribution in Google Ads anymore?</strong> Google stopped offering first click, linear, time decay, and position-based for new selections in June 2023 and moved conversion actions still using them to data-driven attribution from September 2023. Google said fewer than 3 percent of Google Ads web conversions used these four models. They were also removed from the Model comparison report in Google Ads and from GA4 (November 2023). Data-driven, last click, and external attribution remain.
              </p>
              <p style={pStyle}>
                <strong>How much data does data-driven attribution need?</strong> There is no minimum. Google says all conversion actions are eligible for data-driven attribution regardless of conversion or interaction volume. For the most accurate credit, Google recommends at least 200 conversions and 2,000 ad interactions in supported networks within 30 days. With little data, last click and data-driven can produce the same results.
              </p>
              <p style={pStyle}>
                <strong>How does the attribution model affect Smart Bidding?</strong> The model decides how conversions are counted in the Conversions column, and Target CPA and Target ROAS optimize against that column. After a switch, Google recommends recalculating each campaign&apos;s CPA or ROAS target from the current model columns, otherwise the bid strategy may over-bid or under-bid. Smart Bidding performance typically converges within 1 to 2 conversion cycles.
              </p>
            </section>

            {/* CTA */}
            <section id="cta">
              <h2 style={h2Style}>Stop Picking an Attribution Model on Vibes</h2>
              <p style={pStyle}>
                The attribution decision is downstream of conversion volume, upstream of Smart Bidding, and adjacent to incrementality. Most accounts ship the wrong choice because they treat it as a reporting preference instead of a bid algorithm input. It is the bid algorithm input.
              </p>
              <p style={pStyle}>
                Kampaio&apos;s agents for this loop are in development and do not run on live accounts. Sage, the research agent, is planned to review path reports, conversion volume and channel mix and recommend a model with a written reason. Aegis, the risk reviewer, is planned to check live targets against the current model columns. Buzz, the bidding agent, is planned to propose the recalculated targets for your approval.
              </p>
              <p style={pStyle}>
                What you can use today is the <a href="https://dashboard.kampaio.com/" style={linkStyle}>Kampaio dashboard</a>, free during early access. It puts all your Google Ads accounts on one screen and runs 14 automatic checks, including spend without conversions, ROAS below target, CPA above target, spend spikes, conversions that disappear, stopped campaigns, and a Shopping and Performance Max product audit. After a model switch, those checks are how you watch the conversion-lag window, and when you apply the recalculated targets, the dashboard shows each budget or target change as a preview first and lets you roll it back.
              </p>
            </section>

          </div>
        </div>
        <KeepReading slug="google-ads-attribution-models-guide" category="google-ads" />
      <Footer />
      </div>
    </>
  );
}

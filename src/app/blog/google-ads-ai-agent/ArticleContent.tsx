'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import { HubSpokes, KeyTakeaways } from '../../../components/blog/primitives';

export default function ArticleContent() {
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': 'https://www.kampaio.com/blog/google-ads-ai-agent#article',
    headline: 'Google Ads AI Agent: What They Actually Do, Where They Break, and How to Choose (2026)',
    description:
      "A Google Ads AI agent runs campaign tasks autonomously, not just suggests them. We break down what they do, where they fail, Google's own agents, and how to pick one.",
    image: 'https://www.kampaio.com/og/google-ads-ai-agent.png',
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
    datePublished: '2026-06-23T00:00:00.000Z',
    dateModified: '2026-12-12T00:00:00.000Z',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.kampaio.com/blog/google-ads-ai-agent',
    },
    keywords:
      'google ads ai agent, ai agent for google ads, autonomous campaign management, Smart Bidding, Performance Max, Ads Advisor, Analytics Advisor, Ask Advisor, Optmyzr, Madgicx, negative keywords, anomaly detection, account control, Kampaio',
    inLanguage: 'en',
    "wordCount": 2600,
    "articleSection": "Google Ads"
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is a Google Ads AI agent?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A Google Ads AI agent is software that connects to your Google Ads account, reads performance data, makes decisions about what to change, and executes those changes (bids, budgets, negatives, ad copy) autonomously or with your approval. It differs from Smart Bidding, which only adjusts bids, and from recommendation tools, which tell you what to change but require you to implement it.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do Google Ads AI agents differ from Smart Bidding?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Smart Bidding is Google's automated bid adjustment system. It operates at the bid level only, using Google's own auction and conversion signals. A full AI agent operates at account scope: it can manage budgets across campaigns, add or remove keywords, pause ads, and rewrite copy. Smart Bidding is one module of what a full agent does.",
        },
      },
      {
        '@type': 'Question',
        name: "Are Google's AI agents (Ads Advisor, Analytics Advisor, Ask Advisor) autonomous?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "No. Google's agentic products operate in an advisory or assisted model: they recommend actions or implement them with your explicit permission. Google's Ask Advisor FAQ says it will seek your approval before completing actions or making changes to your account. Ads Advisor and Analytics Advisor are now part of Ask Advisor, which is in beta for English-language accounts and, per Google Ads Help, is not available in manager (MCC) accounts.",
        },
      },
      {
        '@type': 'Question',
        name: 'What are the risks of letting an AI agent control my Google Ads account?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The three main risks are hallucinated reasoning (agent acts confidently on a wrong inference), missing business context (agent does not know about your promotions, margins, or stock levels), and the accountability gap (unclear audit trail when something goes wrong). These risks are manageable with approval gates, spend caps, and a full change log, not by avoiding agents entirely.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does an AI agent for Google Ads cost?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Google's own agents (Ask Advisor, including the former Ads Advisor and Analytics Advisor) are included in Google Ads and Google Analytics at no extra charge. Third-party recommendation and automation tools charge a monthly fee, and pricing models differ (flat fee, spend-based tiers, custom quotes), so check each vendor's current pricing page. Kampaio's dashboard is free during early access; its agents are still in development. Evaluate any fee as a percentage of your managed spend: a $500/mo tool on a $5K/mo budget is a 10% fee before it has done anything.",
        },
      },
      {
        '@type': 'Question',
        name: 'Do I still need a PPC specialist if I use an AI agent?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'For SMB accounts in the $3 to 50K/mo range, AI tools can take over much of the reactive monitoring: spotting spend without conversions, flagging CPA or ROAS drift, and drafting fixes for your approval. A PPC specialist still adds value for strategy, creative direction, and interpreting results in business context. Think of AI as replacing the repetitive checking and execution work, not the strategic judgment.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can AI run my ad account for me at this point?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Partly, and with your approval. Smart Bidding already sets bids on its own at auction time. Per Google Ads Help, Ask Advisor can pause a campaign, change a daily budget or update location targeting when you ask and approve, but it is not available in manager (MCC) accounts. AI breaks on context it cannot access (margins, promotions, stock) and on wrong root-cause analysis. The practical setup: approval gates for budget and target moves, spend caps, and a change log you review daily.',
        },
      },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.kampaio.com/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Google Ads AI Agent: What They Actually Do, Where They Break, and How to Choose (2026)',
        item: 'https://www.kampaio.com/blog/google-ads-ai-agent',
      },
    ],
  };

  const tableOfContents = [
    { id: 'tldr', title: 'TL;DR: Google Ads AI Agents in One Table', level: 1 },
    { id: 'what-is', title: 'What Is a Google Ads AI Agent?', level: 1 },
    { id: 'what-can-do', title: 'What Can a Google Ads AI Agent Actually Do?', level: 1 },
    { id: 'googles-agents', title: "Google's Own AI Agents: Ads Advisor, Analytics Advisor, Ask Advisor", level: 1 },
    { id: 'where-break', title: 'Where AI Agents Break (The Honest Section)', level: 1 },
    { id: 'vs-smart-bidding', title: 'AI Agent vs Smart Bidding vs Recommendation Tools', level: 1 },
    { id: 'google-rules-2026', title: 'What Google Changed in 2026 That Any AI Agent Must Respect', level: 1 },
    { id: 'how-to-choose', title: 'How to Choose a Google Ads AI Agent for Your Budget', level: 1 },
    { id: 'faq', title: 'Frequently Asked Questions', level: 1 },
    { id: 'bottom-line', title: 'The Bottom Line: An Agent That Does the Work', level: 1 },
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

  const thStyle: React.CSSProperties = {
    padding: '12px 14px',
    borderBottom: '2px solid #e5e7eb',
    textAlign: 'left',
    fontWeight: 600,
    color: '#1e293b',
    fontSize: '15px',
    background: '#f8fafc',
  };
  const tdStyle: React.CSSProperties = {
    padding: '12px 14px',
    borderBottom: '1px solid #e5e7eb',
    color: '#1e293b',
    fontSize: '15px',
    verticalAlign: 'top',
  };

  // TL;DR comparison table (agent type / what it does / autonomous or advisory / starting price).
  const tldrRows = [
    { type: 'Google Ads Advisor', does: 'Recommendations inside Google Ads; implements with approval (GA Dec 2025, now part of Ask Advisor)', mode: 'Advisory (you approve)', price: 'Included in Google Ads' },
    { type: 'Google Analytics Advisor', does: 'Surfaces GA insights, trends, anomalies (GA Dec 2025, now part of Ask Advisor)', mode: 'Advisory only', price: 'Included in Google Analytics' },
    { type: 'Google Ask Advisor', does: 'Proactive hub across Ads, Analytics, Google Marketing Platform; Merchant Center agent announced (beta, May 2026; not in MCC accounts)', mode: 'Advisory / proactive, asks before changes', price: 'Included in Google Ads' },
    { type: 'Optmyzr', does: 'Budget pacing, rule-based automation, recommendations', mode: 'Advisory', price: 'Paid plans (see vendor pricing page)' },
    { type: 'Madgicx', does: 'Audience insights, automated rules, ad suggestions', mode: 'Advisory / semi-auto', price: 'Paid plans (see vendor pricing page)' },
    { type: 'AdSpyder / Adsroid / Ryze', does: 'Campaign build + copy generation', mode: 'Semi-auto (build-focused)', price: 'Pricing not published' },
    { type: 'Kampaio', does: 'Today: multi-account dashboard with 14 automatic campaign checks; changes you make with preview and rollback. Agents in development', mode: 'Dashboard flags, you decide', price: 'Free during early access', highlight: true },
  ];

  // Six core workflow areas a full-account agent covers.
  const workflows = [
    { n: '1', title: 'Search-term mining and negatives', body: 'Scans search term reports continuously, identifies waste patterns, adds negatives without a weekly manual audit.', accent: '#0A7C8C' },
    { n: '2', title: 'Bid and budget reallocation', body: 'Moves budget between campaigns and ad groups based on ROAS, conversion rate, and margin signals, not just bid-level Smart Bidding.', accent: '#0A8294' },
    { n: '3', title: 'Ad copy testing', body: 'Generates RSA headline and description variants, runs split logic, pauses underperformers. Works alongside pMax asset groups.', accent: '#10b981' },
    { n: '4', title: 'Anomaly detection', body: 'Flags CPA spikes, CTR drops, impression share collapse, or conversion tracking breaks before the day\'s budget is gone.', accent: '#f59e0b' },
    { n: '5', title: 'Landing page correlation', body: 'Ties page-level metrics (bounce rate, scroll depth) to ad performance and surfaces mismatches.', accent: '#ef4444' },
    { n: '6', title: 'Reporting and attribution', body: 'Synthesizes account-wide performance into actionable summaries, not just raw numbers.', accent: '#0ea5e9' },
  ];

  // Three predictable failure modes.
  const failures = [
    { n: '1', title: 'Hallucinated reasoning', body: 'AI agents can act with high confidence on wrong inferences. An agent reading "CPA went up this week" may blame bidding when the real cause is a broken conversion tag. The action (lower bids) is logical given the wrong premise, but makes performance worse.', accent: '#ef4444' },
    { n: '2', title: 'No business context', body: 'An agent knows your Google Ads data. It does not know you are running a flash sale, that your top SKU is out of stock, or that your margins dropped last month. Reallocations that look smart in isolation get costly when they ignore context the agent cannot see.', accent: '#f59e0b' },
    { n: '3', title: 'The accountability gap', body: 'When an agent makes a wrong call, the budget loss is real and the audit trail matters. "The AI did it" is not a useful explanation. Agents that log every action with reasoning (timestamped, reversible) close this gap. Agents that act silently do not.', accent: '#0A8294' },
  ];

  // AI Agent vs Smart Bidding vs recommendation tools.
  const compareRows = [
    { tool: 'Smart Bidding (Google)', scope: 'Bid adjustments only, using Google\'s data', auto: 'Autonomous within bidding only', price: 'Included in Google Ads' },
    { tool: 'Optmyzr', scope: 'Rules, budget pacing, recommendations across account', auto: 'Advisory (you implement)', price: 'Paid plans (see vendor pricing page)' },
    { tool: 'Madgicx', scope: 'Audience insights, automated rules, ad suggestions', auto: 'Semi-autonomous (rules-based)', price: 'Paid plans (see vendor pricing page)' },
    { tool: 'Kampaio', scope: 'Today: campaign checks, search terms and negatives, product audit; agents in development', auto: 'No: flags issues, you make the change', price: 'Free during early access', highlight: true },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          <Breadcrumbs />
          <ArticleHero slug="google-ads-ai-agent" />
        </div>

        {/* Article Header */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              AI &amp; Automation
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>
              Google Ads AI Agent: What They Actually Do, Where They Break, and How to Choose (2026)
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: 500 }}>
              The line between an agent that suggests and one that does the work is what matters most in 2026. Here is where every option lands, and how to pick safely.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, fontSize: '16px' }}>
                  VC
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  <span style={{ color: '#64748b', fontSize: '16px', fontWeight: 600 }}>By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitali Chornyi</a></span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>June 23, 2026 · Updated December 12, 2026 · 14 min read</span>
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
                A Google Ads AI agent is software that executes campaign tasks autonomously: it perceives your account state, decides what to fix, and acts, without waiting for you to click. That makes it different from Smart Bidding, which only adjusts bids. The line between &quot;suggests&quot; and &quot;does&quot; is what matters most in 2026.
              </p>
            </section>

            {/* TL;DR */}
            <section id="tldr">
              <h2 style={h2Style}>TL;DR: Google Ads AI Agents in One Table</h2>
              <p style={paragraphStyle}>
                Google Ads AI agents sit on a spectrum from advisory (recommends, you execute) to fully autonomous (acts without approval). Here is where the main options land:
              </p>

              {/* VISUAL 1: TL;DR comparison table (extractable block) */}
              <div style={{ overflowX: 'auto', margin: '32px 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '720px' }}>
                  <thead>
                    <tr>
                      <th style={thStyle}>Agent type</th>
                      <th style={thStyle}>What it does</th>
                      <th style={thStyle}>Autonomous or advisory</th>
                      <th style={thStyle}>Starting price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tldrRows.map((row) => (
                      <tr key={row.type} style={row.highlight ? { background: 'rgba(10, 124, 140, 0.06)' } : undefined}>
                        <td style={{ ...tdStyle, fontWeight: 600 }}>
                          {row.type === 'Kampaio' ? <a href="https://dashboard.kampaio.com/" style={linkStyle}>Kampaio</a> : row.type}
                        </td>
                        <td style={tdStyle}>{row.does}</td>
                        <td style={tdStyle}>{row.mode}</td>
                        <td style={tdStyle}>{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p style={paragraphStyle}>
                One risk applies across every tier: the moment an agent controls your account, you need to see every action it takes.
              </p>

              <MascotQuote mascot="buzz">
                I am being built to move budget between campaigns, and I am not running on live accounts yet. Whatever agent you pick, ask for the same thing: every reallocation logged, timestamped, and reversible in one click.
              </MascotQuote>
            </section>

            {/* What Is */}
            <section id="what-is">
              <h2 style={h2Style}>What Is a Google Ads AI Agent?</h2>
              <p style={paragraphStyle}>
                A Google Ads AI agent is software that perceives account state, decides what to do, and takes action, with minimal or no human input for each step. That last part is what separates a true agent from the automation tools most advertisers already use.
              </p>
              <p style={paragraphStyle}>
                The Advisory-to-Autonomous Spectrum (what we call the A2A Spectrum) maps four distinct tool types in this space:
              </p>

              {/* VISUAL 2: HubSpokes (bold-viz), the A2A Spectrum tool types */}
              <HubSpokes
                hub="Account access"
                spokes={['LLM chatbot (talks, zero access)', 'Smart Bidding (bids only)', 'Script (fixed rule, no reasoning)', 'AI agent (reads, decides, acts)']}
                caption="The A2A Spectrum: four tool types by how much they touch your account"
              />

              <ol style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '32px' }}>
                <li style={{ marginBottom: '16px' }}><strong>LLM chatbot (e.g., ChatGPT for PPC):</strong> Talks. Answers questions. Does nothing inside your account. Zero account access.</li>
                <li style={{ marginBottom: '16px' }}><strong>Smart Bidding (Google):</strong> Adjusts bids for each auction using Google&apos;s conversion data. One task, bidding only. No access to keywords, budgets, negatives, or ad copy.</li>
                <li style={{ marginBottom: '16px' }}><strong>Script (rule-based automation):</strong> Executes a fixed rule when a threshold triggers. No reasoning. No adaptation. &quot;If CPA &gt; $40, lower bid 10%.&quot;</li>
                <li style={{ marginBottom: 0 }}><strong>AI agent (what Kampaio is building, in development):</strong> Reads account data holistically, decides across multiple tasks (bids, budgets, keywords, ad copy, landing pages) and acts. Connects cause to effect across the whole account.</li>
              </ol>

              <p style={paragraphStyle}>
                The distinction matters because most vendors blur it deliberately. Any tool with &quot;AI&quot; in the name gets called an agent. The A2A Spectrum cuts through that: advisory tools tell you what to do, autonomous agents do it.
              </p>
              <p style={paragraphStyle}>
                Concrete example: an AI agent detects a search term that keeps spending with zero conversions over the last two weeks, adds it as a negative keyword, reallocates the freed budget to a high-ROAS ad group, and logs the action, end to end, no human click required.
              </p>
              <p style={paragraphStyle}>
                Google first previewed its own agentic products at <a href="https://blog.google/products/ads-commerce/ai-agents-marketing-advisor/" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Marketing Live 2025</a>, then shipped them to general availability in December 2025 as Ads Advisor (inside Google Ads) and Analytics Advisor (inside Google Analytics), unified in 2026 by Ask Advisor, a proactive cross-product hub. We cover those in detail below.
              </p>
            </section>

            {/* What can do */}
            <section id="what-can-do">
              <h2 style={h2Style}>What Can a Google Ads AI Agent Actually Do?</h2>
              <p style={paragraphStyle}>
                A full-account AI agent covers six core workflow areas, well beyond what Smart Bidding handles. For a concrete account of what a running system takes on and what it leaves to you, see <a href="/ai-google-ads-management" style={linkStyle}>what AI Google Ads management actually runs</a>.
              </p>

              {/* VISUAL 3: Six workflow card grid (3-col, explicit, no auto-fit) */}
              <div className="wf-grid" style={{ display: 'grid', gap: '16px', margin: '32px 0' }}>
                {workflows.map((w) => (
                  <div key={w.n} style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderTop: `4px solid ${w.accent}`, borderRadius: '12px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', background: w.accent, color: 'white', fontWeight: 800, fontSize: '15px', marginBottom: '12px' }}>{w.n}</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '10px', lineHeight: 1.35 }}>{w.title}</div>
                    <div style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>{w.body}</div>
                  </div>
                ))}
              </div>

              <p style={paragraphStyle}>
                Those workflows connect across the account, which is the part Smart Bidding cannot do. Search-term mining feeds <a href="/blog/google-ads-negative-keywords" style={linkStyle}>negative keyword</a> management; <a href="/blog/google-ads-anomaly-detection" style={{ color: '#0A8294', textDecoration: 'underline' }}>anomaly detection</a> catches <a href="/blog/google-ads-conversion-tracking-not-working" style={linkStyle}>conversion tracking breaks</a> before the day&apos;s budget is gone; landing page correlation is where landing page <a href="/blog/google-ads-optimization" style={{ color: '#0A8294', textDecoration: 'underline' }}>optimization</a> starts.
              </p>
              <p style={paragraphStyle}>
                In Kampaio, these workflows are planned for specific agents, all in development and not running on live accounts: Buzz for bids and budget, Aegis for risk review and guardrails, Echo for reporting, Mira for creative, Sage for research, Vox for <a href="/blog/google-ads-strategy" style={{ color: '#0A8294', textDecoration: 'underline' }}>strategy</a>, and Maximus to orchestrate them. What works today is the Kampaio dashboard: 14 automatic campaign checks across all your accounts, a search terms report with negatives added after a preview, and a Shopping / Performance Max product audit.
              </p>
              <p style={paragraphStyle}>
                Generic vendors like AdSpyder and Adsroid position around workflow 3 (build campaigns 5x faster, generate copy). That is a useful capability. But building a campaign once is the easy part. Managing it week after week, reallocating budget as search intent shifts, killing waste before it compounds: that is the harder, higher-value job. The full breakdown of <a href="/blog/10-ai-powered-ppc-optimization-strategies" style={{ color: '#0A8294', textDecoration: 'underline' }}>AI-powered PPC</a> optimization workflows is in our <a href="/blog/ai-powered-ppc-optimization-complete-guide" style={linkStyle}>complete guide to AI PPC optimization</a>.
              </p>
            </section>

            {/* Google's agents */}
            <section id="googles-agents">
              <h2 style={h2Style}>Google&apos;s Own AI Agents: Ads Advisor, Analytics Advisor, Ask Advisor</h2>
              <p style={paragraphStyle}>
                Google now ships these agentic products (first previewed as &quot;Marketing Advisor&quot; and agentic concepts at Google Marketing Live in May 2025, then <a href="https://blog.google/products/ads-commerce/ads-advisor-and-analytics-advisor/" style={linkStyle} target="_blank" rel="noopener noreferrer">announced for all English-language accounts in December 2025</a>). Since May 2026, Google&apos;s own FAQ says the advisors across Ads, Analytics, Google Marketing Platform and <a href="/glossary/merchant-center" style={{ color: '#0A8294', textDecoration: 'underline' }}>Merchant Center</a> are now &quot;Ask Advisor&quot;. All advise and assist; none runs your account end-to-end without your involvement.
              </p>
              <p style={paragraphStyle}>
                <strong>Ads Advisor</strong> launched inside Google Ads in December 2025 and now runs under the Ask Advisor name. It answers your questions, delivers personalized recommendations tailored to your account&apos;s goals, can suggest tightly themed ad groups and assets, and can implement recommendations on your behalf once you approve. It is reactive and advisory: you still own the execution decision.
              </p>
              <p style={paragraphStyle}>
                <strong>Analytics Advisor</strong> launched inside Google Analytics in December 2025, also now under Ask Advisor. It surfaces insights, trends, and anomalies and answers analytics questions. No campaign execution: it reads, it tells you, you act.
              </p>
              <p style={paragraphStyle}>
                <strong>Ask Advisor</strong> (<a href="https://blog.google/products/ads-commerce/ask-advisor/" style={linkStyle} target="_blank" rel="noopener noreferrer">announced May 20, 2026</a> at Google Marketing Live 2026, and in beta for English-language accounts as of this writing) is the proactive, Gemini-powered hub that orchestrates the specialist agents across Google Ads, Google Analytics and Google Marketing Platform, with a Merchant Center agent announced as joining. Where the original Ads Advisor waited for your question, Ask Advisor also offers proactive recommendations from your account data. Still permissioned: <a href="https://business.google.com/us/ad-tools/ask-advisor/" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s Ask Advisor FAQ</a> says it seeks your approval before completing actions or making changes. Because it is a beta, treat features as a moving target and confirm access in your own account.
              </p>
              <p style={paragraphStyle}>
                All three products operate &quot;with permission&quot; or &quot;on behalf of&quot; the advertiser, as described in <a href="https://blog.google/products/ads-commerce/ai-agents-marketing-advisor/" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s announcement</a>. Per <a href="https://support.google.com/google-ads/answer/16574983" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Ads Help on Ask Advisor</a>, the agent shows up only if your account is eligible, and it is not available in manager (MCC) accounts. Agencies running many client accounts from one MCC should verify access account by account before planning around it.
              </p>

              <KeyTakeaways
                items={[
                  "Google's agents are excellent diagnostics and recommendation layers: they close the gap between not knowing what to fix and knowing what to fix.",
                  'But the work of actually fixing it (bid changes, budget shifts, copy updates, negatives) still falls to you or your tool.',
                  'That is the advisory boundary competitors rarely say out loud.',
                ]}
              />
            </section>

            {/* Where break */}
            <section id="where-break">
              <h2 style={h2Style}>Where AI Agents Break (The Honest Section)</h2>
              <p style={paragraphStyle}>
                In public threads about Google Ads AI agents on Reddit, Hacker News and X, the recurring question is not &quot;does it work.&quot; The recurring question is account control: who is responsible when AI spends wrong.
              </p>
              <p style={paragraphStyle}>
                When <a href="https://x.com/AIFrontliner/status/2049031444375175291" style={linkStyle} target="_blank" rel="noopener noreferrer">@AIFrontliner posted on X</a> in April 2026, &quot;Google just gave an AI agent control over your ad account,&quot; the quote spread because it named a fear that had been building for two years. It is worth taking that fear seriously rather than dismissing it as technophobia.
              </p>
              <p style={paragraphStyle}>
                <a href="https://www.reddit.com/r/PPC/comments/1poyac1/can_ai_run_ad_accounts_for_me_at_this_point/" style={linkStyle} target="_blank" rel="noopener noreferrer">&quot;Can AI run ad accounts for me at this point?&quot;</a> is the question a Reddit r/PPC user asked in December 2025. The answer is: sometimes yes, but with three predictable failure modes you need to know before you hand over the keys.
              </p>

              {/* VISUAL 4: Three failure-mode card grid (3-col, explicit, no auto-fit) */}
              <div className="fail-grid" style={{ display: 'grid', gap: '16px', margin: '32px 0' }}>
                {failures.map((f) => (
                  <div key={f.n} style={{ background: '#fef9f5', border: '1px solid #f3e3d3', borderTop: `4px solid ${f.accent}`, borderRadius: '12px', padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', background: f.accent, color: 'white', fontWeight: 800, fontSize: '15px', marginBottom: '12px' }}>{f.n}</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '10px', lineHeight: 1.35 }}>{f.title}</div>
                    <div style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>{f.body}</div>
                  </div>
                ))}
              </div>

              <p style={paragraphStyle}>
                The accountability gap is the core case for approval gates: you stay in the loop for decisions above a certain spend threshold. Agents without anomaly detection layered on top are especially vulnerable to acting on a wrong premise like a <a href="/blog/google-ads-conversion-tracking-not-working" style={linkStyle}>broken conversion tag</a>.
              </p>

              <MascotQuote mascot="aegis">
                I am being built to sit in front of every proposed change, and I am in development, not running on live accounts. The first question I am designed to ask: is conversion tracking still recording? If it is not, no bid or budget change should go through. Check the premise before you act on the numbers.
              </MascotQuote>

              <p style={paragraphStyle}>
                None of the three failure modes is a reason to avoid agents. Each one is a reason to choose agents with the right guardrails. Spend caps per campaign per day, approval gates for any action above a threshold of monthly budget, and a change log you can read like a timeline: these are the controls that make autonomous execution safe to use.
              </p>
            </section>

            {/* vs Smart Bidding */}
            <section id="vs-smart-bidding">
              <h2 style={h2Style}>AI Agent vs Smart Bidding vs Recommendation Tools</h2>
              <p style={paragraphStyle}>
                A Google Ads AI agent is not the same as Smart Bidding, and not the same as a recommendation tool. The A2A Spectrum (Advisory-to-Autonomous) makes the difference visible:
              </p>

              {/* VISUAL 5: Comparison table (extractable block) */}
              <div style={{ overflowX: 'auto', margin: '32px 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '720px' }}>
                  <thead>
                    <tr>
                      <th style={thStyle}>Tool</th>
                      <th style={thStyle}>Scope</th>
                      <th style={thStyle}>Autonomous?</th>
                      <th style={thStyle}>Starting price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {compareRows.map((row) => (
                      <tr key={row.tool} style={row.highlight ? { background: 'rgba(10, 124, 140, 0.06)' } : undefined}>
                        <td style={{ ...tdStyle, fontWeight: 600 }}>{row.tool}</td>
                        <td style={tdStyle}>{row.scope}</td>
                        <td style={tdStyle}>{row.auto}</td>
                        <td style={tdStyle}>{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p style={paragraphStyle}>
                <a href="https://support.google.com/google-ads/answer/7065882" style={linkStyle} target="_blank" rel="noopener noreferrer">Smart Bidding</a> is technically already an agent for one task: it perceives auction signals, decides a bid, and acts, fully autonomously, at auction time. Our <a href="/blog/google-ads-smart-bidding-strategies" style={linkStyle}>guide to Smart Bidding strategies</a> covers how to configure it so a full-account agent can build on top of it. Full-account agents extend that same perceive-decide-act loop across the entire account: keyword strategy, budget allocation, ad copy, and reporting.
              </p>
              <p style={paragraphStyle}>
                Recommendation tools like Optmyzr and Madgicx sit at the advisory end. They surface what needs to change and show you how to implement it, but implementation still requires your click. Powerful for advertisers who want to stay in control of every change. Less useful for owners who don&apos;t have time to act on a weekly pile of recommendations. For a head-to-head breakdown of the major options, see our <a href="/blog/google-ads-optimizer-software-compared" style={linkStyle}>Google Ads optimizer software comparison</a>.
              </p>
            </section>

            {/* Google rules 2026 */}
            <section id="google-rules-2026">
              <h2 style={h2Style}>What Google Changed in 2026 That Any AI Agent Must Respect</h2>
              <p style={paragraphStyle}>
                Most guides to Google Ads AI agents list features. Few check the agent&apos;s logic against Google&apos;s current help pages. Four rules from Google&apos;s own documentation decide whether an agent&apos;s changes help or hurt, and an agent built on older assumptions gets several of them wrong.
              </p>

              <p style={{ ...paragraphStyle, marginBottom: '16px', fontWeight: 600 }}>1. Budget and target edits do not restart Smart Bidding learning</p>
              <p style={paragraphStyle}>
                Per <a href="https://support.google.com/google-ads/answer/13020501" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Ads Help: About Smart Bidding learning</a>, updates to budgets, Target CPA or <a href="/glossary/target-roas" style={{ color: '#0A8294', textDecoration: 'underline' }}>Target ROAS</a>, and targeting settings take effect in the next auction and never trigger the &quot;Learning&quot; status. Learning shows for up to 7 days for three reasons only: a new or reactivated bid strategy, a composition change (campaigns, ad groups or keywords added to or removed from the bid strategy), or a significant change to the <a href="/glossary/conversion-goals" style={{ color: '#0A8294', textDecoration: 'underline' }}>conversion goals</a>. An agent that freezes budget moves &quot;to protect learning&quot; is following an outdated rule. An agent that adds and removes keywords in bulk is, by Google&apos;s definition, making composition changes. More on the update in our news note: <a href="/news/smart-bidding-learning-status-budget-changes" style={linkStyle}>Smart Bidding learning status and budget changes</a>.
              </p>

              <p style={{ ...paragraphStyle, marginBottom: '16px', fontWeight: 600 }}>2. An agent must wait long enough before judging its own change</p>
              <p style={paragraphStyle}>
                The same help page says performance typically converges to a new goal within 1 to 2 conversion cycles, and advises evaluating over 2 conversion cycles or a 2-week window, whichever is longer, while avoiding several target changes within one conversion cycle. An agent that grades a Target ROAS change after two days, then changes it again, is reacting to conversion delay, not to results. Ask any vendor what evaluation window their agent uses.
              </p>

              <p style={{ ...paragraphStyle, marginBottom: '16px', fontWeight: 600 }}>3. Ads now serve inside AI Overviews and AI Mode, and match type decides how</p>
              <p style={paragraphStyle}>
                Per <a href="https://support.google.com/google-ads/answer/18826097" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Ads Help: About ads in AI-powered experiences in Google Search</a>, existing Search, Shopping and Performance Max campaigns are eligible automatically. Exact and phrase match keywords can show ads there only when the query expresses direct commercial intent. Broad match, AI Max for Search, Shopping and Performance Max are eligible for that direct matching and also for contextual matching to the query plus the AI response. You cannot opt out of these placements or target them alone; negative keywords and brand exclusions still apply, and the triggering queries appear in aggregate in your <a href="/blog/google-ads-search-terms-report" style={linkStyle}>search terms report</a>. For an agent, search-term mining now has to read longer, conversational queries, and negatives remain the main control.
              </p>
              <p style={paragraphStyle}>
                The same page notes that ads there may carry AI explainers: short text generated by Google&apos;s Gemini models, partly from your website. Advertisers cannot write, edit, approve or opt out of them. No agent can edit an explainer, but it can flag landing pages whose content is out of date.
              </p>

              <p style={{ ...paragraphStyle, marginBottom: '16px', fontWeight: 600 }}>4. Google&apos;s own agent now stores business context, in one account at a time</p>
              <p style={paragraphStyle}>
                Per <a href="https://support.google.com/google-ads/answer/16574983" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Ads Help: Ask Advisor in Google Ads</a>, you can tell Ask Advisor what to remember (for example, that you only care about ROAS), view it under saved info, and ask it to pause a campaign, change a daily budget or update a location. The same page says it is in beta and not available in MCC accounts. Saved info narrows the &quot;no business context&quot; failure mode for single accounts, but only for context you type in: Ask Advisor still cannot see stock levels or margins that never reach Google.
              </p>

              <KeyTakeaways
                items={[
                  'Budget and Target CPA/ROAS edits never trigger the Smart Bidding Learning status; new strategies, composition changes and big goal changes do, for up to 7 days.',
                  'Judge a change over 2 conversion cycles or 2 weeks, whichever is longer, per Google Ads Help.',
                  'Exact and phrase match reach AI Overviews and AI Mode only on direct commercial-intent queries; broad, AI Max, Shopping and PMax also match contextually.',
                  'Ask Advisor can act on budgets and settings with your approval, but not from an MCC account.',
                ]}
              />
            </section>

            {/* How to choose */}
            <section id="how-to-choose">
              <h2 style={h2Style}>How to Choose a Google Ads AI Agent for Your Budget</h2>
              <p style={paragraphStyle}>
                Choose on three axes: the autonomy level you are comfortable with, the visibility you have into every action it takes, and the cost as a percentage of your ad spend.
              </p>
              <p style={paragraphStyle}>
                The third axis is where most SMB decisions get stuck. A $500/mo recommendation tool on a $5K/mo ad budget is a 10% management fee before the tool has done anything. Many agencies also price as a share of managed spend, so paying a similar share for advisory recommendations that still require manual implementation is paying agency prices for a decision-support tool. If you are evaluating the <a href="/blog/google-ads-without-agency" style={linkStyle}>agency vs. AI agent tradeoff</a>, the cost math alone often decides it.
              </p>
              <p style={{ ...paragraphStyle, marginBottom: '16px', fontWeight: 600 }}>Three questions to run on any vendor before you sign up:</p>
              <ol style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '32px' }}>
                <li style={{ marginBottom: '12px' }}><strong>Does it execute, or does it suggest?</strong> If the answer is &quot;we recommend and you implement,&quot; you are buying a recommendation tool, not an agent.</li>
                <li style={{ marginBottom: '12px' }}><strong>Can you see every action it takes, in real time?</strong> A change log you cannot read is a trust problem waiting to become a budget problem.</li>
                <li style={{ marginBottom: 0 }}><strong>What percentage of your monthly ad spend is the monthly fee?</strong> Divide the fee by your spend. If an advisory tool costs about as much of your budget as an agency would, the tool has to do the agency&apos;s work too.</li>
              </ol>
              <p style={paragraphStyle}>
                Kampaio is built for the $3 to 50K/mo segment. Today that means the <a href="https://dashboard.kampaio.com/" style={linkStyle}>Kampaio dashboard</a>: all your Google Ads accounts on one screen, 14 automatic campaign checks, a search terms view with negatives, and budget or target ROAS/CPA changes you make yourself with a preview first and a rollback after. It is free during early access. The agents that will execute on their own are in development.
              </p>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2 style={h2Style}>Frequently Asked Questions</h2>
              {faqSchema.mainEntity.map((qa) => (
                <div key={qa.name} style={{ marginBottom: '24px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px', lineHeight: 1.5 }}>{qa.name}</p>
                  <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.75, margin: 0 }}>{qa.acceptedAnswer.text}</p>
                </div>
              ))}
              <p style={{ ...paragraphStyle, fontSize: '15px', color: '#64748b', marginTop: '16px' }}>
                Source for Google&apos;s agentic products: <a href="https://blog.google/products/ads-commerce/ai-agents-marketing-advisor/" style={linkStyle} target="_blank" rel="noopener noreferrer">Google: AI agents for marketing</a>. Source for Ask Advisor: <a href="https://support.google.com/google-ads/answer/16574983" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Ads Help: Ask Advisor in Google Ads</a>. Source for Smart Bidding: <a href="https://support.google.com/google-ads/answer/7065882" style={linkStyle} target="_blank" rel="noopener noreferrer">Google Ads Help: About Smart Bidding</a>.
              </p>
            </section>

            {/* Bottom line */}
            <section id="bottom-line">
              <h2 style={h2Style}>The Bottom Line: An Agent That Does the Work, Not Just the Talking</h2>
              <p style={paragraphStyle}>
                The advisory-vs-autonomous line is where most of the market still sits. Google&apos;s own agents advise. Recommendation tools advise for a monthly fee. The value gap for SMB owners with no in-house PPC support is not better advice: it is execution without the full-time headcount.
              </p>
              <p style={paragraphStyle}>
                Kampaio&apos;s agents for bids, budget and reporting are in development and do not run on live accounts yet. What runs today is the dashboard: it flags spend with no conversions, ROAS below target, CPA above target, spend spikes, conversions that stopped, stopped campaigns and the rest of its 14 checks, and every budget or target change you make from it is previewed and reversible. Free during early access.
              </p>

              <MascotQuote mascot="buzz">
                The math to run on any tool: its monthly fee as a share of your ad spend, and whether that share stays flat as the budget grows. Then ask what one wasted search term cluster costs you per month. That is the bar a tool has to clear.
              </MascotQuote>

              <div style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', borderRadius: '16px', padding: '40px', textAlign: 'center', marginTop: '40px', marginBottom: '40px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#1e293b', marginBottom: '16px', marginTop: 0, lineHeight: 1.3 }}>
                  See all your Google Ads accounts on one screen
                </h3>
                <p style={{ fontSize: '17px', color: '#475569', marginBottom: '28px', lineHeight: 1.6, fontWeight: 500, maxWidth: '620px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Connect Google Ads to the Kampaio dashboard and see spend, ROAS and CPA per campaign, with 14 automatic checks flagging what needs attention. Free during early access. Nothing changes in your account unless you make the change.
                </p>
                <a
                  href="https://dashboard.kampaio.com/"
                  style={{
                    background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)',
                    color: 'white',
                    border: 'none',
                    padding: '16px 32px',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-block',
                    boxShadow: '0 4px 12px rgba(10, 124, 140, 0.3)',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 25px rgba(10, 124, 140, 0.4)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 12px rgba(10, 124, 140, 0.3)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  }}
                >
                  Open the dashboard
                </a>
              </div>
              <p style={{ fontSize: '14px', color: '#64748b', fontStyle: 'italic', lineHeight: 1.7, marginTop: '8px' }}>
                Vendor capabilities are summarized from public materials as of December 2026 and may change; check each vendor&apos;s pricing page for current plans. Optmyzr and Madgicx are recommendation tools. Google&apos;s agentic products launched for English-language accounts in December 2025 as Ads Advisor and Analytics Advisor, unified on May 20, 2026 by Ask Advisor (in beta for English-language accounts, not available in MCC accounts). This article is informational and does not constitute professional advertising advice.
              </p>
            </section>
          </div>
        </div>

        <KeepReading slug="google-ads-ai-agent" category="ai" />
      <Footer compact={true} />
      </div>

      <style jsx>{`
        .wf-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        .fail-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 900px) {
          .wf-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 760px) {
          .fail-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .wf-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import ResponsiveTable from '../../../components/blog/ResponsiveTable';
import { KeyTakeaways, BigStat, CompareGrid, Callout, Steps, Step } from '../../../components/blog/primitives';

const SLUG = 'gemini-google-ads-daily-budget';
const TITLE = 'Should You Let Gemini Change Your Google Ads Daily Budgets? Guardrails and an Approval Policy for Agencies';
const DESCRIPTION =
  'Gemini can now change Google Ads daily budgets after you confirm. What it can and cannot do, who can use it, and a client approval policy.';
const PUBLISHED = '2026-12-31T00:00:00.000Z';

const H_GEMINI = 'https://support.google.com/google-ads/answer/18990798';
const H_BUDGET = 'https://support.google.com/google-ads/answer/10487143';
const H_ADVISOR = 'https://support.google.com/google-ads/answer/16574983';
const H_GEMINI_APPS = 'https://support.google.com/gemini/answer/17266651';
const TECHWYSE = 'https://www.techwyse.com/news/platform-updates/gemini-google-ads-daily-budgets';
const BRANDROCKET = 'https://www.brandrocket.net/resources/gemini-google-ads';
const SEJ = 'https://www.searchenginejournal.com/gemini-app-can-change-google-ads-daily-budgets-google-says/602887/';
const NAS = 'https://agents.nas.com/gemini-google-ads-budget-checklist';
const PPCLAND = 'https://ppc.land/gemini-can-pause-a-google-ads-campaign-work-accounts-need-not-apply/';
const DASHBOARD = 'https://dashboard.kampaio.com/';

// An FAQ answer is a run of plain strings and links. The visible answer and the FAQPage schema
// are both built from these parts, so the markup says exactly what the page says.
type Cite = { label: string; href: string };
type Part = string | Cite;
type Faq = { q: string; parts: Part[] };

const FAQS: Faq[] = [
  {
    q: 'Can Gemini change my Google Ads daily budget?',
    parts: [
      'Yes, in eligible accounts, after you confirm. Google does not define "eligible account" and says supported actions may change over time (',
      { label: 'Google Ads Help', href: H_GEMINI },
      ').',
    ],
  },
  {
    q: 'Does Gemini ask before it changes my budget?',
    parts: ['Yes. It lists what will change and asks you to confirm. That click is the only built-in checkpoint, and Google says you remain responsible.'],
  },
  {
    q: 'Who can use Gemini to change a Google Ads account?',
    parts: [
      'A person 18 or older with a personal Google Account linked to the account, Keep Activity on, and edit permission. Work and school accounts are not supported.',
    ],
  },
  {
    q: 'Does disconnecting Gemini undo a budget change?',
    parts: ['No. Google says disconnecting does not pause running campaigns or undo confirmed changes. Lower the budget by hand in Google Ads.'],
  },
  {
    q: 'Where can I see a budget change made from Gemini?',
    parts: ['In Change history under Campaigns. Google does not say what the User column shows for a Gemini edit, and we have not tested it.'],
  },
  {
    q: 'Can Gemini overspend my daily budget?',
    parts: [
      'A daily budget is an average. For most campaigns Google can charge up to 2 times the highest budget set that day, and the monthly limit is recalculated on each change (',
      { label: 'Google Ads Help', href: H_BUDGET },
      ').',
    ],
  },
  {
    q: 'Does Gemini work with manager (MCC) accounts?',
    parts: ['Google does not say. Ask Advisor is documented as unavailable in MCC accounts, so treat Gemini as unsupported there.'],
  },
];

const partText = (p: Part) => (typeof p === 'string' ? p : p.label);
const faqText = (f: Faq) => f.parts.map(partText).join('');

const SOURCES: { label: string; href: string }[] = [
  { label: 'Google Ads Help: Connected App in Gemini', href: H_GEMINI },
  { label: 'Google Ads Help: How budget changes take effect', href: H_BUDGET },
  { label: 'Google Ads Help: Ask Advisor', href: H_ADVISOR },
  { label: 'Gemini Apps Help', href: H_GEMINI_APPS },
  { label: 'Search Engine Journal, Dec 23, 2026', href: SEJ },
  { label: 'PPC Land, Dec 27, 2026', href: PPCLAND },
  { label: 'BrandRocket, Dec 28, 2026', href: BRANDROCKET },
];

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
      'gemini google ads, google ads daily budget, gemini daily budget, change history, eligible accounts, personal google account, access levels, average daily budget, monthly spending limit, campaign total budget, manager account, ask advisor, approval workflow, smart bidding',
    inLanguage: 'en',
    wordCount: 2373,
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
    { id: 'quick-answer-should-you-let-gemini-change-client-daily-budgets', title: 'Quick answer: should you let Gemini change client daily budgets?', level: 1 },
    { id: 'what-the-gemini-app-can-and-cannot-change-in-google-ads', title: 'What the Gemini app can and cannot change in Google Ads', level: 1 },
    { id: 'who-can-use-it-eligibility-access-levels-and-the-agency-blind-spot', title: 'Who can use it: eligibility, access levels and the agency blind spot', level: 1 },
    { id: 'what-a-confirmed-budget-change-does-to-spend-the-2x-rule-and-the-monthly-cap', title: 'What a confirmed budget change does to spend: the 2x rule and the monthly cap', level: 1 },
    { id: 'why-disconnecting-gemini-is-not-a-rollback-and-how-to-actually-undo-and-monitor', title: 'Why disconnecting Gemini is not a rollback, and how to actually undo and monitor', level: 1 },
    { id: 'when-to-say-yes-and-when-to-say-no-the-decision-matrix', title: 'When to say yes and when to say no: the decision matrix', level: 1 },
    { id: 'an-approval-policy-template-for-client-accounts', title: 'An approval policy template for client accounts', level: 1 },
    { id: 'gemini-ask-advisor-or-google-ads-itself-which-door-for-budget-changes', title: 'Gemini, Ask Advisor or Google Ads itself: which door for budget changes', level: 1 },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions', level: 1 },
    { id: 'next-step-audit-who-can-change-budgets-this-week', title: 'Next step: audit who can change budgets this week', level: 1 },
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

  const renderPart = (p: Part, i: number) => {
    if (typeof p === 'string') return <span key={i}>{p}</span>;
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

  const no = <span style={{ color: '#ef4444', fontWeight: 600 }}>No</span>;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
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
              Google Ads · Budgets and access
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
                  <span style={{ color: '#64748b', fontSize: '15px' }}>December 31, 2026 · 12 min read</span>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', marginBottom: '40px', marginTop: '28px' }}>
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
            <p style={paragraphStyle}>
              Gemini can change a Google Ads daily budget in eligible accounts after one confirmation click, so for agency-run client accounts the default answer is no. Google&apos;s help page records no approval beyond that click, and disconnecting does not undo a confirmed change (<Ext href={H_GEMINI}>Google Ads Help, undated</Ext>).
            </p>

            {/* Quick answer */}
            <section id="quick-answer-should-you-let-gemini-change-client-daily-budgets">
              <h2 style={{ ...h2Style, marginTop: '16px' }}>Quick answer: should you let Gemini change client daily budgets?</h2>

              {/* VISUAL 1: KeyTakeaways, the short version */}
              <KeyTakeaways
                items={[
                  'Default to no. Allow chat changes only for an emergency pause and a small budget decrease with a named approver.',
                  'Gemini uses the edit access a personal login already holds, so an old Gmail login with edit rights is a way in.',
                  'The worst-case day is set by the highest budget entered that day, and a same-day correction does not lower it.',
                  'Disconnecting stops future chat edits. It undoes nothing.',
                ]}
              />

              <p style={paragraphStyle}>
                According to Google&apos;s help page (as of Dec 31, 2026), Gemini can pause or resume a campaign and adjust a daily budget in &quot;eligible accounts&quot; after you confirm. Google does not define &quot;eligible account&quot; and gives no launch date. The policy thresholds below are our suggested defaults, not Google rules. They sit on top of the <Int href="/blog/google-ads-optimization">Google Ads optimization</Int> work you already run.
              </p>
            </section>

            {/* Can and cannot */}
            <section id="what-the-gemini-app-can-and-cannot-change-in-google-ads">
              <h2 style={h2Style}>What the Gemini app can and cannot change in Google Ads</h2>
              <p style={paragraphStyle}>
                Gemini can pause or resume a campaign and adjust a daily budget &quot;and more&quot;, and Google does not say what &quot;and more&quot; covers. Google adds that supported actions &quot;vary by account and may change over time&quot; (<Ext href={H_GEMINI}>Google Ads Help</Ext>).
              </p>
              <p style={paragraphStyle}>
                Reading is harmless (summaries, &quot;why isn&apos;t my campaign running&quot;). Writing is where the policy problem starts. Gemini lists what will change and asks you to confirm, and you remain responsible. <Ext href={TECHWYSE}>TechWyse&apos;s</Ext> framing fits: the prompt is an execution check, not an organisational approval workflow, and it routes to nobody.
              </p>

              {/* VISUAL 2: Steps, from chat to the account (SignalStack in the draft, merged into Steps) */}
              <p style={{ fontFamily: mono, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '.06em', color: '#64748b', margin: '0 0 -12px' }}>From chat to the account</p>
              <Steps>
                <Step title="You ask with @Google Ads">The request starts in the Gemini app, not in Google Ads.</Step>
                <Step title="Gemini lists the change">It shows what will change before anything is saved.</Step>
                <Step title="You confirm: your only built-in checkpoint">One click. It routes to nobody else.</Step>
                <Step title="The setting is saved in the account">The new value applies immediately.</Step>
                <Step title="It appears in Change history under Campaigns">That is where Google says Gemini changes can be reviewed.</Step>
              </Steps>

              {/* VISUAL 3: ResponsiveTable, what Gemini can change */}
              <ResponsiveTable
                headers={['Action', 'Gemini, as of Dec 31, 2026']}
                rows={[
                  ['Pause or resume a campaign', 'Yes, in eligible accounts'],
                  ['Adjust a daily budget', 'Yes, in eligible accounts'],
                  ['"And more"', 'Undefined by Google'],
                  ['Campaign total budget, bid strategy', 'Not listed: check before assuming'],
                  ['Work or school Google account', 'Cannot connect'],
                ]}
              />

              <p style={paragraphStyle}>Google also warns that older chats may show outdated metrics: start a new chat for current data.</p>
            </section>

            {/* Who can use it */}
            <section id="who-can-use-it-eligibility-access-levels-and-the-agency-blind-spot">
              <h2 style={h2Style}>Who can use it: eligibility, access levels and the agency blind spot</h2>
              <p style={paragraphStyle}>
                Anyone whose personal Google login already has edit permission on an eligible account. Google says &quot;account access matches your Google Ads permissions&quot;, so your own staff on work logins are outside the connection, but a client&apos;s owner, bookkeeper or freelancer on a Gmail address is not. That is the part an agency lead tends to miss.
              </p>
              <p style={paragraphStyle}>
                Requirements: 18 or older, a supported location, a personal Google Account linked to the Google Ads account, Keep Activity on (the name Google&apos;s Google Ads pages use), and English only. Google names no access level; <Int href="/blog/google-ads-agency-account-ownership">our access-levels guide</Int> covers which levels can edit. The two Google pages also disagree on platform:
              </p>

              <ResponsiveTable
                headers={['Google page', 'Platform statement']}
                rows={[
                  ['Google Ads Help', '"Access Gemini from desktop or mobile web browser"'],
                  ['Gemini Apps Help', '"Only available in the Gemini mobile app and the Gemini web app"; not Gems or Gemini Live'],
                ]}
              />

              <p style={paragraphStyle}>
                Only the Google Ads page mentions campaign changes (<Ext href={H_GEMINI_APPS}>Gemini Apps Help</Ext>). Test on the real device.
              </p>

              {/* VISUAL 4: Callout, what Google does not say */}
              <Callout variant="warning" title="Google does not say">
                Google does not define an eligible account, does not say whether manager (MCC) accounts work, and describes no admin switch to restrict Gemini for another user. Ask Advisor is documented as unavailable in MCC accounts.
              </Callout>

              <p style={paragraphStyle}>
                The blind spot shows in one agency&apos;s count. BrandRocket checked the 20 client accounts it manages (user lists pulled December 28, own team excluded): 47 logins can edit campaigns, 23 of them Gmail addresses, across 13 of the 20 accounts (<Ext href={BRANDROCKET}>BrandRocket, 2026</Ext>). That is one agency on one day, so read it as a floor, not a typical figure. With no switch to disable Gemini for another user, the only control you have is the access level.
              </p>
            </section>

            {/* Spend */}
            <section id="what-a-confirmed-budget-change-does-to-spend-the-2x-rule-and-the-monthly-cap">
              <h2 style={h2Style}>What a confirmed budget change does to spend: the 2x rule and the monthly cap</h2>
              <p style={paragraphStyle}>
                An average daily budget is not a hard cap. For most campaigns Google never charges more than 2 times the highest budget set that day, and the monthly limit is recalculated on every budget change (<Ext href={H_BUDGET}>Google Ads Help, How budget changes take effect</Ext>).
              </p>

              {/* VISUAL 5 (bold-viz): BigStat, Google's own same-day example */}
              <BigStat
                value="$100"
                label="daily limit"
                claim="after a $10 budget was raised to $50, then lowered to $5 the same day: $50 x 2."
                source="Source: Google Ads Help, How budget changes take effect"
              />

              <p style={paragraphStyle}>
                The daily limit keeps the highest budget of the day, while the monthly limit considers only the latest. So a same-day correction does not lower that day&apos;s ceiling, but it does bring the monthly ceiling back to spend so far plus the corrected budget times remaining days. Google&apos;s example: $103 spent on November 24, budget raised from $5 to $10, gives $103 + ($10 x 7 days) = $173.
              </p>

              <MascotQuote mascot="aegis">
                Google&apos;s own example: a $10 budget raised to $50 and lowered to $5 the same day still gives that day a daily limit of $100. The monthly limit follows the latest budget, but the day&apos;s ceiling does not come back down. Read the number before you confirm.
              </MascotQuote>

              <p style={paragraphStyle}>
                Illustrative arithmetic from Google&apos;s rule, not an observed event: a client on $200 a day, an extra zero confirmed at 9:00, a fix at 9:15. That day&apos;s limit can still reach $4,000 for most campaigns. The confirm screen protects you only if the approver actually reads the number, and a client on a phone at 9:00 may not.
              </p>
              <p style={paragraphStyle}>
                Two limits on the worry. Budget changes apply immediately, but Google says an increase &quot;may be followed by an increase in spend&quot;, not that it is all spent. And campaign total budgets are a hard cap with no 2x daily limit; Google does not say Gemini can change them. Google&apos;s Learning-status page says budget edits do not trigger Learning, though they change the room Smart Bidding has (<Int href="/blog/automated-bidding">automated bidding</Int>). For step sizes see <Int href="/blog/how-to-scale-google-ads-without-losing-roas">scaling without losing ROAS</Int>; for the opposite problem, <Int href="/blog/google-ads-not-spending-full-budget">when a raised budget still does not spend</Int>.
              </p>
              <p style={{ ...paragraphStyle, fontWeight: 700 }}>
                A confirmed chat edit sets that day&apos;s ceiling immediately; only the monthly limit comes back when you fix it.
              </p>
            </section>

            {/* Rollback */}
            <section id="why-disconnecting-gemini-is-not-a-rollback-and-how-to-actually-undo-and-monitor">
              <h2 style={h2Style}>Why disconnecting Gemini is not a rollback, and how to actually undo and monitor</h2>
              <p style={paragraphStyle}>
                Disconnecting stops future chat edits, but Google says you can disconnect &quot;without pausing your running campaigns or undoing changes you previously confirmed&quot; (<Ext href={H_GEMINI}>Google Ads Help</Ext>). Undoing is a manual edit.
              </p>

              <Steps>
                <Step title="Open Change history">Under Campaigns, where Google says Gemini changes can be reviewed.</Step>
                <Step title="Filter the window">By date and by budget and status changes.</Step>
                <Step title="Read before and after values">And who or what made each change.</Step>
                <Step title="Restore by hand">In Google Ads. The day&apos;s ceiling stays; the monthly limit follows the latest value.</Step>
                <Step title="Record and review">Log who confirmed what and why, then review that login&apos;s access level.</Step>
              </Steps>

              <p style={paragraphStyle}>
                Step 3 is where the trail gets thin. Google does not say what the User column shows for a Gemini edit; Search Engine Journal and MojoDojo flag the same gap (<Ext href={SEJ}>Search Engine Journal, 2026</Ext>), and we have not tested it. Until someone does, match unexplained lines by timing and the login list.
              </p>

              <MascotQuote mascot="echo">
                Google says changes made through Gemini appear in Change history under Campaigns. Filter it to budget and status changes each week and match every line to your client log. A line nobody can explain is the one to call about.
              </MascotQuote>

              <p style={paragraphStyle}>
                On the tooling side, Kampaio makes a Dashboard that logs every change applied through it with the numbers before the edit, so you can roll it back. It does not detect edits made in Gemini. <Int href="/blog/google-ads-scripts">Scripts</Int> can alert on budget changes made anywhere in the account.
              </p>
            </section>

            {/* Decision matrix */}
            <section id="when-to-say-yes-and-when-to-say-no-the-decision-matrix">
              <h2 style={h2Style}>When to say yes and when to say no: the decision matrix</h2>
              <p style={paragraphStyle}>
                For client accounts, say yes to an emergency pause and a small logged decrease, and no to any increase where you do not control the login list. We call this the approval ladder: sort each proposed change by direction, size and whose login. The rows are our reasoning, not Google rules.
              </p>

              <ResponsiveTable
                headers={['Situation', 'Via chat?', 'Why', 'Instead / condition']}
                rows={[
                  ['Emergency pause (outage, stock out)', 'Yes, named approver', 'Listed by Google, stops spend', 'Log same day'],
                  ['Resume after an outage', 'Yes, check first', 'A stale chat shows old data', 'Verify status in Google Ads'],
                  ['Small decrease the client asked for', 'Yes, approver and log', "Lowering after a higher same-day number keeps that day's ceiling", "Check today's highest value"],
                  ['Increase mid-learning or promotion', no, "Changes Smart Bidding's room", 'Google Ads, agreed step'],
                  ['Increase where you do not control logins', no, 'Anyone with edit access could do it', 'Fix access first'],
                  [
                    'Shared budget, several campaigns',
                    no,
                    <span key="nas">
                      Scope can be unclear (<Ext href={NAS}>Nas.com</Ext>)
                    </span>,
                    'Google Ads',
                  ],
                  ['Client says "just raise it" from Gmail', 'Only if the written rule allows', 'Confirmation names no approver', 'Route to the agency'],
                  ['Account under an MCC', 'Unsupported', 'Google does not say MCC works', 'Google Ads'],
                  ['Campaign total budget', 'Do not assume', 'Not listed by Google', 'Google Ads'],
                ]}
              />

              <p style={paragraphStyle}>Saying no costs a few minutes in Google Ads, while a bad yes costs a day&apos;s ceiling and a client call.</p>

              <Callout variant="warning" title="The extra-zero case">
                Treat a confirmation click as a signed order. A wrong number has already set the day&apos;s ceiling by the time you notice.
              </Callout>

              <p style={{ ...paragraphStyle, fontWeight: 700 }}>Yes is for pauses and small logged decreases; every increase goes through Google Ads.</p>
            </section>

            {/* Policy template */}
            <section id="an-approval-policy-template-for-client-accounts">
              <h2 style={h2Style}>An approval policy template for client accounts</h2>
              <p style={paragraphStyle}>These are our suggested defaults, not Google rules. Adapt per account and paste into your SOP.</p>

              <ol style={listStyle}>
                <li style={{ marginBottom: '12px' }}><strong>Scope.</strong> Gemini only for the &quot;yes&quot; rows above; everything else in Google Ads.</li>
                <li style={{ marginBottom: '12px' }}><strong>Who.</strong> One named approver per account for any budget change; only they, or someone they name in writing, confirm in chat.</li>
                <li style={{ marginBottom: '12px' }}><strong>Size.</strong> Agree a step per account. Our scaling guidance uses 20% per step, practitioner consensus rather than a Google threshold. No increase during promotions or learning without sign-off.</li>
                <li style={{ marginBottom: '12px' }}><strong>Access.</strong> Remove old logins, downgrade report-only users, keep two Admins, require 2-step verification (BrandRocket&apos;s advice).</li>
                <li style={{ marginBottom: '12px' }}><strong>Record.</strong> Log each chat change the same day: who, what, old and new value, reason.</li>
                <li style={{ marginBottom: '12px' }}><strong>Review.</strong> Weekly, filter Change history to budget and status changes and reconcile to the log.</li>
                <li style={{ marginBottom: '12px' }}><strong>Clients.</strong> Add to onboarding: &quot;Budget changes on this account go through [agency]. If you use Gemini or any assistant on your own login, tell us first.&quot;</li>
                <li style={{ marginBottom: '12px' }}><strong>Revisit.</strong> Google says supported actions may change; recheck its page monthly.</li>
              </ol>

              <p style={paragraphStyle}>
                The same rules fit any assistant that holds edit access, a wider topic covered in <Int href="/blog/google-ads-ai-agent">Google Ads AI agents</Int>.
              </p>
              <p style={{ ...paragraphStyle, fontWeight: 700 }}>A policy only works if the login list is short, so access comes before everything you allow.</p>
            </section>

            {/* Which door */}
            <section id="gemini-ask-advisor-or-google-ads-itself-which-door-for-budget-changes">
              <h2 style={h2Style}>Gemini, Ask Advisor or Google Ads itself: which door for budget changes</h2>
              <p style={paragraphStyle}>
                Google Ads itself is the safest door for budget changes. Ask Advisor changes budgets inside the account with your approval, while Gemini does it from a separate consumer app on a personal login.
              </p>

              {/* VISUAL 6 (bold-viz): CompareGrid, three doors */}
              <CompareGrid
                columns={[
                  {
                    name: 'Google Ads',
                    bestFor: 'Every budget change: your access levels, your MCC structure',
                    traits: [
                      { label: 'Runs in the account', has: true },
                      { label: 'Google Ads login', has: true },
                      { label: 'Works under an MCC', has: true },
                    ],
                    highlight: true,
                  },
                  {
                    name: 'Ask Advisor',
                    bestFor: 'In-account changes with your approval (beta)',
                    traits: [
                      { label: 'Runs in the account', has: true },
                      { label: 'Google Ads login', has: true },
                      { label: 'Works under an MCC ("isn\'t available in MCC accounts")', has: false },
                    ],
                  },
                  {
                    name: 'Gemini',
                    bestFor: 'A separate Gemini app on a personal Google Account',
                    traits: [
                      { label: 'Runs in the account', has: false },
                      { label: 'Google Ads login', has: false },
                      { label: 'Works under an MCC (Google does not say)', has: false },
                    ],
                  },
                ]}
              />

              <p style={paragraphStyle}>
                Change history: Gemini changes appear there, but Google does not state what the User column shows; for Ask Advisor, Google does not say; for edits made in Google Ads itself we have not verified it here. Source: <Ext href={H_ADVISOR}>Google Ads Help, Ask Advisor</Ext>. <Ext href={PPCLAND}>PPC Land</Ext> reports Ask Advisor was announced May 20, 2026. <Int href="/blog/google-ads-ai-max">AI Max</Int> is another Google AI feature that changes what runs in the account, but a different decision.
              </p>
            </section>

            {/* FAQ */}
            <section id="frequently-asked-questions">
              <h2 style={h2Style}>Frequently asked questions</h2>
              {FAQS.map((f) => (
                <div key={f.q} style={{ marginBottom: '24px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px', lineHeight: 1.5 }}>{f.q}</p>
                  <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.75, margin: 0 }}>{f.parts.map(renderPart)}</p>
                </div>
              ))}
            </section>

            {/* Next step */}
            <section id="next-step-audit-who-can-change-budgets-this-week">
              <h2 style={h2Style}>Next step: audit who can change budgets this week</h2>
              <p style={paragraphStyle}>
                Open Admin, then Access and security, on each client account and list every login with edit permission, personal addresses first. Then adopt the policy above and calendar a monthly recheck of Google&apos;s help page.
              </p>
              <p style={paragraphStyle}>
                For one screen across your accounts, <Ext href={DASHBOARD}>Kampaio Dashboard</Ext> is free during early access and edits budgets with preview and rollback. It does not monitor or control Gemini. Agents such as Aegis and Echo are in development.
              </p>
            </section>

            {/* Sources */}
            <section id="sources">
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ fontSize: '15px', lineHeight: '1.8', color: '#64748b', marginBottom: '24px', paddingLeft: '24px', overflowWrap: 'anywhere' }}>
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

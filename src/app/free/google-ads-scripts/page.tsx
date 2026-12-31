import type { Metadata } from 'next';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { gifts, FREE_URL, FREE_CHECKED } from '../../../lib/free';
import { AUTHOR } from '../../../lib/author';

// Hub of the free scripts (BRIEF-free-scripts-2912.md, R1; owner "да" 29.12.2026). Demand sits on the
// general query ("google ads scripts" 210/mo US, KP), not on single scripts (~10 each). Leaders that ship
// their own scripts (Nils Rooijmans, ads-scripts.com, adsscripts.com) rank a list page for the general
// query and keep their articles for other queries (SERP check 29.12). The blog article
// /blog/google-ads-scripts stays the guide; both pages link to each other.
const URL = `${FREE_URL}/google-ads-scripts`;
const TITLE = 'Free Google Ads Scripts, Ready to Paste';
const DESCRIPTION =
  'Free Google Ads scripts you paste into your own account: alerts for conversions, anomalies, expensive clicks, broken links and account changes, budget pacing, Quality Score history, Merchant Center problems, campaigns that stopped showing, budget overspend, a monthly budget forecast, a daily account summary, a responsive search ad overview, n-gram negatives, unexpected search terms, Performance Max search terms, asset groups and placements, target CPA and ROAS deviation, an hour and day heatmap, disapproved ads, negative keyword conflicts, device performance, close variants, high-CPA search terms, Performance Max channels and search categories, optimization score history, auto-applied recommendations, out-of-stock products, converting and trending search terms, duplicate keywords, redundant negatives, brand share in Shopping, results by location, audience, gender and age, ad comparison inside ad groups, the Lin-Rodnitzky ratio, products that never sell, the hidden part of the search terms report, asset results, conversion lag, new vs returning customers, conversion actions that stop, Search partners, Ad Grants rules, Smart Bidding without a target, experiments, impression share, landing pages, keyword health, policy history, a manager account overview. None of them changes your account.';
const PUBLISHED = '2026-12-29';
const HELP = 'https://support.google.com/google-ads/answer/188712?hl=en';

/** What each script hands you. Taken from the scripts' own code. */
const OUTPUT: Record<string, string> = {
  'conversion-watchdog-script': 'Email',
  'budget-pacing-script': 'Email',
  'anomaly-alert-script': 'Email',
  'ngram-negatives-script': 'Google Sheet',
  'pmax-search-terms-script': 'Google Sheet',
  'link-checker-script': 'Email',
  'quality-score-tracker-script': 'Google Sheet and email',
  'high-cpc-alert-script': 'Email',
  'merchant-center-health-script': 'Google Sheet and email',
  'change-history-alert-script': 'Email',
  'zero-impressions-alert-script': 'Email',
  'budget-overdelivery-alert-script': 'Email',
  'monthly-budget-tracker-script': 'Email',
  'account-summary-report-script': 'Email and Google Sheet',
  'rsa-overview-script': 'Google Sheet',
  'unexpected-search-terms-script': 'Google Sheet',
  'pmax-asset-groups-script': 'Google Sheet',
  'pmax-placements-script': 'Google Sheet',
  'target-deviation-script': 'Email',
  'hour-day-heatmap-script': 'Google Sheet',
  'negative-keyword-conflicts-script': 'Google Sheet',
  'disapproved-ads-alert-script': 'Email',
  'device-performance-script': 'Google Sheet',
  'close-variants-monitor-script': 'Google Sheet',
  'high-cpa-search-terms-script': 'Google Sheet',
  'pmax-channel-split-script': 'Google Sheet',
  'pmax-search-categories-script': 'Google Sheet',
  'optimization-score-tracker-script': 'Email and Google Sheet',
  'auto-applied-recommendations-script': 'Email',
  'out-of-stock-ads-script': 'Email',
  'converting-terms-not-keywords-script': 'Google Sheet',
  'trending-search-terms-script': 'Google Sheet',
  'duplicate-keywords-script': 'Google Sheet',
  'negative-list-cleaner-script': 'Google Sheet',
  'shopping-brand-split-script': 'Google Sheet',
  'location-performance-script': 'Google Sheet',
  'audience-performance-script': 'Google Sheet',
  'gender-age-performance-script': 'Google Sheet',
  'ad-performance-script': 'Google Sheet',
  'lin-rodnitzky-ratio-script': 'Email and Google Sheet',
  'zero-sale-products-script': 'Google Sheet',
  'unknown-search-terms-share-script': 'Google Sheet',
  'asset-performance-script': 'Google Sheet',
  'conversion-lag-script': 'Google Sheet',
  'new-vs-returning-customers-script': 'Google Sheet',
  'conversion-action-health-script': 'Email',
  'search-partners-alert-script': 'Email',
  'ad-grants-policy-checker-script': 'Email',
  'smart-bidding-without-target-script': 'Email',
  'experiments-tracker-script': 'Google Sheet',
  'impression-share-report-script': 'Google Sheet',
  'landing-page-report-script': 'Google Sheet',
  'keyword-health-script': 'Google Sheet',
  'policy-violations-history-script': 'Google Sheet',
  'mcc-overview-script': 'Google Sheet',
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} | Kampaio`,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [{ url: '/free/opengraph-image', width: 1200, height: 630, alt: 'Free Google Ads scripts, kampaio.com' }],
  },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Kampaio`, description: DESCRIPTION, images: ['/free/opengraph-image'] },
};

const cell = { padding: '12px 14px', borderBottom: '1px solid #e2e8f0', verticalAlign: 'top' as const, fontSize: '15px', lineHeight: 1.5, color: '#334155' };
const h2 = { fontSize: '26px', fontWeight: 800, color: '#1e293b', margin: '44px 0 14px', lineHeight: 1.3 };
const p = { fontSize: '17px', color: '#334155', lineHeight: 1.7, margin: '0 0 14px' };

export default function FreeScriptsPage() {
  const scripts = gifts().filter((g) => g.kind === 'Script');
  const runs = (g: (typeof scripts)[number]) => g.stats[2];
  // Cards say "A Google Ads script that emails you..."; in a table of scripts that prefix only repeats.
  const what = (line: string) => { const s = line.replace(/^A Google Ads script that /, ''); return s.charAt(0).toUpperCase() + s.slice(1); };

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${URL}#page`,
    name: TITLE,
    description: DESCRIPTION,
    url: URL,
    inLanguage: 'en',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { '@type': 'Person', '@id': AUTHOR.id, name: AUTHOR.name, url: AUTHOR.url },
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: scripts.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: g.url })),
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Free', item: FREE_URL },
      { '@type': 'ListItem', position: 3, name: 'Google Ads scripts', item: URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main style={{ maxWidth: '900px', margin: '0 auto', padding: '112px 20px 72px' }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: '14px', color: '#64748b', margin: '0 0 18px' }}>
            <a href="/" style={{ color: 'inherit' }}>Home</a> / <a href="/free" style={{ color: 'inherit' }}>Free</a> / <span>Google Ads scripts</span>
          </nav>
          <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '16px' }}>
            Free scripts
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.2vw, 44px)', fontWeight: 800, color: '#1e293b', lineHeight: 1.2, margin: '0 0 18px' }}>Free Google Ads scripts</h1>
          <p style={{ ...p, fontSize: '19px', color: '#475569' }}>
            {scripts.length} scripts you paste into your own Google Ads account. Each one reads your data and sends you an email or fills a Google Sheet. None of them changes anything in your account. Open, no email needed.
          </p>
          <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 28px' }}>
            Checked against Google Ads Help: {FREE_CHECKED} · By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a>
          </p>

          <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
            <table id="scripts-table" style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
              <thead>
                <tr style={{ background: '#F8FAFC', textAlign: 'left' }}>
                  <th style={{ ...cell, fontWeight: 700, color: '#1e293b' }}>Script</th>
                  <th style={{ ...cell, fontWeight: 700, color: '#1e293b' }}>What it does</th>
                  <th style={{ ...cell, fontWeight: 700, color: '#1e293b' }}>You get</th>
                  <th style={{ ...cell, fontWeight: 700, color: '#1e293b' }}>How often</th>
                </tr>
              </thead>
              <tbody>
                {scripts.map((g) => (
                  <tr key={g.slug}>
                    <td style={{ ...cell, fontWeight: 700 }}>
                      <a href={`/free/${g.slug}`} style={{ color: '#0A8294' }}>{g.name}</a>
                    </td>
                    <td style={cell}>{what(g.line)}</td>
                    <td style={cell}>{OUTPUT[g.slug] ?? ''}</td>
                    <td style={cell}>{runs(g).replace('Runs ', '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 style={h2}>How to add a script to Google Ads</h2>
          <ol style={{ ...p, paddingLeft: '22px' }}>
            <li style={{ marginBottom: '8px' }}>Open the script&apos;s page above and click <strong>Copy code</strong>.</li>
            <li style={{ marginBottom: '8px' }}>In Google Ads, click <strong>Tools &gt; Bulk actions &gt; Scripts</strong>, then the <strong>+</strong> button.</li>
            <li style={{ marginBottom: '8px' }}>Paste the code and fill in the settings at the top, for example your email.</li>
            <li style={{ marginBottom: '8px' }}>Click <strong>Authorize now</strong>, then <strong>Preview</strong>. The Logs show what the script found.</li>
            <li style={{ marginBottom: '8px' }}>On the Scripts page, set the frequency the table above gives.</li>
          </ol>
          <p style={{ ...p, fontSize: '15px', color: '#64748b' }}>
            Source: <a href={HELP} target="_blank" rel="noopener noreferrer" style={{ color: '#0A8294' }}>Using scripts to make automated changes, Google Ads Help</a>
          </p>

          <h2 style={h2}>Which script to start with</h2>
          <ul style={{ ...p, paddingLeft: '22px' }}>
            <li style={{ marginBottom: '8px' }}><strong>You want to hear about a problem the same day:</strong> <a href="/free/conversion-watchdog-script" style={{ color: '#0A8294' }}>Conversion Watchdog</a> and <a href="/free/anomaly-alert-script" style={{ color: '#0A8294' }}>Anomaly Alert</a>, plus <a href="/free/high-cpc-alert-script" style={{ color: '#0A8294' }}>High CPC Alert</a> for clicks that suddenly got expensive and <a href="/free/zero-impressions-alert-script" style={{ color: '#0A8294' }}>Zero Impressions Alert</a> for campaigns that stopped showing, <a href="/free/conversion-action-health-script" style={{ color: '#0A8294' }}>Conversion Action Health</a> for a conversion action that stopped recording.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to know your ads land where they should:</strong> <a href="/free/link-checker-script" style={{ color: '#0A8294' }}>Link Checker</a> for broken pages and redirects, <a href="/free/landing-page-report-script" style={{ color: '#0A8294' }}>Landing Page Report</a> for which pages convert, <a href="/free/merchant-center-health-script" style={{ color: '#0A8294' }}>Merchant Center Health</a> for products that cannot show, <a href="/free/disapproved-ads-alert-script" style={{ color: '#0A8294' }}>Disapproved Ads Alert</a> for ads and assets Google stopped or limited, <a href="/free/out-of-stock-ads-script" style={{ color: '#0A8294' }}>Out of Stock Ads</a> for products that sold out but still spend, <a href="/free/zero-sale-products-script" style={{ color: '#0A8294' }}>Zero-Sale Products</a> for products that spend and never sell, <a href="/free/policy-violations-history-script" style={{ color: '#0A8294' }}>Policy Violations History</a> for the history of what Google disapproved.</li>
            <li style={{ marginBottom: '8px' }}><strong>Several people or an agency work in the account:</strong> <a href="/free/change-history-alert-script" style={{ color: '#0A8294' }}>Change History Alert</a>, and <a href="/free/auto-applied-recommendations-script" style={{ color: '#0A8294' }}>Auto-applied Recommendations</a> for what Google changed by itself, <a href="/free/experiments-tracker-script" style={{ color: '#0A8294' }}>Experiments Tracker</a> for your experiments.</li>
            <li style={{ marginBottom: '8px' }}><strong>You run a Google Ad Grants account:</strong> <a href="/free/ad-grants-policy-checker-script" style={{ color: '#0A8294' }}>Ad Grants Policy Checker</a>.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to watch your optimization score:</strong> <a href="/free/optimization-score-tracker-script" style={{ color: '#0A8294' }}>Optimization Score Tracker</a>.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to see Quality Score move over time:</strong> <a href="/free/quality-score-tracker-script" style={{ color: '#0A8294' }}>Quality Score Tracker</a>, and <a href="/free/rsa-overview-script" style={{ color: '#0A8294' }}>RSA Overview</a> for weak ads, <a href="/free/ad-performance-script" style={{ color: '#0A8294' }}>Ad Performance</a> for which ad in a group wins, <a href="/free/asset-performance-script" style={{ color: '#0A8294' }}>Asset Performance</a> for sitelinks, callouts and images.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want yesterday's numbers without opening Google Ads:</strong> <a href="/free/account-summary-report-script" style={{ color: '#0A8294' }}>Account Summary Report</a>. Running many accounts from a manager account? <a href="/free/mcc-overview-script" style={{ color: '#0A8294' }}>MCC Overview</a>.</li>
            <li style={{ marginBottom: '8px' }}><strong>You worry about over- or underspending the month:</strong> <a href="/free/budget-pacing-script" style={{ color: '#0A8294' }}>Budget Pacing</a> for each campaign, <a href="/free/monthly-budget-tracker-script" style={{ color: '#0A8294' }}>Monthly Budget Tracker</a> for the whole account, <a href="/free/budget-overdelivery-alert-script" style={{ color: '#0A8294' }}>Budget Overdelivery Alert</a> for days Google spent more than the daily budget.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to find wasted search spend:</strong> <a href="/free/ngram-negatives-script" style={{ color: '#0A8294' }}>N-gram Negatives</a> for Search and Shopping, <a href="/free/lin-rodnitzky-ratio-script" style={{ color: '#0A8294' }}>Lin-Rodnitzky Ratio</a> for one number on how much of it goes nowhere, <a href="/free/unknown-search-terms-share-script" style={{ color: '#0A8294' }}>Unknown Search Terms Share</a> for how much of it Google hides, <a href="/free/search-partners-alert-script" style={{ color: '#0A8294' }}>Search Partners Alert</a> for Search partners that convert worse, <a href="/free/pmax-search-terms-script" style={{ color: '#0A8294' }}>PMax Search Terms</a> for Performance Max, <a href="/free/unexpected-search-terms-script" style={{ color: '#0A8294' }}>Unexpected Search Terms</a> for searches that have nothing to do with the keyword, <a href="/free/high-cpa-search-terms-script" style={{ color: '#0A8294' }}>High-CPA Search Terms</a> for searches that convert too expensively, <a href="/free/close-variants-monitor-script" style={{ color: '#0A8294' }}>Close Variants Monitor</a> for what exact and phrase keywords really match, <a href="/free/shopping-brand-split-script" style={{ color: '#0A8294' }}>Shopping Brand Split</a> for how much Shopping and Performance Max money goes to your own brand.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want new keywords from real searches:</strong> <a href="/free/converting-terms-not-keywords-script" style={{ color: '#0A8294' }}>Converting Terms Not Keywords</a> for searches that already sell, <a href="/free/trending-search-terms-script" style={{ color: '#0A8294' }}>Trending Search Terms</a> for searches that are new or growing.</li>
            <li style={{ marginBottom: '8px' }}><strong>You run Performance Max:</strong> <a href="/free/pmax-asset-groups-script" style={{ color: '#0A8294' }}>PMax Asset Groups</a> for what each asset group earns, <a href="/free/pmax-placements-script" style={{ color: '#0A8294' }}>PMax Placements</a> for where your ads showed, <a href="/free/pmax-channel-split-script" style={{ color: '#0A8294' }}>PMax Channel Split</a> for spend by channel, <a href="/free/pmax-search-categories-script" style={{ color: '#0A8294' }}>PMax Search Categories Trends</a> for what people search more or less.</li>
            <li style={{ marginBottom: '8px' }}><strong>You use target CPA or target ROAS:</strong> <a href="/free/target-deviation-script" style={{ color: '#0A8294' }}>Target Deviation</a>, <a href="/free/conversion-lag-script" style={{ color: '#0A8294' }}>Conversion Lag</a> for when the numbers of a day are final. No target at all? <a href="/free/smart-bidding-without-target-script" style={{ color: '#0A8294' }}>Smart Bidding Without Target</a>.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to know which hours and days convert:</strong> <a href="/free/hour-day-heatmap-script" style={{ color: '#0A8294' }}>Hour and Day Heatmap</a>, and <a href="/free/device-performance-script" style={{ color: '#0A8294' }}>Device Performance</a> for mobile, computers and tablets.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to know who and where converts:</strong> <a href="/free/location-performance-script" style={{ color: '#0A8294' }}>Location Performance</a> for countries, regions and cities, <a href="/free/audience-performance-script" style={{ color: '#0A8294' }}>Audience Performance</a> for audience segments, <a href="/free/gender-age-performance-script" style={{ color: '#0A8294' }}>Gender and Age</a> for demographics, <a href="/free/new-vs-returning-customers-script" style={{ color: '#0A8294' }}>New vs Returning Customers</a> for new buyers.</li>
            <li style={{ marginBottom: '8px' }}><strong>Your keywords get fewer impressions than they should:</strong> <a href="/free/negative-keyword-conflicts-script" style={{ color: '#0A8294' }}>Negative Keyword Conflicts</a>, <a href="/free/keyword-health-script" style={{ color: '#0A8294' }}>Keyword Health</a> for keywords Google rarely shows, <a href="/free/impression-share-report-script" style={{ color: '#0A8294' }}>Impression Share Report</a> for impressions lost to budget or rank.</li>
            <li style={{ marginBottom: '8px' }}><strong>You want to clean up the account:</strong> <a href="/free/duplicate-keywords-script" style={{ color: '#0A8294' }}>Duplicate Keywords</a> for keywords added twice, <a href="/free/negative-list-cleaner-script" style={{ color: '#0A8294' }}>Negative List Cleaner</a> for negatives you can delete.</li>
          </ul>
          <p style={p}>
            Want to know what scripts can and cannot do, and when a rule or a dashboard is the better tool? Read the guide: <a href="/blog/google-ads-scripts" style={{ color: '#0A8294' }}>Google Ads Scripts: Which Ones to Run, and When a Script Is the Wrong Tool</a>.
          </p>
          <p style={{ fontSize: '15px', color: '#64748b', margin: '36px 0 0' }}>
            More free tools: <a href="/free" style={{ color: 'inherit', textDecoration: 'underline' }}>checklists, scripts and prompts</a>.
          </p>
        </main>
        <Footer compact={true} />
      </div>
    </>
  );
}

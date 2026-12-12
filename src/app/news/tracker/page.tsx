import type { Metadata } from 'next';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { newsItems, newsSorted, newsModified, newsPublished, formatNewsDate, type NewsItem } from '../../../lib/news';

// Google Ads changes tracker (Koka, plan "blog news 2.0" 7b no.1, 13.12.2026; model: STAT News trackers).
// Every row comes from one news item in src/lib/news.ts, nothing is added by hand, so new news land
// here by themselves. The split into "Coming up" / "Already in effect" uses today's date (Kyiv), and
// the page is regenerated hourly like /news-sitemap.xml.
export const revalidate = 3600;

const URL = 'https://www.kampaio.com/news/tracker';
const TITLE = 'Google Ads changes tracker';
const DEK =
  'What Google is changing in Google Ads, Merchant Center, GA4, Google Tag Manager and Search Console, and by what date.';

export const metadata: Metadata = {
  title: 'Google Ads Changes Tracker: Dates and Deadlines',
  description: DEK,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DEK, url: URL, type: 'website' },
};

const todayKyiv = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date()); // YYYY-MM-DD

/** Date column: the exact effective date; else "In effect now" for a change that already applies and
 *  still needs action; else the news's own wording; else "In effect" in the second table and
 *  "No fixed date" in the first (Koka, 13.12.2026). */
const dateLabel = (n: NewsItem, inEffectTable: boolean) =>
  n.effective ? formatNewsDate(n.effective) : n.inEffect && n.action && !inEffectTable ? 'In effect now' : n.when ?? (inEffectTable ? 'In effect' : 'No fixed date');

/** Coming up order: In effect now, then exact dates (nearest first), then rough dates by whenSort,
 *  then anything without a date. */
const upcomingKey = (n: NewsItem) =>
  n.inEffect && !n.effective ? '0' : n.effective ? `1${n.effective}` : n.whenSort ? `2${n.whenSort}` : '3';

function split(today: string) {
  const all = newsSorted();
  const upcoming = all.filter((n) => (n.effective ? n.effective > today : n.action));
  const done = all.filter((n) => !upcoming.includes(n));
  // Coming up: dated rows by date, nearest first; rows without a date after them, newest news first.
  upcoming.sort((a, b) => upcomingKey(a).localeCompare(upcomingKey(b)));
  // Already in effect: most recent date first; rows without a date by news date.
  done.sort((a, b) => (b.effective ?? b.date).localeCompare(a.effective ?? a.date));
  return { upcoming, done };
}

const th: React.CSSProperties = { textAlign: 'left', padding: '12px 14px', fontSize: '13px', fontWeight: 700, color: '#475569', borderBottom: '1px solid #e5e7eb', whiteSpace: 'nowrap' };
const td: React.CSSProperties = { padding: '14px', fontSize: '16px', lineHeight: 1.55, color: '#1e293b', borderBottom: '1px solid #e5e7eb', verticalAlign: 'top' };
const link: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline' };

function Table({ rows, id, inEffectTable }: { rows: NewsItem[]; id: string; inEffectTable: boolean }) {
  if (!rows.length) return <p style={{ fontSize: '16px', color: '#64748b' }}>Nothing here right now.</p>;
  return (
    <table className="tracker" id={id} style={{ width: '100%', borderCollapse: 'collapse', margin: '0 0 8px' }}>
      <thead>
        <tr>
          <th style={th}>Date</th>
          <th style={th}>Product</th>
          <th style={th}>What changes</th>
          <th style={th}>Action</th>
          <th style={th}>News</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((n) => (
          <tr key={n.slug}>
            <td style={{ ...td, whiteSpace: 'nowrap' }} data-label="Date">
              {n.effective ? <time dateTime={n.effective}>{dateLabel(n, inEffectTable)}</time> : dateLabel(n, inEffectTable)}
            </td>
            <td style={{ ...td, whiteSpace: 'nowrap' }} data-label="Product">{n.product}</td>
            <td style={td} data-label="What changes">{n.summary.changed}</td>
            <td style={{ ...td, whiteSpace: 'nowrap' }} data-label="Action">
              {n.action ? (
                <span style={{ background: '#FEF3C7', color: '#92400E', borderRadius: '6px', padding: '2px 8px', fontSize: '14px', fontWeight: 600 }}>Action needed</span>
              ) : (
                <span style={{ color: '#64748b', fontSize: '14px' }}>No action</span>
              )}
              {n.kind === 'turning-off' && (
                <span className="turning-off" style={{ display: 'block', marginTop: '6px', color: '#9F1239', fontSize: '13px', fontWeight: 500 }}>Turning off</span>
              )}
            </td>
            <td style={{ ...td, whiteSpace: 'nowrap' }} data-label="News">
              <a href={`/news/${n.slug}`} style={link}>Read the news</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function TrackerPage() {
  const today = todayKyiv();
  const { upcoming, done } = split(today);
  const latest = newsSorted()[0];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${URL}#page`,
    url: URL,
    name: TITLE,
    description: DEK,
    dateModified: latest ? newsModified(latest) : undefined,
    isPartOf: { '@id': 'https://www.kampaio.com/news#collection' },
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      name: TITLE,
      numberOfItems: newsItems.length,
      itemListElement: [...upcoming, ...done].map((n, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://www.kampaio.com/news/${n.slug}`,
        name: n.title,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Phones: each row becomes a card (label + value), so there is no sideways scroll. */}
      <style>{`
        @media (max-width: 720px) {
          table.tracker thead { display: none; }
          table.tracker, table.tracker tbody, table.tracker tr, table.tracker td { display: block; width: 100%; }
          table.tracker tr { border: 1px solid #e5e7eb; border-radius: 12px; padding: 6px 14px; margin: 0 0 14px; }
          table.tracker td { border: 0 !important; padding: 6px 0 !important; white-space: normal !important; }
          table.tracker td::before { content: attr(data-label); display: block; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 2px; }
        }
      `}</style>
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '120px 24px 80px' }}>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 44px)', fontWeight: 700, color: '#1e293b', lineHeight: 1.2, margin: '0 0 16px' }}>{TITLE}</h1>
          <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.6, margin: '0 0 12px', maxWidth: '760px' }}>{DEK}</p>
          <p style={{ fontSize: '15px', color: '#64748b', margin: '0 0 40px' }}>
            Built from <a href="/news" style={link}>Kampaio News</a>: one row per news, each checked against Google&apos;s own
            source (<a href="/news/how-we-check" style={link}>how we check</a>). Last news:{' '}
            {latest ? <time dateTime={newsPublished(latest)}>{formatNewsDate(latest.date)}</time> : 'none'}.
          </p>

          <h2 style={{ fontSize: '26px', fontWeight: 700, color: '#1e293b', margin: '0 0 6px' }}>Coming up</h2>
          <p style={{ fontSize: '15px', color: '#64748b', margin: '0 0 16px' }}>
            Changes that need action: already in effect first, then deadlines, nearest first.
          </p>
          <Table rows={upcoming} id="coming-up" inEffectTable={false} />

          <h2 style={{ fontSize: '26px', fontWeight: 700, color: '#1e293b', margin: '48px 0 6px' }}>Already in effect</h2>
          <p style={{ fontSize: '15px', color: '#64748b', margin: '0 0 16px' }}>Changes that already apply, most recent first.</p>
          <Table rows={done} id="in-effect" inEffectTable={true} />
        </section>
        <Footer compact={true} />
      </div>
    </>
  );
}

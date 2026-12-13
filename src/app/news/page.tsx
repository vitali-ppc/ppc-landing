import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ActionBadge from '../../components/news/ActionBadge';
import { AUTHOR } from '../../lib/author';
import { newsSorted, formatNewsDate, formatNewsDateShort, newsCoverAlt, COVER_W, COVER_H } from '../../lib/news';

const TITLE = 'Google Ads News: What Changed and What to Do';
const DESCRIPTION =
  'Short, checked Google Ads and Merchant Center news for advertisers. Every update links to the Google source and says what to change in your account.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.kampaio.com/news',
    types: { 'application/rss+xml': [{ url: 'https://www.kampaio.com/news/feed.xml', title: 'Kampaio News' }] },
  },
  openGraph: {
    title: 'Kampaio News',
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/news',
    type: 'website',
  },
};

export default function NewsHubPage() {
  const items = newsSorted();

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://www.kampaio.com/news#collection',
    name: 'Kampaio News',
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/news',
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    hasPart: items.map((n) => ({
      '@type': 'NewsArticle',
      headline: n.title,
      url: `https://www.kampaio.com/news/${n.slug}`,
      datePublished: n.date,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div>
          <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '120px 24px 24px' }}>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Kampaio News
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '16px', lineHeight: 1.2 }}>
              Google Ads news, with what to do next
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.6, maxWidth: '760px', margin: 0 }}>
              Three updates a week on Google Ads and everything around it: Merchant Center, GA4, tagging, Search Console and more. We only cover changes that need an action in your account, check each one against Google&apos;s own documentation and link to it (<a href="/news/how-we-check" style={{ color: '#0A8294', textDecoration: 'underline' }}>how we check</a>, <a href="/news/tracker" style={{ color: '#0A8294', textDecoration: 'underline' }}>changes tracker</a>). For long-form playbooks, see the <a href="/blog" style={{ color: '#0A8294', textDecoration: 'underline' }}>Kampaio blog</a>.
            </p>
          </section>

          <style>{'.news-date-short { display: none; } @media (max-width: 480px) { .news-date-long { display: none; } .news-date-short { display: inline; } .news-action-badge { font-size: 11px !important; letter-spacing: .01em !important; padding: 3px 7px !important; } }'}</style>
          <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 24px 80px' }}>
            {items.map((n) => (
              <article key={n.slug} style={{ borderTop: '1px solid #e5e7eb', padding: '28px 0', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                {n.cover && (
                  <a href={`/news/${n.slug}`} style={{ flex: '0 0 auto' }} tabIndex={-1} aria-hidden="true">
                    <img
                      src={n.cover.src}
                      alt={newsCoverAlt(n)}
                      width={COVER_W}
                      height={COVER_H}
                      loading="lazy"
                      style={{ display: 'block', width: 'clamp(76px, 14vw, 120px)', height: 'auto', border: '1px solid #e5e7eb', borderRadius: '10px' }}
                    />
                  </a>
                )}
                <div style={{ minWidth: 0 }}>
                {/* Date, topic, then the same Action needed chip as on the news page (Koka, 12.12.2026).
                    Phones get the short month so the row stays at most two lines. */}
                <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '12px', rowGap: '6px', alignItems: 'center', fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>
                  <span style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <time dateTime={n.date}>
                      <span className="news-date-long">{formatNewsDate(n.date)}</span>
                      <span className="news-date-short">{formatNewsDateShort(n.date)}</span>
                    </time>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: '#0A7C8C', fontWeight: 600 }}>{n.product}</span>
                  </span>
                  <ActionBadge n={n} />
                </div>
                <h2 style={{ fontSize: '24px', fontWeight: 700, lineHeight: 1.35, margin: '0 0 8px' }}>
                  <a href={`/news/${n.slug}`} style={{ color: '#1e293b', textDecoration: 'none' }}>
                    {n.title}
                  </a>
                </h2>
                <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.7, margin: 0 }}>{n.dek}</p>
                </div>
              </article>
            ))}

            {/* End of the feed (owner via Koka, 13.12.2026): the same follow line and screenshot box as at
                the bottom of every news page, plus the tracker link. No new copy. */}
            <div id="news-hub-end" style={{ borderTop: '1px solid #e5e7eb', paddingTop: '32px' }}>
              <p id="follow-line" style={{ fontSize: '16px', color: '#334155', margin: '0 0 16px' }}>
                <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#0A8294', textDecoration: 'underline' }}>Follow Vitali on LinkedIn</a> for Google Ads updates.
              </p>
              <aside id="send-screenshot" style={{ background: '#ECF5F6', borderRadius: '12px', padding: '20px 24px', margin: '8px 0 24px', maxWidth: '760px' }}>
                <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', margin: '0 0 6px' }}>Seen something new in your Google Ads account?</p>
                <p style={{ fontSize: '16px', color: '#334155', margin: 0, lineHeight: '1.6' }}>
                  Send us a screenshot at{' '}
                  <a href="mailto:vitalii@kampaio.com?subject=Kampaio%20News%20tip" style={{ color: '#0A8294', textDecoration: 'underline' }}>vitalii@kampaio.com</a>. We check it against Google&apos;s documentation before we write about it.
                </p>
              </aside>
              <p id="tracker-link" style={{ fontSize: '16px', color: '#334155', margin: 0 }}>
                See every Google deadline in one place: <a href="/news/tracker" style={{ color: '#0A8294', textDecoration: 'underline' }}>changes tracker</a>
              </p>
            </div>
          </section>
        </div>
        <Footer compact={true} />
      </div>
    </>
  );
}

import type { Metadata } from 'next';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { AUTHOR } from '../../../lib/author';

// Publishing principles of Kampaio News (Koka, step 8 "trust", 12.12.2026). Only what we really do:
// no promises beyond the news task rules (seo-agent-team/KAMPAIO-NEWS-TASK.md). Linked from the
// /news hub, from every news page and from NewsArticle.publisher.publishingPrinciples.
const URL = 'https://www.kampaio.com/news/how-we-check';
const TITLE = 'How we check the news';
const DESCRIPTION =
  'How Kampaio News checks every Google Ads, Merchant Center and GA4 update against Google’s own source before it goes live, and how we mark corrections.';

export const metadata: Metadata = {
  title: 'How We Check Kampaio News',
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
};

const p: React.CSSProperties = { fontSize: '18px', lineHeight: 1.75, color: '#1e293b', margin: '0 0 20px' };
const li: React.CSSProperties = { fontSize: '18px', lineHeight: 1.7, color: '#1e293b', marginBottom: '14px' };
const link: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline' };

export default function HowWeCheckPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${URL}#page`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    author: { '@type': 'Person', '@id': AUTHOR.id, name: AUTHOR.name, url: AUTHOR.url },
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    isPartOf: { '@id': 'https://www.kampaio.com/news#collection' },
    inLanguage: 'en',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <section style={{ maxWidth: '760px', margin: '0 auto', padding: '120px 24px 80px' }}>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 44px)', fontWeight: 700, color: '#1e293b', lineHeight: 1.2, margin: '0 0 24px' }}>{TITLE}</h1>
          <p style={p}>
            Kampaio News covers changes in Google Ads, Merchant Center, GA4, Google Tag Manager and Search Console that
            need an action in an advertiser&apos;s account. {AUTHOR.name} writes and checks every item. Here is what we do
            before a news page goes live, and nothing more.
          </p>
          <ul style={{ paddingLeft: '22px', margin: '0 0 24px' }}>
            <li style={li}>
              <strong>Google&apos;s own source first.</strong> Every fact on a news page (what changed, dates, limits, where to
              click) has to be on a Google page (Help Center, release notes, the Google blog or developer documentation) or in
              a public statement by a Google representative, such as the Google Ads Liaison. For a statement, we name the
              person and link to where it was published. If Google does not confirm it, we do not publish it. When the only
              source is an official Google email, the page says so.
            </li>
            <li style={li}>
              <strong>The source is linked.</strong> The first paragraph links to the Google page, and the Sources list at the
              end of the page repeats it.
            </li>
            <li style={li}>
              <strong>A dated screenshot.</strong> Each page shows a screenshot of the Google documentation with the date it
              was taken.
            </li>
            <li style={li}>
              <strong>Credit for the find.</strong> When someone else spotted the change first, a &quot;Spotted by&quot; line
              names them and links to their post or to where it was reported.
            </li>
            <li style={li}>
              <strong>Corrections are marked.</strong> If we change a fact after publishing, the page shows &quot;Updated&quot;
              with the date and what changed.
            </li>
          </ul>
          <p style={p}>
            Found a mistake? Email{' '}
            <a href="mailto:vitalii@kampaio.com?subject=Kampaio%20News%20correction" style={link}>vitalii@kampaio.com</a> and we
            will correct it.
          </p>
          <p style={{ fontSize: '16px', color: '#64748b', margin: '32px 0 0' }}>
            <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a>,
            Google Ads specialist, founder of Kampaio
          </p>
        </section>
        <Footer compact={true} />
      </div>
    </>
  );
}

import type { Metadata } from 'next';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import PartnerBadge from '../../../components/PartnerBadge';
import { AUTHOR } from '../../../lib/author';
import { blogPosts, CATEGORY_LABEL } from '../../../lib/posts';

// Author page, as on the sister sites (owner 2026-11-11): the byline on every article links here.
export const metadata: Metadata = {
  title: `${AUTHOR.name}, ${AUTHOR.jobTitle}`,
  description: AUTHOR.metaDescription,
  alternates: { canonical: AUTHOR.url },
  openGraph: { title: AUTHOR.name, description: AUTHOR.bio, url: AUTHOR.url, type: 'profile' },
};

// Google Ads certifications (owner 27.12.2026). Names and expiry dates as shown on each
// Skillshop credential page, checked logged-out on 27.12.2026. Badges downloaded from the same pages 28.12.2026, served locally. Personal certifications of
// the founder, issued by Google through Skillshop; the name on them is "Vitaly Chornyi".
const CERTS = [
  { name: 'Google Ads Search', issued: '2026-12-26', expires: '2027-12-26', until: 'Dec 26, 2027', href: 'https://skillshop.credential.net/665d31dd-6434-4ffc-9100-d2b9ff121651' , badge: '/certs/google-ads-search.png'},
  { name: 'AI-Powered Shopping ads', issued: '2026-12-26', expires: '2027-12-26', until: 'Dec 26, 2027', href: 'https://skillshop.credential.net/ed659f24-08e7-4350-a24b-951b6046e8f7' , badge: '/certs/google-ai-shopping-ads.png'},
  { name: 'Google Ads Display', issued: '2026-12-27', expires: '2027-12-27', until: 'Dec 27, 2027', href: 'https://skillshop.credential.net/06fc3007-598a-4f04-b810-42f0865bd632' , badge: '/certs/google-ads-display.png'},
  { name: 'Google Ads Video', issued: '2026-12-27', expires: '2027-12-27', until: 'Dec 27, 2027', href: 'https://skillshop.credential.net/5c285f63-ef87-4726-b881-b0cbf58f5af8' , badge: '/certs/google-ads-video.png'},
  { name: 'AI-Powered Performance Ads', issued: '2026-12-27', expires: '2027-12-27', until: 'Dec 27, 2027', href: 'https://skillshop.credential.net/775611ec-4607-4335-b105-2fc88db8258c' , badge: '/certs/google-ai-performance-ads.png'},
  { name: 'Google Analytics', issued: '2026-12-27', expires: '2027-12-27', until: 'Dec 27, 2027', href: 'https://skillshop.credential.net/7874b66a-77cf-4347-874a-7ff8799f75da' , badge: '/certs/google-analytics.png'},
  // owner 28.12.2026: personal Microsoft Advertising certification, checked on the Credly page 28.12.2026
  // (issued to Vitaly Chornyi, Dec 28, 2026 to Dec 28, 2027). Badge downloaded from Credly, served locally.
  // Personal certificate, not a company status: do not call it a partner or agency status.
  { name: 'Microsoft Advertising Search', issued: '2026-12-28', expires: '2027-12-28', until: 'Dec 28, 2027', href: 'https://www.credly.com/badges/2753614d-e06f-46f3-b3dd-ed2e2988c773', issuer: 'Microsoft Advertising', badge: '/certs/microsoft-advertising-search.png' },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: AUTHOR.url,
    mainEntity: {
      '@type': 'Person',
      '@id': AUTHOR.id,
      name: AUTHOR.name,
      // owner 27.12.2026: the same person is spelled Vitalii on the sister sites and LinkedIn, Vitaly on the Google certificates.
      alternateName: ['Vitalii Chornyi', 'Vitaly Chornyi'],
      jobTitle: AUTHOR.jobTitle,
      description: AUTHOR.bio,
      url: AUTHOR.url,
      // owner 28.12.2026: LinkedIn and the public Google Partners profile.
      sameAs: [AUTHOR.linkedin, 'https://www.google.com/partners/agency?id=8270325116'],
      worksFor: { '@id': 'https://www.kampaio.com/#organization' },
      // owner 27.12.2026: credentials as on the Skillshop pages, no invented data.
      hasCredential: CERTS.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.name === 'Google Analytics' ? 'Google Analytics Certification (2026)' : `${c.name} Certification`,
        credentialCategory: 'certificate',
        url: c.href,
        dateCreated: c.issued,
        expires: c.expires,
        recognizedBy: { '@type': 'Organization', name: c.issuer ?? 'Google' },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: AUTHOR.name, item: AUTHOR.url },
    ],
  },
];


const fmt = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export default function AuthorPage() {
  const posts = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main style={{ maxWidth: '800px', margin: '0 auto', padding: '140px 24px 80px', color: '#1e293b' }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: '15px', color: '#64748b', marginBottom: '28px' }}>
            <a href="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</a>
            <span aria-hidden style={{ margin: '0 10px', color: '#cbd5e1' }}>/</span>
            <span aria-current="page" style={{ color: '#1e293b' }}>{AUTHOR.name}</span>
          </nav>
          <header style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', color: 'white', fontWeight: 600, fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>VC</div>
              <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#0A8294', fontWeight: 600 }}>Author</span>
            </div>
            <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15, margin: '0 0 8px' }}>{AUTHOR.name}</h1>
            <p style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0A8294', margin: '0 0 20px' }}>{AUTHOR.jobTitle}</p>
            <p style={{ fontSize: '18px', lineHeight: 1.7, color: '#475569', margin: '0 0 20px' }}>{AUTHOR.bio}</p>
            <a href={AUTHOR.linkedin} target="_blank" rel="noopener me" style={{ color: '#0A8294', fontWeight: 600, textDecoration: 'none' }}>LinkedIn profile →</a>
          </header>
          <section aria-labelledby="certifications" style={{ marginTop: '40px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px 32px', marginBottom: '20px' }}>
            <div style={{ flex: '1 1 320px' }}>
            <h2 id="certifications" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b', margin: '0 0 12px' }}>
              Certifications
            </h2>
            <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#475569', margin: 0 }}>
              Certified Google Ads specialist (Search, Shopping, Display, Video, AI-Powered Performance Ads) and Google Analytics. Personal certifications of the founder, Vitaly Chornyi, issued by Google through Skillshop, and Microsoft Advertising Search, issued by Microsoft Advertising through Credly.
            </p>
            </div>
            <div style={{ flex: '0 0 auto' }}><PartnerBadge /></div>
            </div>
            <ul className="kp-cert-grid" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
              {CERTS.map((c) => (
                <li key={c.href} style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px 18px' }}>
                  {c.badge && (
                    <a href={c.href} target="_blank" rel="noopener" aria-label={`Verify ${c.name} certification`} style={{ display: 'inline-block', marginBottom: '8px' }}>
                      <img src={c.badge} alt={`${c.name} certification badge`} width={72} height={72} style={{ display: 'block' }} />
                    </a>
                  )}
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b', lineHeight: 1.35, marginBottom: '6px' }}>{c.name}</div>
                  <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '10px' }}>Valid until {c.until}</div>
                  <a href={c.href} target="_blank" rel="noopener" style={{ color: '#0A8294', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>Verify &rarr;</a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="by-author" style={{ marginTop: '40px' }}>
            <h2 id="by-author" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, margin: '0 0 8px' }}>
              Articles by {AUTHOR.name} ({posts.length})
            </h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid #e5e7eb' }}>
              {posts.map((p) => (
                <li key={p.slug} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <a href={`/blog/${p.slug}`} style={{ display: 'block', padding: '20px 0', textDecoration: 'none' }}>
                    <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b', marginBottom: '6px' }}>
                      <span style={{ color: '#0A8294' }}>{CATEGORY_LABEL[p.category] ?? p.category}</span> · {p.readTime} · {fmt(p.date)}
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: 600, lineHeight: 1.4, color: '#1e293b' }}>{p.title}</div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

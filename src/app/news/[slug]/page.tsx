import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading, { type KeepReadingCard } from '../../../components/blog/KeepReading';
import FreeGiftBlock from '../../../components/free/FreeGiftBlock';
import { giftSlugsForNews } from '../../../lib/free-list';
import { postBySlug, relatedPosts, CATEGORY_LABEL } from '../../../lib/posts';
import NewsRich from '../../../components/news/NewsRich';
import ActionBadge, { NEWS_CHIP as chip } from '../../../components/news/ActionBadge';
import { AUTHOR } from '../../../lib/author';
import ShareButtons from '../../../components/news/ShareButtons';
import { linkGlossaryTerms } from '../../../lib/glossary';
import { newsItems, newsBySlug, newsSorted, formatNewsDate, newsWordCount, newsPublished, newsModified, newsPublishedTime, newsStatusBadge, newsCoverAlt, COVER_W, COVER_H } from '../../../lib/news';

const BASE = 'https://www.kampaio.com';

export function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = newsBySlug(slug);
  if (!n) return {};
  const url = `${BASE}/news/${n.slug}`;
  return {
    title: n.seoTitle,
    description: n.dek,
    alternates: {
      canonical: url,
      types: { 'application/rss+xml': [{ url: `${BASE}/news/feed.xml`, title: 'Kampaio News' }] },
    },
    openGraph: { title: n.title, description: n.dek, url, type: 'article', publishedTime: newsPublished(n) },
    twitter: { card: 'summary_large_image', title: n.title, description: n.dek },
  };
}

// Same look as a blog article (owner, 2026-12-08: "как блоговая сделана статья"): reuses the
// blog shell (news/layout.tsx), ArticleHero, numbered section[id] > h2 blocks the "On this page"
// rail reads, the author block and KeepReading with an "All news" link.
const linkStyle: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline' };
const p: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' };
const h2: React.CSSProperties = { fontSize: '30px', fontWeight: 700, color: '#1e293b', marginBottom: '24px', marginTop: '56px', scrollMarginTop: '24px' };
const ul: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px', paddingLeft: '24px' };
const li: React.CSSProperties = { marginBottom: '12px' };

/** Other news first, then the blog guides this news links to, then recent Google Ads guides: 3 cards. */
function keepReadingCards(slug: string, guideSlugs: string[]): KeepReadingCard[] {
  const cards: KeepReadingCard[] = newsSorted()
    .filter((x) => x.slug !== slug)
    .map((x) => ({ href: `/news/${x.slug}`, img: x.cover?.src ?? `/news/${x.slug}/opengraph-image?v=t3`, portrait: !!x.cover, label: `News · ${x.product}`, title: x.title }));
  const blog = [
    ...guideSlugs.map((g) => postBySlug(g)).filter((x): x is NonNullable<typeof x> => !!x),
    ...relatedPosts('', 'google-ads', 3),
  ];
  for (const b of blog) {
    if (cards.length >= 3) break;
    if (cards.some((c) => c.href === `/blog/${b.slug}`)) continue;
    cards.push({ href: `/blog/${b.slug}`, img: `/blog/${b.slug}/opengraph-image?v=t3`, label: CATEGORY_LABEL[b.category] ?? b.category, title: b.title });
  }
  return cards.slice(0, 3);
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const raw = newsBySlug(slug);
  if (!raw) notFound();
  // First mention of each glossary term links to its page, once per news (owner via Koka, 13.12.2026).
  const n = linkGlossaryTerms(raw);

  const url = `${BASE}/news/${n.slug}`;
  const words = newsWordCount(n);
  // newsSorted() is newest first: the entry after this one is older, the one before is newer.
  const order = newsSorted();
  const pos = order.findIndex((x) => x.slug === n.slug);
  const older = order[pos + 1];
  const newer = pos > 0 ? order[pos - 1] : undefined;
  const time = newsPublishedTime(n);
  const statusBadge = newsStatusBadge(n);
  const minutes = Math.max(1, Math.round(words / 230));
  const guideSlugs = n.take
    .flat()
    .filter((x): x is { label: string; href: string } => typeof x !== 'string' && x.href.startsWith('/blog/'))
    .map((x) => x.href.replace('/blog/', ''));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    headline: n.title,
    description: n.dek,
    image: `${url}/opengraph-image`,
    datePublished: newsPublished(n),
    dateModified: newsModified(n),
    author: {
      '@type': 'Person',
      '@id': AUTHOR.id,
      name: AUTHOR.name,
      url: AUTHOR.url,
      jobTitle: AUTHOR.jobTitle,
      sameAs: [AUTHOR.linkedin],
    },
    publisher: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'Kampaio', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` }, publishingPrinciples: `${BASE}/news/how-we-check` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isBasedOn: n.sources.map((s) => s.href),
    abstract: `${n.summary.changed} ${n.summary.who} ${n.summary.todo}`,
    articleSection: n.product,
    wordCount: words,
    inLanguage: 'en',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'News', item: `${BASE}/news` },
      { '@type': 'ListItem', position: 3, name: n.title, item: url },
    ],
  };

  // FAQPage for AI search (owner via Koka, 12.12.2026): the same questions as the visible FAQ.
  const faqSchema = n.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: n.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          {n.cover ? (
            // With a post cover the hero stays empty: it only keeps the shell spacing under the fixed
            // header and hosts the breadcrumbs, so the H1 stays on the first screen (Koka, 12.12.2026).
            <div className="article-hero" style={{ maxWidth: '800px', margin: '0 auto' }} />
          ) : (
            <ArticleHero slug={n.slug} src={`/news/${n.slug}/opengraph-image?v=t3`} />
          )}
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* At most two badges on one line, like news leaders (owner via Koka, 12.12.2026): topic, then
                action only when needed, then a status only for a test or a spotted feature. */}
            {/* Phone: slightly smaller chips so two fit on one line at 375px (Koka, 12.12.2026). */}
            <style>{'@media (max-width: 480px) { #news-badges > span { font-size: 11px !important; letter-spacing: .01em !important; padding: 4px 7px !important; } }'}</style>
            <div id="news-badges" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
              <span style={chip}>News · {n.product}</span>
              <ActionBadge n={n} />
              {statusBadge && <span style={{ ...chip, background: '#F1F5F9', color: '#334155' }}>{statusBadge}</span>}
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>{n.title}</h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: 500 }}>{n.dek}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, fontSize: '16px' }}>
                  VC
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  {/* Name as on LinkedIn, Follow button, role line (owner via Koka, 12.12.2026). */}
                  <span style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', color: '#64748b', fontSize: '16px', fontWeight: 600 }}>
                    <span>By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a></span>
                    <a id="follow-linkedin" href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '1px 10px', border: '1px solid #0A8294', borderRadius: '999px', color: '#0A8294', fontSize: '13px', fontWeight: 600, lineHeight: '20px', textDecoration: 'none' }}>
                      Follow on LinkedIn
                    </a>
                  </span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Google Ads specialist, founder of Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>
                    <time dateTime={newsPublished(n)}>{formatNewsDate(n.date)}{time && `, ${time} (Kyiv)`}</time>
                    {n.updated && n.updated.at.slice(0, 10) !== n.date && <> · Updated <time dateTime={n.updated.at}>{formatNewsDate(n.updated.at.slice(0, 10))}</time></>} · {minutes} min read
                    {n.spottedBy && (
                      <>
                        {' '}· Spotted by{' '}
                        <a href={n.spottedBy.href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                          {n.spottedBy.label}
                        </a>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* In short, like Axios (owner via Koka, 12.12.2026): the news in 10 seconds, right under the byline.
                An aside, so it stays out of the word count and the "On this page" rail. */}
            <aside id="in-short" style={{ borderLeft: '3px solid #0A8294', padding: '2px 0 2px 18px', margin: '28px 0 20px' }}>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', margin: '0 0 8px' }}>In short</p>
              {([['What changed', n.summary.changed], ['Who it affects', n.summary.who], ['What to do', n.summary.todo]] as const).map(([k, v]) => (
                <p key={k} style={{ fontSize: '17px', lineHeight: '1.6', color: '#1e293b', margin: '0 0 6px' }}>
                  <strong>{k}:</strong> {v}
                </p>
              ))}
            </aside>
            <ShareButtons url={url} />

            {n.cover && (
              // Our LinkedIn post image (owner via Koka, 12.12.2026), under In short and the share buttons
              // (Koka, 13.12.2026: In short on the first phone screen). Portrait 4:5, so
              // the height is capped; a click opens it full size.
              <a href={n.cover.src} target="_blank" rel="noopener" style={{ display: 'block', margin: '0 0 32px' }}>
                <img
                  src={n.cover.src}
                  alt={newsCoverAlt(n)}
                  width={COVER_W}
                  height={COVER_H}
                  style={{ display: 'block', width: 'auto', maxWidth: '100%', height: 'auto', maxHeight: '440px', margin: '0 auto', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
              </a>
            )}

            {/* Summary: no H2, so it is not numbered and not in the rail. */}
            <section id="summary">
              <p style={p}><NewsRich parts={n.lead} /></p>
            </section>

            <section id="what-changed">
              <h2 style={h2}>What changed?</h2>
              {n.changed.paragraphs.map((r, i) => (
                <p key={i} style={p}><NewsRich parts={r} /></p>
              ))}
              {n.changed.bullets && (
                <ul style={ul}>
                  {n.changed.bullets.map((r, i) => (
                    <li key={i} style={li}><NewsRich parts={r} /></li>
                  ))}
                </ul>
              )}
              {n.helpGap && (
                <p id="help-gap" style={p}><NewsRich parts={n.helpGap} /></p>
              )}
              <figure style={{ margin: '0 0 32px' }}>
                <img
                  src={n.screenshot.src}
                  alt={n.screenshot.alt}
                  width={n.screenshot.width}
                  height={n.screenshot.height}
                  loading="lazy"
                  style={{ display: 'block', width: '100%', height: 'auto', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
                <figcaption style={{ fontSize: '14px', color: '#64748b', marginTop: '8px' }}>{n.screenshot.caption}</figcaption>
              </figure>
            </section>

            <section id="who-it-affects">
              <h2 style={h2}>Who does it affect?</h2>
              <ul style={ul}>
                {n.who.map((r, i) => (
                  <li key={i} style={li}><NewsRich parts={r} /></li>
                ))}
              </ul>
            </section>

            <section id="what-to-do">
              <h2 style={h2}>What to do in your account</h2>
              <ol style={{ ...ul, paddingLeft: '28px' }}>
                {n.steps.map((s, i) => (
                  <li key={i} style={{ marginBottom: '16px' }}>
                    <strong>{s.title}.</strong> <NewsRich parts={s.body} />
                    {s.open && (
                      <>
                        {' '}
                        <a className="news-open-link" href={s.open.href} target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, fontWeight: 600, whiteSpace: 'nowrap' }}>
                          Open in {s.open.product} →
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section id="why-it-matters">
              <h2 style={h2}>Why it matters</h2>
              {n.take.map((r, i) => (
                <p key={i} style={p}><NewsRich parts={r} /></p>
              ))}
              <p style={p}><NewsRich parts={n.cta} /></p>
            </section>

            {/* Optional end blocks (Koka, 13.12.2026): asides, so they stay out of the numbered sections,
                the "On this page" rail and the word count. */}
            {n.watchNext?.length ? (
              <aside id="watch-next" style={{ margin: '8px 0 32px' }}>
                <p style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: '0 0 12px' }}>What to watch next</p>
                <ul style={{ ...ul, marginBottom: 0 }}>
                  {n.watchNext.map((r, i) => (
                    <li key={i} style={li}><NewsRich parts={r} /></li>
                  ))}
                </ul>
              </aside>
            ) : null}
            {n.api?.length ? (
              <aside id="api-notes" style={{ background: '#F8FAFC', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px 24px', margin: '8px 0 32px' }}>
                <p style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: '0 0 12px' }}>For API and script users</p>
                <ul style={{ ...ul, fontSize: '17px', marginBottom: 0 }}>
                  {n.api.map((r, i) => (
                    <li key={i} style={li}>
                      {r.map((x, j) =>
                        typeof x === 'string' ? (
                          <span key={j}>{x}</span>
                        ) : 'code' in x ? (
                          <code key={j} style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '0.92em', background: '#EEF2F6', borderRadius: '4px', padding: '1px 5px' }}>{x.code}</code>
                        ) : (
                          <a key={j} href={x.href} style={linkStyle} target="_blank" rel="noopener noreferrer">{x.label}</a>
                        ),
                      )}
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}

            {n.faq?.length ? (
              <section id="faq">
                <h2 style={h2}>FAQ</h2>
                {n.faq.map((f, i) => (
                  <div key={i} style={{ marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#1e293b', margin: '0 0 6px', lineHeight: '1.4' }}>{f.q}</h3>
                    <p style={{ ...p, marginBottom: 0 }}>{f.a}</p>
                  </div>
                ))}
              </section>
            ) : null}

            <section id="sources">
              {n.updated && n.updated.at.slice(0, 10) !== n.date && (
                <p id="updated-note" style={{ fontSize: '16px', color: '#334155', marginBottom: '16px' }}>
                  <strong>Updated {formatNewsDate(n.updated.at.slice(0, 10))}:</strong> {n.updated.note}
                </p>
              )}
              {n.credit && (
                <p id="credit" style={{ fontSize: '16px', color: '#334155', marginBottom: '16px' }}>
                  <NewsRich parts={n.credit} />
                </p>
              )}
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ fontSize: '15px', color: '#64748b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '24px', overflowWrap: 'anywhere' }}>
                {n.sources.map((s) => (
                  <li key={s.href}>
                    {s.label}: <a href={s.href} style={linkStyle} target="_blank" rel="noopener noreferrer">{s.href}</a>
                  </li>
                ))}
              </ol>
            </section>

            <p id="follow-line" style={{ fontSize: '16px', color: '#334155', margin: '0 0 16px' }}>
              <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" style={linkStyle}>Follow Vitali on LinkedIn</a> for Google Ads updates.
            </p>

            {/* Reader tips (owner via Koka, 12.12.2026): advertisers send what they see in their accounts. */}
            <aside id="send-screenshot" style={{ background: '#ECF5F6', borderRadius: '12px', padding: '20px 24px', margin: '8px 0 24px' }}>
              <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', margin: '0 0 6px' }}>Seen something new in your Google Ads account?</p>
              <p style={{ fontSize: '16px', color: '#334155', margin: 0, lineHeight: '1.6' }}>
                Send us a screenshot at{' '}
                <a href="mailto:vitalii@kampaio.com?subject=Kampaio%20News%20tip" style={linkStyle}>vitalii@kampaio.com</a>. We check it against Google&apos;s documentation before we write about it.
              </p>
            </aside>

            {/* Trust lines (Koka, step 8, 12.12.2026): corrections address and how we check. */}
            <p id="found-mistake" style={{ fontSize: '15px', color: '#64748b', margin: '0 0 6px' }}>
              Found a mistake? Email{' '}
              <a href="mailto:vitalii@kampaio.com?subject=Kampaio%20News%20correction" style={{ color: 'inherit', textDecoration: 'underline' }}>vitalii@kampaio.com</a> and we will correct it.
            </p>
            {n.effective && (
              <p id="tracker-link" style={{ fontSize: '15px', color: '#64748b', margin: '0 0 6px' }}>
                <a href="/news/tracker" style={{ color: 'inherit', textDecoration: 'underline' }}>See all upcoming Google deadlines</a>
              </p>
            )}
            <p id="how-we-check-link" style={{ fontSize: '15px', color: '#64748b', margin: '0 0 24px' }}>
              <a href="/news/how-we-check" style={{ color: 'inherit', textDecoration: 'underline' }}>How we check the news</a>
            </p>

            {/* Free checklist for tracking, Merchant Center or search terms news (chat «Подарки», 13.12.2026). */}
            <FreeGiftBlock slugs={giftSlugsForNews(n)} id="news-free-gift" />

            {/* Previous (older) / Next (newer) news by date (Koka, step 6, 12.12.2026). KeepReading pulls itself
                up with margin-top -40px, so the 56px bottom margin keeps its rule off the titles. */}
            {(older || newer) && (
              <nav id="news-prev-next" aria-label="More news" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px', borderTop: '1px solid #e5e7eb', padding: '24px 0 8px', margin: '8px 0 56px' }}>
                {older ? (
                  <a href={`/news/${older.slug}`} style={{ flex: '1 1 260px', minWidth: 0, textDecoration: 'none' }}>
                    <span style={{ display: 'block', fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>← Previous</span>
                    <span style={{ display: 'block', fontSize: '17px', fontWeight: 600, color: '#1e293b', lineHeight: 1.4 }}>{older.title}</span>
                  </a>
                ) : <span style={{ flex: '1 1 260px' }} />}
                {newer ? (
                  <a href={`/news/${newer.slug}`} style={{ flex: '1 1 260px', minWidth: 0, textDecoration: 'none', textAlign: 'right' }}>
                    <span style={{ display: 'block', fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Next →</span>
                    <span style={{ display: 'block', fontSize: '17px', fontWeight: 600, color: '#1e293b', lineHeight: 1.4 }}>{newer.title}</span>
                  </a>
                ) : <span style={{ flex: '1 1 260px' }} />}
              </nav>
            )}
          </div>
        </div>

        <KeepReading slug={n.slug} category="google-ads" cards={keepReadingCards(n.slug, guideSlugs)} back={{ href: '/news', label: 'All news' }} />
        <Footer compact={true} />
      </div>
    </>
  );
}

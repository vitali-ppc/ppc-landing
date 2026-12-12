import { newsSorted, newsPublished } from '../../../lib/news';

// RSS feed of Kampaio News (owner, 12.12.2026). Google reads feeds more often than the full
// sitemap, so a new news page is found sooner. Linked from every /news page via
// <link rel="alternate" type="application/rss+xml">. Built at deploy time from src/lib/news.ts.
export const dynamic = 'force-static';

const BASE = 'https://www.kampaio.com';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = newsSorted();
  const last = items[0] ? new Date(newsPublished(items[0])).toUTCString() : new Date().toUTCString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Kampaio News</title>
<link>${BASE}/news</link>
<atom:link href="${BASE}/news/feed.xml" rel="self" type="application/rss+xml" />
<description>Checked Google Ads, Merchant Center and GA4 news for advertisers, with the Google source and what to change in your account.</description>
<language>en</language>
<lastBuildDate>${last}</lastBuildDate>
${items
  .map(
    (n) => `<item>
<title>${esc(n.title)}</title>
<link>${BASE}/news/${n.slug}</link>
<guid isPermaLink="true">${BASE}/news/${n.slug}</guid>
<pubDate>${new Date(newsPublished(n)).toUTCString()}</pubDate>
<category>${esc(n.product)}</category>
<description>${esc(n.dek)}</description>
</item>`,
  )
  .join('\n')}
</channel>
</rss>
`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}

import { newsSorted, newsPublished } from '../../lib/news';

// Google News sitemap (owner via Koka, 13.12.2026), format per
// https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap :
// only news pages published in the last two days; an empty <urlset> when there are none is valid
// ("It won't cause any problems with Google Search if the file is empty"). Listed in public/robots.txt.
// The general /sitemap.xml stays as it is. Revalidated hourly, so the two-day window moves even
// without a deploy; a deploy rebuilds it at once.
export const revalidate = 3600;

const BASE = 'https://www.kampaio.com';
const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
  const now = Date.now();
  const recent = newsSorted().filter((n) => {
    const t = new Date(newsPublished(n)).getTime();
    return t <= now && now - t <= TWO_DAYS_MS;
  });
  const urls = recent
    .map(
      (n) => `  <url>
    <loc>${BASE}/news/${n.slug}</loc>
    <news:news>
      <news:publication>
        <news:name>Kampaio</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${newsPublished(n)}</news:publication_date>
      <news:title>${esc(n.title)}</news:title>
    </news:news>
  </url>`
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' },
  });
}

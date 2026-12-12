import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { articleOgImageFrom, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/article-og';
import { newsBySlug, newsItems, newsWordCount } from '../../../lib/news';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Kampaio News';

export function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }));
}

// With a LinkedIn post cover, the share card is that same picture (Koka, 12.12.2026: the LinkedIn
// preview showed the old template while the page shows the post image). The 1080 x 1350 post is
// scaled to the card width and its top is shown: the headline and the was/now boxes, which stay
// readable at preview size. Without a cover: the template card with a NEWS chip, as before.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = newsBySlug(slug);
  if (n?.cover) {
    const file = await readFile(path.join(process.cwd(), 'public', n.cover.src));
    const src = `data:image/png;base64,${file.toString('base64')}`;
    const h = Math.round((OG_SIZE.width / 1080) * 1350);
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', background: '#ffffff', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={OG_SIZE.width} height={h} style={{ width: OG_SIZE.width, height: h }} />
        </div>
      ),
      OG_SIZE
    );
  }
  return articleOgImageFrom({
    title: n?.title ?? 'Kampaio News',
    subtitle: n?.dek ?? '',
    category: 'google-ads',
    readTime: n ? `${Math.max(1, Math.round(newsWordCount(n) / 230))} min` : '',
    chip: n ? `News · ${n.product}` : 'News',
  });
}

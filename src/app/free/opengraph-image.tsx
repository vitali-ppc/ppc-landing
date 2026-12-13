import { articleOgImageFrom, OG_SIZE, OG_CONTENT_TYPE } from '../../lib/article-og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Free Google Ads checklists, scripts and prompts by Kampaio';

// Share card of the /free catalog, same template as the gift pages (chat «Подарки», 13.12.2026).
export default function Image() {
  return articleOgImageFrom({
    title: 'Free Google Ads checklists, scripts and prompts',
    subtitle: 'Open, no email needed. Every check links to the Google Ads Help page behind it.',
    category: 'google-ads',
    readTime: '3 checklists, 1 script, 1 prompt',
    chip: 'Free',
  });
}

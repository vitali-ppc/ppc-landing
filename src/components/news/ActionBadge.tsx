import { newsActionBadge, type NewsItem } from '../../lib/news';

// Chip look shared by the news page badge row and the /news list (Koka, 12.12.2026).
export const NEWS_CHIP: React.CSSProperties = {
  display: 'inline-block',
  background: '#ECF5F6',
  color: '#075E6A',
  padding: '4px 10px',
  borderRadius: '6px',
  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
  fontSize: '12px',
  letterSpacing: '.04em',
  textTransform: 'uppercase',
  fontWeight: 600,
  whiteSpace: 'nowrap',
};

/** Yellow "Action needed" / "Action needed by Dec 16" chip; nothing when the news needs no action. */
export default function ActionBadge({ n }: { n: NewsItem }) {
  const label = newsActionBadge(n);
  if (!label) return null;
  return (
    <span className="news-action-badge" style={{ ...NEWS_CHIP, background: '#FEF3C7', color: '#92400E' }}>
      {label}
    </span>
  );
}

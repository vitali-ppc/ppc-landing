import { giftCards } from '../../lib/free-list';

// "Free checklist" block at the end of blog articles and news (task, part 3): one card per gift,
// linking to /free/<slug>. No file reading here, so client article components can use it.
export default function FreeGiftBlock({ slugs, id = 'free-gift' }: { slugs: string[]; id?: string }) {
  const cards = giftCards(slugs);
  if (!cards.length) return null;
  const heading = cards.length === 1 ? `Free ${cards[0].kind.toLowerCase()}` : 'Free checklist and script';
  return (
    <aside id={id} aria-label={heading} style={{ maxWidth: '800px', margin: '40px auto 64px', padding: '0 24px' }}>
      <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#075E6A', margin: '0 0 12px' }}>{heading}</p>
      <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {cards.map((c) => (
          <a
            key={c.slug}
            href={`/free/${c.slug}`}
            className="free-gift-card"
            style={{ display: 'block', border: '1px solid #b9dde2', background: '#F3FAFB', borderRadius: '12px', padding: '18px 20px', textDecoration: 'none' }}
          >
            <span style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A8294', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '6px' }}>{c.kind} · open, no email</span>
            <span style={{ display: 'block', fontSize: '18px', fontWeight: 700, color: '#1e293b', lineHeight: 1.35, marginBottom: '6px' }}>{c.name}</span>
            <span style={{ display: 'block', fontSize: '15px', color: '#475569', lineHeight: 1.55, marginBottom: '10px' }}>{c.line}</span>
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#0A8294' }}>Open the {c.kind.toLowerCase()} →</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

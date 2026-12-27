'use client';

import { useMemo } from 'react'
import PartnerBadge from './PartnerBadge'

interface FooterProps {
  showTitle?: boolean
  compact?: boolean
}

// 09.12.2026 (owner: one style with the homepage): same look as the homepage footer:
// dot logo, muted links, light background. Props kept so existing callers still compile.
export default function Footer(_props: FooterProps) {
  const currentYear = useMemo(() => new Date().getFullYear(), [])
  const link = { color: '#5B6979', textDecoration: 'none' } as const

  return (
    <footer style={{
      background: '#F6F8FB',
      borderTop: '1px solid #E7ECF3',
      padding: '40px 24px',
      color: '#5B6979',
      fontSize: '13px',
    }}>
      <div style={{
        maxWidth: '1140px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', fontWeight: 700, fontSize: '15px', color: '#0D1320' }}>
          <span className="kp-dot" aria-hidden />
          kampaio · Google Ads dashboard
        </div>
        <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          <a href="https://dashboard.kampaio.com/" className="kp-foot-link" style={link}>Dashboard</a>
          <a href="/blog" className="kp-foot-link" style={link}>Blog</a>
          <a href="/news" className="kp-foot-link" style={link}>News</a>
          <a href="/glossary" className="kp-foot-link" style={link}>Glossary</a>
          <a href="/free" className="kp-foot-link" style={link}>Free checklists</a>
          <a href="/privacy-policy" className="kp-foot-link" style={link}>Privacy</a>
          <a href="/terms-of-service" className="kp-foot-link" style={link}>Terms</a>
        </nav>
        <div style={{ width: '100%' }}>
          <PartnerBadge />
        </div>
        <div style={{ width: '100%', fontSize: '12px', color: '#5B6979' }}>
          © Kampaio, {currentYear} · vitalii@kampaio.com
        </div>
      </div>
    </footer>
  )
}

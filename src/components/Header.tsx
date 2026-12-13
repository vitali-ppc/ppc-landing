'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import MobileMenu from './MobileMenu'

interface HeaderProps {
  variant?: 'home' | 'full'
}

export default function Header({ variant = 'full' }: HeaderProps) {
  const pathname = usePathname()
  const [isIndustriesDropdownOpen, setIsIndustriesDropdownOpen] = useState(false)
  
  const isActivePage = (path: string) => {
    if (path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(path)
  }


  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('.industries-dropdown')) {
        setIsIndustriesDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  if (variant === 'home') {
    return (
      <header className="next-header home-header">
        <div className="header__content">
                      <Link href="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              color: 'inherit'
            }}>
              <span className="kp-dot" aria-hidden />
              <span className="kp-logo-text">kampaio</span>
            </Link>
          <div className="header__right">
            <a href="https://dashboard.kampaio.com/" className="header-btn header-btn-login">Sign in</a>
            <a href="https://dashboard.kampaio.com/" className="header-btn header-btn-demo">Start free</a>
          </div>
        </div>
      </header>
    )
  }

  return (
    <>
      <header className="next-header">
        <div className="header__content">
          <div className="header__left">
            <Link href="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              color: 'inherit',
              marginRight: '40px'
            }}>
              <span className="kp-dot" aria-hidden />
              <span className="kp-logo-text">kampaio</span>
            </Link>
            <nav className="header__nav">
              <div className="industries-dropdown">
                <div className="industries-dropdown-toggle">
                  <a href="/ads" className="industries-link">Industries</a>
                  <button 
                    className="industries-dropdown-button"
                    aria-label="Open the industries menu"
                    aria-expanded={isIndustriesDropdownOpen}
                    onClick={() => setIsIndustriesDropdownOpen(!isIndustriesDropdownOpen)}
                    onMouseEnter={() => setIsIndustriesDropdownOpen(true)}
                  >
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      style={{
                        transition: 'transform 0.2s ease',
                        transform: isIndustriesDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}
                    >
                      <polyline points="6,9 12,15 18,9"></polyline>
                    </svg>
                  </button>
                </div>
                <div 
                  className={`industries-dropdown-menu ${isIndustriesDropdownOpen ? 'show' : ''}`}
                  onMouseLeave={() => setIsIndustriesDropdownOpen(false)}
                >
                  <a href="/ads/dentist">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                    Dentist
                  </a>
                  <a href="/ads/real-estate">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9,22 9,12 15,12 15,22"/>
                    </svg>
                    Real Estate
                  </a>
                  <a href="/ads/saas">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                      <line x1="8" y1="21" x2="16" y2="21"/>
                      <line x1="12" y1="17" x2="12" y2="21"/>
                    </svg>
                    SaaS
                  </a>
                  <a href="/ads/lawyer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14,2 14,8 20,8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10,9 9,9 8,9"/>
                    </svg>
                    Lawyer
                  </a>
                </div>
              </div>
              <a href="/blog">Blog</a>
              <a href="/news">News</a>
              <a href="/free">Free</a>
              <a href="/pricing">Pricing</a>
            </nav>
          </div>
          <div className="header__right">
            <a href="https://dashboard.kampaio.com/" className="header-btn header-btn-login">Sign in</a>
            <a href="https://dashboard.kampaio.com/" className="header-btn header-btn-demo">Start free</a>
          </div>
          <MobileMenu industries links={[{ href: '/blog', label: 'Blog' }, { href: '/news', label: 'News' }, { href: '/free', label: 'Free' }, { href: '/pricing', label: 'Pricing' }]} />
        </div>

      </header>
      
    </>
  )
} 
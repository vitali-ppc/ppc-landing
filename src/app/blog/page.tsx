'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { blogPosts } from '../../lib/posts';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'ai', name: 'AI & Automation' },
    { id: 'ai-search', name: 'AI Search & Citations' },
    { id: 'google-ads', name: 'Google Ads' },
    { id: 'strategy', name: 'Strategy' },
    { id: 'ppc', name: 'PPC Optimization' },
    { id: 'b2b', name: 'B2B Marketing' }
  ];

  const filteredPosts = blogPosts
    .filter(post => {
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Sort by date descending (newest first) — matches visual page order
  // and signals freshness priority to Google.
  const sortedBlogPosts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const blogIndexJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://www.kampaio.com/blog#collection",
    name: "Kampaio Blog",
    description:
      "AI-powered Google Ads insights, PPC strategy, autonomous campaign management. Practical guides for SMB advertisers and agencies.",
    url: "https://www.kampaio.com/blog",
    // Publisher references main Kampaio Organization entity via @id,
    // inheriting knowsAbout (15 PPC expertise topics) signal.
    publisher: {
      "@id": "https://www.kampaio.com/#organization",
    },
    isPartOf: {
      "@id": "https://www.kampaio.com/#website",
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: sortedBlogPosts.length,
      itemListElement: sortedBlogPosts.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `https://www.kampaio.com/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F6F8FB'
    }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexJsonLd) }}
      />
      <Header />
      
      {/* Hero Section */}
      <div style={{
        background: 'transparent',
        padding: '128px 0 40px',
        textAlign: 'left',
        borderBottom: '1px solid #E7ECF3'
      }}>
        <div style={{
          maxWidth: '1140px',
          margin: '0 auto',
          padding: '0 24px'
        }}>
          <div style={{
            fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
            fontSize: '13px',
            letterSpacing: '.08em',
            textTransform: 'uppercase',
            color: '#0A7C8C',
            marginBottom: '16px'
          }}>Kampaio blog</div>
          <h1 style={{
            fontSize: 'clamp(34px, 4.4vw, 52px)',
            fontWeight: '800',
            color: '#0D1320',
            marginBottom: '16px',
            lineHeight: '1.08',
            letterSpacing: '-0.03em',
            maxWidth: '820px'
          }}>
            Expert Insights from PPC Professionals
          </h1>
          <p style={{
            fontSize: '18px',
            color: '#5B6979',
            maxWidth: '620px',
            margin: '0 0 32px',
            lineHeight: '1.6'
          }}>
            Stay ahead with proven strategies, AI-powered insights, and industry best practices
          </p>
          
          {/* Search Bar */}
          <div style={{
            maxWidth: '460px',
            margin: '0 0 24px',
            position: 'relative'
          }}>
            <input
              type="text"
              className="kp-search"
              aria-label="Search articles"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '13px 16px',
                borderRadius: '10px',
                border: '1px solid #DCE3ED',
                background: '#FFFFFF',
                fontSize: '15px',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#0A7C8C';
                e.target.style.boxShadow = '0 0 0 3px rgba(10, 124, 140, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#DCE3ED';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Category Filters */}
          <div style={{
            display: 'flex',
            gap: '8px',
            justifyContent: 'flex-start',
            flexWrap: 'wrap'
          }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '999px',
                  border: selectedCategory === category.id ? '1px solid #0A7C8C' : '1px solid #DCE3ED',
                  background: selectedCategory === category.id ? '#0A7C8C' : '#FFFFFF',
                  color: selectedCategory === category.id ? '#FFFFFF' : '#37445A',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'border-color .15s, color .15s'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== category.id) {
                    e.currentTarget.style.borderColor = '#0A7C8C';
                    e.currentTarget.style.color = '#0A7C8C';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== category.id) {
                    e.currentTarget.style.borderColor = '#DCE3ED';
                    e.currentTarget.style.color = '#37445A';
                  }
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div
        className="blog-grid"
        style={{
          maxWidth: '1140px',
          margin: '0 auto',
          padding: '40px 24px 80px'
        }}
      >
        <h2 style={{
          fontSize: '20px',
          fontWeight: '700',
          color: '#0D1320',
          marginBottom: '24px',
          textAlign: 'left',
          letterSpacing: '-0.01em'
        }}>
          Latest Articles
        </h2>
        {filteredPosts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 0',
            color: '#5B6979'
          }}>
            <p style={{ fontSize: '18px', marginBottom: '16px' }}>No articles found</p>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div
            className="blog-grid kp-blog-cards"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
              justifyItems: 'stretch'
            }}
          >
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                style={{
                  width: '100%',
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid #E7ECF3',
                  boxShadow: '0 1px 2px rgba(13, 19, 32, 0.04)',
                  transition: 'transform .15s, border-color .15s, box-shadow .15s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = '#9FCFD6';
                  e.currentTarget.style.boxShadow = '0 12px 28px -16px rgba(13, 19, 32, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#E7ECF3';
                  e.currentTarget.style.boxShadow = '0 1px 2px rgba(13, 19, 32, 0.04)';
                }}
                onClick={() => {
                  if (post.slug) {
                    window.location.href = `/blog/${post.slug}`;
                  }
                }}
              >
                <img
                  src={`/blog/${post.slug}/opengraph-image?v=teal`}
                  width={1200}
                  height={630}
                  alt=""
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    aspectRatio: '1200 / 630',
                    background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)',
                  }}
                />
                <div style={{ padding: '24px' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px'
                  }}>
                    <span style={{
                      background: '#ECF5F6',
                      color: '#075E6A',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
                      fontSize: '11px',
                      fontWeight: '600',
                      letterSpacing: '.04em',
                      textTransform: 'uppercase'
                    }}>
                      {categories.find(c => c.id === post.category)?.name}
                    </span>
                    <span style={{
                      color: '#5B6979',
                      fontSize: '12px'
                    }}>
                      {post.readTime}
                    </span>
                  </div>
                  <h3 style={{
                    fontSize: '19px',
                    fontWeight: '700',
                    color: '#0D1320',
                    marginBottom: '10px',
                    lineHeight: '1.35',
                    letterSpacing: '-0.01em'
                  }}>
                    {post.title}
                  </h3>
                  <p style={{
                    fontSize: '14px',
                    color: '#5B6979',
                    lineHeight: '1.6',
                    marginBottom: '16px'
                  }}>
                    {post.excerpt}
                  </p>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    color: '#5B6979'
                  }}>
                    <span>{post.author}</span>
                    <span>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Footer compact={true} />
    </div>
  );
} 
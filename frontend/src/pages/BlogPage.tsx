import React, { useState, useEffect, useMemo } from 'react';
import { DEFAULT_BLOGS } from '../data/defaultBlogs.js';
import { KindlyRateBrand, StarIcon } from '../components/Logos.js';
import { ArrowLeft, ArrowRight, Check, Copy, Search, X, Clock, BookOpen, ListFilter } from 'lucide-react';

interface Props {
  initialSlug?: string;
  onNavigateHome: () => void;
  onStartOnboarding: () => void;
  onNavigateLogin: () => void;
}

export const BlogPage: React.FC<Props> = ({
  initialSlug = '',
  onNavigateHome,
  onStartOnboarding,
  onNavigateLogin,
}) => {
  const [currentSlug, setCurrentSlug] = useState<string>(initialSlug);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  // Reading progress indicator for single article retention
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setReadProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentSlug]);

  // Sync state with browser navigation (Back / Forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/blog(?:\/([^/]+))?/);
      if (match) {
        setCurrentSlug(match[1] || '');
      } else {
        onNavigateHome();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [onNavigateHome]);

  // Find active blog if slug is set
  const currentBlog = useMemo(() => {
    if (!currentSlug) return null;
    return DEFAULT_BLOGS.find((b) => b.slug === currentSlug) || null;
  }, [currentSlug]);

  // Dynamic SEO & Title Tag Management
  useEffect(() => {
    let scriptTag: HTMLScriptElement | null = null;

    if (currentBlog) {
      document.title = `${currentBlog.title} — KindlyRate`;
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', currentBlog.excerpt);

      let canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', `https://kindlyrate.com/blog/${currentBlog.slug}`);

      // Inject Schema.org BlogPosting Structured Data
      scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      scriptTag.id = 'schema-blog-posting';
      scriptTag.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': currentBlog.title,
        'description': currentBlog.excerpt,
        'author': {
          '@type': 'Organization',
          'name': currentBlog.author || 'KindlyRate Research Lab',
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'KindlyRate',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://kindlyrate.com/favicon.svg',
          },
        },
        'datePublished': currentBlog.publishedAt || currentBlog.createdAt,
        'dateModified': currentBlog.updatedAt,
        'mainEntityOfPage': `https://kindlyrate.com/blog/${currentBlog.slug}`,
      });
      document.head.appendChild(scriptTag);
    } else {
      document.title = 'Business Growth & Google Maps Local SEO Blog — KindlyRate';
      
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'Actionable playbooks to optimize customer reviews, shield your rating, dominate Google Maps Local 3-Pack, and scale your business.'
        );
      }

      let canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', 'https://kindlyrate.com/blog');
    }

    return () => {
      if (scriptTag && document.head.contains(scriptTag)) {
        document.head.removeChild(scriptTag);
      }
    };
  }, [currentBlog]);

  const handleSelectBlog = (slug: string) => {
    window.history.pushState({}, '', `/blog/${slug}`);
    setCurrentSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHub = () => {
    window.history.pushState({}, '', '/blog');
    setCurrentSlug('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Filtered list for Hub view
  const categories = useMemo(() => {
    const set = new Set<string>();
    DEFAULT_BLOGS.forEach((b) => set.add(b.category));
    return ['ALL', ...Array.from(set)];
  }, []);

  const filteredBlogs = useMemo(() => {
    return DEFAULT_BLOGS.filter((b) => {
      const matchCat = selectedCategory === 'ALL' || b.category === selectedCategory;
      const matchSearch =
        !searchQuery ||
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Related Blogs for Single Post view
  const relatedBlogs = useMemo(() => {
    if (!currentBlog) return [];
    return DEFAULT_BLOGS.filter((b) => b.id !== currentBlog.id).slice(0, 3);
  }, [currentBlog]);

  // Render Markdown Body with Semantic HTML
  const renderMarkdown = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let inTable = false;
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];
    let inCode = false;
    let codeContent: string[] = [];

    const flushTable = (key: number) => {
      if (tableHeaders.length > 0 || tableRows.length > 0) {
        elements.push(
          <div key={`table-wrapper-${key}`} style={{ overflowX: 'auto', margin: '24px 0' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13.5px',
                lineHeight: 1.5,
                background: '#ffffff',
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
            >
              {tableHeaders.length > 0 && (
                <thead>
                  <tr style={{ background: 'var(--surface-container-high)', borderBottom: '2px solid var(--border)' }}>
                    {tableHeaders.map((h, i) => (
                      <th
                        key={i}
                        style={{
                          padding: '12px 16px',
                          textAlign: 'left',
                          fontWeight: 700,
                          color: '#0f172a',
                        }}
                      >
                        {formatInline(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {tableRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    style={{
                      borderBottom: '1px solid var(--border-light)',
                      background: rIdx % 2 === 0 ? '#ffffff' : 'rgba(255,248,245,0.4)',
                    }}
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: '10px 16px', color: '#334155' }}>
                        {formatInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      inTable = false;
      tableHeaders = [];
      tableRows = [];
    };

    const flushCode = (key: number) => {
      if (codeContent.length > 0) {
        elements.push(
          <pre
            key={`code-${key}`}
            style={{
              background: '#0f172a',
              color: '#f8fafc',
              padding: '18px',
              borderRadius: '8px',
              fontSize: '12.5px',
              lineHeight: 1.6,
              overflowX: 'auto',
              margin: '20px 0',
              fontFamily: 'monospace',
            }}
          >
            <code>{codeContent.join('\n')}</code>
          </pre>
        );
      }
      inCode = false;
      codeContent = [];
    };

    const formatInline = (text: string): React.ReactNode => {
      // Parse markdown links [label](url), bold **text**, italic *text*, inline code `code`
      const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
      const parts = text.split(tokenRegex);
      return parts.map((part, idx) => {
        if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
          const closeBracket = part.indexOf('](');
          const label = part.slice(1, closeBracket);
          const href = part.slice(closeBracket + 2, -1);
          return (
            <a
              key={idx}
              href={href}
              style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              {label}
            </a>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx} style={{ color: '#0f172a', fontWeight: 700 }}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={idx}>{part.slice(1, -1)}</em>;
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              style={{
                background: 'var(--surface-container)',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '0.9em',
                color: '#0f172a',
                border: '1px solid var(--border)',
              }}
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      });
    };

    lines.forEach((rawLine, index) => {
      const line = rawLine.trim();

      // Code blocks
      if (line.startsWith('```')) {
        if (inCode) {
          flushCode(index);
        } else {
          if (inTable) flushTable(index);
          inCode = true;
        }
        return;
      }

      if (inCode) {
        codeContent.push(rawLine);
        return;
      }

      // Markdown Tables
      if (line.startsWith('|') && line.endsWith('|')) {
        const cells = line
          .slice(1, -1)
          .split('|')
          .map((c) => c.trim());

        // Skip separator row |---|---|
        if (cells.every((c) => /^[-:]+$/.test(c))) {
          return;
        }

        if (!inTable) {
          inTable = true;
          tableHeaders = cells;
        } else {
          tableRows.push(cells);
        }
        return;
      } else if (inTable) {
        flushTable(index);
      }

      // Skip top-level markdown # title if it duplicates the article <h1>
      if (line.startsWith('# ')) {
        return;
      }

      // Blockquote
      if (line.startsWith('> ')) {
        elements.push(
          <blockquote
            key={index}
            style={{
              margin: '18px 0',
              padding: '14px 18px',
              background: 'var(--primary-light)',
              borderLeft: '3px solid var(--primary)',
              borderRadius: '0 8px 8px 0',
              color: '#1e293b',
              fontSize: '15px',
              lineHeight: 1.7,
            }}
          >
            {formatInline(line.slice(2))}
          </blockquote>
        );
        return;
      }

      if (line.startsWith('## ')) {
        const headingText = line.slice(3);
        const anchorId = `sec-${headingText.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        elements.push(
          <h2
            id={anchorId}
            key={index}
            className="serif"
            style={{
              fontSize: 'clamp(20px, 3vw, 24px)',
              fontWeight: 700,
              color: '#0f172a',
              margin: '32px 0 12px',
              lineHeight: 1.3,
              borderBottom: '1px solid var(--border-light)',
              paddingBottom: '8px',
              scrollMarginTop: '84px',
            }}
          >
            {formatInline(headingText)}
          </h2>
        );
        return;
      }

      if (line.startsWith('### ')) {
        elements.push(
          <h3
            key={index}
            style={{
              fontSize: '17.5px',
              fontWeight: 700,
              color: '#0f172a',
              margin: '22px 0 8px',
              lineHeight: 1.4,
            }}
          >
            {formatInline(line.slice(4))}
          </h3>
        );
        return;
      }

      // Divider
      if (line === '---' || line === '***') {
        elements.push(
          <hr
            key={index}
            style={{
              border: 'none',
              borderTop: '1px solid var(--border)',
              margin: '32px 0',
            }}
          />
        );
        return;
      }

      // Bullet List
      if (line.startsWith('* ') || line.startsWith('- ')) {
        elements.push(
          <li
            key={index}
            style={{
              margin: '6px 0',
              paddingLeft: '6px',
              color: '#334155',
              fontSize: '15px',
              lineHeight: 1.7,
            }}
          >
            {formatInline(line.slice(2))}
          </li>
        );
        return;
      }

      // Numbered List
      const numMatch = line.match(/^(\d+)\.\s+(.*)/);
      if (numMatch) {
        elements.push(
          <div
            key={index}
            style={{
              display: 'flex',
              gap: '10px',
              margin: '8px 0',
              color: '#334155',
              fontSize: '15px',
              lineHeight: 1.7,
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--primary)', minWidth: '22px' }}>
              {numMatch[1]}.
            </span>
            <span>{formatInline(numMatch[2])}</span>
          </div>
        );
        return;
      }

      // Empty Line
      if (!line) {
        return;
      }

      // Regular Paragraph
      elements.push(
        <p
          key={index}
          style={{
            fontSize: '15.5px',
            lineHeight: 1.8,
            color: '#334155',
            margin: '14px 0',
          }}
        >
          {formatInline(line)}
        </p>
      );
    });

    if (inTable) flushTable(lines.length);
    if (inCode) flushCode(lines.length);

    return elements;
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--text)' }}>
      {/* Reading Progress Bar for Article View */}
      {currentBlog && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: `${readProgress}%`,
            height: '3px',
            background: 'var(--primary)',
            zIndex: 120,
            transition: 'width 0.1s linear',
          }}
        />
      )}

      {/* ================================================================ */}
      {/* TOP GLOBAL NAVBAR                                                */}
      {/* ================================================================ */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--border)',
          padding: '12px 18px',
        }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/');
              onNavigateHome();
            }}
            style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
          >
            <KindlyRateBrand iconSize={32} fontSize={20} />
          </a>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              className="btn btn-secondary hide-on-phone"
              onClick={() => {
                window.history.pushState({}, '', '/');
                onNavigateHome();
              }}
              style={{ fontSize: '13px', padding: '7px 14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={14} /> Home
            </button>
            <button
              className="btn btn-secondary"
              onClick={onNavigateLogin}
              style={{ fontSize: '13px', padding: '7px 14px' }}
            >
              Sign In
            </button>
            <button
              className="btn btn-primary"
              onClick={onStartOnboarding}
              style={{ fontSize: '13px', padding: '7px 14px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            >
              <span>Get Started</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* VIEW A: SINGLE BLOG POST READER (FULL PAGE)                       */}
      {/* ================================================================ */}
      {currentBlog ? (
        <article style={{ maxWidth: '820px', margin: '0 auto', padding: '28px 16px 72px' }}>
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '13px',
              color: 'var(--text-muted)',
              marginBottom: '20px',
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', '/');
                onNavigateHome();
              }}
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              Home
            </a>
            <span>/</span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                handleBackToHub();
              }}
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              Guides
            </a>
            <span>/</span>
            <span style={{ color: 'var(--text)', fontWeight: 600 }}>{currentBlog.category}</span>
          </nav>

          {/* Article Header */}
          <header style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span className="badge badge-primary">{currentBlog.category}</span>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={13} /> {currentBlog.readTime}
              </span>
            </div>

            <h1
              className="serif"
              style={{
                fontSize: 'clamp(26px, 4.5vw, 38px)',
                fontWeight: 700,
                color: '#0f172a',
                lineHeight: 1.22,
                margin: '8px 0 14px',
                letterSpacing: '-0.02em',
              }}
            >
              {currentBlog.title}
            </h1>

            <p style={{ fontSize: 'clamp(15px, 2.5vw, 17px)', lineHeight: 1.65, color: '#475569', margin: '0 0 20px' }}>
              {currentBlog.excerpt}
            </p>

            {/* Author & Share Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '14px',
                padding: '14px 0',
                borderTop: '1px solid var(--border)',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '13px',
                  }}
                >
                  KR
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px', color: '#0f172a' }}>
                    {currentBlog.author}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Updated {new Date(currentBlog.updatedAt || currentBlog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </div>

              {/* Social Share Buttons */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={handleShareCopy}
                  style={{ fontSize: '12px', padding: '6px 12px', display: 'inline-flex', alignItems: 'center', gap: '5px', minHeight: '34px' }}
                >
                  {copiedLink ? <Check size={13} color="#15803d" /> : <Copy size={13} />}
                  <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(currentBlog.title + ' ' + window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '12px', padding: '6px 12px', textDecoration: 'none', minHeight: '34px' }}
                >
                  WhatsApp
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(currentBlog.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '12px', padding: '6px 12px', textDecoration: 'none', minHeight: '34px' }}
                >
                  Share on X
                </a>
              </div>
            </div>
          </header>

          {/* Auto Table of Contents */}
          {(() => {
            const tocHeadings = currentBlog.content
              .split('\n')
              .filter((l) => l.trim().startsWith('## '))
              .map((l) => l.trim().slice(3));
            if (tocHeadings.length < 2) return null;
            return (
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  marginBottom: '24px',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-subtle)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <BookOpen size={13} color="var(--primary)" /> In this guide
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {tocHeadings.map((h, i) => (
                    <a
                      key={i}
                      href={`#sec-${h.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      style={{ fontSize: '13.5px', color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500 }}
                    >
                      {i + 1}. {h.replace(/\*\*/g, '')}
                    </a>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Formatted Markdown Content */}
          <div
            className="blog-article-body"
            style={{
              background: '#ffffff',
              padding: 'clamp(18px, 4vw, 36px)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {renderMarkdown(currentBlog.content)}

            {/* Tags */}
            <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {currentBlog.tags.map((tag, tIdx) => (
                <span key={tIdx} className="stat-pill stat-pill-neutral" style={{ fontSize: '12px' }}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Inline Action Callout Banner */}
          <div
            style={{
              marginTop: '40px',
              background: '#18181b',
              color: '#ffffff',
              padding: 'clamp(22px, 4vw, 34px)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid #27272a',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} size={16} color="#f59e0b" />
                ))}
              </div>
              <span style={{ fontSize: '12.5px', color: '#fed7aa', fontWeight: 600 }}>
                Trusted by 876+ Local Businesses
              </span>
            </div>

            <h3 className="serif" style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, margin: 0, color: '#ffffff' }}>
              Turn counter traffic into verified 5-star Google reviews
            </h3>

            <p style={{ fontSize: '14.5px', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>
              Place KindlyRate smart NFC &amp; QR stands at your billing counter, guide real customers to write keyword-rich feedback, and protect your score with private feedback routing. Packs start at ₹79.
            </p>

            <div style={{ display: 'flex', gap: '12px', marginTop: '6px', flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary"
                onClick={onStartOnboarding}
                style={{
                  padding: '11px 22px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>Start ₹79 Trial</span>
                <ArrowRight size={15} />
              </button>
              <a
                href="/google-business-profile-checklist"
                className="btn btn-secondary"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#ffffff',
                  borderColor: 'rgba(255,255,255,0.2)',
                  padding: '11px 18px',
                  textDecoration: 'none',
                }}
              >
                Free 20-Point GBP Checklist
              </a>
            </div>
          </div>

          {/* Related Articles Section */}
          <section style={{ marginTop: '56px' }}>
            <h3 className="serif" style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px' }}>
              Related Guides &amp; Research Playbooks
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '18px' }}>
              {relatedBlogs.map((b) => (
                <div
                  key={b.id}
                  onClick={() => handleSelectBlog(b.slug)}
                  className="card"
                  style={{
                    padding: '20px',
                    cursor: 'pointer',
                    border: '1.5px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderRadius: '12px',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-light)')}
                >
                  <div>
                    <span className="badge badge-primary" style={{ fontSize: '10.5px' }}>
                      {b.category}
                    </span>
                    <h4
                      className="serif"
                      style={{ fontSize: '16px', fontWeight: 600, margin: '8px 0 6px', color: '#0f172a' }}
                    >
                      {b.title}
                    </h4>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                      {b.excerpt.slice(0, 110)}...
                    </p>
                  </div>
                  <div style={{ marginTop: '14px', color: 'var(--primary)', fontWeight: 600, fontSize: '12.5px' }}>
                    Read Guide →
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>
      ) : (
        /* ================================================================ */
        /* VIEW B: DEDICATED BLOG HUB LISTING (/blog)                       */
        /* ================================================================ */
        <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '36px 16px 72px' }}>
          {/* Hero Header */}
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 32px' }}>
            <span className="badge badge-primary">KindlyRate Guides &amp; Playbooks</span>
            <h1
              className="serif"
              style={{
                fontSize: 'clamp(28px, 5vw, 40px)',
                fontWeight: 700,
                color: '#0f172a',
                margin: '12px 0 14px',
                lineHeight: 1.2,
              }}
            >
              Google Maps SEO &amp; Review Growth Guides
            </h1>
            <p style={{ fontSize: '15.5px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
              Practical guides for shop owners, clinics, restaurants, and salons on collecting customer reviews, ranking higher on Google Maps, and handling unfair feedback.
            </p>
            <div style={{ marginTop: '18px', display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href="/google-business-profile-checklist"
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  padding: '8px 14px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1px solid var(--border)',
                  color: 'var(--primary)',
                  textDecoration: 'none',
                }}
              >
                Free 20-Point GBP Checklist Tool
              </a>
              <a
                href="/google-review-link-generator"
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  padding: '8px 14px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1px solid var(--border)',
                  color: '#0f172a',
                  textDecoration: 'none',
                }}
              >
                Free Review Link &amp; QR Generator
              </a>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              marginBottom: '32px',
            }}
          >
            {/* Search Bar */}
            <div style={{ position: 'relative', maxWidth: '500px', margin: '0 auto', width: '100%' }}>
              <Search size={16} color="#64748b" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                type="text"
                placeholder="Search guides (e.g., GBP checklist, review gating, NFC, salon)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 40px 12px 42px',
                  fontSize: '15px',
                  borderRadius: 'var(--radius-full)',
                  border: '1.5px solid var(--border)',
                  outline: 'none',
                  background: '#ffffff',
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 'auto',
                  }}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`stat-pill ${selectedCategory === cat ? 'stat-pill-primary' : 'stat-pill-neutral'}`}
                  style={{
                    cursor: 'pointer',
                    fontSize: '12px',
                    padding: '6px 14px',
                    border: selectedCategory === cat ? 'none' : '1px solid var(--border-light)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredBlogs.map((b) => (
              <div
                key={b.id}
                onClick={() => handleSelectBlog(b.slug)}
                className="card"
                style={{
                  padding: '28px',
                  cursor: 'pointer',
                  border: '1.5px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '14px',
                  transition: 'all 0.2s ease',
                  background: '#ffffff',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px',
                    }}
                  >
                    <span className="badge badge-primary">{b.category}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{b.readTime}</span>
                  </div>

                  <h2
                    className="serif"
                    style={{
                      fontSize: '20px',
                      fontWeight: 700,
                      color: '#0f172a',
                      lineHeight: 1.35,
                      margin: '10px 0 12px',
                    }}
                  >
                    {b.title}
                  </h2>

                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {b.excerpt}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: '20px',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    By {b.author}
                  </span>
                  <span
                    style={{
                      color: 'var(--primary)',
                      fontWeight: 700,
                      fontSize: '13.5px',
                    }}
                  >
                    Read Guide →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ================================================================ */}
      {/* GLOBAL FOOTER                                                    */}
      {/* ================================================================ */}
      <footer
        style={{
          borderTop: '1px solid var(--border-light)',
          background: 'rgba(255, 248, 245, 0.6)',
          padding: '36px 20px',
          textAlign: 'center',
          fontSize: '13px',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            © 2026 KindlyRate Platform. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span
              onClick={() => {
                window.history.pushState({}, '', '/');
                onNavigateHome();
              }}
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              Home
            </span>
            <span
              onClick={handleBackToHub}
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              All Blogs
            </span>
            <span
              onClick={() => {
                window.history.pushState({}, '', '/terms');
                onNavigateHome();
              }}
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              Terms
            </span>
            <span
              onClick={() => {
                window.history.pushState({}, '', '/privacy');
                onNavigateHome();
              }}
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              Privacy
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};


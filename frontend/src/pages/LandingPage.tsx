import React, { useState, useEffect } from 'react';
import {
  KindlyRateBrand,
  GoogleLogo,
  StarIcon,
} from '../components/Logos.js';
import { LegalModals, LegalModalType } from '../components/LegalModals.js';
import type { SolutionSlug } from './SolutionPage.js';
import type { SeoToolMode } from './SeoToolsPage.js';
import {
  ShieldCheck,
  Lock,
  CreditCard,
  Check,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Store,
  Utensils,
  Scissors,
  Stethoscope,
  ShoppingBag,
  Globe,
  QrCode,
  MessageSquare,
  ClipboardList,
  BookOpen,
  ExternalLink,
  Smartphone,
} from 'lucide-react';
import { GoogleAuthButton } from '../components/GoogleAuthButton.js';

interface Props {
  onStartOnboarding: () => void;
  onNavigateLogin: () => void;
  onNavigateBlog?: (slug?: string) => void;
  onNavigateCareers?: () => void;
  onNavigateSolution?: (slug: SolutionSlug) => void;
  onNavigateSeoTool?: (mode: SeoToolMode) => void;
  initialSection?: string;
}

type IndustryKey = 'restaurants' | 'clinics' | 'salons' | 'retail';

const INDUSTRY_TABS: Record<
  IndustryKey,
  {
    label: string;
    slug: SolutionSlug;
    headline: string;
    summary: string;
    placement: string;
    tags: string[];
    sampleReview: string;
    statLabel: string;
    statValue: string;
  }
> = {
  restaurants: {
    label: 'Restaurants & Cafes',
    slug: '/google-reviews-for-restaurants',
    headline: 'Turn post-meal satisfaction into daily Maps growth',
    summary:
      'Place compact QR table tents or check-folder inserts right when diners finish dessert. Steady dine-in reviews also offset occasional third-party delivery delays.',
    placement: 'Bill folders, condiment caddies & billing counters',
    tags: ['Wood-Fired Pizza', 'Friendly Server', 'Cozy Ambiance', 'Quick Service'],
    sampleReview:
      '"Stopped by for weekend dinner and loved the wood-fired sourdough pizza and outdoor seating. Service was attentive without being intrusive."',
    statLabel: '320+ hospitality outlets active',
    statValue: '34% table scan rate',
  },
  clinics: {
    label: 'Clinics & Dental',
    slug: '/google-reviews-for-clinics',
    headline: 'Build patient trust ethically at reception checkout',
    summary:
      'Patients check Google ratings before choosing a dentist or specialist. Collect feedback on cleanliness, punctuality, and doctor clarity without asking for medical details.',
    placement: 'Reception check-out desk & pharmacy counter',
    tags: ['Caring Doctor', 'Hygienic Clinic', 'Minimal Wait', 'Clear Pricing'],
    sampleReview:
      '"Booked an appointment after reading local reviews. Very clean clinic, punctual slot with zero wait time, and the doctor explained everything patiently."',
    statLabel: '190+ medical & dental clinics',
    statValue: '4.8★ average clinic score',
  },
  salons: {
    label: 'Salons & Spas',
    slug: '/google-reviews-for-salons',
    headline: 'Capture excitement right in front of the styling mirror',
    summary:
      'Clients are happiest the moment they see their finished haircut, balayage, or facial. Give each senior stylist their own stand and track reviews per chair.',
    placement: 'Mirror styling stations & main reception desk',
    tags: ['Expert Stylist', 'Keratin Treatment', 'Clean Studio', 'Relaxing Spa'],
    sampleReview:
      '"Got a keratin treatment and haircut done here. Super hygienic salon, my stylist listened closely to what I wanted, and pricing was transparent."',
    statLabel: '185+ salons & wellness studios',
    statValue: '+45% new client walk-ins',
  },
  retail: {
    label: 'Retail & Showrooms',
    slug: '/google-reviews-for-retail',
    headline: 'Convert the 30-second payment pause at checkout',
    summary:
      'Shoppers stand idle for half a minute while items are bagged and UPI payments clear. A crisp NFC + QR counter plaque turns everyday billing into lasting local search rank.',
    placement: 'Beside UPI terminal & billing counter register',
    tags: ['Genuine Stock', 'Fair Pricing', 'Fast Billing', 'Helpful Staff'],
    sampleReview:
      '"Picked up a laptop SSD upgrade with GST bill. Authentic stock, honest pricing, and quick billing right at the counter."',
    statLabel: '181+ retail & auto showrooms',
    statValue: 'Rank #1–3 local pack lift',
  },
};

export const LandingPage: React.FC<Props> = ({
  onStartOnboarding,
  onNavigateLogin,
  onNavigateBlog,
  onNavigateCareers,
  onNavigateSolution,
  onNavigateSeoTool,
  initialSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoTab, setDemoTab] = useState<'flow' | 'stand'>('flow');
  const [demoStars, setDemoStars] = useState<number>(5);
  const [demoTags, setDemoTags] = useState<string[]>(['Fast Checkout', 'Helpful Staff']);
  const [standColor, setStandColor] = useState<'terracotta' | 'charcoal' | 'slate'>('terracotta');
  const [activeIndustry, setActiveIndustry] = useState<IndustryKey>('restaurants');

  const [isPaused, setIsPaused] = useState(false);
  const [isFast, setIsFast] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [landingPlanDurations, setLandingPlanDurations] = useState<Record<string, 1 | 3 | 6 | 12>>({
    starter: 1,
    growth: 1,
    pro: 1,
  });

  const [legalModal, setLegalModal] = useState<LegalModalType>(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname;
      if (p.includes('/terms')) return 'terms';
      if (p.includes('/privacy')) return 'privacy';
      if (p.includes('/refund')) return 'refund';
      if (p.includes('/help')) return 'help';
    }
    return null;
  });

  // Live customer reviews counter
  const [liveReviewsCount, setLiveReviewsCount] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kindlyrate_live_reviews_ticker');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 1248580) return parsed;
      }
    }
    return 1248580;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveReviewsCount((prev) => {
        const next = prev + 1;
        if (typeof window !== 'undefined') {
          localStorage.setItem('kindlyrate_live_reviews_ticker', next.toString());
        }
        return next;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const hash = (typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '') || initialSection;
    const path = typeof window !== 'undefined' ? window.location.pathname.replace(/^\/+/, '') : '';
    const target = hash || (['pricing', 'features', 'faq', 'testimonials', 'blog'].includes(path) ? path : null);
    if (target) {
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [initialSection]);

  const scrollToSection = (id: string, pathUrl: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    window.history.pushState({}, '', pathUrl);
  };

  const goSolution = (slug: SolutionSlug) => {
    setMobileMenuOpen(false);
    if (onNavigateSolution) {
      onNavigateSolution(slug);
    } else {
      window.location.href = slug;
    }
  };

  const goTool = (mode: SeoToolMode) => {
    setMobileMenuOpen(false);
    if (onNavigateSeoTool) {
      onNavigateSeoTool(mode);
    } else {
      window.location.href = mode === 'checklist' ? '/google-business-profile-checklist' : '/google-review-link-generator';
    }
  };

  const demoDraftText =
    demoStars >= 4
      ? `"Visited today and really appreciated the ${demoTags.join(' and ').toLowerCase() || 'attentive service'}. Everything was quick, transparent, and easy to navigate. Would gladly recommend to friends nearby."`
      : '';

  const standTheme =
    standColor === 'terracotta'
      ? { accent: '#c2410c', headerBg: '#fff7ed', border: '#fed7aa' }
      : standColor === 'charcoal'
      ? { accent: '#0f172a', headerBg: '#f8fafc', border: '#cbd5e1' }
      : { accent: '#334155', headerBg: '#f1f5f9', border: '#cbd5e1' };

  const movingReviews = [
    {
      badge: 'Rank #10 to #1 on Maps',
      title: '"In 90 days we gathered 380+ Google reviews and moved to the top 3 Map results."',
      text: '"Before KindlyRate, when anyone searched woodfired pizza nearby we were buried at #10. Placing table stands at check presentation tripled our weekly review count without asking staff to nag diners."',
      initials: 'KD',
      avatarBg: '#c2410c',
      author: 'Kabir Deshmukh',
      business: 'Fire & Wood Bistro',
    },
    {
      badge: 'Rating: 3.3 to 4.8 Stars',
      title: '"Quiet happy patients finally started posting, lifting our clinic score to 4.8."',
      text: '"Previously only frustrated patients took the effort to write reviews. Having a reception stand with simple tags helped regular patients leave honest reviews in 20 seconds."',
      initials: 'SR',
      avatarBg: '#15803d',
      author: 'Dr. Sunita Rao',
      business: 'Apex Dental Clinic',
    },
    {
      badge: 'Saved on local ad spend',
      title: '"Organic Map calls replaced most of our recurring local print and sponsored ads."',
      text: '"We used to spend ₹35,000+ monthly on flyers and local ads. Now our billing counter stand drives consistent new walk-ins directly from Google Maps."',
      initials: 'RV',
      avatarBg: '#b45309',
      author: 'Rajesh Verma',
      business: 'Verma Electronics',
    },
    {
      badge: '+45% Walk-In Clients',
      title: '"Clients scan right at the mirror while checking their hair color finish."',
      text: '"Our stylists love seeing their names mentioned in 5-star reviews. New client walk-ins from neighborhood searches rose visibly within two months."',
      initials: 'PS',
      avatarBg: '#0369a1',
      author: 'Priya Sundaram',
      business: 'Glow & Glamour Salon',
    },
    {
      badge: 'Private issue resolution',
      title: '"Caught a service delay complaint privately in 3 minutes before checkout."',
      text: '"A customer had a billing wait issue. Their 2-star alert hit my phone immediately so we apologized and resolved it on the spot instead of losing a regular client."',
      initials: 'VR',
      avatarBg: '#047857',
      author: 'Vikramaditya Rao',
      business: 'SpeedTech Auto Care',
    },
  ];

  const industry = INDUSTRY_TABS[activeIndustry];

  return (
    <div className="app-container" style={{ background: 'var(--bg-canvas)', color: 'var(--text)' }}>
      {/* Navigation */}
      <nav
        aria-label="Main Website Navigation"
        style={{
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--border)',
          padding: '12px 18px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div className="landing-nav-container" style={{ maxWidth: '1180px' }}>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.pushState({}, '', '/');
            }}
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            title="KindlyRate Home"
          >
            <KindlyRateBrand iconSize={34} fontSize={21} />
          </a>

          {/* Desktop Navigation */}
          <div className="desktop-nav-links">
            <a
              href="/features"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('features', '/features');
              }}
              style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '13.5px', padding: '7px 11px', borderRadius: '6px' }}
            >
              How It Works
            </a>
            <a
              href="/google-review-stand"
              onClick={(e) => {
                e.preventDefault();
                goSolution('/google-review-stand');
              }}
              style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '13.5px', padding: '7px 11px', borderRadius: '6px' }}
            >
              Review Stands
            </a>
            <a
              href="/google-business-profile-checklist"
              onClick={(e) => {
                e.preventDefault();
                goTool('checklist');
              }}
              style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '13.5px', padding: '7px 11px', borderRadius: '6px' }}
            >
              Free SEO Tools
            </a>
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing', '/pricing');
              }}
              style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '13.5px', padding: '7px 11px', borderRadius: '6px' }}
            >
              Pricing
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateBlog) onNavigateBlog();
                else window.location.href = '/blog';
              }}
              style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '13.5px', padding: '7px 11px', borderRadius: '6px' }}
            >
              Guides
            </a>
            <a
              href="/careers"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateCareers) onNavigateCareers();
                else window.location.href = '/careers';
              }}
              style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '13.5px', padding: '7px 11px', borderRadius: '6px' }}
            >
              Careers
            </a>
          </div>

          {/* Right Actions + Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <a
              href="/login"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLogin();
              }}
              className="btn btn-secondary"
              style={{ fontSize: '13.5px', padding: '8px 14px', minHeight: '38px' }}
            >
              Sign In
            </a>
            <a
              href="/signup"
              onClick={(e) => {
                e.preventDefault();
                onStartOnboarding();
              }}
              className="btn btn-primary hide-on-phone"
              style={{ fontSize: '13.5px', padding: '8px 16px', minHeight: '38px' }}
            >
              <span>Get Started</span>
              <ArrowRight size={14} />
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="public-mobile-drawer">
          <button type="button" className="drawer-link" onClick={() => scrollToSection('features', '/features')}>
            <span>How KindlyRate Works</span>
            <ArrowRight size={15} color="var(--text-subtle)" />
          </button>
          <a href="/google-review-stand" onClick={(e) => { e.preventDefault(); goSolution('/google-review-stand'); }}>
            <span>Smart NFC &amp; QR Review Stands</span>
            <ArrowRight size={15} color="var(--text-subtle)" />
          </a>
          <a href="/google-business-profile-checklist" onClick={(e) => { e.preventDefault(); goTool('checklist'); }}>
            <span>Free 20-Point GBP Checklist</span>
            <ArrowRight size={15} color="var(--primary)" />
          </a>
          <a href="/google-review-link-generator" onClick={(e) => { e.preventDefault(); goTool('generator'); }}>
            <span>Free Google Review Link Generator</span>
            <ArrowRight size={15} color="var(--primary)" />
          </a>
          <button type="button" className="drawer-link" onClick={() => scrollToSection('pricing', '/pricing')}>
            <span>Pricing Plans (From ₹79)</span>
            <ArrowRight size={15} color="var(--text-subtle)" />
          </button>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (onNavigateBlog) onNavigateBlog();
              else window.location.href = '/blog';
            }}
          >
            <span>Local SEO Guides &amp; Blog</span>
            <ArrowRight size={15} color="var(--text-subtle)" />
          </a>
          <a
            href="/careers"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              if (onNavigateCareers) onNavigateCareers();
              else window.location.href = '/careers';
            }}
          >
            <span>Careers (Open Roles)</span>
            <ArrowRight size={15} color="var(--text-subtle)" />
          </a>
          <div style={{ paddingTop: '8px', borderTop: '1px solid var(--border-light)' }}>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartOnboarding();
              }}
              className="btn btn-primary btn-block"
            >
              Start ₹79 Trial Now
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* HERO: EDITORIAL SPLIT WITH INTERACTIVE LIVE PREVIEW      */}
      {/* ======================================================== */}
      <section style={{ padding: '44px 0 56px', borderBottom: '1px solid var(--border)', background: '#ffffff' }}>
        <div className="landing-section-wrap">
          <div className="hero-split-grid">
            {/* Left Copy & Clear Primary Action */}
            <div>
              <a
                href="/google-business-profile-checklist"
                onClick={(e) => {
                  e.preventDefault();
                  goTool('checklist');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--primary-light)',
                  border: '1px solid var(--primary-container)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  marginBottom: '18px',
                  textDecoration: 'none',
                }}
              >
                <ClipboardList size={14} />
                <span>Free 2026 Google Business Profile Audit Checklist</span>
                <ArrowRight size={13} />
              </a>

              <h1
                className="serif"
                style={{
                  fontSize: 'clamp(32px, 5.2vw, 52px)',
                  lineHeight: 1.12,
                  fontWeight: 700,
                  color: '#0f172a',
                  marginBottom: '18px',
                  letterSpacing: '-0.025em',
                }}
              >
                Turn everyday counter visits into verified 5-star Google reviews.
              </h1>

              <p
                style={{
                  fontSize: 'clamp(15.5px, 2.5vw, 18px)',
                  color: 'var(--text-muted)',
                  lineHeight: 1.65,
                  marginBottom: '28px',
                  maxWidth: '540px',
                }}
              >
                Place a smart NFC &amp; QR stand at your billing counter or table. Happy customers post authentic keyword-rich reviews in 15 seconds, while negative feedback routes privately to your manager first.
              </p>

              {/* Focused CTA Pair + Google */}
              <div className="hero-cta-group" style={{ justifyContent: 'flex-start', marginBottom: '16px' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={onStartOnboarding}
                  style={{ padding: '14px 26px', fontSize: '15.5px', fontWeight: 700 }}
                >
                  <span>Start 30-Day Trial — ₹79</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-lg"
                  onClick={onNavigateLogin}
                  style={{ padding: '14px 20px', fontSize: '15px', fontWeight: 600 }}
                >
                  Merchant Sign In
                </button>
              </div>

              <div style={{ maxWidth: '330px', marginBottom: '22px' }}>
                <GoogleAuthButton
                  label="Continue with Google"
                  flow="onboarding"
                  onSuccess={(res) => {
                    if (res.businesses && res.businesses.length > 0) {
                      window.location.reload();
                    } else {
                      onStartOnboarding();
                    }
                  }}
                />
              </div>

              {/* Clean Trust Proof */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: 'var(--text-muted)', paddingTop: '14px', borderTop: '1px solid var(--border-light)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <GoogleLogo size={15} />
                  <strong style={{ color: '#0f172a' }}>876+</strong> active businesses
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span className="status-dot-active" />
                  <strong className="kpi-value" style={{ color: '#0f172a' }}>{liveReviewsCount.toLocaleString('en-IN')}</strong> reviews collected
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <ShieldCheck size={14} color="var(--success)" />
                  Google Policy Compliant
                </span>
              </div>
            </div>

            {/* Right Interactive Live Product Sandbox */}
            <div
              style={{
                background: 'var(--background)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '18px',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {/* Switcher between Interactive Customer Screen & Counter Stand */}
              <div
                style={{
                  display: 'flex',
                  background: '#ffffff',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '4px',
                  gap: '4px',
                  marginBottom: '16px',
                }}
              >
                <button
                  type="button"
                  onClick={() => setDemoTab('flow')}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '7px',
                    border: 'none',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: demoTab === 'flow' ? 'var(--primary)' : 'transparent',
                    color: demoTab === 'flow' ? '#ffffff' : 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    minHeight: '36px',
                  }}
                >
                  <Smartphone size={14} /> Try Customer Flow
                </button>
                <button
                  type="button"
                  onClick={() => setDemoTab('stand')}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '7px',
                    border: 'none',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: demoTab === 'stand' ? 'var(--primary)' : 'transparent',
                    color: demoTab === 'stand' ? '#ffffff' : 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    minHeight: '36px',
                  }}
                >
                  <QrCode size={14} /> Counter Stand Studio
                </button>
              </div>

              {demoTab === 'flow' ? (
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border)',
                    borderRadius: '14px',
                    padding: '20px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Interactive Demo · Counter Scan
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>
                        Apex Store &amp; Service
                      </div>
                    </div>
                    <GoogleLogo size={20} />
                  </div>

                  {/* Clickable Star Rating Selector */}
                  <div style={{ marginBottom: '14px' }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Tap a rating to test positive vs. shield flow:
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setDemoStars(star)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: '8px',
                            border: demoStars === star ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                            background: demoStars === star ? 'var(--primary-light)' : '#ffffff',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: 700,
                            color: '#0f172a',
                            minHeight: '36px',
                          }}
                        >
                          <span>{star}</span>
                          <StarIcon size={14} filled={star <= demoStars} color="#d97706" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {demoStars >= 4 ? (
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-subtle)', marginBottom: '8px' }}>
                        Tap what stood out (shapes Google search keywords):
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['Fast Checkout', 'Helpful Staff', 'Clean Counter', 'Fair Pricing'].map((tag) => {
                          const active = demoTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() =>
                                setDemoTags((prev) =>
                                  prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
                                )
                              }
                              style={{
                                padding: '5px 11px',
                                borderRadius: '999px',
                                fontSize: '12px',
                                fontWeight: 600,
                                border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                                background: active ? 'var(--primary-light)' : '#ffffff',
                                color: active ? 'var(--primary)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                minHeight: '32px',
                              }}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>

                      <div
                        style={{
                          background: 'var(--surface-container)',
                          borderRadius: '10px',
                          padding: '12px',
                          fontSize: '13px',
                          color: '#1e293b',
                          lineHeight: 1.55,
                          marginBottom: '12px',
                        }}
                      >
                        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <MessageSquare size={12} color="var(--primary)" /> Auto-drafted in natural tone (Editable)
                        </div>
                        {demoDraftText}
                      </div>

                      <div
                        style={{
                          background: '#15803d',
                          color: '#ffffff',
                          borderRadius: '8px',
                          padding: '10px 14px',
                          fontSize: '13px',
                          fontWeight: 700,
                          textAlign: 'center',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                        }}
                      >
                        <Check size={15} /> Copies draft &amp; opens your Google Maps review box
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        background: '#fff7ed',
                        border: '1px solid #fed7aa',
                        borderRadius: '12px',
                        padding: '14px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13.5px', fontWeight: 700, color: '#9a3412', marginBottom: '6px' }}>
                        <ShieldCheck size={16} /> Private Manager Resolution Mode Triggered
                      </div>
                      <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.55, margin: '0 0 10px' }}>
                        Because the guest tapped {demoStars} star{demoStars === 1 ? '' : 's'}, they see a polite apology form and your floor manager receives an instant WhatsApp alert to resolve it before they leave.
                      </p>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-subtle)' }}>
                        Note: Direct Google link stays visible below for 100% Google policy compliance.
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  style={{
                    background: '#ffffff',
                    border: `1.5px solid ${standTheme.border}`,
                    borderRadius: '14px',
                    padding: '22px 20px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ display: 'inline-flex', gap: '8px', marginBottom: '16px' }}>
                    {[
                      { id: 'terracotta' as const, label: 'Terracotta' },
                      { id: 'charcoal' as const, label: 'Charcoal' },
                      { id: 'slate' as const, label: 'Minimal Slate' },
                    ].map((swatch) => (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setStandColor(swatch.id)}
                        style={{
                          padding: '5px 12px',
                          fontSize: '12px',
                          fontWeight: 600,
                          borderRadius: '999px',
                          border: standColor === swatch.id ? `1.5px solid ${standTheme.accent}` : '1px solid var(--border)',
                          background: standColor === swatch.id ? standTheme.headerBg : '#ffffff',
                          color: '#0f172a',
                          cursor: 'pointer',
                          minHeight: '32px',
                        }}
                      >
                        {swatch.label}
                      </button>
                    ))}
                  </div>

                  {/* Mock Acrylic Plaque */}
                  <div
                    style={{
                      maxWidth: '250px',
                      margin: '0 auto',
                      border: `2px solid ${standTheme.accent}`,
                      borderRadius: '16px',
                      overflow: 'hidden',
                      background: '#ffffff',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <div style={{ background: standTheme.accent, color: '#ffffff', padding: '10px 12px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.03em' }}>
                      TAP NFC OR SCAN QR
                    </div>
                    <div style={{ padding: '18px 14px' }}>
                      <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                        Apex Bistro &amp; Cafe
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '12px' }}>
                        {[...Array(5)].map((_, i) => (
                          <StarIcon key={i} size={15} color="#d97706" />
                        ))}
                      </div>
                      <div
                        style={{
                          width: '108px',
                          height: '108px',
                          margin: '0 auto 10px',
                          border: '1px solid var(--border)',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: standTheme.headerBg,
                        }}
                      >
                        <QrCode size={76} color={standTheme.accent} strokeWidth={1.6} />
                      </div>
                      <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)' }}>
                        NTAG213 NFC + Vector QR · Ready to Print or Order
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4 COMPACT REAL METRICS RIBBON                            */}
      {/* ======================================================== */}
      <section style={{ padding: '28px 0', background: 'var(--surface-container)', borderBottom: '1px solid var(--border)' }}>
        <div className="landing-section-wrap">
          <div className="home-metrics-grid">
            <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px 18px' }}>
              <div className="metric-val kpi-value" style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>876+</div>
              <div className="metric-title" style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>Active Businesses</div>
              <div className="metric-desc" style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>Across 42+ cities</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px 18px' }}>
              <div className="metric-val kpi-value" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)' }}>{liveReviewsCount.toLocaleString('en-IN')}</div>
              <div className="metric-title" style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>Reviews Collected</div>
              <div className="metric-desc" style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>Verified customer posts</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px 18px' }}>
              <div className="metric-val kpi-value" style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>4.9 / 5</div>
              <div className="metric-title" style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>Merchant Rating</div>
              <div className="metric-desc" style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>Consistent Local 3-Pack</div>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px 18px' }}>
              <div className="metric-val kpi-value" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--success)' }}>48.2%</div>
              <div className="metric-title" style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>Scan-to-Post Rate</div>
              <div className="metric-desc" style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>Vs 2–3% on SMS links</div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* HOW IT WORKS IN 3 CLEAR STEPS                            */}
      {/* ======================================================== */}
      <section id="features" style={{ padding: '72px 0', background: '#ffffff', borderBottom: '1px solid var(--border)' }}>
        <div className="landing-section-wrap">
          <div style={{ maxWidth: '680px', marginBottom: '40px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)', marginBottom: '8px' }}>
              15-Second Counter Experience
            </div>
            <h2 className="serif" style={{ fontSize: 'clamp(26px, 4.2vw, 36px)', fontWeight: 700, color: '#0f172a', marginBottom: '12px', lineHeight: 1.2 }}>
              Why happy walk-ins rarely review—and how KindlyRate fixes it
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
              Satisfied customers intend to review later, then forget in traffic. Only upset guests make time to search your business and leave 1 star.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '14px', padding: '26px' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--primary)', marginBottom: '12px' }}>STEP 01</div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                Tap NFC or Scan Counter QR
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
                Place your stand right beside your payment scanner, dining tables, or reception. Works directly in Safari or Chrome—no app downloads or logins required.
              </p>
            </div>

            <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '14px', padding: '26px' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--primary)', marginBottom: '12px' }}>STEP 02</div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                Instant Natural Review Draft
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
                Customers tap 1–2 quick chips for what they liked. KindlyRate generates an authentic, editable 3–5 line review mentioning real service keywords.
              </p>
            </div>

            <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '14px', padding: '26px' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--primary)', marginBottom: '12px' }}>STEP 03</div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                Direct Maps Post + Private Recovery
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
                Happy 4–5 star ratings copy cleanly and jump straight into Google Maps. Dissatisfied 1–3 star feedback alerts your manager privately to resolve immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* INTERACTIVE INDUSTRY USE CASES (NO 8-BOX TEMPLATE CLUTTER)*/}
      {/* ======================================================== */}
      <section style={{ padding: '72px 0', background: 'var(--bg-canvas)', borderBottom: '1px solid var(--border)' }}>
        <div className="landing-section-wrap">
          <div style={{ maxWidth: '640px', marginBottom: '28px' }}>
            <h2 className="serif" style={{ fontSize: 'clamp(26px, 4vw, 34px)', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
              Tailored prompts for every storefront
            </h2>
            <p style={{ fontSize: '15.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
              Select your business category to see where stands convert best and what keywords lift your Google Maps rank.
            </p>
          </div>

          {/* Industry Tab Switcher */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {(
              [
                { id: 'restaurants' as IndustryKey, label: 'Restaurants & Cafes', Icon: Utensils },
                { id: 'clinics' as IndustryKey, label: 'Clinics & Dental', Icon: Stethoscope },
                { id: 'salons' as IndustryKey, label: 'Salons & Spas', Icon: Scissors },
                { id: 'retail' as IndustryKey, label: 'Retail & Showrooms', Icon: ShoppingBag },
              ]
            ).map(({ id, label, Icon }) => {
              const active = activeIndustry === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveIndustry(id)}
                  className={`btn ${active ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: '13.5px', padding: '9px 16px', display: 'inline-flex', alignItems: 'center', gap: '7px' }}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Industry Spotlight Card */}
          <div className="card hero-split-grid" style={{ padding: 'clamp(20px, 4vw, 34px)', gap: '32px' }}>
            <div>
              <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--primary)', marginBottom: '8px' }}>
                {industry.statLabel} · {industry.statValue}
              </div>
              <h3 className="serif" style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>
                {industry.headline}
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '18px' }}>
                {industry.summary}
              </p>
              <div style={{ fontSize: '13.5px', color: '#0f172a', marginBottom: '20px' }}>
                <strong>Recommended counter spot:</strong> {industry.placement}
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href={industry.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    goSolution(industry.slug);
                  }}
                  className="btn btn-secondary"
                  style={{ fontSize: '13.5px', padding: '9px 16px' }}
                >
                  Explore {industry.label} Solution <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={onStartOnboarding}
                  className="btn btn-primary"
                  style={{ fontSize: '13.5px', padding: '9px 16px' }}
                >
                  Start ₹79 Trial
                </button>
              </div>
            </div>

            <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '14px', padding: '20px' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-subtle)', marginBottom: '10px' }}>
                Example Google Review Tags
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                {industry.tags.map((t) => (
                  <span key={t} className="stat-pill stat-pill-primary" style={{ fontSize: '12px', padding: '4px 10px' }}>
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} size={15} color="#d97706" />
                ))}
              </div>
              <p style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
                {industry.sampleReview}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* MERCHANT STORIES & CLEAN COMPARISON TABLE                */}
      {/* ======================================================== */}
      <section id="testimonials" style={{ padding: '72px 0', background: '#ffffff', borderBottom: '1px solid var(--border)', overflow: 'hidden' }}>
        <div className="landing-section-wrap" style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px' }}>
            <div>
              <h2 className="serif" style={{ fontSize: 'clamp(24px, 4vw, 34px)', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                Measured results from real storefronts
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', margin: 0 }}>
                Stories from restaurants, clinics, salons, and retail merchants across India.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsPaused(!isPaused)}
                style={{ fontSize: '12.5px', padding: '7px 14px', minHeight: '36px' }}
              >
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsFast(!isFast)}
                style={{ fontSize: '12.5px', padding: '7px 12px', minHeight: '36px' }}
              >
                {isFast ? '1x Speed' : '2x Speed'}
              </button>
            </div>
          </div>
        </div>

        <div className="reviews-marquee-container">
          <div className={`reviews-marquee-track ${isPaused ? 'paused' : ''} ${isFast ? 'fast' : ''}`}>
            {[...movingReviews, ...movingReviews].map((r, idx) => (
              <div key={idx} className="moving-review-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <span className="stat-pill stat-pill-primary" style={{ fontSize: '11.5px' }}>
                      {r.badge}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      {[...Array(5)].map((_, sIdx) => (
                        <StarIcon key={sIdx} size={13} color="#d97706" />
                      ))}
                    </div>
                  </div>
                  <h3 className="serif" style={{ fontSize: '17px', fontWeight: 700, marginBottom: '10px', color: '#0f172a', lineHeight: 1.35 }}>
                    {r.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                    {r.text}
                  </p>
                </div>
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: r.avatarBg,
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '13px',
                      flexShrink: 0,
                    }}
                  >
                    {r.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#0f172a' }}>{r.author}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-subtle)' }}>{r.business}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean High-Contrast Comparison Table (Replacing AI dark neon cards) */}
        <div className="landing-section-wrap" style={{ marginTop: '40px' }}>
          <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ padding: '22px 24px', borderBottom: '1px solid var(--border)', background: '#ffffff' }}>
              <h3 className="serif" style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                KindlyRate Smart Stands vs. Asking Over SMS / Static QR Links
              </h3>
            </div>
            <div className="comparison-table-wrap">
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', textAlign: 'left', minWidth: '560px' }}>
                <thead>
                  <tr style={{ background: 'var(--surface-container)', borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '14px 20px', color: '#0f172a', fontWeight: 700 }}>Capability</th>
                    <th style={{ padding: '14px 20px', color: 'var(--text-muted)', fontWeight: 600 }}>SMS Blasts / Static QR Sticker</th>
                    <th style={{ padding: '14px 20px', color: 'var(--primary)', fontWeight: 700 }}>KindlyRate Platform</th>
                  </tr>
                </thead>
                <tbody style={{ background: '#ffffff' }}>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 600 }}>Conversion rate at checkout</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>0.6% – 3% (forgotten or DND blocked)</td>
                    <td style={{ padding: '14px 20px', color: '#0f172a', fontWeight: 700 }}>Up to 48% on-counter capture</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 600 }}>Customer typing effort</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>Stares at empty Google text box</td>
                    <td style={{ padding: '14px 20px', color: '#0f172a', fontWeight: 700 }}>2 quick taps generate natural draft</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 600 }}>Unhappy 1–3 star guests</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>Go straight onto your public profile</td>
                    <td style={{ padding: '14px 20px', color: '#0f172a', fontWeight: 700 }}>Alert manager privately on site first</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '14px 20px', fontWeight: 600 }}>Local SEO service keywords</td>
                    <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>Often empty or 2-word "good service"</td>
                    <td style={{ padding: '14px 20px', color: '#0f172a', fontWeight: 700 }}>Prompts highlight specific services</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* PRICING: 3 BALANCED PACKS + ENTERPRISE HORIZONTAL BAR    */}
      {/* ======================================================== */}
      <section id="pricing" style={{ padding: '72px 0', background: 'var(--bg-canvas)', borderBottom: '1px solid var(--border)' }}>
        <div className="landing-section-wrap" style={{ maxWidth: '1120px' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
            <span className="badge badge-primary" style={{ marginBottom: '10px' }}>
              ₹79 30-Day Trial Available
            </span>
            <h2 className="serif" style={{ fontSize: 'clamp(28px, 4.5vw, 38px)', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
              Simple, transparent monthly packs
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15.5px', margin: 0 }}>
              Start small to test conversion at one counter or deploy across multiple registers. Upgrade or cancel anytime.
            </p>
          </div>

          <div className="pricing-grid" style={{ marginBottom: '28px' }}>
            {/* Pack 1: Testing Pack */}
            {(() => {
              const dur = landingPlanDurations.starter || 1;
              const price = dur === 3 ? 229 : dur === 6 ? 449 : dur === 12 ? 790 : 79;
              const reg = dur === 3 ? 999 : dur === 6 ? 1999 : dur === 12 ? 3999 : 499;
              const sub = dur === 3 ? 'for 3 mos' : dur === 6 ? 'for 6 mos' : dur === 12 ? 'for 1 yr (2 mos free)' : '/month';
              const reviews = dur === 3 ? '300 AI reviews (3 mos)' : dur === 6 ? '600 AI reviews (6 mos)' : dur === 12 ? '1,200 AI reviews (1 yr)' : '100 AI reviews / month';

              return (
                <div className="card" style={{ padding: '28px 24px', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ fontWeight: 700, fontSize: '18px' }}>Testing Pack</div>
                    <div style={{ display: 'inline-flex', background: 'var(--surface-container)', padding: '2px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                      {[
                        { m: 1 as const, lbl: '1M' },
                        { m: 3 as const, lbl: '3M' },
                        { m: 6 as const, lbl: '6M' },
                        { m: 12 as const, lbl: '1Y' },
                      ].map((tab) => (
                        <button
                          key={tab.m}
                          type="button"
                          onClick={() => setLandingPlanDurations((prev) => ({ ...prev, starter: tab.m }))}
                          style={{
                            background: dur === tab.m ? 'var(--primary)' : 'transparent',
                            color: dur === tab.m ? '#ffffff' : 'var(--text-muted)',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '4px 8px',
                            cursor: 'pointer',
                            minHeight: 'auto',
                          }}
                        >
                          {tab.lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                    <span className="kpi-value" style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a' }}>₹{price}</span>
                    <span style={{ fontSize: '16px', color: 'var(--text-subtle)', textDecoration: 'line-through' }}>₹{reg}</span>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{sub}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '18px' }}>Test counter review capture on your primary desk.</p>
                  <ul style={{ listStyle: 'none', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '26px', flex: 1 }}>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 600 }}><Check size={15} color="var(--success)" /> {reviews}</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> 2 Smart Counter QR Stands</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Printable stand studio PDFs</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Standard Reputation Shield</li>
                  </ul>
                  <button type="button" className="btn btn-outline btn-block" onClick={onStartOnboarding}>
                    Start ₹79 Trial
                  </button>
                </div>
              );
            })()}

            {/* Pack 2: Growth Pack */}
            {(() => {
              const dur = landingPlanDurations.growth || 1;
              const price = dur === 3 ? 429 : dur === 6 ? 849 : dur === 12 ? 1490 : 149;
              const reg = dur === 3 ? 1999 : dur === 6 ? 3499 : dur === 12 ? 5999 : 999;
              const sub = dur === 3 ? 'for 3 mos' : dur === 6 ? 'for 6 mos' : dur === 12 ? 'for 1 yr (2 mos free)' : '/month';
              const reviews = dur === 3 ? '1,500 AI reviews (3 mos)' : dur === 6 ? '3,000 AI reviews (6 mos)' : dur === 12 ? '6,000 AI reviews (1 yr)' : '500 AI reviews / month';

              return (
                <div className="card" style={{ padding: '28px 24px', textAlign: 'left', border: '2px solid var(--primary)', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '0 8px 24px rgba(194, 65, 12, 0.1)' }}>
                  <div style={{ position: 'absolute', top: '-12px', left: '20px' }}>
                    <span className="badge badge-primary" style={{ background: 'var(--primary)', color: '#ffffff' }}>Most Popular</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ fontWeight: 700, fontSize: '18px' }}>Growth Pack</div>
                    <div style={{ display: 'inline-flex', background: 'var(--surface-container)', padding: '2px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                      {[
                        { m: 1 as const, lbl: '1M' },
                        { m: 3 as const, lbl: '3M' },
                        { m: 6 as const, lbl: '6M' },
                        { m: 12 as const, lbl: '1Y' },
                      ].map((tab) => (
                        <button
                          key={tab.m}
                          type="button"
                          onClick={() => setLandingPlanDurations((prev) => ({ ...prev, growth: tab.m }))}
                          style={{
                            background: dur === tab.m ? 'var(--primary)' : 'transparent',
                            color: dur === tab.m ? '#ffffff' : 'var(--text-muted)',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '4px 8px',
                            cursor: 'pointer',
                            minHeight: 'auto',
                          }}
                        >
                          {tab.lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                    <span className="kpi-value" style={{ fontSize: '36px', fontWeight: 800, color: 'var(--primary)' }}>₹{price}</span>
                    <span style={{ fontSize: '16px', color: 'var(--text-subtle)', textDecoration: 'line-through' }}>₹{reg}</span>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{sub}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '18px' }}>Built for busy retail outlets, salons, clinics, and restaurants.</p>
                  <ul style={{ listStyle: 'none', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '26px', flex: 1 }}>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 600 }}><Check size={15} color="var(--success)" /> {reviews}</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> 5 Smart Counter &amp; Table Stands</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Custom keyword SEO prompt tags</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Google Maps rank &amp; staff tracking</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Private WhatsApp complaint shield</li>
                  </ul>
                  <button type="button" className="btn btn-primary btn-block" onClick={onStartOnboarding}>
                    Choose Growth Pack <ArrowRight size={15} />
                  </button>
                </div>
              );
            })()}

            {/* Pack 3: Scale Pro Pack */}
            {(() => {
              const dur = landingPlanDurations.pro || 1;
              const price = dur === 3 ? 699 : dur === 6 ? 1399 : dur === 12 ? 2490 : 249;
              const reg = dur === 3 ? 2999 : dur === 6 ? 4999 : dur === 12 ? 8999 : 1499;
              const sub = dur === 3 ? 'for 3 mos' : dur === 6 ? 'for 6 mos' : dur === 12 ? 'for 1 yr (2 mos free)' : '/month';
              const reviews = dur === 3 ? '3,000 AI reviews (3 mos)' : dur === 6 ? '6,000 AI reviews (6 mos)' : dur === 12 ? '12,000 AI reviews (1 yr)' : '1,000 AI reviews / month';

              return (
                <div className="card" style={{ padding: '28px 24px', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ fontWeight: 700, fontSize: '18px' }}>Scale / Pro Pack</div>
                    <div style={{ display: 'inline-flex', background: 'var(--surface-container)', padding: '2px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                      {[
                        { m: 1 as const, lbl: '1M' },
                        { m: 3 as const, lbl: '3M' },
                        { m: 6 as const, lbl: '6M' },
                        { m: 12 as const, lbl: '1Y' },
                      ].map((tab) => (
                        <button
                          key={tab.m}
                          type="button"
                          onClick={() => setLandingPlanDurations((prev) => ({ ...prev, pro: tab.m }))}
                          style={{
                            background: dur === tab.m ? 'var(--primary)' : 'transparent',
                            color: dur === tab.m ? '#ffffff' : 'var(--text-muted)',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '4px 8px',
                            cursor: 'pointer',
                            minHeight: 'auto',
                          }}
                        >
                          {tab.lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                    <span className="kpi-value" style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a' }}>₹{price}</span>
                    <span style={{ fontSize: '16px', color: 'var(--text-subtle)', textDecoration: 'line-through' }}>₹{reg}</span>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{sub}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '18px' }}>For high-footfall showrooms and multi-counter venues.</p>
                  <ul style={{ listStyle: 'none', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '26px', flex: 1 }}>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 600 }}><Check size={15} color="var(--success)" /> {reviews}</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> 15 Smart Counter QR Stands</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Staff manager role permissions</li>
                    <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Check size={15} color="var(--success)" /> Priority onboarding &amp; support</li>
                  </ul>
                  <button type="button" className="btn btn-outline btn-block" onClick={onStartOnboarding}>
                    Choose Scale / Pro
                  </button>
                </div>
              );
            })()}
          </div>

          {/* Enterprise / Multi-Branch Horizontal Banner */}
          <div
            className="card"
            style={{
              padding: '24px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '18px',
              background: '#ffffff',
            }}
          >
            <div style={{ maxWidth: '680px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)', marginBottom: '4px' }}>
                Multi-Location Franchises &amp; Custom POS Sync
              </div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: '0 0 6px' }}>
                Need stands for 10+ branches or custom billing integration (Tally, Zoho, SAP)?
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>
                Get bulk laser-engraved wooden &amp; acrylic NFC stands, branch leaderboards, and dedicated regional alerts.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setLegalModal('enterprise')}
              style={{ fontWeight: 700, whiteSpace: 'nowrap' }}
            >
              Request Custom Quote <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* FREE SEO TOOLS & LOCAL SEO GUIDES HUB                    */}
      {/* ======================================================== */}
      <section id="blog" style={{ padding: '72px 0', background: '#ffffff', borderBottom: '1px solid var(--border)' }}>
        <div className="landing-section-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div>
              <h2 className="serif" style={{ fontSize: 'clamp(26px, 4vw, 34px)', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                Free Local SEO Tools &amp; Playbooks
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '15px', margin: 0 }}>
                Practical checklists and guides to help local businesses rank higher on Google Maps.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => (onNavigateBlog ? onNavigateBlog() : setLegalModal('blog'))}
              style={{ fontSize: '13.5px' }}
            >
              View All 16 Guides <ArrowRight size={14} />
            </button>
          </div>

          {/* 2 Free Interactive Tool Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '18px', marginBottom: '28px' }}>
            <a
              href="/google-business-profile-checklist"
              onClick={(e) => {
                e.preventDefault();
                goTool('checklist');
              }}
              className="card"
              style={{
                padding: '24px',
                textDecoration: 'none',
                color: 'inherit',
                background: 'var(--primary-light)',
                borderColor: 'var(--primary-container)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: 'var(--primary)', marginBottom: '8px' }}>
                  <ClipboardList size={15} /> FREE INTERACTIVE TOOL
                </div>
                <h3 className="serif" style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>
                  20-Point Google Business Profile Optimization Checklist (2026)
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                  Score your Google Maps listing interactively across categories, NAP consistency, photos, and review velocity.
                </p>
              </div>
              <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                Launch Audit Checklist <ArrowRight size={14} />
              </span>
            </a>

            <a
              href="/google-review-link-generator"
              onClick={(e) => {
                e.preventDefault();
                goTool('generator');
              }}
              className="card"
              style={{
                padding: '24px',
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                  <QrCode size={15} color="var(--primary)" /> FREE COUNTER UTILITY
                </div>
                <h3 className="serif" style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>
                  Free Google Review Link &amp; Counter QR Generator
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                  Generate a direct write-a-review link and printable QR counter poster in seconds—no sign-up needed.
                </p>
              </div>
              <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                Generate Free QR Poster <ArrowRight size={14} />
              </span>
            </a>
          </div>

          {/* Top 4 Editorial Guides */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
            {[
              {
                slug: 'google-business-profile-optimization-checklist-2026',
                title: '20-Point Google Business Profile Optimization Checklist (2026)',
                category: 'LOCAL SEO',
                readTime: '18 min read',
              },
              {
                slug: 'does-google-penalize-review-gating-legal-truth',
                title: 'What is Review Gating? Google’s 2026 Policy & Safe Alternative',
                category: 'COMPLIANCE',
                readTime: '14 min read',
              },
              {
                slug: 'google-review-cards-nfc-stands-complete-buyers-guide',
                title: 'Google Review Cards & Smart NFC Stands: Buyer Guide',
                category: 'HARDWARE',
                readTime: '12 min read',
              },
              {
                slug: 'salon-spa-google-review-strategy-local-seo-dominance',
                title: 'How to Get More Google Reviews for Your Salon & Spa',
                category: 'SALONS & SPAS',
                readTime: '13 min read',
              },
            ].map((article) => (
              <a
                key={article.slug}
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateBlog) onNavigateBlog(article.slug);
                }}
                className="card"
                style={{
                  padding: '20px',
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)' }}>
                    <span style={{ color: 'var(--primary)' }}>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '15.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.4, margin: 0 }}>
                    {article.title}
                  </h3>
                </div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Read Guide <ArrowRight size={13} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* FAQ ACCORDION                                            */}
      {/* ======================================================== */}
      <section id="faq" style={{ padding: '72px 0 84px', background: 'var(--bg-canvas)' }}>
        <div className="landing-section-wrap" style={{ maxWidth: '860px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 className="serif" style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', margin: 0 }}>
              Clear answers about smart QR stands, Google Maps compliance, and pricing.
            </p>
          </div>

          <div className="faq-grid">
            {[
              {
                q: 'How does the customer review flow work?',
                a: 'When a guest scans your QR code or taps NFC, they pick a star rating and tap 1–2 chips for what they liked. KindlyRate turns their selection into a natural editable draft and copies it so they can paste straight into Google Maps in 15 seconds.',
              },
              {
                q: 'Does KindlyRate follow Google Business Profile policies?',
                a: 'Yes. Reviews are written and posted voluntarily by real customers on their own phones and personal Google accounts. We never use bots, paid incentives, or deceptive gating locks.',
              },
              {
                q: 'What happens when a customer rates 1 to 3 stars?',
                a: 'They see a polite management resolution form and your store manager receives an immediate alert so the issue can be fixed on site before leaving—while keeping access compliant.',
              },
              {
                q: 'Do my customers need to install an app?',
                a: 'No downloads needed. Every stand launches immediately inside Chrome or Safari from the built-in phone camera or NFC tap.',
              },
              {
                q: 'What comes with the ₹79 Testing Pack?',
                a: 'You get 30 days of access, 100 review drafts, 2 custom dynamic QR stand links, printable acrylic stand templates, and private 1–3 star manager alerts.',
              },
            ].map((faq, idx) => {
              const isOpen = expandedFaq === idx;
              return (
                <div key={idx} className={`faq-card ${isOpen ? 'open' : ''}`}>
                  <div className="faq-header" onClick={() => setExpandedFaq(isOpen ? null : idx)}>
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      color="var(--primary)"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  {isOpen && <div className="faq-body">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* CLEAN DE-DUPLICATED 4-COLUMN FOOTER                      */}
      {/* ======================================================== */}
      <footer style={{ background: '#18181b', color: '#cbd5e1', borderTop: '1px solid #27272a', padding: '56px 20px 88px' }}>
        <div className="saas-footer-grid">
          <div>
            <div style={{ marginBottom: '14px' }}>
              <KindlyRateBrand iconSize={38} fontSize={23} darkBg={true} />
            </div>
            <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.6, marginBottom: '18px' }}>
              Smart NFC &amp; QR counter stands and local SEO tools for brick-and-mortar shops, restaurants, clinics, and salons.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lock size={14} color="#94a3b8" /> <span>256-Bit SSL Encrypted</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CreditCard size={14} color="#94a3b8" /> <span>Razorpay Verified Payments</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Globe size={14} color="#94a3b8" /> <span>Built in Bengaluru, India</span>
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Products
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', padding: 0 }}>
              <li><a href="/google-review-stand" onClick={(e) => { e.preventDefault(); goSolution('/google-review-stand'); }} style={{ color: '#94a3b8' }}>Smart NFC &amp; QR Review Stands</a></li>
              <li><a href="/google-maps-seo" onClick={(e) => { e.preventDefault(); goSolution('/google-maps-seo'); }} style={{ color: '#94a3b8' }}>Google Maps Local 3-Pack SEO</a></li>
              <li><a href="/negative-review-shield" onClick={(e) => { e.preventDefault(); goSolution('/negative-review-shield'); }} style={{ color: '#94a3b8' }}>Negative Review Shield</a></li>
              <li><a href="/pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing', '/pricing'); }} style={{ color: '#94a3b8' }}>Pricing &amp; Packs (From ₹79)</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Free Tools &amp; Resources
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', padding: 0 }}>
              <li><a href="/google-business-profile-checklist" onClick={(e) => { e.preventDefault(); goTool('checklist'); }} style={{ color: '#fed7aa', fontWeight: 600 }}>20-Point GBP Audit Checklist</a></li>
              <li><a href="/google-review-link-generator" onClick={(e) => { e.preventDefault(); goTool('generator'); }} style={{ color: '#94a3b8' }}>Free Review Link &amp; QR Tool</a></li>
              <li><a href="/blog" onClick={(e) => { e.preventDefault(); if (onNavigateBlog) onNavigateBlog(); }} style={{ color: '#94a3b8' }}>Local SEO Guides &amp; Blog</a></li>
              <li><a href="/careers" onClick={(e) => { e.preventDefault(); if (onNavigateCareers) onNavigateCareers(); }} style={{ color: '#94a3b8' }}>Careers at KindlyRate</a></li>
              <li><a href="/faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq', '/faq'); }} style={{ color: '#94a3b8' }}>Frequently Asked Questions</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Industries &amp; Support
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', padding: 0 }}>
              <li><a href="/google-reviews-for-restaurants" onClick={(e) => { e.preventDefault(); goSolution('/google-reviews-for-restaurants'); }} style={{ color: '#94a3b8' }}>Restaurants &amp; Cafes</a></li>
              <li><a href="/google-reviews-for-clinics" onClick={(e) => { e.preventDefault(); goSolution('/google-reviews-for-clinics'); }} style={{ color: '#94a3b8' }}>Dental &amp; Medical Clinics</a></li>
              <li><a href="/google-reviews-for-salons" onClick={(e) => { e.preventDefault(); goSolution('/google-reviews-for-salons'); }} style={{ color: '#94a3b8' }}>Salons &amp; Spas</a></li>
              <li><a href="/google-reviews-for-retail" onClick={(e) => { e.preventDefault(); goSolution('/google-reviews-for-retail'); }} style={{ color: '#94a3b8' }}>Retail Stores</a></li>
              <li>
                <a href="/help" onClick={(e) => { e.preventDefault(); setLegalModal('help'); window.history.pushState({}, '', '/help'); }} style={{ color: '#94a3b8' }}>
                  Help Desk (+91 81238 24899)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            maxWidth: '1280px',
            margin: '36px auto 0',
            paddingTop: '20px',
            borderTop: '1px solid #27272a',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '12.5px',
            color: '#64748b',
          }}
        >
          <div>© 2026 KindlyRate Technologies Pvt. Ltd. · Indiranagar, Bengaluru 560038.</div>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <a href="/terms" onClick={(e) => { e.preventDefault(); setLegalModal('terms'); window.history.pushState({}, '', '/terms'); }} style={{ color: '#94a3b8' }}>Terms</a>
            <a href="/privacy" onClick={(e) => { e.preventDefault(); setLegalModal('privacy'); window.history.pushState({}, '', '/privacy'); }} style={{ color: '#94a3b8' }}>Privacy</a>
            <a href="/refund" onClick={(e) => { e.preventDefault(); setLegalModal('refund'); window.history.pushState({}, '', '/refund'); }} style={{ color: '#94a3b8' }}>Refunds</a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA */}
      <div className="mobile-sticky-cta">
        <div>
          <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#0f172a' }}>Start with ₹79 Trial</div>
          <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>876+ active local shops</div>
        </div>
        <button type="button" onClick={onStartOnboarding} className="btn btn-primary" style={{ padding: '9px 16px', fontSize: '13.5px', minHeight: '40px' }}>
          Get Stand <ArrowRight size={14} />
        </button>
      </div>

      <LegalModals type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
};

import React, { useState, useEffect, useMemo } from 'react';
import { KindlyRateBrand, GoogleLogo } from '../components/Logos.js';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Printer,
  RotateCcw,
  QrCode,
  ClipboardList,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export type SeoToolMode = 'checklist' | 'generator';

interface ChecklistItem {
  id: string;
  category: 'Profile Setup' | 'Services & Info' | 'Photos & Posts' | 'Reviews & Ranking';
  title: string;
  impact: 'High' | 'Critical' | 'Medium';
  detail: string;
}

const GBP_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'gbp-1',
    category: 'Profile Setup',
    title: 'Exact storefront business name (no keyword stuffing)',
    impact: 'Critical',
    detail: 'Match your real-world signage and GST/registration name exactly to avoid automated Google suspension.',
  },
  {
    id: 'gbp-2',
    category: 'Profile Setup',
    title: 'Narrowest possible primary category selected',
    impact: 'Critical',
    detail: 'Pick your exact core specialty (e.g., "Pediatric Dentist" instead of "Medical Clinic", or "Salon" instead of "Store").',
  },
  {
    id: 'gbp-3',
    category: 'Profile Setup',
    title: '3 to 5 accurate secondary categories added',
    impact: 'High',
    detail: 'Cover secondary services you sell without adding irrelevant categories that dilute relevance.',
  },
  {
    id: 'gbp-4',
    category: 'Profile Setup',
    title: 'Map pin placed precisely on customer entrance',
    impact: 'High',
    detail: 'Switch to satellite mode in Google Business Profile and verify the pin lands on your front door.',
  },
  {
    id: 'gbp-5',
    category: 'Profile Setup',
    title: 'Identical Name, Address & Phone (NAP) across web',
    impact: 'High',
    detail: 'Match phone number format and address punctuation across Google Maps, your website footer, and directories.',
  },
  {
    id: 'gbp-6',
    category: 'Profile Setup',
    title: 'Complete business hours + upcoming holiday hours',
    impact: 'Medium',
    detail: 'Set special hours ahead of festivals and public holidays so Google removes "Hours might differ" warnings.',
  },
  {
    id: 'gbp-7',
    category: 'Services & Info',
    title: '750-character keyword-natural description completed',
    impact: 'High',
    detail: 'State your neighborhood, signature specialties, and core offerings clearly in the first 250 characters.',
  },
  {
    id: 'gbp-8',
    category: 'Services & Info',
    title: 'Full Services / Menu catalog populated with prices',
    impact: 'High',
    detail: 'List every service or treatment with concise plain-language descriptions so Google matches long-tail queries.',
  },
  {
    id: 'gbp-9',
    category: 'Services & Info',
    title: 'Verified attributes enabled (UPI, Parking, Accessibility)',
    impact: 'Medium',
    detail: 'Fill all applicable attributes like Wi-Fi, wheelchair access, cards/UPI accepted, and appointment requirements.',
  },
  {
    id: 'gbp-10',
    category: 'Services & Info',
    title: 'Primary website link added with UTM tracking',
    impact: 'Medium',
    detail: 'Append ?utm_source=google&utm_medium=gbp so you can measure real walk-in traffic clicks accurately.',
  },
  {
    id: 'gbp-11',
    category: 'Services & Info',
    title: 'Fast-answered phone number + appointment link configured',
    impact: 'High',
    detail: 'Connect your front-desk landline or mobile that actually gets answered during operating hours.',
  },
  {
    id: 'gbp-12',
    category: 'Photos & Posts',
    title: 'Daytime exterior storefront & signage photo uploaded',
    impact: 'High',
    detail: 'Helps first-time Google Maps visitors recognize your shopfront and parking from the street.',
  },
  {
    id: 'gbp-13',
    category: 'Photos & Posts',
    title: 'Clear interior, team & product photos uploaded',
    impact: 'High',
    detail: 'Show clean workspace, seating, treatment rooms, or counter setup—avoid generic stock photos.',
  },
  {
    id: 'gbp-14',
    category: 'Photos & Posts',
    title: 'Weekly upload cadence (3+ real photos every week)',
    impact: 'High',
    detail: 'Listings with fresh weekly visual uploads generate more Google Maps direction and call taps.',
  },
  {
    id: 'gbp-15',
    category: 'Photos & Posts',
    title: 'Top 5 customer FAQ questions seeded in Q&A section',
    impact: 'Medium',
    detail: 'Answer common parking, walk-in, warranty, and price-range questions directly on your profile.',
  },
  {
    id: 'gbp-16',
    category: 'Reviews & Ranking',
    title: 'Consistent weekly review velocity (3–7+ reviews/week)',
    impact: 'Critical',
    detail: 'Google weighs recent 30-day review velocity far more than dormant 5-year-old reviews.',
  },
  {
    id: 'gbp-17',
    category: 'Reviews & Ranking',
    title: 'Specific product/service keywords inside customer reviews',
    impact: 'Critical',
    detail: 'Guide happy customers to mention actual services (e.g., "keratin treatment", "painless dental care", "SSD upgrade").',
  },
  {
    id: 'gbp-18',
    category: 'Reviews & Ranking',
    title: '100% owner replies within 24 hours',
    impact: 'High',
    detail: 'Respond warmly to every review (both positive and critical) mentioning your business city naturally.',
  },
  {
    id: 'gbp-19',
    category: 'Reviews & Ranking',
    title: 'Compliant private resolution loop for 1–3 star complaints',
    impact: 'Critical',
    detail: 'Give unhappy customers a fast way to reach the manager on site before a temporary hiccup harms your public rating.',
  },
  {
    id: 'gbp-20',
    category: 'Reviews & Ranking',
    title: 'Monthly neighborhood rank tracking across 1–5 km radius',
    impact: 'Medium',
    detail: 'Check local pack positions for core keywords from multiple nearby streets, not just right inside your store.',
  },
];

interface Props {
  mode: SeoToolMode;
  onSwitchMode: (mode: SeoToolMode) => void;
  onNavigateHome: () => void;
  onStartOnboarding: () => void;
  onNavigateLogin: () => void;
  onNavigateBlog: (slug?: string) => void;
}

export const SeoToolsPage: React.FC<Props> = ({
  mode,
  onSwitchMode,
  onNavigateHome,
  onStartOnboarding,
  onNavigateLogin,
  onNavigateBlog,
}) => {
  // Interactive Checklist State
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kindlyrate_gbp_checklist_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['gbp-1', 'gbp-2'];
  });
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  // Review Link & QR Generator State
  const [storeName, setStoreName] = useState('Apex Dental & Care');
  const [placeInput, setPlaceInput] = useState('');
  const [copiedDirectUrl, setCopiedDirectUrl] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('kindlyrate_gbp_checklist_v1', JSON.stringify(checkedIds));
    } catch {}
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const scorePct = Math.round((checkedIds.length / GBP_CHECKLIST_ITEMS.length) * 100);

  const categories = ['ALL', 'Profile Setup', 'Services & Info', 'Photos & Posts', 'Reviews & Ranking'];
  const visibleItems = useMemo(
    () =>
      activeCategory === 'ALL'
        ? GBP_CHECKLIST_ITEMS
        : GBP_CHECKLIST_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  // Extract Place ID or clean direct write-review link
  const generatedReviewUrl = useMemo(() => {
    const raw = placeInput.trim();
    if (!raw) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(storeName || 'Your Business Name')}`;
    }
    if (raw.startsWith('ChIJ') && !raw.includes(' ')) {
      return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(raw)}`;
    }
    const pidMatch = raw.match(/placeid=([A-Za-z0-9_-]+)/i);
    if (pidMatch) {
      return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(pidMatch[1])}`;
    }
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      return raw;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(raw)}`;
  }, [placeInput, storeName]);

  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&color=0f172a&bgcolor=ffffff&data=${encodeURIComponent(
    generatedReviewUrl
  )}`;

  const handleCopyUrl = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(generatedReviewUrl);
      setCopiedDirectUrl(true);
      setTimeout(() => setCopiedDirectUrl(false), 2000);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--text)' }}>
      {/* Clean Top Bar */}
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
              onNavigateHome();
            }}
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
          >
            <KindlyRateBrand iconSize={32} fontSize={20} />
          </a>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              onClick={onNavigateHome}
              className="btn btn-secondary hide-on-phone"
              style={{ fontSize: '13px', padding: '7px 14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={14} /> Home
            </button>
            <button type="button" onClick={onNavigateLogin} className="btn btn-secondary" style={{ fontSize: '13px', padding: '7px 14px' }}>
              Sign In
            </button>
            <button type="button" onClick={onStartOnboarding} className="btn btn-primary" style={{ fontSize: '13px', padding: '7px 16px' }}>
              Get Smart Stand
            </button>
          </div>
        </div>
      </header>

      <main className="landing-section-wrap" style={{ paddingTop: '32px', paddingBottom: '80px', maxWidth: '1040px' }}>
        {/* Tool Switcher Pills */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '28px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => onSwitchMode('checklist')}
            className={`btn ${mode === 'checklist' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '13.5px', padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <ClipboardList size={16} />
            <span>20-Point GBP Checklist</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('generator')}
            className={`btn ${mode === 'generator' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '13.5px', padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <QrCode size={16} />
            <span>Free Review Link &amp; QR Generator</span>
          </button>
        </div>

        {mode === 'checklist' ? (
          <div>
            {/* Checklist Header */}
            <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 32px' }}>
              <span className="badge badge-primary">Free Local SEO Audit Tool · Updated 2026</span>
              <h1 className="serif" style={{ fontSize: 'clamp(26px, 4.5vw, 40px)', fontWeight: 700, color: '#0f172a', margin: '12px 0 12px', lineHeight: 1.2 }}>
                20-Point Google Business Profile Optimization Checklist
              </h1>
              <p style={{ fontSize: '15.5px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Audit your Google Business Profile step by step. Check off items you have already completed to calculate your Local 3-Pack readiness score. Progress saves automatically in your browser.
              </p>
            </div>

            {/* Live Audit Score Card */}
            <div
              className="card"
              style={{
                padding: '22px 24px',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                background: '#ffffff',
              }}
            >
              <div style={{ flex: '1 1 260px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                    Profile Optimization Score ({checkedIds.length} / {GBP_CHECKLIST_ITEMS.length} completed)
                  </span>
                  <span className="kpi-value" style={{ fontSize: '22px', fontWeight: 800, color: scorePct >= 80 ? 'var(--success)' : 'var(--primary)' }}>
                    {scorePct}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'var(--surface-container)', borderRadius: '999px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${scorePct}%`,
                      height: '100%',
                      background: scorePct >= 80 ? 'var(--success)' : 'var(--primary)',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn btn-secondary"
                  style={{ fontSize: '13px', padding: '8px 14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Printer size={14} /> Print Audit
                </button>
                <button
                  type="button"
                  onClick={() => setCheckedIds([])}
                  className="btn btn-secondary"
                  style={{ fontSize: '13px', padding: '8px 14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <RotateCcw size={14} /> Reset
                </button>
              </div>
            </div>

            {/* Category Tabs */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`stat-pill ${activeCategory === cat ? 'stat-pill-primary' : 'stat-pill-neutral'}`}
                  style={{ cursor: 'pointer', padding: '7px 14px', fontSize: '12.5px', border: '1px solid var(--border)' }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Interactive Checklist Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '40px' }}>
              {visibleItems.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: checked ? '#f0fdf4' : '#ffffff',
                      border: `1.5px solid ${checked ? '#86efac' : 'var(--border)'}`,
                      borderRadius: '12px',
                      padding: '16px 18px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item.id)}
                      style={{
                        width: '20px',
                        height: '20px',
                        marginTop: '2px',
                        accentColor: '#15803d',
                        flexShrink: 0,
                        cursor: 'pointer',
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 700, fontSize: '15px', color: checked ? '#166534' : '#0f172a', textDecoration: checked ? 'line-through' : 'none' }}>
                          {item.title}
                        </span>
                        <span
                          className="stat-pill"
                          style={{
                            fontSize: '10.5px',
                            background: item.impact === 'Critical' ? '#fef2f2' : item.impact === 'High' ? '#fff7ed' : '#f1f5f9',
                            color: item.impact === 'Critical' ? '#b91c1c' : item.impact === 'High' ? '#c2410c' : '#475569',
                          }}
                        >
                          {item.impact} Impact · {item.category}
                        </span>
                      </div>
                      <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                        {item.detail}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            {/* Generator Header */}
            <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 32px' }}>
              <span className="badge badge-primary">Free Counter Poster &amp; Link Tool</span>
              <h1 className="serif" style={{ fontSize: 'clamp(26px, 4.5vw, 40px)', fontWeight: 700, color: '#0f172a', margin: '12px 0 12px', lineHeight: 1.2 }}>
                Free Google Review Link &amp; Counter QR Generator
              </h1>
              <p style={{ fontSize: '15.5px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Create a clean printable QR code pointing straight to your Google Maps review box. No sign-up required to test.
              </p>
            </div>

            <div className="hero-split-grid" style={{ alignItems: 'start', gap: '28px', marginBottom: '48px' }}>
              <div className="card" style={{ padding: '24px' }}>
                <div className="form-group">
                  <label className="form-label">Business Display Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder="e.g., Green Leaf Cafe"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Google Place ID or Direct Review Link (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={placeInput}
                    onChange={(e) => setPlaceInput(e.target.value)}
                    placeholder="Paste ChIJ... Place ID or Google Maps link"
                  />
                  <div style={{ fontSize: '12px', color: 'var(--text-subtle)', marginTop: '6px' }}>
                    Paste your Google Place ID (starts with ChIJ) for a direct 1-tap review box URL, or enter your store name to generate a Maps search link.
                  </div>
                </div>

                <div style={{ background: 'var(--surface-container)', borderRadius: '10px', padding: '12px', border: '1px solid var(--border)', marginBottom: '16px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Generated Review URL
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#0f172a', wordBreak: 'break-all', fontFamily: 'monospace' }}>
                    {generatedReviewUrl}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button type="button" onClick={handleCopyUrl} className="btn btn-primary" style={{ flex: 1 }}>
                    {copiedDirectUrl ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copiedDirectUrl ? 'Copied URL' : 'Copy Review Link'}</span>
                  </button>
                  <a
                    href={generatedReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ textDecoration: 'none' }}
                  >
                    <ExternalLink size={15} /> Test Link
                  </a>
                </div>
              </div>

              {/* Printable Counter Card Preview */}
              <div className="card printable-tent-area" style={{ padding: '28px', textAlign: 'center', background: '#ffffff' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                  <GoogleLogo size={18} />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Review Us On Google
                  </span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  {storeName || 'Your Business Name'}
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '18px' }}>
                  Scan with your phone camera to share your feedback in 15 seconds.
                </p>

                <div style={{ display: 'inline-block', padding: '12px', border: '2px solid #0f172a', borderRadius: '14px', background: '#ffffff', marginBottom: '18px' }}>
                  <img
                    src={qrImageSrc}
                    alt={`Google Review QR Code for ${storeName}`}
                    width={200}
                    height={200}
                    style={{ display: 'block', borderRadius: '6px' }}
                  />
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn btn-secondary"
                    style={{ fontSize: '13px' }}
                  >
                    <Printer size={15} /> Print Counter Card
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upgrade Bridge Card */}
        <div
          style={{
            background: '#18181b',
            color: '#ffffff',
            borderRadius: '16px',
            padding: 'clamp(22px, 4vw, 32px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '620px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: '#fed7aa', marginBottom: '8px' }}>
              <ShieldCheck size={15} /> Want higher review conversion + 1-star protection?
            </div>
            <h2 className="serif" style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', margin: '0 0 8px' }}>
              Static QR links still lose unhappy 1-star guests &amp; customers who hate typing
            </h2>
            <p style={{ fontSize: '14px', color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>
              KindlyRate smart stands draft natural keyword-rich reviews for happy buyers in 15 seconds and route dissatisfied 1–3 star complaints privately to your manager first.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" onClick={onStartOnboarding} className="btn btn-primary" style={{ padding: '12px 22px', fontWeight: 700 }}>
              Start ₹79 Trial <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => onNavigateBlog('google-business-profile-optimization-checklist-2026')}
              className="btn btn-secondary"
              style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              Read Full Guide
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

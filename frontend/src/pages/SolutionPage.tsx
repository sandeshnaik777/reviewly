import React, { useState } from 'react';
import { KindlyRateBrand, GoogleLogo, StarIcon } from '../components/Logos.js';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ShieldCheck,
  QrCode,
  TrendingUp,
  Smartphone,
  MapPin,
  Store,
  Utensils,
  Stethoscope,
  Scissors,
  ShoppingBag,
  MessageSquare,
} from 'lucide-react';

export type SolutionSlug =
  | '/google-review-stand'
  | '/google-maps-seo'
  | '/negative-review-shield'
  | '/google-reviews-for-restaurants'
  | '/google-reviews-for-clinics'
  | '/google-reviews-for-salons'
  | '/google-reviews-for-retail';

interface SolutionConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  heroStatLabel: string;
  heroStatValue: string;
  highlights: { title: string; desc: string }[];
  keywordsTitle: string;
  sampleKeywords: string[];
  sampleDraft: string;
  benefitsHeading: string;
  benefits: { label: string; metric: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedGuides: { title: string; slug: string }[];
  icon: 'qr' | 'maps' | 'shield' | 'restaurant' | 'clinic' | 'salon' | 'retail';
}

const SOLUTIONS: Record<SolutionSlug, SolutionConfig> = {
  '/google-review-stand': {
    eyebrow: 'NFC + QR Counter Hardware',
    title: 'Smart Google Review Stands for Counters, Desks & Tables',
    subtitle:
      'Collect verified 5-star Google Maps reviews right at checkout. Embedded NTAG213 NFC tap plus high-contrast dynamic QR code that opens on any phone in 2 seconds.',
    ctaLabel: 'Order Custom Stand from ₹79',
    heroStatLabel: 'Average Scan-to-Review Rate',
    heroStatValue: '48.2%',
    icon: 'qr',
    highlights: [
      {
        title: 'Dual NFC Tap + Dynamic Vector QR',
        desc: 'iPhone and Android users tap once with NFC or point their camera at the QR code. Works in Chrome and Safari with zero app downloads.',
      },
      {
        title: 'Live Dynamic Routing',
        desc: 'Unlike static NFC cards locked to one fixed URL, KindlyRate stands update keywords, counter labels, and Google links anytime from your dashboard.',
      },
      {
        title: '5 Counter Templates & Custom Brand Colors',
        desc: 'Customize Classic Counter, Frosted Acrylic, Dining Table Tent, Register Sticker, or Minimal Pure QR using your brand hex colors.',
      },
    ],
    keywordsTitle: 'What Customers See on Scan',
    sampleKeywords: ['Fast Checkout', 'Genuine Products', 'Helpful Staff', 'Clean Counter'],
    sampleDraft:
      'Stopped by for a quick pickup and was impressed by the billing speed and polite counter staff. Everything was clearly priced and packed neatly. Highly recommend checking this place out.',
    benefitsHeading: 'Why Physical Stands Beat SMS & WhatsApp Links',
    benefits: [
      { label: 'Scan Conversion', metric: '48.2%', detail: 'Versus 0.6%–3% on delayed SMS or WhatsApp blasts' },
      { label: 'Time to Complete', metric: '< 20 sec', detail: 'Tactile taps at checkout require zero typing effort' },
      { label: 'India & Global Ready', metric: 'Ships Fast', detail: 'Print-ready PDF studio included + laser-cut acrylic stands' },
    ],
    faqs: [
      {
        q: 'Do customers need NFC turned on to use the stand?',
        a: 'No. Every stand includes both an NTAG213 contactless NFC chip and a high-contrast QR code, so 100% of smartphones work immediately.',
      },
      {
        q: 'Can I track which billing counter or staff desk drives the most reviews?',
        a: 'Yes. Create separate stand links for Counter 1, Reception, or individual dining tables and view per-stand scans inside your dashboard.',
      },
      {
        q: 'Can I test KindlyRate before ordering physical acrylic stands?',
        a: 'Yes. Our Stand Studio generates printable 4x6 PDF/PNG stand inserts right away on our ₹79 Testing Pack so you can test at your counter today.',
      },
    ],
    relatedGuides: [
      { title: 'Google Review Cards & Smart NFC Stands: 2026 Buyer Guide', slug: 'google-review-cards-nfc-stands-complete-buyers-guide' },
      { title: 'Why On-Counter Stands Convert 16x Better Than SMS Links', slug: 'smart-nfc-qr-stands-vs-sms-whatsapp-review-requests' },
    ],
  },
  '/google-maps-seo': {
    eyebrow: 'Google Local 3-Pack Growth',
    title: 'Rank Higher on Google Maps Local 3-Pack with Real Review Velocity',
    subtitle:
      'Google ranks neighborhood businesses by review recency, star consistency, and keyword relevance. Build steady weekly review volume from verified walk-in customers.',
    ctaLabel: 'Boost Maps Ranking Today',
    heroStatLabel: 'Local Prominence Lift',
    heroStatValue: 'Rank #1–3',
    icon: 'maps',
    highlights: [
      {
        title: 'Consistent Rolling Velocity',
        desc: 'Google prioritizes businesses receiving steady daily and weekly reviews over older listings with stale historical feedback.',
      },
      {
        title: 'Natural Product & Service Keywords',
        desc: 'Prompt happy shoppers with custom tags for high-margin offerings so customer reviews organically reinforce local search relevance.',
      },
      {
        title: 'Neighborhood Geo-Grid Visibility',
        desc: 'Monitor how your shop ranks across nearby pincodes and track which keywords move your listing into the Local 3-Pack.',
      },
    ],
    keywordsTitle: 'High-Intent Local Keywords Injected Naturally',
    sampleKeywords: ['Transparent Pricing', 'Same-Day Service', 'Original Parts', 'Convenient Location'],
    sampleDraft:
      'Found them on Google Maps for an urgent same-day repair. Transparent pricing up front, genuine spare parts used, and finished in under an hour.',
    benefitsHeading: 'Google Maps Local 3-Pack Ranking Signals',
    benefits: [
      { label: 'Review Velocity', metric: '4–15 / wk', detail: 'Consistent authentic cadence signals active customer trust' },
      { label: 'Semantic Keywords', metric: '34% Weight', detail: 'Triggers bold "Mentions by reviewers" justifications on Google' },
      { label: '20-Point GBP Audit', metric: 'Free Tool', detail: 'Check your profile readiness using our free checklist' },
    ],
    faqs: [
      {
        q: 'How long does it take to move up into the Google Local 3-Pack?',
        a: 'Most local businesses notice steady movement in Map impressions within 3 to 6 weeks of consistent counter review velocity paired with complete GBP optimization.',
      },
      {
        q: 'Why do customer review keywords help SEO?',
        a: 'Google parses review text to verify what services you actually deliver well, often highlighting review quotes directly in search results.',
      },
    ],
    relatedGuides: [
      { title: '20-Point Google Business Profile Optimization Checklist (2026)', slug: 'google-business-profile-optimization-checklist-2026' },
      { title: 'Definitive Guide to Google Maps Local 3-Pack Rankings', slug: 'how-to-dominate-google-maps-local-3-pack-rankings-2026' },
    ],
  },
  '/negative-review-shield': {
    eyebrow: 'Compliant Feedback Recovery',
    title: 'Intercept 1-Star Complaints Privately Before They Hit Google Maps',
    subtitle:
      'Catch service hiccups, order mistakes, or wait-time frustration in real time. Route dissatisfied guests directly to your manager on WhatsApp while staying 100% compliant with Google policies.',
    ctaLabel: 'Protect Your Rating Now',
    heroStatLabel: 'Issues Resolved Privately',
    heroStatValue: '87%',
    icon: 'shield',
    highlights: [
      {
        title: 'Instant 1–3 Star Escalation',
        desc: 'When a guest rates below 4 stars, KindlyRate opens a polite private resolution message and alerts your floor manager right away.',
      },
      {
        title: '100% Google & FTC Policy Compliant',
        desc: 'We never lock or forcefully block users from Google. We provide a fast private customer support resolution channel alongside full freedom of choice.',
      },
      {
        title: 'Audit Trail & Recovery Metrics',
        desc: 'Review every intercepted ticket in your dashboard, record how staff resolved the issue, and keep your public rating above 4.7 stars.',
      },
    ],
    keywordsTitle: 'Private Resolution Categories Captured',
    sampleKeywords: ['Wait Time Delay', 'Order Mistake', 'Billing Clarification', 'Staff Follow-up'],
    sampleDraft:
      'Private Alert Sent to Manager: "Order #412 arrived cold at Table 4. Customer left phone number for immediate replacement before checkout."',
    benefitsHeading: 'Reputation Protection Without Policy Risk',
    benefits: [
      { label: 'Alert Speed', metric: 'Instant', detail: 'Delivered immediately to dashboard and manager WhatsApp' },
      { label: 'Policy Safety', metric: '100%', detail: 'Compliant resolution channel; zero fake gating tricks' },
      { label: 'Rating Stability', metric: '4.7★+', detail: 'Keeps minor human errors from damaging years of trust' },
    ],
    faqs: [
      {
        q: 'Does Google penalize this Negative Review Shield?',
        a: 'No. Prohibited review gating blocks unhappy visitors completely. KindlyRate routes dissatisfied feedback to immediate store management resolution while keeping access transparent.',
      },
      {
        q: 'What does a 1-3 star customer see?',
        a: 'They see a respectful apology from management with a fast box to describe what went wrong and leave their number so the owner can make it right on the spot.',
      },
    ],
    relatedGuides: [
      { title: 'What is Review Gating? Google 2026 Policy & Safe Alternatives', slug: 'does-google-penalize-review-gating-legal-truth' },
      { title: 'How to Remove or Dispute Fake 1-Star Google Reviews', slug: 'how-to-remove-fake-1-star-google-reviews-step-by-step' },
    ],
  },
  '/google-reviews-for-restaurants': {
    eyebrow: 'Restaurants, Cafes & Bakeries',
    title: 'Turn Dining Tables & Bill Folders into Daily 5-Star Google Reviews',
    subtitle:
      'Capture diner enthusiasm right after dessert and coffee—before third-party delivery delays dilute your dine-in reputation on Google Maps.',
    ctaLabel: 'Set Up Restaurant Stands',
    heroStatLabel: 'Used by Hospitality Outlets',
    heroStatValue: '320+ Venues',
    icon: 'restaurant',
    highlights: [
      {
        title: 'Table Tents & Bill Folder QR Inserts',
        desc: 'Place double-sided table tents alongside condiments or slip QR cards inside check presenters where diners wait 2 minutes to pay.',
      },
      {
        title: 'Menu & Dish Keyword Suggestions',
        desc: 'Encourage guests to highlight signature items like wood-fired pizza, specialty cold brew, rooftop seating, or family dining.',
      },
      {
        title: 'Private Table Recovery for Wrong Orders',
        desc: 'Catch cold food or slow kitchen tickets privately on the spot before a diner walks out and writes a 1-star review.',
      },
    ],
    keywordsTitle: 'Popular Dining Prompts',
    sampleKeywords: ['Wood-Fired Pizza', 'Friendly Server', 'Cozy Ambiance', 'Quick Service'],
    sampleDraft:
      'Came in for weekend dinner and loved the wood-fired sourdough pizza and cozy outdoor seating. Our server checked on us thoughtfully and food arrived piping hot.',
    benefitsHeading: 'Hospitality Results Across Active Partners',
    benefits: [
      { label: 'Table Scan Rate', metric: '34%', detail: 'When placed inside bill presenters or on tables' },
      { label: 'Dine-In Cushions', metric: '3x', detail: 'Offsets occasional late food-delivery app ratings' },
      { label: 'Per-Table Tracking', metric: 'Included', detail: 'Monitor which floor sections drive the most feedback' },
    ],
    faqs: [
      {
        q: 'Should we put stands on every dining table or at the billing counter?',
        a: 'Slipping a compact QR card inside every bill folder works best for full-service restaurants, while counter NFC stands excel at QSR cafes and bakeries.',
      },
    ],
    relatedGuides: [
      { title: 'How Restaurants Double Google Reviews Without Annoying Diners', slug: 'how-restaurants-double-google-reviews-without-annoying-diners' },
    ],
  },
  '/google-reviews-for-clinics': {
    eyebrow: 'Dental, Medical & Diagnostic Clinics',
    title: 'Build Verified Patient Trust on Google Maps for Your Clinic',
    subtitle:
      'Over 80% of new patients read local clinic reviews before booking. Collect ethical, privacy-safe 5-star reviews at your reception and pharmacy counter.',
    ctaLabel: 'Start Clinic Trial',
    heroStatLabel: 'Trusted Healthcare Practices',
    heroStatValue: '190+ Clinics',
    icon: 'clinic',
    highlights: [
      {
        title: 'Privacy-First Prompt Criteria',
        desc: 'Never ask patients to disclose sensitive medical details. Prompts highlight punctuality, clean clinic, caring doctor, and clear communication.',
      },
      {
        title: 'Reception & Discharge Desk Stands',
        desc: 'Frosted acrylic plaques sit cleanly on reception desks while patients collect prescriptions or schedule follow-up appointments.',
      },
      {
        title: 'Immediate Coordinator Alert on Wait Complaints',
        desc: 'Private 1–3 star routing notifies clinic managers immediately if a patient felt rushed or delayed.',
      },
    ],
    keywordsTitle: 'Ethical Clinic Feedback Tags',
    sampleKeywords: ['Caring Doctor', 'Hygienic Clinic', 'Painless Care', 'Minimal Wait'],
    sampleDraft:
      'Visited for a dental checkup and cleaning. Very hygienic clinic, punctual appointment with zero unnecessary waiting, and the doctor explained every step calmly.',
    benefitsHeading: 'Built for Modern Healthcare Practices',
    benefits: [
      { label: 'Patient Privacy', metric: '100% Safe', detail: 'Focuses strictly on hospitality, care, and clarity' },
      { label: 'Rating Recovery', metric: '3.3 -> 4.8★', detail: 'Helps silent happy patients balance occasional complaints' },
      { label: 'Multi-Doctor Links', metric: 'Supported', detail: 'Separate stands for dental, ortho, skin, or diagnostic wings' },
    ],
    faqs: [
      {
        q: 'Is patient information kept confidential?',
        a: 'Yes. Patients post reviews voluntarily from their own phones on Google, and prompts never request medical diagnoses or confidential health data.',
      },
    ],
    relatedGuides: [
      { title: 'The Healthcare & Dental Clinic Patient Review Playbook', slug: 'dental-medical-clinic-patient-google-reviews-playbook' },
    ],
  },
  '/google-reviews-for-salons': {
    eyebrow: 'Hair Studios, Spas & Beauty Parlours',
    title: 'Capture 5-Star Google Reviews Right at the Styling Mirror',
    subtitle:
      'Turn satisfied haircut, keratin, bridal, and spa clients into visible local reviews that win "best salon near me" searches across your neighborhood.',
    ctaLabel: 'Get Salon Review Stands',
    heroStatLabel: 'Average Client Walk-In Lift',
    heroStatValue: '+45%',
    icon: 'salon',
    highlights: [
      {
        title: 'Mirror Station & Nail Bar Stands',
        desc: 'Capture excitement right while the client admires their finished hair color or styling—before they rush back out into traffic.',
      },
      {
        title: 'Stylist-Specific Attribution',
        desc: 'Assign dedicated QR codes per senior stylist or therapist so your team sees who earns the most 5-star mentions.',
      },
      {
        title: 'High-Ticket Service SEO Tags',
        desc: 'Surface prompt chips for balayage, keratin smoothening, facials, and bridal packages that bring high-value bookings.',
      },
    ],
    keywordsTitle: 'High-Margin Beauty Keywords',
    sampleKeywords: ['Expert Stylist', 'Clean Salon', 'Hair Color', 'Relaxing Spa'],
    sampleDraft:
      'Booked a keratin and trim session after reading local reviews. Very hygienic studio, my stylist listened closely to what I wanted, and the finish looks super natural.',
    benefitsHeading: 'Designed for High-Retention Beauty Businesses',
    benefits: [
      { label: 'Stylist Leaderboard', metric: 'Built In', detail: 'Track 5-star review counts by staff chair' },
      { label: 'Treatment Discovery', metric: 'Local 3-Pack', detail: 'Ranks for profitable keratin, bridal & facial searches' },
      { label: 'Private Shade/Cut Recovery', metric: 'Instant', detail: 'Lets managers fix styling concerns before guests leave' },
    ],
    faqs: [
      {
        q: 'Can each stylist or therapy room have its own QR code?',
        a: 'Yes. Growth and Scale packs include multiple smart stands so every mirror station or cabin tracks its own performance.',
      },
    ],
    relatedGuides: [
      { title: 'How to Get More Google Reviews for Your Salon & Spa (2026 Guide)', slug: 'salon-spa-google-review-strategy-local-seo-dominance' },
    ],
  },
  '/google-reviews-for-retail': {
    eyebrow: 'Retail Shops, Electronics & Showrooms',
    title: 'Turn Billing Counter Footfall into High Store Ratings on Google',
    subtitle:
      'Capture verified 5-star store reviews during the 30-second UPI or card checkout pause at electronics, apparel, optical, jewellery, and auto showrooms.',
    ctaLabel: 'Deploy at Your Counter',
    heroStatLabel: 'Retail Stores Active',
    heroStatValue: '180+ Stores',
    icon: 'retail',
    highlights: [
      {
        title: 'Checkout Counter Ergonomics',
        desc: 'Sit your stand right next to the payment QR scanner or card machine so shoppers tap while items are being packed.',
      },
      {
        title: 'Product & Warranty Keyword Prompts',
        desc: 'Highlight genuine stock, transparent pricing, fast billing, and knowledgeable store associates.',
      },
      {
        title: 'Multi-Counter & Multi-Branch Ready',
        desc: 'Compare review capture across multiple billing desks or branch locations from a single owner account.',
      },
    ],
    keywordsTitle: 'Retail Buyer Keywords',
    sampleKeywords: ['Genuine Products', 'Fair Pricing', 'Fast Billing', 'Wide Collection'],
    sampleDraft:
      'Picked up a new laptop SSD upgrade and accessories here. Genuine sealed box with GST bill, reasonable pricing, and helpful staff at checkout.',
    benefitsHeading: 'Retail Performance at Point-of-Sale',
    benefits: [
      { label: 'Billing Window Capture', metric: '30 sec', detail: 'Uses natural checkout pause without holding up queues' },
      { label: 'Non-Branded Discovery', metric: '+320%', detail: 'Captures local shoppers searching "near me" terms' },
      { label: 'Pricing Starts At', metric: '₹79 / mo', detail: 'No agency retainers or per-review fees' },
    ],
    faqs: [
      {
        q: 'Does this work for multiple cash registers in one store?',
        a: 'Yes. You can label Counter 1, Counter 2, and Service Desk separately and print or order stands for each register.',
      },
    ],
    relatedGuides: [
      { title: 'Store Ratings & Retail Google Reviews: Physical Shops Guide', slug: 'retail-store-google-reviews-physical-shops-vs-ecommerce' },
    ],
  },
};

interface Props {
  slug: SolutionSlug;
  onNavigateHome: () => void;
  onStartOnboarding: () => void;
  onNavigateLogin: () => void;
  onNavigateBlog: (slug?: string) => void;
}

export const SolutionPage: React.FC<Props> = ({
  slug,
  onNavigateHome,
  onStartOnboarding,
  onNavigateLogin,
  onNavigateBlog,
}) => {
  const data = SOLUTIONS[slug] || SOLUTIONS['/google-review-stand'];
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>(data.sampleKeywords.slice(0, 2));

  const renderIcon = () => {
    const props = { size: 22, color: 'var(--primary)' };
    switch (data.icon) {
      case 'qr': return <QrCode {...props} />;
      case 'maps': return <MapPin {...props} />;
      case 'shield': return <ShieldCheck {...props} />;
      case 'restaurant': return <Utensils {...props} />;
      case 'clinic': return <Stethoscope {...props} />;
      case 'salon': return <Scissors {...props} />;
      case 'retail': return <ShoppingBag {...props} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--text)' }}>
      {/* Clean Top Header */}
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
            alignItems: 'center',
            justifyContent: 'space-between',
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={onNavigateHome}
              className="btn btn-secondary hide-on-phone"
              style={{ fontSize: '13px', padding: '7px 14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={14} /> All Solutions
            </button>
            <button
              type="button"
              onClick={onNavigateLogin}
              className="btn btn-secondary"
              style={{ fontSize: '13px', padding: '7px 14px' }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={onStartOnboarding}
              className="btn btn-primary"
              style={{ fontSize: '13px', padding: '7px 16px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
            >
              <span>Start Trial</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      <main className="landing-section-wrap" style={{ paddingTop: '36px', paddingBottom: '84px' }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ fontSize: '13px', color: 'var(--text-subtle)', marginBottom: '24px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <a href="/" onClick={(e) => { e.preventDefault(); onNavigateHome(); }} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a>
          <span>/</span>
          <span style={{ color: 'var(--text)', fontWeight: 600 }}>{data.eyebrow}</span>
        </nav>

        {/* Split Hero */}
        <section className="hero-split-grid" style={{ marginBottom: '64px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--primary-light)', border: '1px solid var(--primary-container)', padding: '6px 12px', borderRadius: '8px', fontSize: '12.5px', fontWeight: 700, color: 'var(--primary)', marginBottom: '16px' }}>
              {renderIcon()}
              <span>{data.eyebrow}</span>
            </div>

            <h1 className="serif" style={{ fontSize: 'clamp(28px, 5vw, 44px)', lineHeight: 1.15, fontWeight: 700, color: '#0f172a', marginBottom: '16px', letterSpacing: '-0.02em' }}>
              {data.title}
            </h1>

            <p style={{ fontSize: 'clamp(15.5px, 2.5vw, 17.5px)', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '26px', maxWidth: '580px' }}>
              {data.subtitle}
            </p>

            <div className="hero-cta-group" style={{ justifyContent: 'flex-start', marginBottom: '22px' }}>
              <button
                type="button"
                onClick={onStartOnboarding}
                className="btn btn-primary btn-lg"
                style={{ padding: '13px 24px', fontSize: '15px', fontWeight: 700 }}
              >
                <span>{data.ctaLabel}</span>
                <ArrowRight size={16} />
              </button>
              <a
                href="/pricing"
                className="btn btn-secondary btn-lg"
                style={{ padding: '13px 20px', fontSize: '14.5px', textDecoration: 'none' }}
              >
                Compare Packs
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', fontSize: '13px', color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Check size={14} color="var(--success)" /> Setup in 2 minutes
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Check size={14} color="var(--success)" /> Zero app downloads
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Check size={14} color="var(--success)" /> Plans from ₹79/mo
              </span>
            </div>
          </div>

          {/* Interactive Customer Flow Preview Card */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--border)',
              borderRadius: '18px',
              padding: '24px',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '14px', borderBottom: '1px solid var(--border-light)', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GoogleLogo size={18} />
                <span style={{ fontWeight: 700, fontSize: '14px' }}>{data.keywordsTitle}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-subtle)' }}>{data.heroStatLabel}</div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--primary)' }}>{data.heroStatValue}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '4px', marginBottom: '14px', alignItems: 'center' }}>
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} size={18} color="#d97706" />
              ))}
              <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-muted)', marginLeft: '6px' }}>
                Tap tags below to preview
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {data.sampleKeywords.map((kw) => {
                const active = selectedTags.includes(kw);
                return (
                  <button
                    key={kw}
                    type="button"
                    onClick={() =>
                      setSelectedTags((prev) =>
                        prev.includes(kw) ? prev.filter((item) => item !== kw) : [...prev, kw]
                      )
                    }
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                      background: active ? 'var(--primary-light)' : '#ffffff',
                      color: active ? 'var(--primary)' : 'var(--text-muted)',
                      minHeight: '34px',
                    }}
                  >
                    {kw}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                background: 'var(--background)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '14px',
                fontSize: '13.5px',
                lineHeight: 1.6,
                color: '#1e293b',
                marginBottom: '16px',
              }}
            >
              <div style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <MessageSquare size={12} color="var(--primary)" /> Suggested Customer Review
              </div>
              "{data.sampleDraft}"
            </div>

            <button
              type="button"
              onClick={onStartOnboarding}
              className="btn btn-primary btn-block"
              style={{ fontSize: '14px', fontWeight: 700 }}
            >
              Create This Stand for Your Business
            </button>
          </div>
        </section>

        {/* Key Capabilities */}
        <section style={{ marginBottom: '64px' }}>
          <h2 className="serif" style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700, marginBottom: '24px', color: '#0f172a' }}>
            Built for High-Trust In-Person Feedback
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
            {data.highlights.map((h, i) => (
              <div key={i} className="card" style={{ padding: '24px' }}>
                <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary)', marginBottom: '10px' }}>
                  0{i + 1}
                </div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '17px', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
                  {h.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Proof Metrics */}
        <section style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '16px', padding: 'clamp(22px, 4vw, 36px)', marginBottom: '64px' }}>
          <h2 className="serif" style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 700, marginBottom: '24px', color: '#0f172a' }}>
            {data.benefitsHeading}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {data.benefits.map((b, idx) => (
              <div key={idx} style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '16px' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-subtle)', marginBottom: '4px' }}>{b.label}</div>
                <div className="kpi-value" style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>{b.metric}</div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{b.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Guides & Free Tools */}
        <section style={{ marginBottom: '64px' }}>
          <h2 className="serif" style={{ fontSize: '24px', fontWeight: 700, marginBottom: '18px' }}>
            Helpful Guides &amp; Free Audit Tools
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {data.relatedGuides.map((g, i) => (
              <a
                key={i}
                href={`/blog/${g.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateBlog(g.slug);
                }}
                className="card"
                style={{ padding: '20px', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}
              >
                <span style={{ fontSize: '15.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.4 }}>{g.title}</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Read Playbook <ArrowRight size={14} />
                </span>
              </a>
            ))}
            <a
              href="/google-business-profile-checklist"
              className="card"
              style={{ padding: '20px', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px', background: 'var(--primary-light)', borderColor: 'var(--primary-container)' }}
            >
              <span style={{ fontSize: '15.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.4 }}>
                Free 20-Point Google Business Profile Optimization Checklist (2026)
              </span>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Launch Free Audit <ArrowRight size={14} />
              </span>
            </a>
          </div>
        </section>

        {/* Specific FAQs */}
        <section style={{ maxWidth: '820px', margin: '0 auto' }}>
          <h2 className="serif" style={{ fontSize: '26px', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
            Common Questions
          </h2>
          <div className="faq-grid">
            {data.faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={`faq-card ${isOpen ? 'open' : ''}`}>
                  <div className="faq-header" onClick={() => setOpenFaq(isOpen ? null : idx)}>
                    <span>{f.q}</span>
                    <ChevronDown
                      size={18}
                      color="var(--primary)"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease', flexShrink: 0 }}
                    />
                  </div>
                  {isOpen && <div className="faq-body">{f.a}</div>}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

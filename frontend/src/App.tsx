import React, { useState, useEffect, lazy, Suspense } from 'react';
import { api } from './services/api.js';
import { LandingPage } from './pages/LandingPage.js';
import { updatePageSeo } from './utils/seo.js';
import type { SolutionSlug } from './pages/SolutionPage.js';
import type { SeoToolMode } from './pages/SeoToolsPage.js';

// Code-split secondary & authenticated views so public landing/SEO pages load fast on mobile 4G
const CustomerReviewFlow = lazy(() =>
  import('./pages/CustomerReviewFlow.js').then((m) => ({ default: m.CustomerReviewFlow }))
);
const OnboardingWizard = lazy(() =>
  import('./pages/OnboardingWizard.js').then((m) => ({ default: m.OnboardingWizard }))
);
const BusinessDashboard = lazy(() =>
  import('./pages/BusinessDashboard.js').then((m) => ({ default: m.BusinessDashboard }))
);
const AdminDashboard = lazy(() =>
  import('./pages/AdminDashboard.js').then((m) => ({ default: m.AdminDashboard }))
);
const LoginPage = lazy(() =>
  import('./pages/LoginPage.js').then((m) => ({ default: m.LoginPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage.js').then((m) => ({ default: m.BlogPage }))
);
const ThankYouPage = lazy(() =>
  import('./pages/ThankYouPage.js').then((m) => ({ default: m.ThankYouPage }))
);
const CareersPage = lazy(() =>
  import('./pages/CareersPage.js').then((m) => ({ default: m.CareersPage }))
);
const SolutionPage = lazy(() =>
  import('./pages/SolutionPage.js').then((m) => ({ default: m.SolutionPage }))
);
const SeoToolsPage = lazy(() =>
  import('./pages/SeoToolsPage.js').then((m) => ({ default: m.SeoToolsPage }))
);

const SOLUTION_SLUGS: SolutionSlug[] = [
  '/google-review-stand',
  '/google-maps-seo',
  '/negative-review-shield',
  '/google-reviews-for-restaurants',
  '/google-reviews-for-clinics',
  '/google-reviews-for-salons',
  '/google-reviews-for-retail',
];

const PageFallback: React.FC = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', background: 'var(--background)' }}>
    <div className="spinner" style={{ borderTopColor: 'var(--primary)', borderColor: 'var(--border)' }} />
  </div>
);

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentBusiness, setCurrentBusiness] = useState<any>(null);
  const [view, setView] = useState<
    | 'landing'
    | 'solution'
    | 'seo-tool'
    | 'login'
    | 'onboarding'
    | 'dashboard'
    | 'admin'
    | 'customer'
    | 'blog'
    | 'thank-you'
    | 'careers'
  >('landing');
  const [solutionSlug, setSolutionSlug] = useState<SolutionSlug>('/google-review-stand');
  const [seoToolMode, setSeoToolMode] = useState<SeoToolMode>('checklist');
  const [customerSlug, setCustomerSlug] = useState<string>('');
  const [blogSlug, setBlogSlug] = useState<string>('');
  const [initialLandingSection, setInitialLandingSection] = useState<string>('');
  const [initialOnboardingStep, setInitialOnboardingStep] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  // Sync client-side SEO tags (Title, Canonical, Description)
  useEffect(() => {
    const path = window.location.pathname;
    const normalized = path.length > 1 ? path.replace(/\/+$/, '') : path;

    if (view === 'solution') {
      if (solutionSlug === '/google-review-stand') {
        updatePageSeo({
          title: 'Smart Google Review Stands (NFC + QR) for Countertops — KindlyRate',
          description:
            'Boost 5-star Google Maps reviews with KindlyRate acrylic smart QR & NFC counter stands. Customers tap or scan in 3 seconds. Custom designs start at ₹79.',
          path: '/google-review-stand',
        });
      } else if (solutionSlug === '/google-maps-seo') {
        updatePageSeo({
          title: 'Google Maps Local 3-Pack SEO & Review Velocity Software — KindlyRate',
          description:
            'Climb into the Google Maps Local 3-Pack with steady customer review velocity, semantic service keywords, and neighborhood rank tracking.',
          path: '/google-maps-seo',
        });
      } else if (solutionSlug === '/negative-review-shield') {
        updatePageSeo({
          title: 'Negative Review Shield — Intercept 1-Star Complaints Privately | KindlyRate',
          description:
            'Catch unhappy customer feedback before it hurts your public rating. Policy-compliant private resolution alerts sent directly to store managers.',
          path: '/negative-review-shield',
        });
      } else if (solutionSlug === '/google-reviews-for-restaurants') {
        updatePageSeo({
          title: 'Google Review Stands for Restaurants & Cafes — KindlyRate',
          description:
            'Turn diners into verified 5-star Google Maps reviews using table tents and bill-folder QR inserts for restaurants, cafes, and bakeries.',
          path: '/google-reviews-for-restaurants',
        });
      } else if (solutionSlug === '/google-reviews-for-clinics') {
        updatePageSeo({
          title: 'Google Reviews for Dental Clinics & Healthcare Practices — KindlyRate',
          description:
            'Build patient trust on Google Maps ethically. Smart reception desk stands and privacy-safe feedback prompts for clinics and doctors.',
          path: '/google-reviews-for-clinics',
        });
      } else if (solutionSlug === '/google-reviews-for-salons') {
        updatePageSeo({
          title: 'How to Get More Google Reviews for Salons & Spas — KindlyRate',
          description:
            'Capture 5-star client reviews right at the styling mirror. Stylist-level tracking and treatment keywords for hair salons and spas.',
          path: '/google-reviews-for-salons',
        });
      } else if (solutionSlug === '/google-reviews-for-retail') {
        updatePageSeo({
          title: 'Google Review Stands for Retail Stores & Showrooms — KindlyRate',
          description:
            'Increase store ratings on Google Maps at checkout. Smart billing counter QR & NFC stands for retail shops and electronics stores.',
          path: '/google-reviews-for-retail',
        });
      }
    } else if (view === 'seo-tool') {
      if (seoToolMode === 'checklist') {
        updatePageSeo({
          title: '20-Point Google Business Profile Optimization Checklist (2026 Free Audit)',
          description:
            'Free interactive 20-point Google Business Profile optimization & audit checklist for 2026. Check your categories, NAP, photos, and review velocity score live.',
          path: '/google-business-profile-checklist',
        });
      } else {
        updatePageSeo({
          title: 'Free Google Review Link & Printable Counter QR Code Generator — KindlyRate',
          description:
            'Generate your direct Google Maps write-a-review link and printable counter QR code free in seconds. No sign-up required.',
          path: '/google-review-link-generator',
        });
      }
    } else if (view === 'landing') {
      if (initialLandingSection === 'pricing' || normalized === '/pricing') {
        updatePageSeo({
          title: 'Pricing & Subscription Plans (From ₹79/mo) — KindlyRate',
          description:
            'Simple KindlyRate pricing: Testing Pack at ₹79, Growth Pack at ₹149/mo, and Scale Pro at ₹249/mo. Smart NFC QR counter stands, AI review drafting, and shield.',
          path: '/pricing',
        });
      } else if (initialLandingSection === 'features' || normalized === '/features') {
        updatePageSeo({
          title: 'Platform Features & Smart QR Stand Technology — KindlyRate',
          description:
            'Smart NFC & QR counter stands, natural customer review drafting, private negative feedback resolution, and Google Maps rank tracking.',
          path: '/features',
        });
      } else if (initialLandingSection === 'faq' || normalized === '/faq') {
        updatePageSeo({
          title: 'Frequently Asked Questions — KindlyRate',
          description:
            'Answers on how smart QR counter stands work, Google Maps policy compliance, pricing, and private negative feedback resolution.',
          path: '/faq',
        });
      } else {
        updatePageSeo({
          title: 'KindlyRate: Smart Google Review Stands & Local SEO Platform',
          description:
            'Collect verified 5-star Google Maps reviews at your counter with smart NFC & QR stands. Trusted by 876+ restaurants, clinics, salons, and retail stores. Plans start at ₹79.',
          path: '/',
        });
      }
    } else if (view === 'login') {
      updatePageSeo({
        title: 'Merchant Sign In — KindlyRate',
        description:
          'Sign in to your KindlyRate dashboard to track stand scans, customize review keywords, and manage customer feedback.',
        path: '/login',
      });
    } else if (view === 'onboarding') {
      updatePageSeo({
        title: 'Create Your Merchant Account — KindlyRate',
        description:
          'Set up your KindlyRate smart review stand in 2 minutes. Start collecting verified 5-star Google Maps reviews today.',
        path: '/signup',
      });
    } else if (view === 'blog' && !blogSlug) {
      updatePageSeo({
        title: 'Google Maps Local SEO Guides & Review Playbooks — KindlyRate Blog',
        description:
          'Practical playbooks on Google Business Profile checklists, review gating policies, NFC stands, and Local 3-Pack growth.',
        path: '/blog',
      });
    } else if (view === 'careers') {
      updatePageSeo({
        title: 'Careers at KindlyRate — Open Roles in Engineering, Sales & Product',
        description:
          'Explore career opportunities at KindlyRate across Engineering, Business Development, Product Design, and Operations.',
        path: '/careers',
      });
    }
  }, [view, solutionSlug, seoToolMode, initialLandingSection, blogSlug]);

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const path = window.location.pathname;
      const normalizedPath = path.length > 1 ? path.replace(/\/+$/, '') : path;

      if (normalizedPath === '/thank-you' || normalizedPath === '/success' || normalizedPath === '/order-confirmed') {
        setView('thank-you');
        return true;
      }
      if (normalizedPath === '/careers' || normalizedPath === '/jobs') {
        setView('careers');
        return true;
      }
      const match = path.match(/^\/r\/([^/]+)/);
      if (match && match[1]) {
        setCustomerSlug(match[1]);
        setView('customer');
        return true;
      }
      const blogMatch = path.match(/^\/blog(?:\/([^/]+))?/);
      if (blogMatch) {
        setBlogSlug(blogMatch[1] || '');
        setView('blog');
        return true;
      }
      if (normalizedPath === '/google-business-profile-checklist') {
        setSeoToolMode('checklist');
        setView('seo-tool');
        return true;
      }
      if (normalizedPath === '/google-review-link-generator') {
        setSeoToolMode('generator');
        setView('seo-tool');
        return true;
      }
      if (SOLUTION_SLUGS.includes(normalizedPath as SolutionSlug)) {
        setSolutionSlug(normalizedPath as SolutionSlug);
        setView('solution');
        return true;
      }
      if (normalizedPath === '/onboarding' || normalizedPath === '/signup' || normalizedPath === '/register' || normalizedPath === '/start') {
        setView('onboarding');
        return false;
      }
      if (normalizedPath === '/login' || normalizedPath === '/signin') {
        setView('login');
        return false;
      }
      if (normalizedPath === '/pricing') {
        setInitialLandingSection('pricing');
        setView('landing');
        return false;
      }
      if (normalizedPath === '/features') {
        setInitialLandingSection('features');
        setView('landing');
        return false;
      }
      if (normalizedPath === '/faq') {
        setInitialLandingSection('faq');
        setView('landing');
        return false;
      }
      setInitialLandingSection('');
      setView('landing');
      return false;
    };

    const stopEarly = syncRouteFromLocation();
    if (stopEarly) {
      setLoading(false);
    }

    const onPopState = () => syncRouteFromLocation();
    window.addEventListener('popstate', onPopState);

    // Handle Google OAuth callback redirect parameters
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get('token');
    const authError = urlParams.get('auth_error');
    const flowFromUrl = urlParams.get('flow');
    const stepParam = urlParams.get('step');

    if (stepParam) {
      const parsedStep = parseInt(stepParam, 10);
      if (!isNaN(parsedStep)) {
        setInitialOnboardingStep(parsedStep);
      }
    }

    if (flowFromUrl === 'onboarding') {
      setView('onboarding');
      if (!stepParam) {
        setInitialOnboardingStep(2);
      }
    }

    if (tokenFromUrl) {
      localStorage.setItem('kindlyrate_token', tokenFromUrl);
      localStorage.setItem('kindlyreview_token', tokenFromUrl);
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    if (authError) {
      if (authError === 'google_not_configured') {
        alert('Google OAuth Setup Required: Please add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to your environment variables.');
      } else {
        console.warn('[GoogleAuth] OAuth callback notice:', authError);
      }
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const hasToken =
      typeof localStorage !== 'undefined' &&
      Boolean(
        tokenFromUrl ||
          localStorage.getItem('kindlyrate_token') ||
          localStorage.getItem('kindlyreview_token') ||
          localStorage.getItem('reviewly_token')
      );

    if (!hasToken) {
      setLoading(false);
      return () => window.removeEventListener('popstate', onPopState);
    }

    api
      .getMe()
      .then((res) => {
        if (res?.user) {
          setCurrentUser(res.user);
          if (res.user.role === 'PLATFORM_ADMIN') {
            setView('admin');
          } else if (res.businesses && res.businesses.length > 0 && flowFromUrl !== 'onboarding') {
            setCurrentBusiness(res.businesses[0]);
            setView('dashboard');
          } else {
            setView('onboarding');
            setInitialOnboardingStep((prev) => prev || 2);
          }
        }
      })
      .catch(() => {
        // Not authenticated or token expired
      })
      .finally(() => {
        setLoading(false);
      });

    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleLoginSuccess = (user: any, businesses: any[]) => {
    setCurrentUser(user);
    if (user.role === 'PLATFORM_ADMIN') {
      setView('admin');
      window.history.pushState({}, '', '/');
    } else if (businesses && businesses.length > 0) {
      setCurrentBusiness(businesses[0]);
      setView('dashboard');
      window.history.pushState({}, '', '/');
    } else {
      setInitialOnboardingStep(2);
      setView('onboarding');
      window.history.pushState({}, '', '/onboarding');
    }
  };

  const handleOnboardingComplete = (business: any) => {
    setCurrentBusiness(business);
    setView('dashboard');
    window.history.pushState({}, '', '/');
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {}
    setCurrentUser(null);
    setCurrentBusiness(null);
    setView('landing');
  };

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setInitialLandingSection('');
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateBlog = (slug?: string) => {
    if (slug) {
      window.history.pushState({}, '', `/blog/${slug}`);
      setBlogSlug(slug);
    } else {
      window.history.pushState({}, '', '/blog');
      setBlogSlug('');
    }
    setView('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateSolution = (slug: SolutionSlug) => {
    window.history.pushState({}, '', slug);
    setSolutionSlug(slug);
    setView('solution');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateSeoTool = (mode: SeoToolMode) => {
    const path = mode === 'checklist' ? '/google-business-profile-checklist' : '/google-review-link-generator';
    window.history.pushState({}, '', path);
    setSeoToolMode(mode);
    setView('seo-tool');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <PageFallback />;
  }

  return (
    <Suspense fallback={<PageFallback />}>
      {view === 'customer' && customerSlug ? (
        <CustomerReviewFlow slug={customerSlug} />
      ) : view === 'thank-you' ? (
        <ThankYouPage
          businessName={currentBusiness?.name}
          onNavigateDashboard={() => {
            if (currentBusiness) {
              setView('dashboard');
              window.history.pushState({}, '', '/');
            } else {
              setView('login');
              window.history.pushState({}, '', '/login');
            }
          }}
          onNavigateHome={navigateHome}
        />
      ) : view === 'admin' && currentUser?.role === 'PLATFORM_ADMIN' ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : view === 'dashboard' && currentBusiness ? (
        <BusinessDashboard
          businessId={currentBusiness.id}
          initialBusiness={currentBusiness}
          onLogout={handleLogout}
          onSwitchBusiness={() => {}}
        />
      ) : view === 'onboarding' ? (
        <OnboardingWizard
          onComplete={handleOnboardingComplete}
          onNavigateLogin={() => setView('login')}
          onNavigateHome={navigateHome}
          currentUser={currentUser}
          initialStep={initialOnboardingStep}
        />
      ) : view === 'login' ? (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onNavigateRegister={() => setView('onboarding')}
          onNavigateHome={navigateHome}
        />
      ) : view === 'blog' ? (
        <BlogPage
          initialSlug={blogSlug}
          onNavigateHome={navigateHome}
          onStartOnboarding={() => setView('onboarding')}
          onNavigateLogin={() => setView('login')}
        />
      ) : view === 'careers' ? (
        <CareersPage
          onNavigateHome={navigateHome}
          onStartOnboarding={() => setView('onboarding')}
          onNavigateLogin={() => setView('login')}
        />
      ) : view === 'solution' ? (
        <SolutionPage
          slug={solutionSlug}
          onNavigateHome={navigateHome}
          onStartOnboarding={() => setView('onboarding')}
          onNavigateLogin={() => setView('login')}
          onNavigateBlog={navigateBlog}
        />
      ) : view === 'seo-tool' ? (
        <SeoToolsPage
          mode={seoToolMode}
          onSwitchMode={navigateSeoTool}
          onNavigateHome={navigateHome}
          onStartOnboarding={() => setView('onboarding')}
          onNavigateLogin={() => setView('login')}
          onNavigateBlog={navigateBlog}
        />
      ) : (
        <LandingPage
          onStartOnboarding={() => setView('onboarding')}
          onNavigateLogin={() => setView('login')}
          initialSection={initialLandingSection}
          onNavigateBlog={navigateBlog}
          onNavigateCareers={() => {
            window.history.pushState({}, '', '/careers');
            setView('careers');
          }}
          onNavigateSolution={navigateSolution}
          onNavigateSeoTool={navigateSeoTool}
        />
      )}
    </Suspense>
  );
};

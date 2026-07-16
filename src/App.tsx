import { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Sparkles, 
  Clock, 
  HelpCircle,
  MapPin,
  Flame,
  CheckCircle,
  Cpu,
  Bookmark,
  MessageCircle,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Theme } from './types';
import ThemeToggle from './components/ThemeToggle';
import Dashboard from './components/Dashboard';
import SpaGallery from './components/SpaGallery';
import Pricing from './components/Pricing';
import FAQAccordion from './components/FAQAccordion';
import BackToTop from './components/BackToTop';
import SpaLocationMap from './components/SpaLocationMap';
import ClientReviews from './components/ClientReviews';
import LoyaltyPoints from './components/LoyaltyPoints';
import ConnectWithUs from './components/ConnectWithUs';
import HeaderSearch from './components/HeaderSearch';
import InteractiveTherapyCalculator from './components/InteractiveTherapyCalculator';
import GiftCardSystem from './components/GiftCardSystem';
import WellnessBlog from './components/WellnessBlog';
import OfferTicker from './components/OfferTicker';
import LiveStatusIndicator from './components/LiveStatusIndicator';
import BookingHistory from './components/BookingHistory';
import VIPMembership from './components/VIPMembership';
import MeetOurTherapists from './components/MeetOurTherapists';
import SpaOpeningHours from './components/SpaOpeningHours';
import WellnessAssessment from './components/WellnessAssessment';
import SpaVideoBanner from './components/SpaVideoBanner';
import SpaDayChecklist from './components/SpaDayChecklist';
import BookingReminder from './components/BookingReminder';
import SpaJourneyTimeline from './components/SpaJourneyTimeline';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LanguageSelector from './components/LanguageSelector';
import MahipalpurSpaCopy from './components/MahipalpurSpaCopy';
import LiveWaitlist from './components/LiveWaitlist';

function AppContent() {
  const { t, language } = useLanguage();

  // Read initial theme preference from localStorage or default to dark
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app-ui-theme') as Theme;
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'dark'; // Dark Black mode default
  });

  // Track the actual OS theme choice
  const [systemActualTheme, setSystemActualTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  // Clock state for real-time human time indicators
  const [currentTime, setCurrentTime] = useState<string>('');

  // Floating feedback Toast notification HUD
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: 'light' | 'dark' }>({
    show: false,
    msg: '',
    type: 'light'
  });

  const showToast = (targetTheme: 'light' | 'dark') => {
    setToast({
      show: true,
      msg: `Shortcut: Ambient atmosphere tuned to ${targetTheme === 'dark' ? 'Midnight dark' : 'Amber light'} mode`,
      type: targetTheme
    });
  };

  // Automatically fade out toast after 2.5 seconds
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }));
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  // 1. Listen for system theme media query changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      setSystemActualTheme(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, []);

  // Keyboard shortcut listener: Ctrl + D or Command + D
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isKeyD = e.key && e.key.toLowerCase() === 'd';
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      
      if (isCtrlOrCmd && isKeyD) {
        e.preventDefault();
        
        setTheme((prevTheme) => {
          const next: Theme = prevTheme === 'dark' ? 'light' : 'dark';
          showToast(next);
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // 2. Track clock update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // 3. Apply the theme choice to root document node & persist
  const resolvedTheme = theme;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = window.document.documentElement;
    
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    localStorage.setItem('app-ui-theme', theme);
  }, [theme, resolvedTheme]);

  return (
    <div 
      id="app-viewport" 
      className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-500 font-sans relative overflow-x-hidden"
    >
      {/* Toast Notification HUD */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-4.5 py-2.5 rounded-full shadow-lg border backdrop-blur-md transition-all duration-300
              bg-white/95 border-neutral-200 text-neutral-900 
              dark:bg-neutral-900/95 dark:border-neutral-850 dark:text-white"
          >
            <div className={`p-1 rounded-full ${toast.type === 'dark' ? 'bg-indigo-500/15 text-indigo-505' : 'bg-amber-500/15 text-amber-505'}`}>
              {toast.type === 'dark' ? <Moon className="w-3.5 h-3.5 text-indigo-500" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
            </div>
            <span className="text-xs font-semibold font-display tracking-tight">
              {toast.msg}
            </span>
            <div className="flex items-center gap-1 pl-1 border-l border-neutral-200 dark:border-neutral-800">
              <kbd className="px-1.5 py-0.5 text-[9px] font-sans font-semibold text-neutral-800 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700/60 rounded">
                {typeof navigator !== 'undefined' && /Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'}
              </kbd>
              <span className="text-[10px] text-neutral-400">+</span>
              <kbd className="px-1.5 py-0.5 text-[9px] font-sans font-semibold text-neutral-800 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700/60 rounded">D</kbd>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative luxury background glows */}
      <div className="absolute top-0 left-0 right-0 h-[450px] bg-linear-to-b from-amber-500/5 to-transparent dark:from-indigo-500/5 pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-amber-500/5 dark:bg-indigo-500/4 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container Workspace */}
      <div id="content-boundary" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        
        {/* Luxury Spa Global Header */}
        <header id="app-header" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-neutral-200/60 dark:border-neutral-900">
          <div className="text-left">
            <div className="flex items-center gap-2.5">
              <span className="p-2.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-xl flex items-center justify-center transition-colors shadow-sm shrink-0">
                <Sun className="w-5 h-5 text-amber-400 animate-spin-slow dark:hidden" />
                <Moon className="w-5 h-5 text-indigo-400 hidden dark:block" />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight font-display text-neutral-950 dark:text-white flex items-center gap-1.5 flex-wrap">
                  {t('brandTitle')} <span className="text-xs font-semibold px-2.5 py-0.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-full font-mono">{t('brandLocation')}</span>
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  {t('brandSub')}
                </p>
              </div>
            </div>
          </div>

          {/* Theme choices, clock & shortcut help pill */}
          <div className="flex items-center flex-wrap sm:flex-nowrap gap-4 justify-between sm:justify-end w-full sm:w-auto">
            
            <HeaderSearch />
            
            {/* WhatsApp Quick Call Button in header */}
            <a
              href="https://wa.me/919310699132?text=Hello%20Russian%20Spa%20in%20Aerocity%20Mahipalpur%2C%20I%20would%2520like%2520to%2520inquire%2520about%2520booking%2520a%2520luxury%252520session."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-xs font-semibold shadow-md hover:shadow-emerald-500/20 transition-all font-sans cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 animate-pulse" />
              <span>{t('whatsappText')}</span>
            </a>

            {/* Language Selector Dropdown widget built dynamically */}
            <LanguageSelector />

            {/* Time helper */}
            <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 rounded-full text-xs font-mono text-neutral-500 dark:text-neutral-400 shadow-xs">
              <Clock className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
              <span>{currentTime ? currentTime : t('syncing')}</span>
            </div>

            {/* Core Theme Toggle Controller */}
            <ThemeToggle 
              currentTheme={theme} 
              onChangeTheme={setTheme} 
              systemActualTheme={systemActualTheme} 
            />

            {/* Profile badge */}
            <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 pl-2 pr-3 py-1 rounded-full text-xs font-medium text-neutral-700 dark:text-neutral-300 shadow-xs">
              <div className="w-6 h-6 rounded-full bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 flex items-center justify-center font-bold text-[10px]">
                RS
              </div>
              <span className="hidden sm:inline">{language === 'hi' ? 'एयरोसिटी डेस्क' : 'Aerocity Desk'}</span>
            </div>
          </div>
        </header>

        {/* Rotating live offer ticker */}
        <div className="mb-6">
          <OfferTicker />
        </div>

        {/* Spa App Main Workspace */}
        <main id="app-workspace" className="space-y-8">

          {/* Cinematic Brand Introduction Loop Video Player */}
          <section id="spa-video-introduction">
            <SpaVideoBanner />
          </section>

          {/* Real-time Room Availability & Virtual Hold block system */}
          <section id="spa-interactive-dashboard-active" className="pt-2">
            <LiveStatusIndicator />
          </section>

          {/* Persuasive Copywriting and Treatment Benefits Section with instant CTAs */}
          <section id="mahipalpur-spa-exclusive-copy" className="pt-2">
            <MahipalpurSpaCopy />
          </section>

          {/* Live Waitlist station for available therapists and bypass access */}
          <section id="spa-live-waitlist-station" className="pt-2">
            <LiveWaitlist />
          </section>
          
          {/* Trio highlight banners detailing actual treatment principles */}
          <section id="spa-highlights" className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            
            <div className="p-5 bg-white dark:bg-neutral-900/60 border border-neutral-200/75 dark:border-neutral-800/60 rounded-2xl relative overflow-hidden shadow-xs">
              <div className="flex gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display text-neutral-900 dark:text-neutral-100">Absolute Tension Dissolution</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                    Premium therapist strokes paired with custom aromatherapy oils to restore oxygen and block tension in deep muscle fibers.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white dark:bg-neutral-900/60 border border-neutral-200/75 dark:border-neutral-800/60 rounded-2xl relative overflow-hidden shadow-xs">
              <div className="flex gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Flame className="w-5 h-5 text-indigo-500 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display text-neutral-900 dark:text-neutral-100">Aerocity Luxury Steam Room</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                    Hot herbal mist opens skin pores to eliminate toxic elements. Followed by a revitalizing high-pressure thermal detox shower.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white dark:bg-neutral-900/60 border border-neutral-200/75 dark:border-neutral-800/60 rounded-2xl relative overflow-hidden shadow-xs">
              <div className="flex gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display text-neutral-900 dark:text-neutral-100">Instant VIP Booking</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                    Secure your therapeutic slot in seconds. Or call us directly on WhatsApp to customize your sensory wellness packages.
                  </p>
                </div>
              </div>
            </div>

          </section>

          {/* Diagnostic Active Wellness Assessment & Consultant */}
          <section id="spa-wellness-assessment" className="pt-2">
            <WellnessAssessment />
          </section>

          {/* Interactive 5-Step Spa Journey Timeline */}
          <section id="spa-journey-timeline" className="pt-2">
            <SpaJourneyTimeline />
          </section>

          {/* Interactive Pricing Tiers Card Deck */}
          <section id="spa-pricing-tiers" className="pt-2">
            <Pricing />
          </section>

          {/* Custom Therapy Combination & Live Pricing Calculator widget */}
          <section id="spa-therapy-calculator" className="pt-2">
            <InteractiveTherapyCalculator />
          </section>

          {/* Expert Siberian Senior Therapists Roster */}
          <section id="spa-experts-team" className="pt-2">
            <MeetOurTherapists />
          </section>

          {/* Luxury Loyalty Points Pass & 5th Visit Free tracker */}
          <section id="spa-loyalty-club" className="pt-2">
            <LoyaltyPoints />
          </section>

          {/* Tier-based Subscription Display & monthly VIP membership collection */}
          <section id="spa-vip-memberships" className="pt-2">
            <VIPMembership />
          </section>

          {/* User's simulated Booking history list tracking their wellness process */}
          <section id="spa-wellness-journey" className="pt-2">
            <BookingHistory />
          </section>

          {/* Somatic Session Protection & Active Appointment Calendar Reminders */}
          <section id="spa-appointment-reminders" className="pt-2">
            <BookingReminder />
          </section>
          
          {/* Digital Gift Card Generator Studio */}
          <section id="spa-gift-cards" className="pt-2">
            <GiftCardSystem />
          </section>

          {/* Luxury Room Customizer & Slot dispatcher dashboard */}
          <section id="interactive-dashboard-workspace">
            <Dashboard currentTheme={resolvedTheme} />
          </section>

          {/* Premium Interative Masonry Photo Gallery Showcase */}
          <section id="spa-masonry-gallery" className="pt-2">
            <SpaGallery />
          </section>

          {/* Premium Social Proof Client Reviews & Ratings Testimonials stream */}
          <section id="spa-client-reviews" className="pt-2">
            <ClientReviews />
          </section>

          {/* Scientific Wellness Blogs & Client Education */}
          <section id="spa-wellness-blog" className="pt-2">
            <WellnessBlog />
          </section>

          {/* Immersion Preparation Protocol & Interactive Packing List Checklist */}
          <section id="spa-immersion-checklist" className="pt-2">
            <SpaDayChecklist />
          </section>

          {/* Verified Trust & Booking FAQ Accordion section */}
          <section id="spa-trust-faqs" className="pt-2">
            <FAQAccordion />
          </section>

          {/* Daily Operational Sessions & Opening Hours and Live Counter */}
          <section id="spa-opening-sessions" className="pt-2">
            <SpaOpeningHours />
          </section>

          {/* Interactive stylized landmark maps of Aerocity & Mahipalpur */}
          <section id="spa-location-map" className="pt-2">
            <SpaLocationMap />
          </section>

          {/* Quick Informational Tips on spa health benefits and layout architecture */}
          <section id="interactive-guide" className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/75 dark:border-neutral-800/80 rounded-2xl text-left transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl shrink-0">
                <Bookmark className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white font-display">
                  Russian Spa Aerocity &amp; Luxury Spa Mahipalpur: Pure Posture Rejuvenation
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-4xl">
                  Sitting through prolonged flights or tight corporate hours (near the premium hotels of IGI Airport Aerocity and Mahipalpur Delhi) locks up pelvic nodes and shoulder girdles. Our certified therapists apply ancient oriental pressure strokes to melt post-travel lactic blockages.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 pt-2.5 text-xs font-mono text-neutral-600 dark:text-neutral-400 border-t border-neutral-100 dark:border-neutral-800/60">
                  <div className="space-y-1">
                    <p className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                      <span>Certified Russian &amp; International Care</span>
                    </p>
                    <p className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                      <span>Fully private premium single luxury units</span>
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      <span>Premium Eucalyptus Steam rooms</span>
                    </p>
                    <p className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      <span>Volcanic basalts heat therapy options</span>
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                      <span>Hotkeys toggle style: <kbd className="bg-neutral-100 dark:bg-neutral-850 px-1 rounded text-amber-500 font-bold">Ctrl/Cmd + D</kbd></span>
                    </p>
                    <p className="flex gap-2 items-center">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      <span>WhatsApp Instant Booking Support</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </main>

        {/* Pulsating Floating WhatsApp Action Button in Bottom Right */}
        <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-2">
          {/* Support Tooltip hint */}
          <div className="bg-neutral-900 text-white text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl border border-neutral-800/80 backdrop-blur-xs select-none max-w-xs text-right animate-bounce">
            🔥 Book Aerocity VIP Session!
          </div>
          <a
            href="https://wa.me/919310699132?text=Hello%20Russian%20Spa%20in%20Aerocity%20Mahipalpur%2C%20I%20would%20like%2520to%2520book%2520a%2520luxury%2520Full%2520Body%2520Massage%2520or%2520Steam%2520 session.%2520Please%2520confirm%2520availability%2520for%2520today."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-4 bg-emerald-500 dark:bg-emerald-600 hover:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all duration-300 scale-105 hover:scale-110 active:scale-95 group relative overflow-hidden"
          >
            {/* Absolute wave rings */}
            <span className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-all duration-500 rounded-full"></span>
            
            <MessageCircle className="w-6 h-6 shrink-0 relative z-10" />
            <span className="text-xs font-bold font-sans tracking-wide pr-1 relative z-10 hidden sm:inline whitespace-nowrap">
              WhatsApp 9310699132
            </span>
          </a>
        </div>

      {/* Back to Top Smooth Scroll trigger HUD */}
      <BackToTop />

      {/* Social media connections stream */}
      <ConnectWithUs />

      {/* Global Footer */}
      <footer id="app-footer" className="mt-8 pt-6 border-t border-neutral-200/50 dark:border-neutral-900 text-center text-xs text-neutral-400 dark:text-neutral-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono">
            Location: <span className="text-neutral-700 dark:text-neutral-300 font-semibold">Aerocity Luxury Spa Zone &amp; Mahipalpur, Delhi, IN</span>
          </p>
          <p className="flex items-center gap-1 font-mono">
            Russian Spa in Aerocity &amp; luxury Spa mahipalpur © 2026. All luxury wellness reserved.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

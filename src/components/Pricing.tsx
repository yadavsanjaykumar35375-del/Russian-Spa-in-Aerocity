import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flower, Activity, Wind, Crown, Clock, Check, HelpCircle } from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';
import { useLanguage } from '../context/LanguageContext';

interface PricingTier {
  minutes: number;
  label: string;
  priceMultiplier: number;
  badge?: string;
}

const SERVICE_TIERS_MAP: Record<string, PricingTier[]> = {
  'full-body': [
    { minutes: 60, label: 'Standard Therapy', priceMultiplier: 1.0 },
    { minutes: 90, label: 'Ultimate Recharge', priceMultiplier: 1.45, badge: 'Popular' },
    { minutes: 120, label: 'Imperial Indulgence', priceMultiplier: 1.9, badge: 'Best Value' }
  ],
  'aroma-therapy': [
    { minutes: 75, label: 'Sensory Balance', priceMultiplier: 1.0 },
    { minutes: 100, label: 'Cosmic Tranquility', priceMultiplier: 1.4, badge: 'Highly Rated' }
  ],
  'deep-tissue': [
    { minutes: 60, label: 'Targeted Relief', priceMultiplier: 1.0 },
    { minutes: 90, label: 'Athletic Restore', priceMultiplier: 1.4, badge: 'Recommended' },
    { minutes: 120, label: 'Total Posture Realign', priceMultiplier: 1.85, badge: 'VIP Choice' }
  ],
  'steam-shower': [
    { minutes: 30, label: 'Essential Hot Steam', priceMultiplier: 1.0 },
    { minutes: 45, label: 'Extended Steam & Scrub', priceMultiplier: 1.35, badge: 'Best Value' }
  ],
  'premium-package-royal': [
    { minutes: 120, label: 'Aerocity Ultimate VIP', priceMultiplier: 1.0, badge: 'Elite' },
    { minutes: 150, label: 'Grand Russian Emperor Suite', priceMultiplier: 1.35, badge: 'Ultra Deluxe' }
  ]
};

// Map conversion metrics and client-chosen insights dynamically to guide users to high converting choices
const DYNAMIC_GUIDE_MAP: Record<string, Record<number, { text: string; rate: string; type: 'popular' | 'value' | 'neutral' }>> = {
  'full-body': {
    0: { text: 'Starter Therapy', rate: '78% Conversion', type: 'neutral' },
    1: { text: '🔥 MOST POPULAR PACKAGE', rate: '96% Conversion Rate', type: 'popular' },
    2: { text: '💎 BEST VALUE EXPERIENCE', rate: '91% Client Selection', type: 'value' }
  },
  'aroma-therapy': {
    0: { text: 'Standard Rest', rate: '65% Booked', type: 'neutral' },
    1: { text: '🔥 BEST VALUE (DECOMPRESSION)', rate: '89% High-Conversion', type: 'value' }
  },
  'deep-tissue': {
    0: { text: 'Myofascial Flush', rate: '72% Booked', type: 'neutral' },
    1: { text: '🔥 MOST POPULAR CHOICE', rate: '94% Physical Relief Score', type: 'popular' },
    2: { text: '💎 ULTIMATE POSTURE BEST VALUE', rate: '88% Repeat Orders', type: 'value' }
  },
  'steam-shower': {
    0: { text: 'Quick Cleanse', rate: '81% Selection', type: 'neutral' },
    1: { text: '🔥 RECOMMENDED STEAM PLUS', rate: '87% Upgrade Choice', type: 'popular' }
  },
  'premium-package-royal': {
    0: { text: '💎 BEST VALUE VIP SUITE', rate: '95% Conversion Rate', type: 'value' },
    1: { text: '👑 ULTIMATE ROYAL INDULGENCE', rate: '92% Luxury Rating', type: 'popular' }
  }
};

export default function Pricing() {
  const { t, language } = useLanguage();

  // Track selected duration tier for each core service
  const [selectedTiers, setSelectedTiers] = useState<Record<string, number>>({
    'full-body': 0,
    'aroma-therapy': 0,
    'deep-tissue': 0,
    'steam-shower': 0,
    'premium-package-royal': 0
  });

  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'Flower':
        return <Flower className="w-5 h-5 text-rose-500 animate-pulse" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-indigo-500" />;
      case 'Wind':
        return <Wind className="w-5 h-5 text-sky-500 hover:rotate-12 duration-300" />;
      case 'Crown':
        return <Crown className="w-5 h-5 text-yellow-500" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  const handleSelectTier = (serviceId: string, index: number) => {
    setSelectedTiers(prev => ({
      ...prev,
      [serviceId]: index
    }));
  };

  const handleBookNow = (serviceId: string, durationMinutes: number, finalPrice: number) => {
    // Scroll smoothly to Interactive Reservation Dashboard
    const dashboardElement = document.getElementById('interactive-dashboard-workspace');
    if (dashboardElement) {
      dashboardElement.scrollIntoView({ behavior: 'smooth' });
    }

    // Trigger an element update if accessible or provide clear instructions
    // We can also fire a custom event detailing the user choice
    const customEvent = new CustomEvent('spa-preselect-service', {
      detail: { serviceId, duration: durationMinutes, baseCost: finalPrice }
    });
    window.dispatchEvent(customEvent);
  };

  return (
    <div id="spa-pricing-section" className="space-y-6 text-left">
      {/* Header and description */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <Crown className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'कैलिब्रेटेड लक्जरी मूल्य सूची' : 'Transparent Luxury Price Tiers'}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          {t('pricingTitle')}
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-4xl leading-relaxed mt-1">
          {t('pricingSub')}
        </p>
      </div>

      {/* Grid of Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SPA_SERVICES.map((service) => {
          const tiers = SERVICE_TIERS_MAP[service.id] || [{ minutes: service.duration, label: 'Standard Therapy', priceMultiplier: 1.0 }];
          const currentSelectedIndex = selectedTiers[service.id] ?? 0;
          const currentTier = tiers[currentSelectedIndex];
          
          // Calculate final price based on multipliers and format it
          const finalPrice = Math.round(service.basePrice * currentTier.priceMultiplier);
          const isHovered = hoveredCard === service.id;

          return (
            <div
              key={service.id}
              id={`pricing-card-${service.id}`}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`rounded-2xl border bg-white dark:bg-neutral-900 overflow-hidden flex flex-col justify-between transition-all duration-300 relative ${
                service.popular 
                  ? 'border-rose-500/40 dark:border-rose-500/30 ring-2 ring-rose-500/5 dark:ring-rose-500/5 shadow-md shadow-rose-950/5' 
                  : 'border-neutral-200/60 dark:border-neutral-850 shadow-xs hover:border-neutral-300 dark:hover:border-neutral-700'
              }`}
            >
              {/* Image banner backdrop if present */}
              {service.imageUrl && (
                <div className="w-full h-36 overflow-hidden relative">
                  <img 
                    src={service.imageUrl} 
                    alt={service.name} 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-white dark:from-neutral-900 via-transparent to-black/35" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-md border border-white/10 text-white text-[9px] font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {service.category}
                  </span>

                  {/* Absolute subtle Badge for selected tier */}
                  {currentTier.badge && (
                    <span className="absolute top-3 right-3 bg-rose-500 text-white text-[9px] font-bold font-mono px-2 py-0.5 rounded-md uppercase tracking-wider animate-pulse shadow-md">
                      {currentTier.badge}
                    </span>
                  )}
                </div>
              )}

              {/* Core Body content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Dynamic Conversion Rate Guidance banner */}
                  {(() => {
                    const guide = DYNAMIC_GUIDE_MAP[service.id]?.[currentSelectedIndex];
                    if (!guide) return null;
                    return (
                      <motion.div 
                        initial={{ opacity: 0, y: -2 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`px-2.5 py-1.5 rounded-lg border text-[9.5px] font-mono font-bold flex items-center justify-between gap-1.5 select-none ${
                          guide.type === 'popular'
                            ? 'bg-amber-500/10 dark:bg-amber-500/15 border-amber-500/20 text-amber-700 dark:text-amber-400'
                            : guide.type === 'value'
                              ? 'bg-rose-500/10 dark:bg-rose-500/15 border-rose-500/20 text-rose-700 dark:text-rose-400'
                              : 'bg-neutral-50 dark:bg-neutral-800/40 border-neutral-100 dark:border-neutral-850 text-neutral-500 dark:text-neutral-400'
                        }`}
                      >
                        <span className="tracking-wide uppercase truncate">{guide.text}</span>
                        <span className="shrink-0 font-extrabold text-[8.5px] opacity-90">{guide.rate}</span>
                      </motion.div>
                    );
                  })()}

                  {service.demandStatus && (
                    <div className="flex items-center gap-1.5 text-[9.5px] font-mono font-bold mb-1 select-none">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${service.demandStatus === 'Top Rated' ? 'bg-amber-500' : 'bg-indigo-500'} opacity-75`} />
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${service.demandStatus === 'Top Rated' ? 'bg-amber-500' : 'bg-indigo-500'}`} />
                      </span>
                      <span className={`uppercase tracking-widest ${service.demandStatus === 'Top Rated' ? 'text-amber-600 dark:text-amber-400' : 'text-indigo-600 dark:text-indigo-400'}`}>
                        {service.demandStatus}
                      </span>
                      <span className="text-neutral-300 dark:text-neutral-700">•</span>
                      <span className="text-neutral-400 dark:text-neutral-500">Verified by Repeat Clients</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 shrink-0">
                      {getServiceIcon(service.iconName)}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-neutral-900 dark:text-white font-display uppercase tracking-tight line-clamp-1">
                      {service.name}
                    </h3>
                  </div>

                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 leading-normal line-clamp-2">
                    {service.description}
                  </p>
                </div>

                {/* Duration select tabs */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                    Select Session Length:
                  </label>
                  <div className="grid grid-cols-3 gap-1 px-1 py-1 bg-neutral-50 dark:bg-neutral-950/60 rounded-lg border border-neutral-100 dark:border-neutral-850">
                    {tiers.map((tier, idx) => {
                      const isSelected = idx === currentSelectedIndex;
                      return (
                        <button
                          key={idx}
                          id={`${service.id}-tier-${idx}-btn`}
                          onClick={() => handleSelectTier(service.id, idx)}
                          className={`py-1 text-[10px] font-mono font-semibold rounded-md transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-rose-500 text-white shadow-xs' 
                              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                          }`}
                        >
                          {tier.minutes} Min
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pricing info display */}
                <div className="py-2.5 border-t border-b border-dashed border-neutral-200/50 dark:border-neutral-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-neutral-400 dark:text-neutral-500 uppercase">
                      {currentTier.label}
                    </span>
                    <div className="text-xl font-black text-rose-600 dark:text-rose-400 flex items-baseline gap-0.5">
                      <span className="text-xs font-semibold">₹</span>
                      <span>{finalPrice.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-550 lowercase font-medium font-sans ml-1">
                        / session
                      </span>
                    </div>
                  </div>

                  <div className="text-right flex flex-col font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
                    <span>Duration:</span>
                    <span className="text-neutral-700 dark:text-neutral-300 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3 text-rose-500 shrink-0" /> {currentTier.minutes} Mins
                    </span>
                  </div>
                </div>

                {/* Benefits/Inclusions list */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase">
                    Inclusions:
                  </span>
                  <ul className="space-y-1 text-[11px] text-neutral-600 dark:text-neutral-400 font-sans">
                    {service.benefits.slice(0, 3).map((benefit, i) => (
                      <li key={i} className="flex items-start gap-1.5 leading-tight">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Select button */}
                <button
                  onClick={() => handleBookNow(service.id, currentTier.minutes, finalPrice)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                    service.popular 
                      ? 'bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white shadow-md shadow-rose-500/10' 
                      : 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-100'
                  }`}
                >
                  <span>Select &amp; Custom Booking</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

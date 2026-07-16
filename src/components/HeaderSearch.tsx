import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, MapPin, HelpCircle, Command, X, SlidersHorizontal, Eye, ChevronRight, Navigation } from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';

interface SearchItem {
  id: string;
  title: string;
  category: 'services' | 'landmarks' | 'faqs';
  subtitle: string;
  targetId: string;
  eventName?: string;
  keywords: string[];
}

const SEARCH_DATABASE: SearchItem[] = [
  // Services
  {
    id: 'full-body',
    title: 'Royal Full Body Massage',
    category: 'services',
    subtitle: 'Signature massage with moderate compression & custom therapeutic balms',
    targetId: 'spa-pricing-tiers',
    keywords: ['full body', 'massage', 'royal', 'therapist', 'posture', 'fatigue', 'aroma']
  },
  {
    id: 'aroma-therapy',
    title: 'Uplifting Aroma Therapy',
    category: 'services',
    subtitle: 'Pure essential oils (sandalwood, lavender) for complete nervous system relief',
    targetId: 'spa-pricing-tiers',
    keywords: ['aroma', 'oil', 'lavender', 'lemongrass', 'neural', 'insomnia', 'stress', 'therapy']
  },
  {
    id: 'deep-tissue',
    title: 'Targeted Deep Tissue Massage',
    category: 'services',
    subtitle: 'Intense physical pressure targeting posture pain, knots & workout stiffness',
    targetId: 'spa-pricing-tiers',
    keywords: ['deep tissue', 'muscle', 'knots', 'workout', 'lactic', 'stiffness', 'joints', 'pain', 'massage']
  },
  {
    id: 'steam-shower',
    title: 'Herbal Steam & Detox Shower',
    category: 'services',
    subtitle: 'Eucalyptus respiratory mist followed by warm high-pressure rain shower',
    targetId: 'spa-pricing-tiers',
    keywords: ['steam', 'shower', 'sauna', 'detox', 'eucalyptus', 'mist', 'respiratory', 'pores']
  },
  {
    id: 'premium-package-royal',
    title: 'Russian Elite Premium Aerocity Package',
    category: 'services',
    subtitle: '120-Min package: Deep Tissue, Aroma, Luxury Scrub, and private Steam Saunas',
    targetId: 'spa-pricing-tiers',
    keywords: ['russian', 'elite', 'package', 'aerocity', 'scandic', 'steam', 'ritual', 'double']
  },

  // Landmarks
  {
    id: 'igi-airport',
    title: 'IGI Airport Terminal 3',
    category: 'landmarks',
    subtitle: 'Delhi airport travel connections — Direct cab road routes (6 mins)',
    targetId: 'spa-location-map',
    eventName: 'map-select-landmark',
    keywords: ['airport', 'terminal', 't3', 'flight', 'igi', 'transit', 'cab', 'delhi', 'road']
  },
  {
    id: 'aerocity-metro',
    title: 'Aerocity Metro Station',
    category: 'landmarks',
    subtitle: 'Airport Express high-speed train link — Access track (3 mins commute)',
    targetId: 'spa-location-map',
    eventName: 'map-select-landmark',
    keywords: ['metro', 'train', 'station', 'transit', 'express', 'railway', 'commute']
  },
  {
    id: 'pullman-hotel',
    title: 'Pullman & Novotel Hotels (Aerocity)',
    category: 'landmarks',
    subtitle: 'Luxury guest hub in Aerocity — Walk paths to our main cabin (2 mins)',
    targetId: 'spa-location-map',
    eventName: 'map-select-landmark',
    keywords: ['pullman', 'novotel', 'hotel', 'stay', 'guest', 'accommodation', 'aerocity']
  },
  {
    id: 'jwm-hotel',
    title: 'JW Marriott Luxury Hotel',
    category: 'landmarks',
    subtitle: 'Premium Marriott sector adjacent to our modern private block (2 mins)',
    targetId: 'spa-location-map',
    eventName: 'map-select-landmark',
    keywords: ['marriott', 'jw', 'hotel', 'stay', 'elite', 'hospitality', 'suites']
  },
  {
    id: 'russian-spa-primary',
    title: 'Russian Spa Aerocity (Main Desk)',
    category: 'landmarks',
    subtitle: 'Our central luxury reception lobby and private wellness sanctuary',
    targetId: 'spa-location-map',
    eventName: 'map-select-landmark',
    keywords: ['main desk', 'lobby', 'russian', 'center', 'aerocity', 'primary', 'reception']
  },
  {
    id: 'mahipalpur-annex',
    title: 'Mahipalpur Elite Annex Gate',
    category: 'landmarks',
    subtitle: 'Secondary suite block on Mahipalpur main highway road (4 mins)',
    targetId: 'spa-location-map',
    eventName: 'map-select-landmark',
    keywords: ['mahipalpur', 'annex', 'gate', 'secondary', 'branch', 'highway', 'road']
  },
  {
    id: 'seo-mahipalpur-hub',
    title: 'Russian Spa Mahipalpur (Luxury Spa in Mahipalpur)',
    category: 'landmarks',
    subtitle: 'NH-8 Highway access zone - Rated premier spa region',
    targetId: 'spa-seo-coverage-panel',
    keywords: ['russian spa mahipalpur', 'mahipalpur', 'luxury spa in mahipalpur', 'sco', 'seo', 'ranking']
  },
  {
    id: 'seo-aerocity-hub',
    title: 'Russian Spa in Aerocity',
    category: 'landmarks',
    subtitle: 'Our Central premium and elite Siberian wellness hub',
    targetId: 'spa-seo-coverage-panel',
    keywords: ['russian spa in aerocity', 'aerocity', 'vip', 'center', 'luxury']
  },
  {
    id: 'seo-vasantkunj-hub',
    title: 'Russian Spa Vasant Kunj',
    category: 'landmarks',
    subtitle: 'Elite South Delhi wellness region with priority therapist rosters',
    targetId: 'spa-seo-coverage-panel',
    keywords: ['russian spa vasant kunj', 'vasant kunj', 'south delhi', 'lounge']
  },
  {
    id: 'seo-dwarka-hub',
    title: 'Russian Spa in Dwarka',
    category: 'landmarks',
    subtitle: 'Sub-city express connectivity with Airport Metro lines',
    targetId: 'spa-seo-coverage-panel',
    keywords: ['russian spa in dwarka', 'dwarka', 'metro', 'express']
  },

  // FAQs
  {
    id: 'faq-certifications',
    title: 'Certified Russian & International Therapists',
    category: 'faqs',
    subtitle: 'Questions on therapist qualifications, screening & professional massage skills',
    targetId: 'spa-trust-faqs',
    eventName: 'faq-select-item',
    keywords: ['therapists', 'certified', 'certification', 'training', 'standards', 'conduct', 'massager']
  },
  {
    id: 'faq-location-details',
    title: 'How far is the spa from standard hotel blocks?',
    category: 'faqs',
    subtitle: 'Details on distance, airport pickup availability & private VIP parking passage',
    targetId: 'spa-trust-faqs',
    eventName: 'faq-select-item',
    keywords: ['distance', 'minutes', 'far', 'location', 'parking', 'vip', 'airport', 'hotels']
  },
  {
    id: 'faq-booking-process',
    title: 'Securing Slots instantly via WhatsApp Dispatch',
    category: 'faqs',
    subtitle: 'Details on WhatsApp fast hotline dispatcher and priority scheduling',
    targetId: 'spa-trust-faqs',
    eventName: 'faq-select-item',
    keywords: ['whatsapp', 'dispatcher', 'phone', 'call', 'book', 'hotline', 'schedule', 'fee']
  },
  {
    id: 'faq-steam-shower-included',
    title: 'Are Steam Saunas & disposable towels free?',
    category: 'faqs',
    subtitle: 'Information about complimentary steam bath access and high hygiene standards',
    targetId: 'spa-trust-faqs',
    eventName: 'faq-select-item',
    keywords: ['towels', 'steam', 'sauna', 'shower', 'free', 'cost', 'included', 'no hidden', 'price']
  },
  {
    id: 'faq-sanitization-safety',
    title: 'Clinical chamber sanitization & cleaning protocols',
    category: 'faqs',
    subtitle: 'Verification of sealed fresh sheets and 15-Min disinfection routine between guests',
    targetId: 'spa-trust-faqs',
    eventName: 'faq-select-item',
    keywords: ['hygiene', 'safety', 'clean', 'linens', 'sheets', 'disinfection', 'spray', 'sanitization']
  },
  {
    id: 'faq-couples-and-custom',
    title: 'Do you support Couples VIP suites?',
    category: 'faqs',
    subtitle: 'Details on double-beds, dual therapy packages and customizable aromatherapy',
    targetId: 'spa-trust-faqs',
    eventName: 'faq-select-item',
    keywords: ['couples', 'double', 'bed', 'friends', 'partners', 'customized', 'aromatherapy']
  },
  {
    id: 'journey-history-tracker',
    title: 'Wellness Journey Log & Booking History',
    category: 'faqs',
    subtitle: 'Monitor accumulated hours, logged sessions, branch consistency and relaxation level and notes',
    targetId: 'spa-wellness-journey',
    keywords: ['journey', 'history', 'tracker', 'logged', 'sessions', 'accumulated', 'hours', 'ranking', 'notes', 'feedback']
  },
  {
    id: 'vip-memberships-finder',
    title: 'VIP Membership & Monthly Subscriptions',
    category: 'faqs',
    subtitle: 'Sign up for Russian Siberian Bronze, Gold or Romanov Platinum plans for priority booking and free steam',
    targetId: 'spa-vip-memberships',
    keywords: ['vip', 'membership', 'subscription', 'monthly', 'quarterly', 'perks', 'bronze', 'gold', 'platinum', 'unlimited', 'steam']
  },
  {
    id: 'spa-operational-sessions-hours',
    title: 'Daily Action Timings & Branch Opening Hours',
    category: 'faqs',
    subtitle: 'Daily operational hours (Aerocity: 9:00 AM - 11:30 PM & Mahipalpur: 10:00 AM - 11:00 PM) with real-time status tracker',
    targetId: 'spa-opening-sessions',
    keywords: ['timing', 'timings', 'hours', 'operational', 'sessions', 'opening hours', 'open', 'closed', 'schedule', 'timetable', 'weekend', 'sunday', 'happy hour', 'clock', 'time']
  },
  {
    id: 'wellness-assessment-diagnostic',
    title: '3-Minute Siberian Wellness Assessment & Survey Quiz',
    category: 'faqs',
    subtitle: 'Answer 3 life-stress questions to receive instant custom treatment & Siberian certified therapist recommendations',
    targetId: 'spa-wellness-assessment',
    keywords: ['survey', 'questionnaire', 'assessment', 'quiz', 'stress', 'fatigue', 'pain', 'recommendation', 'personalized', 'diagnosis', 'advisor', 'evaluation', 'questions']
  },
  {
    id: 'spa-immersion-checklist-finder',
    title: 'Luxury Immersion Checklist & Packing Guide',
    category: 'faqs',
    subtitle: 'Download or interact with our list of pre-massage tips (avoid meals, hydrate) and siberian banya packing rules',
    targetId: 'spa-immersion-checklist',
    keywords: ['checklist', 'pack', 'packing', 'bring', 'meals', 'eat', 'clothing', 'swimwear', 'bag', 'protocol', 'aftercare', 'hydration', 'tips', 'prepare', 'download', 'print']
  },
  {
    id: 'spa-video-intro-trailer',
    title: 'Siberian Luxury Sanctum Cinematic Video Trailer',
    category: 'faqs',
    subtitle: 'Watch our live video introduction showing deep hot-stone preparations and botanical banya saunas',
    targetId: 'spa-video-introduction',
    keywords: ['video', 'media', 'movie', 'preview', 'trailer', 'intro', 'cinematic', 'watch', 'look', 'streaming', 'clip', 'live view']
  },
  {
    id: 'spa-booking-reminder-finder',
    title: 'Siberian Session Retention & Calendar Reminders',
    category: 'faqs',
    subtitle: 'Synchronize your secured appointment on Google Calendar, download standard iCal (.ics) files, or set active browser push notifications',
    targetId: 'spa-appointment-reminders',
    keywords: ['reminder', 'alarm', 'remind', 'calendar', 'google calendar', 'ical', 'ics', 'notification', 'push', 'alert', 'clock', 'time', 'appointment', 'reliability']
  },
  {
    id: 'therapists-list-finder',
    title: 'Meet Our Senior Russian Therapists & Certifications',
    category: 'faqs',
    subtitle: 'Review Katia, Anya, Elena or Dmitry for customized Siberian balneotherapy and deep somatic massage',
    targetId: 'spa-experts-team',
    keywords: ['therapist', 'therapists', 'staff', 'expert', 'masseur', 'certified', 'katia', 'anya', 'elena', 'dmitry', 'specialist', 'certifications', 'saint petersburg', 'siberian']
  },
  // Blog / Wellness Chronicles
  {
    id: 'blog-deep-tissue-science',
    title: 'Wellness Article: The Science of Deep Tissue Massage',
    category: 'faqs',
    subtitle: 'Physiological guide on how deep pressure releases lactic acid and relaxes knots',
    targetId: 'spa-wellness-blog',
    keywords: ['science', 'biological', 'lactic', 'adhesions', 'circulation', 'knots', 'muscle', 'fascia', 'injury', 'healing']
  },
  {
    id: 'blog-steam-therapy-lungs',
    title: 'Wellness Article: Thermal Steam & Vaso-expansion',
    category: 'faqs',
    subtitle: 'Scientific benefits of eucalyptus steam inhalation and pore detoxification',
    targetId: 'spa-wellness-blog',
    keywords: ['steam', 'sauna', 'vasodilation', 'respiration', 'pores', 'lungs', 'congestion', 'detox', 'inflammation']
  }
];

export default function HeaderSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Global key listener (Pressing '/' anywhere opens search, unless in input)
  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      
      if (e.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Filter the database
  const filteredResults = query.trim() === '' 
    ? [] 
    : SEARCH_DATABASE.filter(item => {
        const queryLower = query.toLowerCase();
        const titleMatch = item.title.toLowerCase().includes(queryLower);
        const subtitleMatch = item.subtitle.toLowerCase().includes(queryLower);
        const keywordMatch = item.keywords.some(k => k.toLowerCase().includes(queryLower));
        return titleMatch || subtitleMatch || keywordMatch;
      });

  // Keep index clamp-safe
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Handle keyboard list navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || filteredResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredResults.length) % filteredResults.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      triggerSelectResult(filteredResults[selectedIndex]);
    }
  };

  const triggerSelectResult = (item: SearchItem) => {
    setIsOpen(false);
    setQuery('');
    
    // 1. Fire Custom State-change events if required
    if (item.eventName && item.id) {
      window.dispatchEvent(new CustomEvent(item.eventName, { detail: item.id }));
    }

    // 2. Scroll smoothly to target HTML section
    setTimeout(() => {
      const targetElement = document.getElementById(item.targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Add a gorgeous flash background style cue to denote high correlation
        targetElement.classList.add('ring-4', 'ring-rose-500/20');
        setTimeout(() => {
          targetElement.classList.remove('ring-4', 'ring-rose-500/20');
        }, 1800);
      }
    }, 150);
  };

  return (
    <div 
      id="header-global-search-container" 
      ref={searchContainerRef} 
      className="relative w-full sm:w-64 max-w-sm"
      onKeyDown={handleKeyDown}
    >
      {/* Search Input Trigger */}
      <div className="relative">
        <label htmlFor="global-header-search-input" className="sr-only">Search Services & FAQs</label>
        <input
          id="global-header-search-input"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search treatments, hotels, FAQs..."
          className="w-full text-xs font-sans pl-8.5 pr-14 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-300/40 dark:border-neutral-800 rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-900 dark:text-neutral-100 transition-colors"
        />
        <Search className="w-3.5 h-3.5 text-neutral-450 dark:text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        
        {/* Helper Badge indicator keyboard keys */}
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 select-none pointer-events-none">
          {query.length > 0 ? (
            <button 
              type="button" 
              onClick={(e) => {
                e.stopPropagation();
                setQuery('');
                setIsOpen(false);
              }}
              className="p-1 rounded-md text-neutral-400 hover:text-rose-500 cursor-pointer pointer-events-auto"
            >
              <X className="w-3 h-3" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[8px] font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-200 dark:bg-neutral-950 border border-neutral-300/30 dark:border-neutral-850 rounded">
              /
            </kbd>
          )}
        </div>
      </div>

      {/* Popover overlay dropdown for query results */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 sm:left-auto sm:-right-40 md:right-0 w-[calc(100vw-2rem)] sm:w-[460px] top-full mt-2.5 bg-white dark:bg-neutral-950 border border-neutral-250 dark:border-neutral-850 rounded-2xl shadow-2xl z-[120] overflow-hidden backdrop-blur-md"
          >
            {/* Quick Header info status */}
            <div className="px-4.5 py-3 border-b border-neutral-150 dark:border-neutral-850/70 bg-neutral-50 dark:bg-neutral-950/80 flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span className="flex items-center gap-1">
                <Command className="w-3.5 h-3.5 text-rose-500" />
                <span>RUSSIAN SPA INTELLIGENT DISPATCH</span>
              </span>
              <span>
                {filteredResults.length} matches found
              </span>
            </div>

            {/* Content area */}
            <div className="max-h-[360px] overflow-y-auto p-2.5 divide-y divide-neutral-100 dark:divide-neutral-850 scrollbar-thin">
              {query.trim() === '' ? (
                /* Interactive initial advice suggestions list */
                <div className="py-4 px-3 space-y-3">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-rose-500 uppercase block">
                    Recommended Quick Searches
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      { l: 'Royal Full Body', q: 'full body' },
                      { l: 'Russian package', q: 'russian elite' },
                      { l: 'Therapist certification', q: 'certified' },
                      { l: 'Nearest 5-star Hotels', q: 'hotel' },
                      { l: 'Distance to IGI Airport', q: 'distance' },
                      { l: 'Eucalyptus Steam Bath', q: 'steam' }
                    ].map(rec => (
                      <button
                        key={rec.l}
                        onClick={() => {
                          setQuery(rec.q);
                          inputRef.current?.focus();
                        }}
                        className="py-2 px-3 text-left rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 text-neutral-700 dark:text-neutral-300 hover:border-rose-500/30 dark:hover:border-rose-550/30 hover:bg-rose-500/5 transition-all text-[11px] cursor-pointer flex justify-between items-center"
                      >
                        <span>{rec.l}</span>
                        <ChevronRight className="w-3 h-3 text-neutral-400 group-hover:text-rose-500" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredResults.length > 0 ? (
                /* Results List divided into category wrappers dynamically */
                <div className="space-y-1 py-1">
                  {filteredResults.map((result, idx) => {
                    const isSelected = indexClamp(idx) === selectedIndex;
                    
                    const getIconForCategory = (cat: string) => {
                      switch (cat) {
                        case 'services': return <Sparkles className="w-4 h-4 text-amber-500" />;
                        case 'landmarks': return <MapPin className="w-4 h-4 text-emerald-500" />;
                        case 'faqs': return <HelpCircle className="w-4 h-4 text-sky-500" />;
                        default: return <Search className="w-4 h-4 text-neutral-400" />;
                      }
                    };

                    const getCategoryBadge = (cat: string) => {
                      switch (cat) {
                        case 'services': return 'Wellness Therapy';
                        case 'landmarks': return 'Transit / Hotel';
                        case 'faqs': return 'Verified FAQ';
                        default: return 'Result';
                      }
                    };

                    return (
                      <button
                        key={result.id}
                        onClick={() => triggerSelectResult(result)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full py-2.5 px-3 rounded-xl text-left transition-all flex items-start gap-3 cursor-pointer ${
                          isSelected 
                            ? 'bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800' 
                            : 'bg-transparent border border-transparent'
                        }`}
                      >
                        {/* Categorized Icons */}
                        <div className={`p-2 rounded-lg shrink-0 ${
                          isSelected 
                            ? 'bg-rose-500/10 text-rose-500' 
                            : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-400'
                        }`}>
                          {getIconForCategory(result.category)}
                        </div>

                        {/* Text Block */}
                        <div className="flex-1 min-w-0 space-y-0.5 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-extrabold text-neutral-900 dark:text-neutral-150 font-display uppercase tracking-tight block truncate">
                              {result.title}
                            </span>
                            <span className="text-[8px] font-mono px-1.5 py-0.2 rounded-md bg-neutral-100 dark:bg-neutral-900 text-neutral-400 shrink-0 uppercase tracking-wider font-semibold">
                              {getCategoryBadge(result.category)}
                            </span>
                          </div>
                          
                          <p className="text-[10.5px] text-neutral-500 dark:text-neutral-450 line-clamp-1 leading-normal select-none">
                            {result.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* No Results status */
                <div className="py-8 px-4 text-center space-y-2">
                  <X className="w-8 h-8 text-neutral-350 dark:text-neutral-700 mx-auto" />
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    No matching services, hotels or FAQs for "<strong className="font-mono text-rose-500">{query}</strong>"
                  </p>
                  <p className="text-[9.5px] text-neutral-400">
                    Try searching: "Aroma", "Marriott", "Steam saunas", or "Airport" distance notes.
                  </p>
                </div>
              )}
            </div>

            {/* Quick Keyboard navigation guide footer */}
            {filteredResults.length > 0 && (
              <div className="px-4.5 py-2.5 border-t border-neutral-150 dark:border-neutral-850/70 bg-neutral-50 dark:bg-neutral-950/80 flex items-center justify-between text-[9px] font-mono text-neutral-400 select-none">
                <span className="flex items-center gap-2">
                  <span>Use ↑↓ keys to navigate</span>
                  <span className="w-1.5 h-1.5 bg-neutral-300 dark:bg-neutral-700 rounded-full" />
                  <span>↵ Enter to select</span>
                </span>
                <span className="text-[10px] text-rose-450 font-bold uppercase tracking-wider">
                  Esc to close
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  function indexClamp(val: number) {
    if (filteredResults.length === 0) return 0;
    return val % filteredResults.length;
  }
}

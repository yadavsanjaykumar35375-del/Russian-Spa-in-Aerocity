import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, Clock, Award, Bell, ShieldCheck, ChevronLeft, ChevronRight, MessageSquare, Compass, ArrowRight } from 'lucide-react';

interface TickerMessage {
  id: string;
  type: 'alert' | 'discount' | 'status' | 'loyalty' | 'luxury';
  prefix: string;
  text: string;
  highlight: string;
  actionText: string;
  targetId: string;
}

const TICKER_MESSAGES: TickerMessage[] = [
  {
    id: 'available-now',
    type: 'status',
    prefix: 'Slot Available Now',
    text: 'Last 2 VIP luxury cabins are open for instant booking in Aerocity zone',
    highlight: 'Last 2 slots',
    actionText: 'Reserve via Whatsapp',
    targetId: 'spa-interactive-dashboard-active'
  },
  {
    id: 'morning-discount',
    type: 'discount',
    prefix: 'Morning Happy Hour',
    text: 'Enjoy an exclusive 15% discount on Russian & Deep Tissue therapies scheduled before 1:00 PM',
    highlight: '15% discount',
    actionText: 'Build Combo',
    targetId: 'spa-therapy-calculator'
  },
  {
    id: 'couples-promo',
    type: 'luxury',
    prefix: 'Tandem Sanctuary',
    text: 'Simultaneous Couples elite suites now include complimentary Eucalyptus Steam & face masks',
    highlight: 'Free Eucalyptus Steam',
    actionText: 'Prebook Couples Rate',
    targetId: 'spa-therapy-calculator'
  },
  {
    id: 'loyalty-reward',
    type: 'loyalty',
    prefix: 'Royal Pass Active',
    text: 'Your 5th luxury therapy session is 100% complimentary — Track visits on our loyalty card',
    highlight: '5th visit FREE',
    actionText: 'Check Loyalty Points',
    targetId: 'spa-loyalty-club'
  },
  {
    id: 'location-praise',
    type: 'luxury',
    prefix: 'Transit Luxury Pass',
    text: 'Located just 6 mins from IGI Terminal 3 with secure underground VIP private parking channels',
    highlight: '6 mins from IGI T3',
    actionText: 'View Transit Map',
    targetId: 'spa-location-map'
  }
];

export default function OfferTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto scroll logic
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TICKER_MESSAGES.length);
    }, 5500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const activeMsg = TICKER_MESSAGES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TICKER_MESSAGES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TICKER_MESSAGES.length) % TICKER_MESSAGES.length);
  };

  const handleTriggerSectionScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add a modern flash cue to denote highlight
      element.classList.add('ring-4', 'ring-rose-500/25');
      setTimeout(() => {
        element.classList.remove('ring-4', 'ring-rose-500/25');
      }, 1500);
    }
  };

  const getTypeStyle = (type: TickerMessage['type']) => {
    switch (type) {
      case 'status':
        return {
          bg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
          dot: 'bg-rose-500',
          icon: <Flame className="w-3.5 h-3.5 animate-pulse" />
        };
      case 'discount':
        return {
          bg: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
          dot: 'bg-amber-500',
          icon: <Sparkles className="w-3.5 h-3.5" />
        };
      case 'loyalty':
        return {
          bg: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-500',
          icon: <Award className="w-3.5 h-3.5" />
        };
      case 'luxury':
        return {
          bg: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20',
          dot: 'bg-indigo-500',
          icon: <Compass className="w-3.5 h-3.5" />
        };
      default:
        return {
          bg: 'bg-neutral-100 dark:bg-neutral-900 border-neutral-200/50 dark:border-neutral-850',
          dot: 'bg-neutral-400',
          icon: <Bell className="w-3.5 h-3.5" />
        };
    }
  };

  const activeStyles = getTypeStyle(activeMsg.type);

  return (
    <div 
      id="global-scrolling-ticker-bar" 
      className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/60 dark:border-neutral-900 rounded-2xl p-2.5 sm:py-2.5 sm:px-4 relative flex items-center justify-between overflow-hidden text-left"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background soft glow accent based on message type */}
      <div className="absolute inset-0 bg-radial-at-l from-rose-500/5 to-transparent pointer-events-none opacity-40" />

      <div className="flex items-center gap-3.5 flex-1 min-w-0 z-10">
        
        {/* Dynamic Static Badging */}
        <span className={`px-2.5 py-1 text-[9.5px] font-mono font-bold uppercase rounded-lg border flex items-center gap-1.5 shrink-0 select-none ${activeStyles.bg}`}>
          <span className="relative flex h-2 w-2 shrink-0">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${activeStyles.dot}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${activeStyles.dot}`} />
          </span>
          {activeStyles.icon}
          <span className="hidden sm:inline">{activeMsg.prefix}</span>
        </span>

        {/* Dynamic sliding message text container */}
        <div className="flex-1 min-w-0 pr-6 relative h-5 sm:h-auto overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMsg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-300 font-sans tracking-wide leading-relaxed font-medium line-clamp-1 flex items-center gap-1.5 flex-wrap sm:flex-nowrap"
            >
              <span>{activeMsg.text}</span>
              <button 
                onClick={() => handleTriggerSectionScroll(activeMsg.targetId)}
                className="text-[10px] font-bold font-mono text-rose-500 hover:text-rose-600 flex items-center gap-0.5 cursor-pointer hover:underline underline-offset-2 shrink-0 select-none"
              >
                ({activeMsg.actionText}
                <ArrowRight className="w-3 h-3 inline" />)
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Manual Arrow Controls Widget */}
      <div className="flex items-center gap-1 shrink-0 z-10 border-l border-neutral-250 dark:border-neutral-850 pl-3 select-none">
        <button
          onClick={handlePrev}
          aria-label="Previous Offer"
          className="p-1 rounded-md text-neutral-400 hover:text-rose-500 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <span className="text-[10px] font-mono text-neutral-450 dark:text-neutral-500 tabular-nums">
          {currentIndex + 1}/{TICKER_MESSAGES.length}
        </span>

        <button
          onClick={handleNext}
          aria-label="Next Offer"
          className="p-1 rounded-md text-neutral-400 hover:text-rose-500 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}

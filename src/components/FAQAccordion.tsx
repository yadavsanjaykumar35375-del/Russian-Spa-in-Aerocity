import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Award, MapPin, Calendar, Clock, ShieldCheck, HeartHandshake } from 'lucide-react';

interface FAQItem {
  id: string;
  category: 'appointment' | 'trust' | 'location';
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-certifications',
    category: 'trust',
    categoryLabel: 'Certifications & Trust',
    question: 'Are your therapists professionally certified for international therapies?',
    answer: 'Absolutely. Every single therapist undergoes exhaustive screening and certification procedures. Our team comprises highly trained Russian, Asian, and experienced therapists skilled in deep tissue release, authentic Swedish massage, holistic aromatherapy, and specialized posture reconditioning. We maintain zero compromise on therapeutic excellence and professional conduct.'
  },
  {
    id: 'faq-location-details',
    category: 'location',
    categoryLabel: 'Location & Arrival',
    question: 'Where exactly is the spa located, and how far is it from IGI Airport Aerocity?',
    answer: 'Our main luxury locations span the premium hospitality zone of Aerocity Delhi and the adjoining Mahipalpur Main Road. We are situated merely 5 to 7 minutes away from the Indira Gandhi International (IGI) Airport terminals and major 5-star hotels (JW Marriott, Pullman, Novotel). We provide discrete private parking for VIP guests.'
  },
  {
    id: 'faq-booking-process',
    category: 'appointment',
    categoryLabel: 'VIP Booking Support',
    question: 'How do I secure an instant slot, and do you support WhatsApp bookings?',
    answer: 'Yes! While we offer a dynamic online customizer and ledger tool below, the fastest way to lock in your preferred therapist and private cabin is via direct WhatsApp call or message at +91 9310699132. Once you finalize your session choice, our Delhi Desks dispatchers will instantly lock the desired hourly slot.'
  },
  {
    id: 'faq-steam-shower-included',
    category: 'appointment',
    categoryLabel: 'VIP Booking Support',
    question: 'Are hot steam room access, shower, and clean towels included in the package cost?',
    answer: 'Yes, premium single-use disposable sheets, sanitized luxury towels, high-pressure detox warm rain showers, and our eucalyptus-infused hot steam saunas are entirely complimentary with all signature sessions over 60 minutes. There are no hidden charges or convenience fees.'
  },
  {
    id: 'faq-sanitization-safety',
    category: 'trust',
    categoryLabel: 'Certifications & Trust',
    question: 'What are the cleaning protocols and room sanitization standards?',
    answer: 'We adhere to clinical sanitization protocols. Every individual therapy chamber, steam-pipe room, and leather post-massage lounger is completely sprayed with professional disinfectants and biological cleaners for 15 minutes between hourly sessions. Fresh linens are sealed and opened strictly in front of the active client.'
  },
  {
    id: 'faq-couples-and-custom',
    category: 'appointment',
    categoryLabel: 'VIP Booking Support',
    question: 'Do you offer couples therapy or dynamic customized dual-session packages?',
    answer: 'Yes. We host majestic royal VIP double beds for couples, premium friends, or traveling partners wanting to refresh together. You can customize the aromatherapy oil infusions, stone heating volumes, or steam durations together by coordinating with our direct Aerocity booking reception desk.'
  }
];

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>('faq-certifications');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'appointment' | 'trust' | 'location'>('all');

  useEffect(() => {
    const handleFaqSelect = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const matched = FAQ_ITEMS.find(f => f.id === customEvent.detail);
      if (matched) {
        setSelectedCategory('all');
        setOpenId(matched.id);
      }
    };
    window.addEventListener('faq-select-item', handleFaqSelect);
    return () => window.removeEventListener('faq-select-item', handleFaqSelect);
  }, []);

  const filteredFaqs = selectedCategory === 'all'
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter(faq => faq.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <div id="spa-faq-accordion-component" className="space-y-6 text-left">
      {/* Structural Header with trust badges */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>Verified Client Concerns &amp; Support</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          FREQUENTLY ASKED TRUST QUESTIONS
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Need clarifications regarding therapist backgrounds, sanitation checkpoints, or Delhi Airport zone travel paths? Browse our verified guide or connect directly with our dispatch manager.
        </p>
      </div>

      {/* Grid: Categories Sidebar on Left (Desktop) + Accordion List on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Category Filters & Quick Trust Highlights */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/65 dark:border-neutral-850 p-4 rounded-2xl space-y-3">
            <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">
              Filter By Topic
            </span>
            <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
              {[
                { key: 'all', label: 'All Questions', count: FAQ_ITEMS.length },
                { key: 'trust', label: 'Therapist & Trust', count: FAQ_ITEMS.filter(f => f.category === 'trust').length },
                { key: 'location', label: 'Location & Access', count: FAQ_ITEMS.filter(f => f.category === 'location').length },
                { key: 'appointment', label: 'Booking & Inclusions', count: FAQ_ITEMS.filter(f => f.category === 'appointment').length }
              ].map(cat => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    id={`faq-filter-${cat.key}-btn`}
                    onClick={() => {
                      setSelectedCategory(cat.key as any);
                      // Auto close or open first in category
                      const matching = FAQ_ITEMS.find(f => cat.key === 'all' || f.category === cat.key);
                      if (matching) setOpenId(matching.id);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap text-left transition-all flex items-center justify-between gap-3 shrink-0 lg:w-full select-none ${
                      isActive 
                        ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/10'
                        : 'bg-white dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 text-neutral-600 dark:text-neutral-450 hover:border-neutral-300 dark:hover:border-neutral-700'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-white/20 text-white' : 'bg-neutral-150 dark:bg-neutral-900 text-neutral-500'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Golden Badge Trust Infobox */}
          <div className="bg-linear-to-b from-amber-500/10 to-transparent border border-amber-500/10 p-5 rounded-2xl space-y-3.5 text-xs">
            <h4 className="font-bold text-neutral-900 dark:text-amber-300 font-display flex items-center gap-1.5 uppercase">
              <Award className="w-4 h-4 text-amber-500" />
              Aerocity Quality Checkpoint
            </h4>
            <div className="space-y-2.5 text-neutral-600 dark:text-neutral-400 font-sans">
              <div className="flex gap-2 items-start">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <p><strong>100% Verified Profiles:</strong> Foreign and national certified expert practitioners.</p>
              </div>
              <div className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <p><strong>Hotel Call Out:</strong> Located in close vicinity to Aerocity five stars (3 mins drive).</p>
              </div>
              <div className="flex gap-2 items-start">
                <Calendar className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <p><strong>Discreet Entrance:</strong> Separate passage exits to preserve client privacy.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Animated Accordions */}
        <div id="faqs-accordion-list" className="lg:col-span-8 space-y-3 w-full">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen 
                      ? 'bg-neutral-50/50 dark:bg-neutral-900/60 border-rose-500/40 dark:border-rose-500/30' 
                      : 'bg-white dark:bg-neutral-950 border-neutral-200/60 dark:border-neutral-850 hover:border-neutral-300 dark:hover:border-neutral-800'
                  }`}
                >
                  <button
                    id={`faq-trigger-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 text-left flex items-start gap-3 justify-between cursor-pointer select-none group"
                  >
                    <div className="flex gap-2.5 items-start">
                      <span className="p-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 group-hover:bg-rose-500/10 group-hover:text-rose-500 transition-colors">
                        <HelpCircle className="w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-rose-500" />
                      </span>
                      <div>
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 block mb-0.5">
                          {faq.categoryLabel}
                        </span>
                        <h3 className="text-xs sm:text-sm font-extrabold text-neutral-800 dark:text-neutral-200 leading-snug uppercase tracking-tight font-sans">
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown className={`w-4 h-4 mt-1 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-rose-500' : 'group-hover:text-neutral-600 dark:group-hover:text-neutral-300'
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-4 pb-4.5 pl-12 text-xs text-neutral-600 dark:text-neutral-450 leading-relaxed font-sans border-t border-neutral-100 dark:border-neutral-900 pt-3 flex gap-2.5">
                          <p className="flex-1">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

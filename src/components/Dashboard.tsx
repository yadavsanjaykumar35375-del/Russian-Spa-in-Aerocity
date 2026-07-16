import React, { useState } from 'react';
import { 
  Sparkles, 
  Wind, 
  Activity, 
  Crown, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle, 
  Calendar, 
  Plus, 
  Trash2, 
  Music, 
  Volume2, 
  VolumeX, 
  Coffee, 
  Phone,
  Flame,
  Droplets,
  Heart,
  ChevronRight,
  Info,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpaService, ServiceAddon, Appointment, ReviewItem } from '../types';
import { SPA_SERVICES, SERVICE_ADDONS, DEFAULT_REVIEWS, AVAILABLE_SLOTS } from '../data/spaData';

interface DashboardProps {
  currentTheme: string;
}

export default function Dashboard({ currentTheme }: DashboardProps) {
  // Service filter tab, initially 'all'
  const [activeCategory, setActiveCategory] = useState<'all' | 'massage' | 'therapy' | 'steam' | 'package'>('all');

  // Currently selected service to auto-fill the booking form
  const [selectedService, setSelectedService] = useState<SpaService>(SPA_SERVICES[0]);

  // Selected add-ons for custom package creation
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // User input states for Booking Flow
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [bookingDate, setBookingDate] = useState(() => {
    const today = new Date();
    // Format YYYY-MM-DD
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(AVAILABLE_SLOTS[0]);
  const [specialRequests, setSpecialRequests] = useState('');

  // Active bookings list
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 'apt-default-1',
      customerName: 'Samir Khanna',
      customerPhone: '+91 98110 54231',
      serviceId: 'full-body',
      serviceName: 'Royal Full Body Massage',
      addonsSelected: ['hot-stone'],
      date: new Date().toISOString().split('T')[0],
      timeSlot: '03:00 PM - 04:30 PM',
      totalPrice: 1999 + 499,
      totalDuration: 60 + 15,
      specialRequests: 'Prefers mild-scented organic creams.',
      status: 'confirmed'
    }
  ]);

  // Review management
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewService, setNewReviewService] = useState(SPA_SERVICES[0].name);

  // Sound mixer state (Ambience Simulator)
  const [soundPlaying, setSoundPlaying] = useState<string | null>(null);
  const [soundVolume, setSoundVolume] = useState(50); // percentage

  // Notification Toast trigger state inside dashboard panel
  const [innerToast, setInnerToast] = useState<{ show: boolean; msg: string; type: 'success' | 'info' }>({
    show: false,
    msg: '',
    type: 'success'
  });

  const triggerInnerToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setInnerToast({ show: true, msg, type });
    setTimeout(() => {
      setInnerToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  // Add-on selection toggle
  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev => {
      if (prev.includes(addonId)) {
        return prev.filter(id => id !== addonId);
      } else {
        return [...prev, addonId];
      }
    });
  };

  // Pricing & Duration Math
  const calculateTotals = () => {
    let price = selectedService.basePrice;
    let duration = selectedService.duration;

    selectedAddons.forEach(addonId => {
      const addon = SERVICE_ADDONS.find(a => a.id === addonId);
      if (addon) {
        price += addon.price;
        duration += addon.duration;
      }
    });

    return { totalPrice: price, totalDuration: duration };
  };

  const { totalPrice, totalDuration } = calculateTotals();

  // Create appointment handler
  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      triggerInnerToast('Please provide your name and phone number.', 'info');
      return;
    }

    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      addonsSelected: [...selectedAddons],
      date: bookingDate,
      timeSlot: timeSlot,
      totalPrice: totalPrice,
      totalDuration: totalDuration,
      specialRequests: specialRequests.trim() || undefined,
      status: 'confirmed'
    };

    setAppointments([newApt, ...appointments]);
    
    // Reset specific form states
    setCustomerName('');
    setCustomerPhone('');
    setSpecialRequests('');
    setSelectedAddons([]);

    triggerInnerToast(`Appointment successfully secured for ${newApt.customerName}! See details in your list.`);
  };

  const handleCancelAppointment = (id: string) => {
    const apt = appointments.find(a => a.id === id);
    setAppointments(appointments.filter(a => a.id !== id));
    if (apt) {
      triggerInnerToast(`Appointment for ${apt.customerName} has been cancelled.`, 'info');
    }
  };

  // Create review handler
  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) {
      triggerInnerToast('Please fill out your name and experience feedback.', 'info');
      return;
    }

    const review: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor.trim(),
      rating: newReviewRating,
      comment: newReviewComment.trim(),
      serviceUsed: newReviewService,
      date: 'Just now'
    };

    setReviews([review, ...reviews]);
    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewRating(5);
    
    triggerInnerToast('Thank you! Your feedback has been published securely.');
  };

  // Render Service Category Filter
  const filteredServices = activeCategory === 'all' 
    ? SPA_SERVICES 
    : SPA_SERVICES.filter(s => s.category === activeCategory);

  // Map icon strings to Lucide components with subtle scroll-triggered and hover micro-animations
  const getIcon = (iconName: string, category?: string) => {
    const iconElement = (() => {
      switch (iconName) {
        case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
        case 'Flower': return <Heart className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />;
        case 'Activity': return <Activity className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />;
        case 'Wind': return <Wind className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />;
        case 'Crown': return <Crown className="w-5 h-5 text-yellow-500" />;
        default: return <Sparkles className="w-5 h-5 text-amber-500" />;
      }
    })();

    // Setup micro-animations based on categories
    let whileInViewAnim: any = { scale: 1, rotate: 5, opacity: 1 };
    let whileHoverAnim: any = { scale: 1.15, rotate: 10, y: -2 };
    let transitionSetting: any = { type: 'spring', stiffness: 260, damping: 14 };

    if (category === 'massage') {
      // Gentle heartbeat feel
      whileInViewAnim = { scale: 1.05, opacity: 1 };
      whileHoverAnim = { scale: 1.25, rotate: -5 };
      transitionSetting = { type: 'spring', stiffness: 350, damping: 12 };
    } else if (category === 'steam') {
      // Wind/steam wave drift
      whileInViewAnim = { x: 0, rotate: 0, scale: 1, opacity: 1 };
      whileHoverAnim = { x: 2, scale: 1.15, rotate: 8 };
      transitionSetting = { type: 'spring', stiffness: 200, damping: 10 };
    } else if (category === 'therapy') {
      // Premium organic breathing fade & hover float
      whileInViewAnim = { scale: 1, y: 0, opacity: 1 };
      whileHoverAnim = { y: -5, scale: 1.18, rotate: 12 };
      transitionSetting = { type: 'spring', stiffness: 220, damping: 10 };
    }

    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={whileInViewAnim}
        whileHover={whileHoverAnim}
        viewport={{ once: false, amount: 0.1 }}
        transition={transitionSetting}
        className="w-full h-full flex items-center justify-center cursor-pointer"
      >
        {iconElement}
      </motion.div>
    );
  };

  // Pre-select service from external events (e.g., from custom Pricing component)
  React.useEffect(() => {
    const handlePreselect = (e: Event) => {
      const customEvent = e as CustomEvent<{ serviceId: string; duration: number; baseCost: number }>;
      if (customEvent.detail) {
        const { serviceId } = customEvent.detail;
        const matchedService = SPA_SERVICES.find(s => s.id === serviceId);
        if (matchedService) {
          setSelectedService(matchedService);
          triggerInnerToast(`Loaded ${matchedService.name} into your active customizer!`);
        }
      }
    };

    window.addEventListener('spa-preselect-service', handlePreselect);
    return () => {
      window.removeEventListener('spa-preselect-service', handlePreselect);
    };
  }, []);

  // Sound generator parameters
  const playSoundSimulation = (soundType: string) => {
    if (soundPlaying === soundType) {
      setSoundPlaying(null);
    } else {
      setSoundPlaying(soundType);
      triggerInnerToast(`Playing sound therapeutic loop: ${soundType}. Enjoy the virtual sensory breeze.`);
    }
  };

  return (
    <div id="spa-dashboard-container" className="space-y-8">
      
      {/* Inner Toast HUD */}
      <AnimatePresence>
        {innerToast.show && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg border backdrop-blur-md max-w-sm text-left
              ${innerToast.type === 'success' 
                ? 'bg-emerald-500/90 dark:bg-emerald-950/95 border-emerald-400/30 text-white' 
                : 'bg-neutral-900/90 dark:bg-neutral-800/95 border-neutral-700/50 text-white'
              }
            `}
          >
            <CheckCircle className="w-5 h-5 shrink-0" />
            <span className="text-xs font-semibold">{innerToast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spa Bio Hero Banner with Upgraded Split-Grid & High-Resolution generated Spa Photo */}
      <section 
        id="spa-hero" 
        className="rounded-3xl border border-amber-200/40 dark:border-neutral-800/80 overflow-hidden relative transition-all duration-300 shadow-lg dark:shadow-rose-950/5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-center space-y-4 relative z-10 text-left bg-linear-to-b from-amber-50/70 to-indigo-50/30 dark:from-neutral-950 dark:to-neutral-900/95">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 text-rose-700 dark:text-rose-400 rounded-full text-xs font-semibold font-mono w-fit">
              <MapPin className="w-3.5 h-3.5 text-rose-500" /> AEROCITY &amp; MAHIPALPUR SPA ZONE
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-neutral-900 dark:text-white tracking-tight leading-tight">
              RUSSIAN SPA AEROCITY
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Welcome to Delhi's ultimate sensory sanctuary. Located conveniently next to the premium luxury hotels of IGI Airport Aerocity and Mahipalpur, we specialize in high-concept therapeutics to melt away travel rigors, recondition bad posture, and restore premium physical wellness. Experience our pristine modern steam rooms and certified professional hospitality.
            </p>
            
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200/40 dark:border-neutral-800/60">
              <span className="flex items-center gap-1.5 font-mono">
                <Clock className="w-4 h-4 text-rose-500 shrink-0" /> Open Hours: 09:00 AM - 09:00 PM
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" /> booking Desk: 919310699132
              </span>
            </div>
          </div>
          
          <div className="lg:col-span-5 h-[240px] lg:h-auto min-h-[225px] relative overflow-hidden bg-neutral-900">
            <img 
              src={SPA_SERVICES[4].imageUrl || ""} 
              alt="Russian Spa Luxury Reception Area Aerocity" 
              className="absolute inset-0 w-full h-full object-cover opacity-90 hover:scale-105 duration-700 transition-transform select-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-r from-neutral-950/20 via-transparent to-neutral-950/10" />
            <span className="absolute bottom-4 right-4 bg-black/75 text-white/90 text-[10px] font-semibold px-2.5 py-1 rounded-md backdrop-blur-xs font-mono tracking-widest uppercase">
              RECEPTION LOBBY
            </span>
          </div>
        </div>
      </section>

      {/* Primary Layout Segment: Left: Spa Menu & Ambient Mixer, Right: Interactive Booking Module */}
      <div id="spa-interactive-panels" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        
        {/* Left Side (Grid 7 cols): Spa Menu Options */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Header & Category Filters */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-xl font-bold font-display text-neutral-950 dark:text-white">
                  Therapeutic Spa Menu
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono mt-0.5">
                  Select a flagship category to filter treatments
                </p>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                {filteredServices.length} options
              </span>
            </div>

            {/* Tabs Row */}
            <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-1 max-w-full">
              {(['all', 'massage', 'therapy', 'steam', 'package'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium rounded-full cursor-pointer transition-all duration-300 capitalize shrink-0 select-none
                    ${activeCategory === cat
                      ? 'bg-neutral-900 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-neutral-950 font-semibold shadow-xs'
                      : 'bg-white dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 border border-neutral-200/80 dark:border-neutral-800/80 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                    }
                  `}
                >
                  {cat === 'all' ? 'All Services' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Service cards */}
          <div id="spa-services-grid" className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => {
                const isSelectedForBooking = selectedService.id === service.id;
                return (
                  <motion.div
                    key={service.id}
                    layout="position"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    id={`service-card-${service.id}`}
                    className={`p-5 rounded-2xl border transition-all duration-300 text-left relative overflow-hidden group
                      ${isSelectedForBooking
                        ? 'bg-amber-500/5 border-amber-300 dark:bg-neutral-900 dark:border-amber-500/50 shadow-sm'
                        : 'bg-white border-neutral-200/90 hover:border-neutral-300 dark:bg-neutral-900 dark:border-neutral-800/80 dark:hover:border-neutral-700'
                      }
                    `}
                  >
                    {/* Hot label flags */}
                    {service.popular && (
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-0.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-full text-[10px] font-bold tracking-wide font-mono">
                        <Flame className="w-3 h-3 fill-rose-500/15" /> POPULAR
                      </span>
                    )}

                    {service.imageUrl && (
                      <div className="w-full h-40 overflow-hidden rounded-xl mb-4 relative bg-neutral-100 dark:bg-neutral-850">
                        <img 
                          src={service.imageUrl} 
                          alt={service.name} 
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 rounded-xl select-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-neutral-950/40 via-transparent to-transparent pointer-events-none" />
                      </div>
                    )}

                    <div className="flex gap-4 items-start sm:items-center">
                      {/* Left circular icon box */}
                      <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0">
                        {getIcon(service.iconName, service.category)}
                      </div>

                      {/* Info layout */}
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h4 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white font-display">
                            {service.name}
                          </h4>
                          <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 rounded text-[9px] font-mono capitalize">
                            {service.category}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Grid highlights detailing therapeutic metrics */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800/60 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono text-neutral-400">DURATION</span>
                        <p className="font-semibold text-neutral-850 dark:text-neutral-200 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-neutral-400" /> {service.duration} Mins
                        </p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono text-neutral-400">BASE PRICE</span>
                        <p className="font-bold text-neutral-900 dark:text-amber-400">
                          ₹{service.basePrice.toLocaleString()} INR
                        </p>
                      </div>
                      <div className="col-span-2 text-left space-y-1">
                        <span className="text-[10px] font-mono text-neutral-400 block uppercase">Therapy Goal</span>
                        <span className="text-[11px] text-neutral-600 dark:text-neutral-300 flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> {service.benefits[0]}
                        </span>
                      </div>
                    </div>

                    {/* Interaction Button tray */}
                    <div className="mt-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-800/40">
                      <ul className="hidden sm:flex gap-4 text-[10px] font-mono text-neutral-400">
                        {service.benefits.slice(1, 3).map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-neutral-300 dark:bg-neutral-600"></span> {benefit}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        id={`btn-select-svc-${service.id}`}
                        onClick={() => {
                          setSelectedService(service);
                          triggerInnerToast(`Loaded "${service.name}" into your custom package calculator.`, 'info');
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold font-sans cursor-pointer transition-all flex items-center justify-center gap-1
                          ${isSelectedForBooking
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-200'
                          }
                        `}
                      >
                        {isSelectedForBooking ? 'Loaded on Ticket' : 'Load to Calculator'}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Luxury Room Ambience Sound Simulator Block */}
          <div 
            id="spa-sound-simulator" 
            className="p-6 bg-linear-to-r from-neutral-50 to-neutral-100/50 dark:from-neutral-900/60 dark:to-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 rounded-2xl"
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
              <div>
                <span className="text-[10px] font-mono text-amber-500 dark:text-amber-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                  <Music className="w-3 h-3" /> Virtual Wellness Lounge
                </span>
                <h3 className="text-sm font-bold font-display text-neutral-950 dark:text-white mt-1">
                  Private Session Ambient Synthesizer
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Combine soothing environmental sounds to preview your treatment room atmosphere.
                </p>
              </div>

              {/* Volume scale */}
              <div className="flex items-center gap-2 text-xs font-mono">
                {soundVolume === 0 ? <VolumeX className="w-4 h-4 text-neutral-400" /> : <Volume2 className="w-4 h-4 text-amber-500/80" />}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={soundVolume}
                  onChange={(e) => setSoundVolume(Number(e.target.value))}
                  className="w-20 accent-amber-500 h-1 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[10px] w-6">{soundVolume}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: 'Warm Forest Rainfall', key: 'rain', desc: 'Serene water drop patters' },
                { name: 'Tibetan Sing Bowls', key: 'bowls', desc: 'Metal resonant therapy cycles' },
                { name: 'Deep Bamboo Flute', key: 'flute', desc: 'Oriental meditative wind' },
                { name: 'Golden Eucalyptus Vapor', key: 'steam-sound', desc: 'Subtle misty steam hissing' }
              ].map((sound) => {
                const isActive = soundPlaying === sound.key;
                return (
                  <button
                    key={sound.key}
                    onClick={() => playSoundSimulation(sound.key)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-300 relative group
                      ${isActive
                        ? 'bg-neutral-950 border-neutral-950 dark:bg-white dark:border-white text-white dark:text-neutral-950 shadow-md'
                        : 'bg-white border-neutral-200 hover:border-neutral-300 dark:bg-neutral-900 dark:border-neutral-800 dark:hover:border-neutral-700 text-neutral-700 dark:text-neutral-300'
                      }
                    `}
                  >
                    {isActive && (
                      <span className="absolute top-2 right-2 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                      </span>
                    )}

                    <div className="font-semibold text-xs transition-colors">
                      {sound.name}
                    </div>
                    <div className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1">
                      {sound.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Side (Grid 5 cols): Dynamic Ticket Calculator & Booking Form */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Booking Ticket Card */}
          <div id="booking-calculator-panel" className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800/80 rounded-3xl transition-all duration-300">
            <div className="flex justify-between items-center pb-4 border-b border-neutral-100 dark:border-neutral-800/60">
              <div>
                <span className="text-[10px] font-mono text-amber-500 dark:text-amber-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> SECURE DISPATCH
                </span>
                <h3 className="text-xl font-bold font-display text-neutral-900 dark:text-white">
                  Custom Spa Calculator
                </h3>
              </div>
              <Coffee className="w-5 h-5 text-neutral-400 dark:text-neutral-500 animate-pulse" />
            </div>

            {/* Selected package specifications */}
            <div className="mt-4 space-y-3.5 text-xs">
              <div className="p-3.5 bg-neutral-50 dark:bg-neutral-800/40 rounded-xl space-y-2">
                {selectedService.imageUrl && (
                  <div className="w-full h-24 rounded-lg overflow-hidden relative mb-1.5">
                    <img 
                      src={selectedService.imageUrl} 
                      alt={selectedService.name} 
                      className="w-full h-full object-cover select-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-neutral-950/70 to-transparent flex items-end p-2 pointer-events-none">
                      <span className="text-[9px] font-mono font-bold text-rose-450 text-rose-300 uppercase tracking-widest">
                        Selected Package Preview
                      </span>
                    </div>
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Selected Flagship Therapy</span>
                  <p className="font-bold text-neutral-900 dark:text-white text-sm">
                    {selectedService.name}
                  </p>
                  <div className="flex justify-between text-[11px] font-mono text-neutral-450 mt-1 text-neutral-500">
                    <span>Base Duration: {selectedService.duration} min</span>
                    <span>Base Cost: ₹{selectedService.basePrice}</span>
                  </div>
                </div>
              </div>

              {/* Addons List */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-neutral-400 uppercase block">Luxury Upgrades & Facial Scrubs</span>
                <div className="space-y-1.5">
                  {SERVICE_ADDONS.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        type="button"
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all
                          ${isChecked
                            ? 'bg-neutral-950 border-neutral-950 text-white dark:bg-neutral-800 dark:border-neutral-700'
                            : 'bg-neutral-50/50 border-neutral-200/80 dark:bg-neutral-900 dark:border-neutral-800/80 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-350'
                          }
                        `}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          readOnly
                          className="mt-0.5 rounded text-amber-500 focus:ring-amber-500"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <span className="font-semibold text-xs">{addon.name}</span>
                            <span className={isChecked ? 'text-amber-400' : 'text-neutral-500'}>+₹{addon.price}</span>
                          </div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 line-clamp-1 mt-0.5">
                            {addon.description} (+{addon.duration} Mins)
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Total Calculation breakdown */}
              <div className="p-4 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                <div className="flex justify-between text-neutral-500 dark:text-neutral-400 font-mono text-[10px] uppercase">
                  <span>Total Duration</span>
                  <span>Estimated Ticket Cost</span>
                </div>
                <div className="flex justify-between items-baseline mt-1">
                  <span className="font-display font-bold text-neutral-800 dark:text-neutral-200 text-base">
                    {totalDuration} mins <span className="text-xs font-normal text-neutral-500">(~{Math.ceil(totalDuration/60)} hr)</span>
                  </span>
                  <span className="font-display font-extrabold text-amber-600 dark:text-amber-400 text-xl font-mono">
                    ₹{totalPrice.toLocaleString()} INR
                  </span>
                </div>
              </div>

              {/* Form Input fields */}
              <form onSubmit={handleCreateAppointment} className="space-y-3 pt-3 border-t border-neutral-100 dark:border-neutral-800/60">
                <div>
                  <label htmlFor="card-name-input" className="block text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mb-1 uppercase">
                    Your Name (Operator)
                  </label>
                  <input
                    id="card-name-input"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter full name for booking"
                    className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/10 transition-all font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="card-phone-input" className="block text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mb-1 uppercase">
                      Phone Number
                    </label>
                    <input
                      id="card-phone-input"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/10 transition-all font-sans"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-date-input" className="block text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mb-1 uppercase">
                      Select Date
                    </label>
                    <input
                      id="card-date-input"
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/10 transition-all font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="card-slot-select" className="block text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mb-1 uppercase">
                    Available Time Interval
                  </label>
                  <select
                    id="card-slot-select"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/10 transition-all font-sans"
                  >
                    {AVAILABLE_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="special-req-input" className="block text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mb-1 uppercase">
                    Special Theraputic Requests (Optional)
                  </label>
                  <textarea
                    id="special-req-input"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="E.g. Prefers female masseuse, specific oil allergies, severe back discomfort details..."
                    maxLength={200}
                    rows={2}
                    className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/10 transition-all font-sans"
                  />
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    id="btn-confirm-booking-submit"
                    className="w-full py-3 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-xl text-xs font-bold tracking-wide uppercase hover:opacity-90 active:scale-98 transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-4 h-4 text-amber-500" /> Confirm Premium Slot Appointment
                  </button>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-neutral-150 dark:border-neutral-800"></div>
                    <span className="flex-shrink mx-3 text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Or Quick Connect</span>
                    <div className="flex-grow border-t border-neutral-150 dark:border-neutral-800"></div>
                  </div>

                  <a
                    href={`https://wa.me/919310699132?text=${encodeURIComponent(
                      `Hello Russian Spa Aerocity/Delhi, I would like to inquire about booking a premium spa session:\n\n- 🌺 Service: ${selectedService.name} (${selectedService.duration} mins)\n- 🕒 Time Slot: ${timeSlot}\n- 📅 Date: ${bookingDate}${
                        selectedAddons.length > 0 
                          ? `\n- 🌟 Upgrades: ${selectedAddons.map(id => SERVICE_ADDONS.find(a => a.id === id)?.name).filter(Boolean).join(', ')}` 
                          : ''
                      }${customerName.trim() ? `\n- 👤 Name: ${customerName.trim()}` : ''}${customerPhone.trim() ? `\n- 📞 Phone: ${customerPhone.trim()}` : ''}${
                        specialRequests.trim() ? `\n- 📝 Special Request: ${specialRequests.trim()}` : ''
                      }\n\nEstimate Total Price: ₹${totalPrice.toLocaleString()} INR.\n\nPlease confirm availability for my VIP experience! Thank you.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="btn-whatsapp-quick-send"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold tracking-wide uppercase active:scale-98 transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4 select-none" /> Quick Send Enquiry via WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* Grid Flow containing Active Appointments lists AND Live Experience reviews */}
      <section id="appointments-reviews-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
        
        {/* Active Appointments panel list */}
        <div id="active-slots-panel" className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-800/80 rounded-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800/60 mb-4">
            <div>
              <h3 className="text-base font-bold font-display text-neutral-950 dark:text-white">
                Active Client Bookings ({appointments.length})
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono mt-0.5">
                Real-time sessions dispatched for Mahipalpur
              </p>
            </div>
            <span className="text-[10px] font-mono bg-amber-500/10 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-bold">
              LIVE SLOTS
            </span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {appointments.map((apt) => (
                <motion.div
                  key={apt.id}
                  id={`apt-item-${apt.id}`}
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 8 }}
                  className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/20 border border-neutral-200/50 dark:border-neutral-800/60 hover:border-amber-200 dark:hover:border-neutral-700 transition space-y-3 relative group"
                >
                  {/* Cancel service button */}
                  <button
                    type="button"
                    id={`btn-cancel-apt-${apt.id}`}
                    onClick={() => handleCancelAppointment(apt.id)}
                    className="absolute top-4 right-4 p-1.5 hover:bg-rose-500/10 dark:hover:bg-rose-500/20 rounded-lg text-neutral-400 hover:text-rose-500 dark:hover:text-rose-400 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="space-y-1 pr-6">
                    <div className="flex gap-1.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      <h4 className="text-xs font-mono font-bold uppercase text-neutral-400">SESSION CONFIRMED</h4>
                    </div>
                    <h5 className="font-bold text-sm text-neutral-900 dark:text-neutral-100">
                      {apt.customerName}
                    </h5>
                    <p className="text-[11px] text-neutral-500 font-mono">
                      Mobile ID: {apt.customerPhone}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-neutral-200/20 dark:border-neutral-800/40">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-450 block text-neutral-400">TREATMENT PROTOCOL</span>
                      <p className="font-semibold text-neutral-800 dark:text-neutral-300">
                        {apt.serviceName}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-neutral-450 block text-neutral-400">APPOINTMENT SLOT</span>
                      <p className="font-medium text-neutral-800 dark:text-neutral-300 text-[11px]">
                        {apt.date} / {apt.timeSlot}
                      </p>
                    </div>
                  </div>

                  {apt.addonsSelected.length > 0 && (
                    <div className="pt-2 text-[11px]">
                      <span className="text-[10px] font-mono text-neutral-400">CHOSEN AMENITIES ADD-ONS</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {apt.addonsSelected.map((addId) => {
                          const addon = SERVICE_ADDONS.find(a => a.id === addId);
                          return (
                            <span key={addId} className="px-2 py-0.5 bg-neutral-200 dark:bg-neutral-800 text-[10px] text-neutral-600 dark:text-neutral-400 rounded">
                              {addon?.name || addId}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {apt.specialRequests && (
                    <div className="p-2 bg-neutral-100 dark:bg-neutral-900/60 text-[10px] text-neutral-500 rounded flex gap-1.5 items-start">
                      <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block uppercase">Operator Notes:</span>
                        <span>"{apt.specialRequests}"</span>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2.5 border-t border-neutral-150 dark:border-neutral-800/40 text-[11px] font-mono text-neutral-550">
                    <span>Duration: {apt.totalDuration} min</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">₹{apt.totalPrice.toLocaleString()} INR Paid</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {appointments.length === 0 && (
              <div className="text-center py-12 text-neutral-400 dark:text-neutral-500 text-xs border border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl">
                No active appointments scheduled. Use the form above to secure a flagship slot.
              </div>
            )}
          </div>
        </div>

        {/* Live Experiences & Client Review Hub */}
        <div id="reviews-hub-panel" className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-800/80 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-neutral-100 dark:border-neutral-800/60 pb-3">
              <h3 className="text-base font-bold font-display text-neutral-950 dark:text-white">
                Client Experiences & Ratings (Mahipalpur)
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono mt-0.5">
                Authentic, uncensored reviews from Delhi customers
              </p>
            </div>

            {/* List of active reviews */}
            <div className="space-y-4 max-h-[290px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {reviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    layout="position"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3.5 bg-neutral-50/50 dark:bg-neutral-800/10 border border-neutral-150 dark:border-neutral-800/30 rounded-xl hover:border-neutral-300 dark:hover:border-neutral-800 transition text-xs space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-neutral-900 dark:text-neutral-200">
                          {rev.author}
                        </h4>
                        <span className="text-[10px] text-neutral-400 font-mono">
                          Used: <span className="text-neutral-600 dark:text-neutral-300">{rev.serviceUsed}</span>
                        </span>
                      </div>
                      
                      {/* Interactive Stars Rating */}
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star 
                            key={sIdx} 
                            className={`w-3 h-3 ${sIdx < rev.rating ? 'text-yellow-500 fill-yellow-500' : 'text-neutral-200 dark:text-neutral-700'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                    <span className="text-[9px] text-neutral-400 dark:text-neutral-500 font-mono block text-right">
                      {rev.date}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Form to submit a new review */}
          <form onSubmit={handleCreateReview} id="add-experience-review" className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/60 space-y-3">
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
              Leave your feedback experience
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="rev-author-input" className="sr-only">Your Name</label>
                <input
                  id="rev-author-input"
                  type="text"
                  required
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  placeholder="Your name"
                  maxLength={25}
                  className="w-full text-xs px-3 py-2 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 transition-all font-sans"
                />
              </div>

              <div>
                <label htmlFor="rev-service-select" className="sr-only">Service Selection</label>
                <select
                  id="rev-service-select"
                  value={newReviewService}
                  onChange={(e) => setNewReviewService(e.target.value)}
                  className="w-full text-xs px-2 py-2 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 transition-all font-sans"
                >
                  {SPA_SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">Rating:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    type="button"
                    key={starValue}
                    onClick={() => setNewReviewRating(starValue)}
                    className="p-0.5 hover:scale-110 transition shrink-0 cursor-pointer"
                  >
                    <Star 
                      className={`w-4 h-4 ${starValue <= newReviewRating ? 'text-yellow-500 fill-yellow-500' : 'text-neutral-300 dark:text-neutral-600'}`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <input
                id="rev-comment-input"
                type="text"
                required
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                placeholder="Share your rating experience feedback..."
                maxLength={140}
                className="w-full text-xs pl-3 pr-16 py-2.5 bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700/60 rounded-xl text-neutral-800 dark:text-neutral-100 focus:outline-none focus:border-amber-500 transition-all font-sans"
              />
              <button
                type="submit"
                id="rev-submit-btn"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 font-bold rounded-lg text-[10px] cursor-pointer transition-colors"
              >
                Post Review
              </button>
            </div>
          </form>
        </div>

      </section>

    </div>
  );
}

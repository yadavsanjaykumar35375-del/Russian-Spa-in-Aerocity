import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  RefreshCw, 
  Sparkles, 
  Clock, 
  ShieldAlert, 
  Send, 
  UserCheck, 
  Zap, 
  Timer,
  AlertTriangle,
  Lock,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';

interface CabinStatus {
  id: string;
  roomName: string;
  treatmentName: string;
  status: 'Available' | 'Booked';
  nextOpening?: string;
  capacity: string;
}

const INITIAL_CABINS: CabinStatus[] = [
  {
    id: 'cabin-imperial',
    roomName: 'Imperial Golden Suite',
    treatmentName: 'Russian Elite Premium Aerocity Package',
    status: 'Available',
    capacity: 'Couples / Single'
  },
  {
    id: 'cabin-eucalyptus',
    roomName: 'Eucalyptus Organic Cabin',
    treatmentName: 'Herbal Steam & Detox Shower',
    status: 'Booked',
    nextOpening: 'in 25 mins',
    capacity: 'Single Occupancy'
  },
  {
    id: 'cabin-sandalwood',
    roomName: 'Sandalwood Tranquility Room',
    treatmentName: 'Uplifting Aroma Therapy',
    status: 'Available',
    capacity: 'Single Occupancy'
  },
  {
    id: 'cabin-deep-tissue',
    roomName: 'Active Athletic Chamber',
    treatmentName: 'Targeted Deep Tissue Massage',
    status: 'Booked',
    nextOpening: 'in 40 mins',
    capacity: 'Single Occupancy'
  }
];

export default function LiveStatusIndicator() {
  const [cabins, setCabins] = useState<CabinStatus[]>(INITIAL_CABINS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentBrowserCount, setCurrentBrowserCount] = useState(12);
  const [lastRefetched, setLastRefetched] = useState<Date>(new Date());
  
  // Holding/Reservation slot state
  const [heldSlotId, setHeldSlotId] = useState<string | null>(null);
  const [holdTimer, setHoldTimer] = useState<number>(600); // 10 minutes count
  const [guestName, setGuestName] = useState('');
  const [showHoldModal, setShowHoldModal] = useState(false);
  const [selectedHoldCabin, setSelectedHoldCabin] = useState<CabinStatus | null>(null);
  const [holdErrorMessage, setHoldErrorMessage] = useState('');

  // Randomizer visitor count cycle to simulate real activity
  useEffect(() => {
    const visitorInterval = setInterval(() => {
      setCurrentBrowserCount(prev => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + delta;
        return next < 5 ? 7 : next > 25 ? 18 : next;
      });
    }, 8000);
    return () => clearInterval(visitorInterval);
  }, []);

  // Reservation Countdown timer
  useEffect(() => {
    if (!heldSlotId) return;
    
    const countdown = setInterval(() => {
      setHoldTimer(prev => {
        if (prev <= 1) {
          // Release hold
          setHeldSlotId(null);
          // Revert back to Available
          setCabins(current => 
            current.map(c => c.id === heldSlotId ? { ...c, status: 'Available' } : c)
          );
          clearInterval(countdown);
          return 600;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [heldSlotId]);

  // Format timer seconds to mm:ss
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Perform a simulated realtime fetch to see if slots or cabins are opened
  const handleRefetch = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    
    // Smooth loader simulation
    setTimeout(() => {
      setCabins(prev => 
        prev.map(cabin => {
          // If this cabin is currently manually locked, keep it locked
          if (cabin.id === heldSlotId) {
            return cabin;
          }
          // Otherwise, randomize status with a bias
          const states: ('Available' | 'Booked')[] = ['Available', 'Booked'];
          const newStatus = Math.random() > 0.45 ? 'Available' : 'Booked';
          
          let nextOp;
          if (newStatus === 'Booked') {
            const minutesLeft = Math.floor(15 + Math.random() * 45);
            nextOp = `in ${minutesLeft} mins`;
          }
          return {
            ...cabin,
            status: newStatus,
            nextOpening: nextOp
          };
        })
      );
      setLastRefetched(new Date());
      setIsRefreshing(false);
    }, 1200);
  };

  const handleOpenHoldDialog = (cabin: CabinStatus) => {
    setSelectedHoldCabin(cabin);
    setShowHoldModal(true);
    setHoldErrorMessage('');
  };

  const handleConfirmHold = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setHoldErrorMessage('Please provide your name or initials to lock this slot.');
      return;
    }
    if (!selectedHoldCabin) return;

    // Put this cabin on temporary hold/booking
    setHeldSlotId(selectedHoldCabin.id);
    setHoldTimer(600); // 10 minutes reset
    setCabins(prev => 
      prev.map(c => c.id === selectedHoldCabin.id ? { ...c, status: 'Booked', nextOpening: 'Locked on Hold' } : c)
    );
    setShowHoldModal(false);
  };

  const handleReleaseHold = () => {
    if (!heldSlotId) return;
    setCabins(prev => 
      prev.map(c => c.id === heldSlotId ? { ...c, status: 'Available', nextOpening: undefined } : c)
    );
    setHeldSlotId(null);
  };

  // WhatsApp Dispatch specific link
  const getWhatsAppDispatchLink = (cabin: CabinStatus) => {
    const prefixText = `Hello, I saw that the "${cabin.roomName}" is currently designated as "${cabin.status}" on your Live Availability Board!
- **Requested Room**: ${cabin.roomName}
- **Treatment/Massage**: ${cabin.treatmentName}
- **Hold Status**: ${heldSlotId === cabin.id ? `Manually Locked by ${guestName} (Timer: ${formatTimer(holdTimer)})` : 'Not Held'}`;
    
    return `https://wa.me/919310699132?text=${encodeURIComponent(prefixText)}`;
  };

  return (
    <div id="live-appointment-status-indicator" className="space-y-6 text-left">
      
      {/* Component Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-450 bg-rose-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
              </span>
              <span>Live Cabin Availability Desk</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              AEROCITY FLOOR PLAN STATS
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Real-time monitoring of our private luxury steam shower cabins and premium massage treatment compartments. Save time by blocking free cabins prior to your transit flight block.
            </p>
          </div>

          {/* Real-time sync tracker display */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={handleRefetch}
              disabled={isRefreshing}
              type="button"
              id="live-availability-refresh-btn"
              className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs border border-neutral-850"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Syncing...' : 'Scan Live Floor'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Browser stats + Countdown Alert banners */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        
        {/* Visitors Urgent Banner */}
        <div className="sm:col-span-6 bg-rose-500/5 dark:bg-rose-500/[0.02] border border-rose-500/15 p-4 rounded-2xl flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
            <Flame className="w-5 h-5 animate-pulse text-rose-500" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-rose-500">Urgency Alert Active</span>
            <p className="text-xs font-sans font-semibold text-neutral-800 dark:text-neutral-200">
              🔥 <span className="font-extrabold font-mono text-rose-500">{currentBrowserCount} guests</span> are searching live slots for Aerocity &amp; Mahipalpur branches now.
            </p>
          </div>
        </div>

        {/* Sync tracking banner */}
        <div className="sm:col-span-6 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200/50 dark:border-neutral-850 p-4 rounded-2xl flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-950 text-neutral-500 shrink-0">
            <Clock className="w-5 h-5 text-neutral-400" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-450">Floor Sync Telemetry</span>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 font-sans">
              Last audited state fetched at: <strong className="font-mono text-neutral-800 dark:text-white">{lastRefetched.toLocaleTimeString()}</strong> (Updated automatically)
            </p>
          </div>
        </div>

      </div>

      {/* Manual Hold/Locked Warning callout */}
      {heldSlotId && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          id="active-hold-ticker-announcement"
          className="bg-amber-500/10 border border-amber-500/25 p-4 rounded-2xl flex items-center justify-between flex-wrap gap-4"
        >
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Timer className="w-5 h-5 text-amber-500 animate-spin shrink-0" />
            <div className="space-y-0.5 text-left">
              <strong className="text-xs uppercase font-mono block text-amber-600 dark:text-amber-400 font-black">
                ACTIVE RESERVATION BLOCKED BY CLIENT
              </strong>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 font-sans">
                You have temporarily locked a slot for guest <span className="font-bold text-neutral-900 dark:text-white">"{guestName}"</span>. Confirm your prebooking within the next <span className="font-mono font-black text-amber-500 text-sm">{formatTimer(holdTimer)}</span> mins.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReleaseHold}
              type="button"
              className="px-3.5 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-neutral-800 hover:bg-neutral-800 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer"
            >
              Cancel Hold
            </button>
            <a
              href={getWhatsAppDispatchLink(cabins.find(c => c.id === heldSlotId)!)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Block Slot Now</span>
            </a>
          </div>
        </motion.div>
      )}

      {/* Cabins Status Grid Layout */}
      <div id="live-cabins-grids" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {cabins.map((cabin) => {
          const isAvailable = cabin.status === 'Available';
          const isHeld = heldSlotId === cabin.id;

          return (
            <div
              key={cabin.id}
              id={`cabin-card-${cabin.id}`}
              className={`bg-white dark:bg-neutral-900 border rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative ${
                isHeld 
                  ? 'border-amber-500 ring-2 ring-amber-500/10' 
                  : isAvailable 
                    ? 'border-emerald-500/30 hover:border-emerald-500 shadow-xs' 
                    : 'border-neutral-200 dark:border-neutral-850 opacity-85'
              }`}
            >
              
              <div className="space-y-3">
                {/* Visual indicator badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider block">
                    {cabin.capacity}
                  </span>

                  <span className={`px-2 py-0.5 rounded-lg text-[9px] font-mono font-black uppercase flex items-center gap-1 ${
                    isHeld
                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                      : isAvailable
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isHeld ? 'bg-amber-500' : isAvailable ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    {isHeld ? 'Locked Hold' : cabin.status}
                  </span>
                </div>

                {/* Cabinet title */}
                <div className="space-y-1 text-left">
                  <h3 className="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-tight font-display">
                    {cabin.roomName}
                  </h3>
                  <p className="text-[11px] text-neutral-400 dark:text-neutral-500 leading-normal font-sans line-clamp-2">
                    Active setup: <span className="text-neutral-700 dark:text-neutral-350">{cabin.treatmentName}</span>
                  </p>
                </div>
              </div>

              {/* Box footer with direct actions */}
              <div className="mt-5 pt-3.5 border-t border-neutral-100 dark:border-neutral-800/60 text-left space-y-2">
                {isAvailable ? (
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      id={`hold-trigger-btn-${cabin.id}`}
                      onClick={() => handleOpenHoldDialog(cabin)}
                      className="w-full py-2 bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-950 dark:hover:bg-neutral-955 border border-neutral-200 dark:border-neutral-800/80 text-[10px] font-mono font-bold uppercase rounded-lg text-neutral-600 dark:text-neutral-300 flex items-center justify-center gap-1 cursor-pointer transition-all"
                    >
                      <Lock className="w-3 h-3 text-neutral-400" />
                      Hold for 10 min
                    </button>

                    <a
                      href={getWhatsAppDispatchLink(cabin)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-mono font-bold uppercase rounded-lg text-center flex items-center justify-center gap-1 cursor-pointer transition-all"
                    >
                      <MessageCircle className="w-3 h-3 text-white" />
                      Dispatch Room
                    </a>
                  </div>
                ) : (
                  <div className="text-left space-y-1.5 py-1">
                    <div className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                      ⏱ Next free opening:
                    </div>
                    <div className="text-xs font-bold text-rose-500 font-mono">
                      {cabin.nextOpening || 'in 15 mins'}
                    </div>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Modal Dialog for holding a slot */}
      <AnimatePresence>
        {showHoldModal && selectedHoldCabin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHoldModal(false)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-2xl relative max-w-md w-full z-10 text-left overflow-hidden"
            >
              <div className="space-y-4">
                
                <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800/80 pb-3">
                  <Lock className="w-5 h-5 text-amber-500 animate-pulse" />
                  <h3 className="text-base font-black font-display text-neutral-900 dark:text-white uppercase tracking-tight">
                    Temporary Cabin Lock Request
                  </h3>
                </div>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                  By submitting this request, you lock the <strong className="text-neutral-900 dark:text-white">"{selectedHoldCabin.roomName}"</strong> cabin exclusively under your name for 10 minutes to finish your WhatsApp booking safely.
                </p>

                {/* Hold Config Form */}
                <form onSubmit={handleConfirmHold} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="hold-guest-name" className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Lead Guest Name/Initials:
                    </label>
                    <input
                      id="hold-guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Vikas K. or VS"
                      className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-sans"
                    />
                    {holdErrorMessage && (
                      <span className="text-[10px] font-mono text-rose-500 block font-bold">
                        {holdErrorMessage}
                      </span>
                    )}
                  </div>

                  {/* Pricing alert */}
                  <div className="p-3 bg-neutral-50 dark:bg-neutral-955 rounded-2xl border border-neutral-200/50 dark:border-neutral-850/60 flex items-center gap-2.5 text-[10.5px]">
                    <ShieldAlert className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-mono text-neutral-600 dark:text-neutral-400">
                      No credentials or credit card needed. Active lock ends automatically in 10 minutes.
                    </span>
                  </div>

                  {/* Dual buttons */}
                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowHoldModal(false)}
                      className="w-1/2 py-2.5 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-stone-650 hover:bg-neutral-50 text-xs font-bold font-mono uppercase rounded-lg text-center cursor-pointer transition-all"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold font-mono uppercase rounded-lg text-center cursor-pointer transition-all shadow-md shadow-rose-500/10"
                    >
                      Lock Slot Block
                    </button>
                  </div>

                </form>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

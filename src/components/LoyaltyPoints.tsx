import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gift, 
  Award, 
  Sparkles, 
  Check, 
  RefreshCw, 
  UserCheck, 
  Phone, 
  Heart, 
  Coins, 
  ArrowRight, 
  Crown, 
  Gem, 
  Zap, 
  Lock, 
  Compass, 
  Coffee 
} from 'lucide-react';

interface LoyaltyAccount {
  phoneNumber: string;
  visits: number;
  redeemedCount: number;
  totalVisits?: number;
}

export default function LoyaltyPoints() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSearched, setIsSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Active loyalty profile data, persisted inside localStorage
  const [profile, setProfile] = useState<LoyaltyAccount>({
    phoneNumber: '',
    visits: 2, // Default to 2 for a friendly initial showcase
    redeemedCount: 0,
    totalVisits: 2
  });

  // Load last active profile or state on mount if it exists
  useEffect(() => {
    const saved = localStorage.getItem('spa_loyalty_active');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
        setPhoneNumber(parsed.phoneNumber);
        if (parsed.phoneNumber) {
          setIsSearched(true);
        }
      } catch (e) {
        console.error('Failed to parse loyalty data', e);
      }
    }
  }, []);

  // Save changes to localStorage immediately on updates
  const saveProfile = (newProfile: LoyaltyAccount) => {
    setProfile(newProfile);
    localStorage.setItem('spa_loyalty_active', JSON.stringify(newProfile));
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneNumber.trim().replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }
    setErrorMessage('');
    
    // Look up existant in localStorage database by telephone key
    const dbKey = `spa_loyalty_db_${cleanPhone}`;
    const userJson = localStorage.getItem(dbKey);
    
    if (userJson) {
      const parsed = JSON.parse(userJson);
      saveProfile(parsed);
    } else {
      // First-time visitor profile
      const newAcc: LoyaltyAccount = {
        phoneNumber: cleanPhone,
        visits: 1, // Start with 1 visit counted on creation
        redeemedCount: 0,
        totalVisits: 1
      };
      localStorage.setItem(dbKey, JSON.stringify(newAcc));
      saveProfile(newAcc);
    }
    setIsSearched(true);
  };

  // Add a visit manually to simulate check-in
  const simulateCheckIn = () => {
    if (profile.visits >= 5) return;
    
    const currentTotal = profile.totalVisits ?? (profile.redeemedCount * 5 + profile.visits);
    const updated = {
      ...profile,
      visits: profile.visits + 1,
      totalVisits: currentTotal + 1
    };
    saveProfile(updated);
    
    // Persist to simulated database
    if (updated.phoneNumber) {
      localStorage.setItem(`spa_loyalty_db_${updated.phoneNumber}`, JSON.stringify(updated));
    }
  };

  // Boost to specific level for testing/simulator verification
  const boostToTier = (tier: 'gold' | 'platinum') => {
    const targetPhone = profile.phoneNumber || '9310699132';
    const updatedObj: LoyaltyAccount = tier === 'gold'
      ? {
          phoneNumber: targetPhone,
          visits: 3,
          redeemedCount: 1,
          totalVisits: 8 // Gold tier threshold is 5 to 9
        }
      : {
          phoneNumber: targetPhone,
          visits: 4,
          redeemedCount: 2,
          totalVisits: 14 // Platinum tier threshold is 10+
        };

    setPhoneNumber(targetPhone);
    setIsSearched(true);
    saveProfile(updatedObj);

    if (targetPhone) {
      localStorage.setItem(`spa_loyalty_db_${targetPhone}`, JSON.stringify(updatedObj));
    }
  };

  // Reset visits back to 0 once they redeem their free 5th session
  const claimFreeSession = () => {
    if (profile.visits < 5) return;
    
    const currentTotal = profile.totalVisits ?? (profile.redeemedCount * 5 + profile.visits);
    const updated = {
      ...profile,
      visits: 0,
      redeemedCount: profile.redeemedCount + 1,
      totalVisits: currentTotal // Total lifetime visits remains unchanged on free session reset
    };
    saveProfile(updated);
    
    if (updated.phoneNumber) {
      localStorage.setItem(`spa_loyalty_db_${updated.phoneNumber}`, JSON.stringify(updated));
    }
  };

  const handleDisconnect = () => {
    setIsSearched(false);
    setProfile({ phoneNumber: '', visits: 2, redeemedCount: 0, totalVisits: 2 });
    localStorage.removeItem('spa_loyalty_active');
  };

  const currentVisits = profile.visits;
  const isFreeEligible = currentVisits >= 5;

  // Deriving cumulative lifetime visits safely
  const totalLifetimeVisits = profile.totalVisits ?? (profile.redeemedCount * 5 + profile.visits);

  // Dynamic Tier derivation
  const tierConfig = useMemo(() => {
    if (totalLifetimeVisits >= 10) {
      return {
        key: 'platinum',
        name: 'Platinum Divine Alignment',
        badge: 'Platinum Lounge Elite',
        icon: Crown,
        themeClass: 'text-sky-500 bg-sky-500/10 border-sky-500/30 ring-sky-500/20',
        cardBorder: 'border-sky-500/70 shadow-md shadow-sky-500/10',
        badgeBg: 'bg-linear-to-r from-sky-400 to-indigo-500 text-white',
        benefitColor: 'text-sky-500',
        description: 'Elite Siberian traveler status. Custom customizer configuration & personal butler setup prioritized.',
        benefits: [
          { name: '5th Signature treatment is 100% Free', unlocked: true },
          { name: 'Complimentary herbal Russian steam pre-warming room preparation', unlocked: true },
          { name: 'Zero-waiting priority private cabin assignment path', unlocked: true },
          { name: 'Bespoke hand-milled Siberian pine cone & sea buckthorn organic oils', unlocked: true },
          { name: 'Assigned Senior Siberian Therapist realignments (No additional charge)', unlocked: true }
        ],
        nextMilestoneText: 'Maximum status tier unlocked! Enjoy custom divine alignment.'
      };
    } else if (totalLifetimeVisits >= 5) {
      return {
        key: 'gold',
        name: 'Gold Wellness Elite',
        badge: 'Gold Tier VIP',
        icon: Award,
        themeClass: 'text-amber-500 bg-amber-500/10 border-amber-500/30 ring-amber-500/20',
        cardBorder: 'border-amber-500/60 shadow-md shadow-amber-500/8',
        badgeBg: 'bg-linear-to-r from-yellow-500 to-amber-600 text-white',
        benefitColor: 'text-amber-500',
        description: 'Excellent wellness posture progression. Enriched steam pre-therapies enabled.',
        benefits: [
          { name: '5th Signature treatment is 100% Free', unlocked: true },
          { name: 'Complimentary herbal Russian steam pre-warming room preparation', unlocked: true },
          { name: 'Zero-waiting priority private cabin assignment path', unlocked: true },
          { name: 'Bespoke hand-milled Siberian pine cone & sea buckthorn organic oils', unlocked: false },
          { name: 'Assigned Senior Siberian Therapist realignments (No additional charge)', unlocked: false }
        ],
        nextMilestoneText: `Only ${10 - totalLifetimeVisits} more lifetime visits to reach Platinum Divine status!`
      };
    } else {
      return {
        key: 'silver',
        name: 'Silver Standard Path',
        badge: 'Silver Member',
        icon: Gift,
        themeClass: 'text-stone-500 bg-stone-500/10 border-stone-500/30 ring-stone-500/10',
        cardBorder: 'border-neutral-200 dark:border-neutral-800 shadow-xs',
        badgeBg: 'bg-neutral-200 dark:bg-neutral-800 text-stone-700 dark:text-stone-300',
        benefitColor: 'text-stone-500',
        description: 'New Seeker of alignment. Earn stamps on every visit toward a free premium session.',
        benefits: [
          { name: '5th Signature treatment is 100% Free', unlocked: true },
          { name: 'Complimentary herbal Russian steam pre-warming room preparation', unlocked: false },
          { name: 'Zero-waiting priority private cabin assignment path', unlocked: false },
          { name: 'Bespoke hand-milled Siberian pine cone & sea buckthorn organic oils', unlocked: false },
          { name: 'Assigned Senior Siberian Therapist realignments (No additional charge)', unlocked: false }
        ],
        nextMilestoneText: `Only ${5 - totalLifetimeVisits} more lifetime visits to reach Gold status perks!`
      };
    }
  }, [totalLifetimeVisits]);

  const SpeedIcon = tierConfig.icon;

  return (
    <div id="spa-loyalty-points-component" className="space-y-6 text-left">
      {/* Component Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <Gift className="w-3.5 h-3.5" />
          <span>Loyalty &amp; VIP Club Passport</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          AEROCITY LOYALTY CLUB &amp; STATUS TIERS
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Book and recover. Collect 4 stamps on your loyalty card to redeem key <span className="text-rose-600 dark:text-rose-400 font-extrabold font-mono">5th Signature session 100% Free</span>. High-frequency guests automatically ascend into Gold and Platinum status levels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Card: Stamp system & simulation controls */}
        <div className={`lg:col-span-8 bg-white dark:bg-neutral-900 border p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${tierConfig.cardBorder}`}>
          
          {/* Subtle background icons for design texture */}
          <div className="absolute right-4 top-4 opacity-5 dark:opacity-[0.03] pointer-events-none select-none">
            <Coins className="w-48 h-48 text-rose-500" />
          </div>

          <div className="space-y-6 z-10">
            {/* Account lookup interface if not loaded */}
            {!isSearched ? (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-bold font-mono text-neutral-400 uppercase tracking-widest">
                    Quick Membership Sign-In
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Enter your mobile number to load your stamp count and status level. No hardware cards required.
                  </p>
                </div>

                <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3 max-w-md">
                  <div className="relative flex-1">
                    <input
                      id="loyalty-phone-input"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value.replace(/[^0-9]/g, ''));
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="Enter 10-digit Phone No."
                      maxLength={10}
                      className="w-full pl-9 pr-4 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-900 dark:text-neutral-100 font-mono"
                    />
                    <Phone className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold rounded-xl hover:bg-neutral-850 dark:hover:bg-neutral-100 transition-all cursor-pointer select-none whitespace-nowrap"
                  >
                    Load Passport card →
                  </button>
                </form>

                {errorMessage && (
                  <p className="text-[11px] font-mono font-bold text-rose-500">{errorMessage}</p>
                )}

                {/* Simulated quick start display option */}
                <div className="pt-4 border-t border-dashed border-neutral-150 dark:border-neutral-800">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase block mb-2.5">
                    Or select a membership simulation tier:
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setProfile({ phoneNumber: '9876543210', visits: 3, redeemedCount: 0, totalVisits: 3 });
                        setPhoneNumber('9876543210');
                        setIsSearched(true);
                      }}
                      className="px-3.5 py-1.5 bg-stone-500/10 hover:bg-stone-500/20 text-stone-600 dark:text-stone-400 text-[10px] font-mono font-bold rounded-lg border border-stone-500/15 cursor-pointer transition-all flex items-center gap-1 select-none"
                    >
                      <span>✨ Silver Demo Card</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => boostToTier('gold')}
                      className="px-3.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-mono font-bold rounded-lg border border-amber-500/15 cursor-pointer transition-all flex items-center gap-1 select-none"
                    >
                      <Crown className="w-3 h-3 text-amber-500" />
                      <span>⚡ Gold Tier Sim (8 Visits)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => boostToTier('platinum')}
                      className="px-3.5 py-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 text-[10px] font-mono font-bold rounded-lg border border-sky-500/15 cursor-pointer transition-all flex items-center gap-1 select-none"
                    >
                      <Gem className="w-3 h-3 text-sky-500" />
                      <span>💎 Platinum Tier Sim (14 Visits)</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Active Stamp card viewport */
              <div className="space-y-6">
                
                {/* Active user header description bar */}
                <div className="flex justify-between items-center bg-neutral-50 dark:bg-neutral-950/50 px-4 py-3 rounded-2xl border border-neutral-200/50 dark:border-neutral-850/60">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="text-xs font-mono font-bold text-neutral-700 dark:text-neutral-300">
                        Member No: +91 {profile.phoneNumber.replace(/(\d{5})(\d{5})/, '$1-$2')}
                      </span>
                    </div>

                    {/* Badge */}
                    <span className={`px-2 py-0.5 rounded-lg text-[9px] font-mono font-bold uppercase flex items-center gap-1 ${tierConfig.badgeBg}`}>
                      <SpeedIcon className="w-3 h-3" />
                      {tierConfig.badge}
                    </span>
                  </div>

                  <button
                    onClick={handleDisconnect}
                    className="text-[10px] font-mono font-bold text-rose-500 hover:underline cursor-pointer"
                  >
                    Switch Account
                  </button>
                </div>

                {/* 5-Stamps Grid presentation */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 select-none">
                    <span>Visit Loyalty Passport</span>
                    <span className="text-neutral-600 dark:text-neutral-300">
                      {currentVisits} / 5 STAMPS COLLECTED
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-3">
                    {[1, 2, 3, 4, 5].map((index) => {
                      const isStamped = index <= currentVisits;
                      const isTargetFree = index === 5;

                      return (
                        <div
                          key={index}
                          id={`loyalty-stamp-box-${index}`}
                          className={`aspect-square rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-500 relative select-none ${
                            isStamped
                              ? 'bg-rose-500/10 border-rose-500 shadow-md shadow-rose-500/5'
                              : isTargetFree
                              ? 'bg-amber-500/5 border-amber-500/30 border-dashed animate-pulse'
                              : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-850'
                          }`}
                        >
                          {/* Inner Stamp Badge */}
                          {isStamped ? (
                            <motion.div
                              initial={{ scale: 0.3, rotate: -45 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                              className="text-rose-500 flex flex-col items-center"
                            >
                              <div className="p-1 rounded-full bg-rose-500 text-white shadow-xs">
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </div>
                              <span className="text-[8px] font-mono font-bold uppercase mt-1 tracking-widest hidden sm:inline">
                                STAMP
                              </span>
                            </motion.div>
                          ) : isTargetFree ? (
                            <div className="flex flex-col items-center text-amber-500 text-center px-1">
                              <Gift className="w-5 h-5 text-amber-500" />
                              <span className="text-[7px] sm:text-[9px] font-mono font-black uppercase mt-1 tracking-wider text-center line-clamp-1">
                                FREE!
                              </span>
                            </div>
                          ) : (
                            <span className="font-mono font-black text-xs text-neutral-450 dark:text-neutral-600">
                              {index}
                            </span>
                          )}

                          {/* Stamp count label */}
                          <span className="absolute bottom-1 text-[8px] font-mono text-neutral-400 dark:text-neutral-500">
                            Visit {index}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Elegant Animated Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] font-mono text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-yellow-500 animate-spin" /> Next milestone:
                    </span>
                    <span className="text-right font-extrabold text-xs">
                      {isFreeEligible ? '5th Visit Unlocked!' : `${4 - currentVisits} more left for free`}
                    </span>
                  </div>

                  <div className="h-3.5 bg-neutral-100 dark:bg-neutral-955 rounded-full border border-neutral-150 dark:border-neutral-850 overflow-hidden relative">
                    <motion.div
                      id="loyalty-progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentVisits / 5) * 100}%` }}
                      transition={{ duration: 0.6 }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        isFreeEligible 
                          ? 'bg-linear-to-r from-amber-500 via-rose-500 to-amber-500 bg-[size:200%_auto] animate-[shimmer_1.5s_infinite_linear]' 
                          : 'bg-linear-to-r from-rose-500 to-rose-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Simulation controls panel */}
                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 space-y-4">
                  
                  {/* Plus visit simulator */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-50 dark:bg-neutral-950 p-2.5 rounded-2xl border border-neutral-200/50 dark:border-neutral-850">
                    <div className="space-y-0.5 text-left">
                      <span className="text-[10px] font-mono font-bold text-neutral-400 block uppercase">Manual check-in simulator</span>
                      <p className="text-[10.5px] text-neutral-500 leading-normal">
                        Accumulate sequential stamps, or use premium VIP tier quick-boost levels below to unlock Gold and Platinum.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={simulateCheckIn}
                      disabled={isFreeEligible}
                      className={`py-2 px-3.5 text-xs font-bold font-mono rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                        isFreeEligible
                          ? 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-400 cursor-not-allowed'
                          : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-stone-700 dark:text-stone-300 hover:border-rose-500/50 active:scale-95'
                      }`}
                    >
                      <RefreshCw className="w-3.5 h-3.5 py-0.5 animate-spin" />
                      Add Stamp (+1 Visit)
                    </button>
                  </div>

                  {/* Sandbox selectors */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">Simulation Sandbox Jumps:</span>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setProfile({ phoneNumber: profile.phoneNumber || '9310699132', visits: 1, redeemedCount: 0, totalVisits: 1 });
                          setIsSearched(true);
                        }}
                        className="px-3 py-1.5 bg-stone-500/5 hover:bg-stone-500/10 text-stone-600 dark:text-stone-400 text-[10px] font-mono font-bold rounded-xl border border-neutral-200 dark:border-neutral-800 cursor-pointer transition-all"
                      >
                        Reset to Silver (1 Visit)
                      </button>
                      <button
                        type="button"
                        onClick={() => boostToTier('gold')}
                        className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-mono font-bold rounded-xl border border-amber-500/20 cursor-pointer transition-all flex items-center gap-1"
                      >
                        <Crown className="w-3 h-3" />
                        Boost to Gold Tier (8 Visits)
                      </button>
                      <button
                        type="button"
                        onClick={() => boostToTier('platinum')}
                        className="px-3 py-1.5 bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 text-[10px] font-mono font-bold rounded-xl border border-sky-500/20 cursor-pointer transition-all flex items-center gap-1"
                      >
                        <Gem className="w-3 h-3" />
                        Boost to Platinum Tier (14 Visits)
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            )}
          </div>

          {/* Bottom account statistics details list */}
          {isSearched && (
            <div className="mt-6 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/60 flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-mono text-neutral-400">
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> 
                {tierConfig.name} Status Level
              </span>
              <span>Total Lifetime Visits logged: <strong className="text-neutral-700 dark:text-neutral-200 font-extrabold">{totalLifetimeVisits} visits</strong></span>
              <span>Fully Redeemed: <strong className="text-neutral-600 dark:text-neutral-200 font-bold">{profile.redeemedCount} coupon codes</strong></span>
              <span className="text-rose-400 font-bold font-mono">Aerocity Delhi Pass</span>
            </div>
          )}

        </div>

        {/* Right Card: Reward box, Active Tier Privileges, and unlocking details */}
        <div className="lg:col-span-4 bg-linear-to-b from-neutral-900 to-neutral-950 text-white rounded-3xl p-6 border border-neutral-850 flex flex-col justify-between items-stretch min-h-[380px] relative overflow-hidden">
          
          <div className="space-y-5">
            {/* Tier Indicator Title */}
            <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
              <div className={`p-2.5 rounded-xl ${tierConfig.themeClass} flex items-center justify-center shrink-0`}>
                <SpeedIcon className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 block font-bold">Active Tier State</span>
                <h3 className="text-xs font-black uppercase text-white font-display tracking-wide truncate">
                  {tierConfig.name}
                </h3>
              </div>
            </div>

            {/* Core Explanation */}
            <div className="text-left space-y-1.5">
              <p className="text-[11px] text-neutral-300 leading-normal font-sans">
                {tierConfig.description}
              </p>
              <div className="text-[10px] font-mono text-rose-400 font-bold animate-pulse">
                {tierConfig.nextMilestoneText}
              </div>
            </div>

            {/* Unlocked Benefits list frame */}
            <div className="space-y-2.5 text-left">
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-500 block">
                Unlockable Premium Privileges:
              </span>
              <div className="space-y-2">
                {tierConfig.benefits.map((benefit, bIdx) => (
                  <div 
                    key={bIdx}
                    className={`flex items-start gap-2 p-2 rounded-xl border text-[11px] leading-relaxed transition-all duration-300 ${
                      benefit.unlocked 
                        ? 'bg-neutral-950/40 border-emerald-500/20 text-neutral-200' 
                        : 'bg-neutral-950/25 border-neutral-900 text-neutral-500 font-normal opacity-60'
                    }`}
                  >
                    {benefit.unlocked ? (
                      <div className="p-0.5 rounded-full bg-emerald-500/10 text-emerald-500 shrink-0 mt-0.5 border border-emerald-500/20">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    ) : (
                      <div className="p-0.5 rounded-full bg-neutral-900 text-neutral-600 shrink-0 mt-0.5 border border-neutral-800">
                        <Lock className="w-3 h-3" />
                      </div>
                    )}
                    <span className="font-sans">
                      {benefit.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reward Status visual display frame wrapper with clean logic */}
          <div id="loyalty-status-panel" className="my-4 py-3 px-3 bg-neutral-950/80 rounded-2xl border border-neutral-850/80 space-y-3">
            <AnimatePresence mode="wait">
              {isFreeEligible ? (
                <motion.div
                  key="unlocked-reward"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-3 text-center"
                >
                  <p className="text-xs text-amber-300 font-bold uppercase tracking-wide flex items-center justify-center gap-1.5">
                    <Sparkles className="w-4 h-4 animate-bounce text-amber-500" /> Free Session Code!
                  </p>
                  
                  {/* Generated Coupon Code */}
                  <div className="py-2 px-3 bg-neutral-905 border border-dashed border-amber-500/50 rounded-xl font-mono text-xs text-amber-400 font-bold select-all cursor-copy relative">
                    AERO-FREE-5VIP
                    <div className="absolute -top-1.5 right-2 bg-rose-500 text-white text-[7px] font-bold px-1.5 py-0.2 rounded-md uppercase">
                      Unlocked
                    </div>
                  </div>

                  <button
                    onClick={claimFreeSession}
                    className="w-full py-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-neutral-950 hover:text-white text-[10px] font-mono font-bold rounded-xl transition-all uppercase cursor-pointer"
                  >
                    Confirm &amp; Reset Pass Card
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="locked-reward"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-neutral-450 space-y-2 text-xs"
                >
                  <div className="text-[10px] font-mono flex justify-between items-center px-1">
                    <span>Active Stamps:</span>
                    <strong className="text-white">{currentVisits} / 5</strong>
                  </div>
                  
                  {/* Barcode representation of passcard */}
                  <div className="bg-white py-1.5 px-3 rounded-md inline-block select-none opacity-85 border-r border-l border-neutral-300">
                    <div className="flex gap-0.5 justify-center h-4 w-28">
                      <div className="w-1 bg-black h-full" />
                      <div className="w-0.5 bg-black h-full" />
                      <div className="w-1.5 bg-black h-full" />
                      <div className="w-0.5 bg-black h-full" />
                      <div className="w-1 bg-black h-full" />
                      <div className="w-0.5 bg-black h-full" />
                      <div className="w-1.5 bg-black h-full" />
                      <div className="w-1 bg-black h-full" />
                      <div className="w-0.5 bg-black h-full" />
                    </div>
                    <span className="text-[6.5px] text-gray-500 tracking-widest font-mono block mt-0.5">
                      PASS-{profile.phoneNumber || '9310699132'}
                    </span>
                  </div>

                  <p className="text-[9.5px] text-neutral-400 leading-normal">
                    Secure {5 - currentVisits} signature bookings to unlock checkout coupon code.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick interactive booking route connection */}
          <div>
            <button
              onClick={() => {
                const target = document.getElementById('interactive-dashboard-workspace');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full py-2 px-4 text-xs font-bold rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 font-sans"
            >
              <span>Instant Schedule Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

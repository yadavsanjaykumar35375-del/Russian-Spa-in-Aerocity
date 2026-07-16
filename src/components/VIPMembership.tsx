import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Crown, 
  Gem, 
  Sparkles, 
  Check, 
  ChevronRight, 
  ShieldCheck, 
  Flame, 
  Send, 
  Clock, 
  Calendar, 
  ArrowRight, 
  BadgePercent, 
  Coffee,
  Heart,
  FileCheck
} from 'lucide-react';

interface MembershipTier {
  id: string;
  name: string;
  price: number;
  billingPeriod: 'monthly' | 'quarterly';
  accentClass: string;
  textAccentClass: string;
  bgGradient: string;
  badgeBg: string;
  borderClass: string;
  includedSessions: number;
  perks: string[];
  ctaText: string;
}

const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'bronze-pass',
    name: 'Siberian Bronze Pass',
    price: 3499,
    billingPeriod: 'monthly',
    accentClass: 'bg-stone-500/10 text-stone-600 dark:text-stone-300 border-stone-500/25',
    textAccentClass: 'text-stone-500',
    bgGradient: 'from-neutral-50/50 via-white to-stone-50/30 dark:from-neutral-950 dark:via-neutral-900 dark:to-stone-955',
    badgeBg: 'bg-stone-500 text-white',
    borderClass: 'border-neutral-200 dark:border-neutral-850 hover:border-stone-400',
    includedSessions: 1,
    perks: [
      '1x Russian Signature Massage therapy monthly',
      'Complimentary Eucalyptus Steam upgrade (Worth ₹799)',
      '60-day reservation priority booking window',
      'Infused Russian organic herbal tea post-therapy'
    ],
    ctaText: 'Become Bronze Member'
  },
  {
    id: 'gold-alliance',
    name: 'Imperial Gold Club',
    price: 7999,
    billingPeriod: 'monthly',
    accentClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30 ring-1 ring-amber-500/20',
    textAccentClass: 'text-amber-500 font-bold',
    bgGradient: 'from-neutral-50/50 via-amber-50/10 to-amber-100/5 dark:from-neutral-950 dark:via-neutral-900 dark:to-amber-955/15',
    badgeBg: 'bg-linear-to-r from-yellow-500 to-amber-600 text-white',
    borderClass: 'border-amber-500/40 hover:border-amber-500 shadow-md shadow-amber-500/5',
    includedSessions: 3,
    perks: [
      '3x Russian Signature or Deep Tissue therapies monthly',
      'Unlimited Compliment Eucalyptus Steam upgrades (Value: ₹2,397)',
      '90-day extreme priority scheduling windows',
      '15% permanent discount on additional service add-ons',
      'Dedicated Russian senior therapist custom alignment guarantees'
    ],
    ctaText: 'Enter Gold Chamber (Popular)'
  },
  {
    id: 'platinum-romanov',
    name: 'Royal Romanov Platinum',
    price: 14999,
    billingPeriod: 'monthly',
    accentClass: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/30 ring-1 ring-sky-500/20',
    textAccentClass: 'text-sky-500 font-bold',
    bgGradient: 'from-neutral-50/50 via-sky-50/10 to-indigo-100/5 dark:from-neutral-950 dark:via-neutral-900 dark:to-sky-955/15',
    badgeBg: 'bg-linear-to-r from-sky-400 to-indigo-500 text-white',
    borderClass: 'border-sky-500/45 hover:border-sky-500 shadow-xl shadow-sky-500/10',
    includedSessions: 6,
    perks: [
      '6x Russian Signature, Aromatherapy or Package therapies monthly',
      'Complimentary couples suite sharing upgrade (VIP Cabin setup)',
      'Unrestricted priority booking queue — cancel anytime up to 1 hr prior',
      '20% permanent discount on additional client addons',
      'Assigned personal somatic wellness guide coordinator',
      'Free elite Mercedes private airport transfer service (Aerocity zone)'
    ],
    ctaText: 'Ascend to Romanov Elite'
  }
];

export default function VIPMembership() {
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'quarterly'>('monthly');
  const [activeSubId, setActiveSubId] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [chosenTier, setChosenTier] = useState<MembershipTier | null>(null);
  const [showProgressTips, setShowProgressTips] = useState(true);

  // Load active subscription from LocalStorage on mount
  useEffect(() => {
    const savedSub = localStorage.getItem('spa_vip_subscription_details');
    if (savedSub) {
      try {
        const parsed = JSON.parse(savedSub);
        setActiveSubId(parsed.tierId);
        setClientName(parsed.name);
        setPhoneNo(parsed.phone);
      } catch (e) {
        console.error('Error parsing VIP details', e);
      }
    }
  }, []);

  // Compute calculated pricing with quarterly 20% discount factor
  const getCalculatedPrice = (basePrice: number) => {
    if (selectedPeriod === 'quarterly') {
      // 3 months with 20% discount
      return Math.round((basePrice * 3) * 0.8);
    }
    return basePrice;
  };

  const activeTierDetails = useMemo(() => {
    if (!activeSubId) return null;
    return MEMBERSHIP_TIERS.find(t => t.id === activeSubId) || null;
  }, [activeSubId]);

  const handleOpenSignup = (tier: MembershipTier) => {
    setChosenTier(tier);
    setShowSignupModal(true);
  };

  const handleConfirmSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !phoneNo.trim()) {
      alert('Please fill out all lead guest fields.');
      return;
    }
    if (!chosenTier) return;

    // Persist details locally
    const subObj = {
      tierId: chosenTier.id,
      name: clientName,
      phone: phoneNo,
      period: selectedPeriod,
      pricePaid: getCalculatedPrice(chosenTier.price),
      expiresAt: new Date(Date.now() + (selectedPeriod === 'quarterly' ? 90 : 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };

    localStorage.setItem('spa_vip_subscription_details', JSON.stringify(subObj));
    setActiveSubId(chosenTier.id);
    setShowSignupModal(false);
  };

  const handleCancelSub = () => {
    if (window.confirm('Are you sure you want to cancel your simulated monthly VIP wellness subscription? This is immediate.')) {
      localStorage.removeItem('spa_vip_subscription_details');
      setActiveSubId(null);
    }
  };

  // Pre-configured WhatsApp dispatch message generator
  const getWhatsAppSubscriptionLink = (tier: MembershipTier) => {
    const priceCalculated = getCalculatedPrice(tier.price);
    const guest = clientName.trim() || 'Valued Guest';
    const cellValue = phoneNo.trim() || '+91-XXXXX';
    
    const message = `Hello, I've designed my custom VIP Membership request! Please activate this tier with benefits:
- **Selected Package**: ${tier.name}
- **Billing Frame**: ${selectedPeriod === 'quarterly' ? 'Quarterly (3-Months 20% OFF)' : 'Monthly'}
- **Simulated Investment**: ₹${priceCalculated}
- **Member Name**: ${guest}
- **Phone Number**: ${cellValue}

Please dispatch the digital membership contract & card.`;

    return `https://wa.me/919310699132?text=${encodeURIComponent(message)}`;
  };

  return (
    <div id="spa-vip-memberships-root" className="space-y-6 text-left">
      
      {/* Component Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <Crown className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
              <span>Siberian Royal Privilege Tiers</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              VIP MEMBERSHIP COLLECTIONS
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Ascend to a lifestyle of rhythmic cellular repair. Lock in your monthly alignment sessions and claim complimentary steam upgrades, priority scheduling windows, and assigned elite senior Russian therapists.
            </p>
          </div>

          {/* Monthly or Quarterly Period toggler */}
          <div className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-950 rounded-xl border border-neutral-200 dark:border-neutral-850 select-none">
            <button
              onClick={() => setSelectedPeriod('monthly')}
              className={`px-3 py-1.5 text-[10.5px] font-bold font-mono rounded-lg transition-all cursor-pointer ${
                selectedPeriod === 'monthly'
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-xs'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setSelectedPeriod('quarterly')}
              className={`px-3 py-1.5 text-[10.5px] font-bold font-mono rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                selectedPeriod === 'quarterly'
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-xs'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Quarterly Pass 
              <span className="text-[8px] bg-emerald-500 text-white font-black px-1 rounded-sm">20% OFF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Membership Simulated Pass Block Banner */}
      {activeSubId && activeTierDetails && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-neutral-950 text-white p-5 sm:p-6 rounded-3xl border border-amber-500/50 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-5 sm:gap-8"
        >
          {/* Subtle gold background glare effect */}
          <div className="absolute inset-x-0 top-0 h-40 bg-radial from-amber-500/10 to-transparent pointer-events-none" />

          <div className="space-y-3 z-10 text-left">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                <Gem className="w-5 h-5 animate-pulse text-amber-400" />
              </span>
              <div>
                <span className="text-[9px] font-mono font-black text-amber-500 tracking-wider uppercase block">
                  Active Simulated Membership Pass
                </span>
                <h3 className="text-base sm:text-lg font-black uppercase text-white font-display tracking-tight leading-none pt-0.5">
                  {activeTierDetails.name}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1.5">
              <div className="space-y-0.5">
                <span className="text-[8px] text-neutral-400 font-mono uppercase block">Member Name:</span>
                <strong className="text-xs text-white block truncate">{clientName || 'Valued Guest'}</strong>
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] text-neutral-400 font-mono uppercase block">Phone ID link:</span>
                <strong className="text-xs text-white block truncate">+91 {phoneNo || 'XXXXX'}</strong>
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] text-neutral-400 font-mono uppercase block">Billing Mode:</span>
                <strong className="text-xs text-amber-400 block font-mono">
                  {selectedPeriod === 'quarterly' ? 'Quarterly (20% Saver)' : 'Monthly Repeat'}
                </strong>
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] text-neutral-400 font-mono uppercase block">Therapy balance:</span>
                <strong className="text-xs text-emerald-400 block font-mono">
                  {activeTierDetails.includedSessions} sessions left
                </strong>
              </div>
            </div>
          </div>

          <div className="flex flex-row sm:flex-col gap-2.5 justify-end shrink-0 z-10 border-t sm:border-t-0 sm:border-l border-neutral-800 pt-4 sm:pt-0 sm:pl-6">
            <button
              onClick={handleCancelSub}
              type="button"
              className="w-1/2 sm:w-full py-2 px-3 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-neutral-400 text-[10.5px] font-mono font-bold rounded-xl transition-all cursor-pointer"
            >
              Cancel VIP Pass
            </button>
            <a
              href={getWhatsAppSubscriptionLink(activeTierDetails)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 sm:w-full py-2 px-4 bg-rose-500 hover:bg-rose-600 text-white text-[10.5px] font-mono font-bold rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Verify Card VIP</span>
            </a>
          </div>
        </motion.div>
      )}

      {/* Subscription cards layout grids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MEMBERSHIP_TIERS.map((tier) => {
          const calculatedPrice = getCalculatedPrice(tier.price);
          const isSelected = activeSubId === tier.id;

          return (
            <motion.div
              key={tier.id}
              layout
              id={`vip-tier-card-${tier.id}`}
              className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative bg-linear-to-b ${tier.bgGradient} ${tier.borderClass} border`}
            >
              {/* Gold Popular flag ribbon */}
              {tier.id === 'gold-alliance' && (
                <div className="absolute top-4 right-4 bg-linear-to-r from-yellow-500 via-amber-500 to-yellow-600 text-neutral-950 font-mono font-black text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-lg border border-yellow-300 shadow-sm animate-pulse z-10">
                  Highly Requested
                </div>
              )}

              <div className="space-y-5">
                {/* Upper branding */}
                <div className="space-y-1 text-left">
                  <span className={`px-2.5 py-0.5 text-[8.5px] font-mono font-black uppercase rounded-lg border inline-block ${tier.accentClass}`}>
                    Level status tier
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-neutral-900 dark:text-white uppercase font-display tracking-tight leading-tight">
                    {tier.name}
                  </h3>
                </div>

                {/* Monthly Cost calculation layout */}
                <div className="border-b border-neutral-100 dark:border-neutral-800/80 pb-4 text-left">
                  <div className="flex items-baseline gap-1.1">
                    <span className="text-2xl sm:text-3xl font-black font-display text-neutral-900 dark:text-white tabular-nums">
                      ₹{calculatedPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-neutral-450 dark:text-neutral-500 font-mono">
                      / {selectedPeriod === 'quarterly' ? 'Quarterly' : 'Month'}
                    </span>
                  </div>
                  {selectedPeriod === 'quarterly' && (
                    <span className="text-[10px] text-emerald-500 font-mono font-black uppercase tracking-wide block pt-1.2">
                      (Includes 20% bundle discount applied)
                    </span>
                  )}
                </div>

                {/* Sub features list */}
                <div className="space-y-2 text-left">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                    What's included monthly:
                  </span>
                  <div className="space-y-2">
                    {tier.perks.map((perk, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs leading-relaxed text-neutral-650 dark:text-neutral-300">
                        <div className="p-0.5 rounded-full bg-rose-500/10 text-rose-500 shrink-0 mt-0.5 border border-rose-500/20">
                          <Check className="w-3" />
                        </div>
                        <span className="font-sans text-[11.5px]">
                          {perk}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action and simulation trigger */}
              <div className="mt-7 pt-4 border-t border-dashed border-neutral-200 dark:border-neutral-850">
                <button
                  type="button"
                  id={`purchase-sim-btn-${tier.id}`}
                  onClick={() => handleOpenSignup(tier)}
                  className={`w-full py-2.5 px-4 text-xs font-bold font-mono uppercase rounded-xl cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-emerald-500 text-white cursor-default'
                      : tier.id === 'gold-alliance'
                      ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/10'
                      : 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-850'
                  }`}
                >
                  {isSelected ? '✓ Your Active VIP Tier' : tier.ctaText}
                </button>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Bottom comparative feature breakdown banner */}
      <div className="p-4 bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl text-[10px] font-mono text-neutral-400 flex flex-wrap justify-between items-center gap-4">
        <span className="flex items-center gap-1 text-left">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          No mandatory long-term lock-ins. Switch, scale, or cancel your simulated VIP tier at any time without fees.
        </span>
        <button
          onClick={() => {
            const target = document.getElementById('spa-loyalty-club');
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="text-rose-500 hover:underline font-bold uppercase shrink-0"
        >
          View Stamp Card Instead →
        </button>
      </div>

      {/* SignUp Modal Form Dialog */}
      <AnimatePresence>
        {showSignupModal && chosenTier && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSignupModal(false)}
              className="absolute inset-0 bg-neutral-950/85 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-2xl relative max-w-md w-full z-10 text-left overflow-hidden"
            >
              <div className="space-y-4">
                
                <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-850 pb-3">
                  <Crown className="w-5 h-5 text-amber-500 animate-pulse" />
                  <h3 className="text-base font-black font-display text-neutral-900 dark:text-white uppercase tracking-tight">
                    VIP Contract Setup Request
                  </h3>
                </div>

                <div className="p-3 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-150 dark:border-neutral-800 space-y-1">
                  <span className="text-[8px] font-mono text-neutral-400 block uppercase">Selected Tier:</span>
                  <strong className="text-xs font-black uppercase text-rose-500 block">
                    {chosenTier.name} (₹{getCalculatedPrice(chosenTier.price)} / {selectedPeriod === 'quarterly' ? 'Quarterly' : 'Month'})
                  </strong>
                </div>

                <form onSubmit={handleConfirmSignup} className="space-y-4">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="vip-fullname" className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Lead Guest Full Name:
                    </label>
                    <input
                      id="vip-fullname"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Sanjay Yadav"
                      className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-sans"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label htmlFor="vip-phone" className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Mobile Number:
                    </label>
                    <input
                      id="vip-phone"
                      type="tel"
                      required
                      value={phoneNo}
                      onChange={(e) => setPhoneNo(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="e.g. 9310699132"
                      className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-mono"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start gap-2.5 p-3.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-850/60 rounded-2xl text-[10.5px]">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-mono text-neutral-600 dark:text-neutral-400">
                      Simulated activation doesn't require actual payment credentials. Prebooking details will be validated on-site.
                    </span>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowSignupModal(false)}
                      className="w-1/2 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 hover:bg-neutral-50 text-xs font-bold font-mono uppercase rounded-lg text-center cursor-pointer transition-all"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold font-mono uppercase rounded-lg text-center cursor-pointer transition-all shadow-md shadow-rose-500/10"
                    >
                      Activate VIP Pass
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

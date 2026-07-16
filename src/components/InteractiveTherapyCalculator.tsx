import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Clock, Percent, AlertCircle, ShoppingBag, Check, ShieldCheck, Heart, Trash2, ArrowRight } from 'lucide-react';
import { SPA_SERVICES, SERVICE_ADDONS } from '../data/spaData';

interface ChosenAddon {
  id: string;
  name: string;
  price: number;
  duration: number;
}

export default function InteractiveTherapyCalculator() {
  // Chosen main treatments
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['full-body']);
  // Chosen additions
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  // Therapist expertise modifier: 'standard' | 'senior' (+499) | 'master' (+999)
  const [therapistRank, setTherapistRank] = useState<'standard' | 'senior' | 'master'>('standard');
  // Couples package multiplier toggle (Double beds block, simultaneous tandem treatment, 80% surcharge instead of 100% for extreme savings)
  const [isCouplesMode, setIsCouplesMode] = useState(false);

  // Toggle selection of services
  const handleToggleService = (id: string) => {
    setSelectedServiceIds((prev) => {
      // Prevent emptying completely so calculator always has a baseline
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((sId) => sId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Toggle selection of addons
  const handleToggleAddon = (id: string) => {
    setSelectedAddonIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((aId) => aId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Perform dynamic calculations with useMemo
  const checkoutMetrics = useMemo(() => {
    let totalDuration = 0;
    let basePrice = 0;

    // 1. Accumulate main services
    SPA_SERVICES.forEach((srv) => {
      if (selectedServiceIds.includes(srv.id)) {
        totalDuration += srv.duration;
        basePrice += srv.basePrice;
      }
    });

    // 2. Accumulate addons
    SERVICE_ADDONS.forEach((add) => {
      if (selectedAddonIds.includes(add.id)) {
        totalDuration += add.duration;
        basePrice += add.price;
      }
    });

    // 3. Therapist rank luxury modifiers
    let therapistSurcharge = 0;
    if (therapistRank === 'senior') {
      therapistSurcharge = 499 * selectedServiceIds.length;
    } else if (therapistRank === 'master') {
      therapistSurcharge = 999 * selectedServiceIds.length;
    }
    basePrice += therapistSurcharge;

    // 4. Couples Mode: Double the duration index isn't needed since sessions are tandem,
    // but the monetary pricing doubles with an integrated 10% auto-deduct (1.8x price index)
    let couplesMultiplier = 1;
    if (isCouplesMode) {
      couplesMultiplier = 1.8;
    }
    
    const preDiscountPrice = basePrice * couplesMultiplier;

    // 5. Multi-Treatment Loyalty Tier Discount
    // If user picks 2 services/addons, they get 5% discount
    // If they choose 3 items or more, they get 12% discount
    // If they choose 4+ items, they get 18% discount
    const totalItemsCount = selectedServiceIds.length + selectedAddonIds.length;
    let discountPct = 0;
    if (totalItemsCount === 2) {
      discountPct = 5;
    } else if (totalItemsCount === 3) {
      discountPct = 12;
    } else if (totalItemsCount >= 4) {
      discountPct = 18;
    }

    const discountValue = Math.round(preDiscountPrice * (discountPct / 100));
    const finalPrice = Math.round(preDiscountPrice - discountValue);

    // 6. Free item alert tier
    // If final price exceeds ₹3500, they get a free Eucalyptus Steam upgrade value
    const hasFreeSteamGift = finalPrice >= 3500 && !selectedServiceIds.includes('steam-shower');

    return {
      totalDuration,
      preDiscountPrice: Math.round(preDiscountPrice),
      discountPct,
      discountValue,
      finalPrice,
      hasFreeSteamGift,
      therapistSurcharge,
      totalItemsCount
    };
  }, [selectedServiceIds, selectedAddonIds, therapistRank, isCouplesMode]);

  // Construct direct custom prefilled booking text
  const generateConfigText = () => {
    const servicesName = SPA_SERVICES.filter(s => selectedServiceIds.includes(s.id)).map(s => s.name).join(', ');
    const addonsName = SERVICE_ADDONS.filter(a => selectedAddonIds.includes(a.id)).map(a => a.name).join(', ') || 'None';
    
    const message = `Hello, I've used the Custom Therapy Calculator and want to prebook this combo:
- Treatments: ${servicesName}
- Add-ons: ${addonsName}
- Therapist: ${therapistRank} Level
- Couples Suite: ${isCouplesMode ? 'Yes' : 'No'}
- Estimated Duration: ${checkoutMetrics.totalDuration} Mins
- Discounted Price: ₹${checkoutMetrics.finalPrice}`;

    return `https://wa.me/919310699132?text=${encodeURIComponent(message)}`;
  };

  const handleClearCalculator = () => {
    setSelectedServiceIds(['full-body']);
    setSelectedAddonIds([]);
    setTherapistRank('standard');
    setIsCouplesMode(false);
  };

  return (
    <div id="therapy-calculator-section-root" className="space-y-6 text-left">
      {/* Action Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <Percent className="w-4 h-4 text-rose-500 animate-[spin_4s_linear_infinite]" />
          <span>Interactive Package Builder</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          CUSTOM THERAPY & COMBINATION CALCULATORS
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Create custom bespoke relaxation bundles. Select multiple luxury treatments & thermal additions to instantly compute customized couple multipliers, therapist modifiers, and package discounts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Interactive Selection Panel */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Spa Treatments Selection */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-5 rounded-3xl space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-2.5">
              <h3 className="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-3 bg-rose-500 rounded-sm" />
                Step 1: Core Wellness Treatments
              </h3>
              <span className="text-[10px] font-mono text-neutral-400 uppercase">
                Select one or more
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SPA_SERVICES.map((srv) => {
                const isChecked = selectedServiceIds.includes(srv.id);
                return (
                  <button
                    key={srv.id}
                    id={`calc-service-btn-${srv.id}`}
                    onClick={() => handleToggleService(srv.id)}
                    className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                      isChecked
                        ? 'bg-rose-500/5 dark:bg-rose-500/[0.03] border-rose-500'
                        : 'bg-neutral-50 dark:bg-neutral-950/60 border-neutral-200 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-800'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-extrabold text-neutral-900 dark:text-neutral-200 text-xs sm:text-sm font-display tracking-tight uppercase line-clamp-1">
                          {srv.name}
                        </span>
                        
                        {/* Custom status indicator checkbox */}
                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                          isChecked 
                            ? 'bg-rose-500 border-rose-500 text-white' 
                            : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>

                      <p className="text-[10px] text-neutral-450 dark:text-neutral-505 line-clamp-2 leading-relaxed">
                        {srv.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-dashed border-neutral-200/50 dark:border-neutral-800 flex justify-between items-center text-[10px] font-mono font-extrabold">
                      <span className="flex items-center gap-1 text-neutral-500">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        {srv.duration} Mins
                      </span>
                      <span className="text-rose-500">
                        ₹{srv.basePrice}
                      </span>
                    </div>

                    {/* Popular indicator badge absolute positioned */}
                    {srv.popular && (
                      <span className="absolute -top-2 right-10 bg-rose-500 text-white text-[7.5px] font-bold px-1.5 py-0.2 rounded-md uppercase tracking-wider">
                        Popular
                      </span>
                    )}

                  </button>
                );
              })}
            </div>
          </div>

          {/* Service Addons Selection Segment */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-5 rounded-3xl space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-2.5">
              <h3 className="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-3 bg-emerald-500 rounded-sm" />
                Step 2: Thermal & Facial Add-ons
              </h3>
              <span className="text-[10px] font-mono text-neutral-400 uppercase">
                Optional treatments
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SERVICE_ADDONS.map((add) => {
                const isChecked = selectedAddonIds.includes(add.id);
                return (
                  <button
                    key={add.id}
                    id={`calc-addon-btn-${add.id}`}
                    onClick={() => handleToggleAddon(add.id)}
                    className={`p-3.5 rounded-2xl text-left border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                      isChecked
                        ? 'bg-emerald-500/5 dark:bg-emerald-500/[0.02] border-emerald-500'
                        : 'bg-neutral-50 dark:bg-neutral-950/60 border-neutral-200 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-800'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <span className="font-extrabold text-neutral-900 dark:text-neutral-250 text-xs font-display tracking-tight uppercase line-clamp-1">
                          {add.name}
                        </span>
                        
                        <div className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center shrink-0 ${
                          isChecked 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </div>
                      </div>

                      <p className="text-[9.5px] text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-normal">
                        {add.description}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-1.5 border-t border-dotted border-neutral-200 dark:border-neutral-800 flex justify-between items-center text-[9px] font-mono font-bold">
                      <span className="text-neutral-500">
                        +{add.duration} Mins
                      </span>
                      <span className="text-emerald-600 dark:text-emerald-450">
                        +₹{add.price}
                      </span>
                    </div>

                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Luxury Customizers (Therapist Rank & Couples Module Switcher) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Therapist Rank selection */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-5 rounded-3xl space-y-3.5">
              <div className="border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <span className="text-[9px] font-mono font-black text-rose-500 uppercase tracking-widest block">
                  Configuration Modifier
                </span>
                <h4 className="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                  Therapist Expertise Tier
                </h4>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { r: 'standard', l: 'Standard', sub: 'Regular Staff', charge: '+₹0' },
                  { r: 'senior', l: 'Senior Specialist', sub: 'Extremely Experienced', charge: '+₹499' },
                  { r: 'master', l: 'Russian Expert', sub: 'Elite Certified', charge: '+₹999' }
                ].map((tier) => {
                  const isSelected = therapistRank === tier.r;
                  return (
                    <button
                      key={tier.r}
                      type="button"
                      id={`calc-therapist-tier-${tier.r}`}
                      onClick={() => setTherapistRank(tier.r as any)}
                      className={`p-2.5 rounded-xl border flex flex-col justify-between items-center text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-rose-500/10 border-rose-500 text-neutral-900 dark:text-white'
                          : 'bg-neutral-50 dark:bg-neutral-950/60 border-neutral-150 dark:border-neutral-850 text-neutral-500 hover:border-neutral-250 dark:hover:border-neutral-800'
                      }`}
                    >
                      <span className="text-[10px] sm:text-xs font-extrabold uppercase font-display select-none">
                        {tier.l}
                      </span>
                      <span className="text-[7.5px] font-sans font-medium opacity-60 leading-none my-1">
                        {tier.sub}
                      </span>
                      <span className={`text-[9px] font-mono font-extrabold ${isSelected ? 'text-rose-500' : 'text-neutral-400'}`}>
                        {tier.charge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Couples Tandem Suite Toggle */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-5 rounded-3xl flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-indigo-500 font-mono text-[9px] font-black uppercase tracking-widest select-none">
                  <Heart className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500 animate-pulse" />
                  <span>Double VIP Suite option</span>
                </div>
                
                <h4 className="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                  Couples Dual Treatment (Simultaneous)
                </h4>
                
                <p className="text-[9.5px] text-neutral-500 dark:text-neutral-450 leading-relaxed font-sans mt-1">
                  Book simultaneous dual massage with double beds. Enjoy an extra 10% combo discount (priced at 1.8x single rate instead of double cost!).
                </p>
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-dashed border-neutral-150 dark:border-neutral-800">
                <span className="text-[10px] font-mono text-neutral-400">
                  Status: <strong className={isCouplesMode ? 'text-indigo-500' : 'text-neutral-500'}>{isCouplesMode ? 'ACTIVE (1.8x Multiplier)' : 'Single Treatment'}</strong>
                </span>
                
                {/* Modern Switch Toggle Button */}
                <button
                  type="button"
                  id="couples-mode-toggle-calc"
                  onClick={() => setIsCouplesMode(!isCouplesMode)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 cursor-pointer ${
                    isCouplesMode ? 'bg-indigo-500' : 'bg-neutral-200 dark:bg-neutral-850'
                  }`}
                >
                  <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${
                    isCouplesMode ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

            </div>

          </div>

          {/* Quick interactive note disclaimer and clear button */}
          <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span className="flex items-center gap-1 text-neutral-400">
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
              Combo discount applies automatically on adding multiple services/add-ons.
            </span>
            <button
              onClick={handleClearCalculator}
              className="text-stone-400 hover:text-rose-500 underline transition-colors cursor-pointer"
            >
              Reset Calculator Parameters
            </button>
          </div>

        </div>

        {/* Right Live Computation Receipt Summary HUD */}
        <div className="lg:col-span-4 bg-neutral-950 text-white rounded-3xl p-6 border border-neutral-850 flex flex-col justify-between items-stretch relative overflow-hidden min-h-[460px]">
          
          {/* Subtle Abstract Ring visuals */}
          <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full border border-neutral-800 opacity-20 pointer-events-none select-none" />
          <div className="absolute -left-12 -bottom-12 w-40 h-40 rounded-full border border-neutral-800 opacity-20 pointer-events-none select-none" />

          {/* Receipt Top Header */}
          <div className="space-y-4 z-10">
            <div className="flex justify-between items-start border-b border-neutral-850 pb-3">
              <div className="flex items-center gap-1 text-xs font-mono font-black tracking-widest text-neutral-450 uppercase">
                <ShoppingBag className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Therapy Receipt</span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-lg font-bold">
                ESTIMATE
              </span>
            </div>

            {/* List of active items computed */}
            <div className="space-y-2.5 max-h-[160px] overflow-y-auto scrollbar-thin text-xs">
              {/* Selected main treatments */}
              {SPA_SERVICES.filter(s => selectedServiceIds.includes(s.id)).map(s => (
                <div key={s.id} className="flex justify-between items-center text-neutral-300">
                  <span className="truncate pr-4 font-sans max-w-[140px] font-medium block">
                    {s.name}
                  </span>
                  <div className="flex gap-2.5 items-center font-mono font-semibold text-neutral-400 text-[10.5px]">
                    <span>{s.duration}m</span>
                    <span className="text-white">₹{s.basePrice}</span>
                  </div>
                </div>
              ))}

              {/* Selected addons */}
              {SERVICE_ADDONS.filter(a => selectedAddonIds.includes(a.id)).map(a => (
                <div key={a.id} className="flex justify-between items-center text-neutral-400 text-[11px]">
                  <span className="truncate pr-4 font-sans max-w-[140px] block font-light">
                    + {a.name}
                  </span>
                  <div className="flex gap-2.5 items-center font-mono text-neutral-500 text-[10px]">
                    <span>+{a.duration}m</span>
                    <span className="text-emerald-400">+₹{a.price}</span>
                  </div>
                </div>
              ))}

              {/* Therapist surcharge fee */}
              {therapistRank !== 'standard' && (
                <div className="flex justify-between items-center text-neutral-450 text-[11px] font-mono">
                  <span>Therapist Upgrades ({therapistRank})</span>
                  <span className="text-rose-400">+₹{checkoutMetrics.therapistSurcharge}</span>
                </div>
              )}

              {/* Couples Suite multiplier text display */}
              {isCouplesMode && (
                <div className="flex justify-between items-center text-indigo-400 text-[11px] font-mono">
                  <span>Tandem Suite Multiplier</span>
                  <span>1.8x price</span>
                </div>
              )}
            </div>
          </div>

          {/* Price breakdown and checkout metrics segment */}
          <div className="my-6 space-y-4 pt-4 border-t border-neutral-850 z-10">
            
            {/* Total Duration clock info block bar */}
            <div className="flex items-center justify-between text-neutral-400 text-xs">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-neutral-400" />
                Aggregated Duration:
              </span>
              <strong className="font-mono text-white text-sm font-bold">
                {checkoutMetrics.totalDuration} Mins
              </strong>
            </div>

            {/* Discount Percentage block */}
            <AnimatePresence>
              {checkoutMetrics.discountPct > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center justify-between text-rose-455 text-rose-400 text-xs font-mono"
                >
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 text-rose-500" />
                    Combo Bundle Discount ({checkoutMetrics.discountPct}%):
                  </span>
                  <span>
                    -₹{checkoutMetrics.discountValue}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Free Gift incentive reward bar */}
            <AnimatePresence>
              {checkoutMetrics.hasFreeSteamGift && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-2.5 bg-rose-500/10 border border-dashed border-rose-500/30 rounded-xl text-[10.5px] text-rose-400 flex items-start gap-2 leading-tight"
                >
                  <Sparkles className="w-4 h-4 text-yellow-500 shrink-0" />
                  <div>
                    <strong className="text-white block uppercase text-[9px] font-bold">FREE REWARD COMPLEMENT!</strong>
                    You've unlocked a complimentary Eucalyptus Steam Session upgrade!
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Core price calculation */}
            <div className="pt-2 border-t border-neutral-850 flex justify-between items-end">
              <div>
                <span className="text-[10px] font-mono text-neutral-400 block uppercase">
                  Estimate total cost
                </span>
                {checkoutMetrics.discountPct > 0 && (
                  <span className="text-[11px] font-mono text-neutral-500 line-through">
                    ₹{checkoutMetrics.preDiscountPrice}
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-2xl sm:text-3xl font-black text-rose-500 font-display">
                  ₹{checkoutMetrics.finalPrice}
                </span>
              </div>
            </div>

          </div>

          {/* Action Call for booking details */}
          <div className="space-y-2.5 z-10">
            <a
              href={generateConfigText()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-500/15 cursor-pointer block select-none text-center uppercase tracking-wider font-sans group transition-all"
            >
              <span className="flex items-center justify-center gap-1.5">
                Pre-book Combo Rate
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>

            <div className="flex items-center justify-center gap-1 text-[9.5px] font-mono text-neutral-500 select-none">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Instant WhatsApp dispatcher pre-arrangement link</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

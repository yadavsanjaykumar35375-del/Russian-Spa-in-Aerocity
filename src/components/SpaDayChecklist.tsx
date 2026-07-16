import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { 
  ClipboardList, 
  CheckSquare, 
  Square, 
  Sparkles, 
  Download, 
  Printer, 
  RotateCcw, 
  Plus, 
  Trash2, 
  Info, 
  Check, 
  ShieldCheck, 
  Luggage, 
  Droplet, 
  CalendarRange,
  Flame,
  Moon
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  category: 'prep' | 'pack' | 'aftercare';
  text: string;
  desc: string;
  highlighted?: boolean;
}

const DEFAULT_CHECKLIST_ITEMS: ChecklistItem[] = [
  // Pre-Massage Preparation Tips
  {
    id: 'prep-hydration',
    category: 'prep',
    text: 'Saturate with Core Hydration',
    desc: 'Drink at least 500ml of warm water before arriving to support metabolic waste flushes prompted by deep muscle manipulation.',
    highlighted: true
  },
  {
    id: 'prep-meals',
    category: 'prep',
    text: 'Avoid Heavy Meals 2h Prior',
    desc: 'Blood should circulate around muscles rather than digesting heavy nutrition. Have a light fruit bowl or soup if hungry.',
    highlighted: true
  },
  {
    id: 'prep-arrival',
    category: 'prep',
    text: 'Arrive 15 Minutes Early',
    desc: 'Allows you to complete your health verification profiles, slip into fresh slippers, and enjoy hot herbal welcome tea, stabilizing your heart rate.',
  },
  {
    id: 'prep-shower',
    category: 'prep',
    text: 'Take a Warm Pre-Steam Shower',
    desc: 'Clears surface cosmetics, hydrates skin cells, and begins the crucial capillary expansion process before active treatment.',
  },
  {
    id: 'prep-digital-detox',
    category: 'prep',
    text: 'Initiate Digital Peace Mode',
    desc: 'Power down all cell phones, smartwatches, and work indicators to let your amygdala downregulate from fight-or-flight states.',
  },

  // What to Pack
  {
    id: 'pack-clothing',
    category: 'pack',
    text: 'Ultra-Comfortable Post-Spa Clothing',
    desc: 'Loose-fitting, breathable cotton fabrics or linen sets. Tight elastic waistbands or heavy denim will constrict freshly relaxed posture pathways.',
    highlighted: true
  },
  {
    id: 'pack-swimwear',
    category: 'pack',
    text: 'Swim Capsules or Bikini Sets',
    desc: 'Essential for co-ed thermal eucalyptus steam saunas, wet banya chambers, and therapeutic mineral hot-tubs.',
  },
  {
    id: 'pack-accessories',
    category: 'pack',
    text: 'Hair Ties & Waterproof Comb',
    desc: 'If you prefer keeping hair off neck muscle zones or styling your hair post-steam. Complementary dry towels are supplied.',
  },
  {
    id: 'pack-id',
    category: 'pack',
    text: 'Valid Government-Issued ID & QR Passes',
    desc: 'Required for swift front-desk registration, hotel visitor clearance, and verifying VIP loyalty memberships.',
  },

  // Aftercare Routine
  {
    id: 'aftercare-rest',
    category: 'aftercare',
    text: 'Postpone Heavy Workouts & Weight Training',
    desc: 'Your muscle fibers require 24 hours of rest to structurally reset. Heavy physical labor will induce strain on newly aligned fibers.',
    highlighted: true
  },
  {
    id: 'aftercare-hydration-heavy',
    category: 'aftercare',
    text: 'Flush Residual Cellular Lactic Acid',
    desc: 'Double your water intake for the sub-36 hour window. Avoid strong sodium, saturated trans-fats, or alcohol immediately.',
    highlighted: true
  },
  {
    id: 'aftercare-warm-bath',
    category: 'aftercare',
    text: 'Keep Subsequent Showers Lukewarm',
    desc: 'Avoid hot, pressurized water sprays for the next 12 hours. Let the aromatic organic botanical oils heal epidermis layers.',
  }
];

export default function SpaDayChecklist() {
  const { t, language } = useLanguage();
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'prep' | 'pack' | 'aftercare'>('prep');
  
  // Custom user inputs
  const [customText, setCustomText] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [customCategory, setCustomCategory] = useState<'prep' | 'pack' | 'aftercare'>('pack');
  const [isSuccessNotification, setIsSuccessNotification] = useState('');

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('spa_checklist_items');
    const savedCompleted = localStorage.getItem('spa_checklist_completed');
    
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (e) {
        setItems(DEFAULT_CHECKLIST_ITEMS);
      }
    } else {
      setItems(DEFAULT_CHECKLIST_ITEMS);
    }

    if (savedCompleted) {
      try {
        setCompletedIds(JSON.parse(savedCompleted));
      } catch (e) {
        setCompletedIds({});
      }
    }
  }, []);

  // Save updates helper
  const saveToLocalStorage = (latestItems: ChecklistItem[], latestCompleted: Record<string, boolean>) => {
    localStorage.setItem('spa_checklist_items', JSON.stringify(latestItems));
    localStorage.setItem('spa_checklist_completed', JSON.stringify(latestCompleted));
  };

  // Toggle item status
  const toggleItem = (id: string) => {
    const nextCompleted = {
      ...completedIds,
      [id]: !completedIds[id]
    };
    setCompletedIds(nextCompleted);
    saveToLocalStorage(items, nextCompleted);
  };

  // Add custom checklist item
  const addCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;

    const newItem: ChecklistItem = {
      id: `custom-${Date.now()}`,
      category: customCategory,
      text: customText.trim(),
      desc: customDesc.trim() || 'Custom checklist parameter defined by guest.',
      highlighted: false
    };

    const nextItems = [...items, newItem];
    setItems(nextItems);
    saveToLocalStorage(nextItems, completedIds);
    setCustomText('');
    setCustomDesc('');
    
    triggerEphemeralNotice('Custom list parameter recorded!');
  };

  // Remove checklist item (only custom or any)
  const removeItem = (id: string) => {
    const nextItems = items.filter(item => item.id !== id);
    const nextCompleted = { ...completedIds };
    delete nextCompleted[id];

    setItems(nextItems);
    setCompletedIds(nextCompleted);
    saveToLocalStorage(nextItems, nextCompleted);
    triggerEphemeralNotice('Item removed safely');
  };

  // Reset list back to factory default boundaries
  const resetToDefaults = () => {
    if (window.confirm('Restore official luxury prep guidelines? This resets your custom boxes too.')) {
      setItems(DEFAULT_CHECKLIST_ITEMS);
      setCompletedIds({});
      localStorage.removeItem('spa_checklist_items');
      localStorage.removeItem('spa_checklist_completed');
      triggerEphemeralNotice('Restored original guidelines!');
    }
  };

  const triggerEphemeralNotice = (msg: string) => {
    setIsSuccessNotification(msg);
    setTimeout(() => setIsSuccessNotification(''), 3000);
  };

  // Calculations for dynamic progress bars
  const stats = useMemo(() => {
    const currentCategoryItems = items.filter(item => item.category === activeTab);
    const totalCurrentCategory = currentCategoryItems.length;
    const completedCurrentCategory = currentCategoryItems.filter(item => completedIds[item.id]).length;
    
    const overallTotal = items.length;
    const overallCompleted = items.filter(item => completedIds[item.id]).length;
    const overallPercent = overallTotal > 0 ? Math.round((overallCompleted / overallTotal) * 100) : 0;

    return {
      totalCurrentCategory,
      completedCurrentCategory,
      overallTotal,
      overallCompleted,
      overallPercent
    };
  }, [items, completedIds, activeTab]);

  // Export checklist details as downloadable text configuration brief file
  const downloadTextProtocol = () => {
    let output = `======================================================\n`;
    output += `SIBERIAN WELLNESS SANCTUM — CLIENT IMMERSION PROTOCOL\n`;
    output += `======================================================\n`;
    output += `Created: ${new Date().toLocaleDateString()} | Delhi, NCR\n`;
    output += `Personal Preparation Progress: ${stats.overallPercent}% Ready\n\n`;

    const categories: Record<'prep' | 'pack' | 'aftercare', string> = {
      prep: 'I. PRE-MASSAGE PREPARATION PROTOCOLS',
      pack: 'II. SIberian GEAR PACKING CHECKLIST',
      aftercare: 'III. POST-MASSAGE AFTERCARE SPECIFICATIONS'
    };

    (['prep', 'pack', 'aftercare'] as const).forEach((cat) => {
      output += `${categories[cat]}\n`;
      output += `------------------------------------------------------\n`;
      const catItems = items.filter(i => i.category === cat);
      if (catItems.length === 0) {
        output += `[No parameters registered]\n`;
      } else {
        catItems.forEach((item, index) => {
          const isDone = completedIds[item.id] ? '[✓]' : '[ ]';
          output += `${String(index + 1).padStart(2, '0')}. ${isDone} ${item.text}\n`;
          output += `    Details: ${item.desc}\n\n`;
        });
      }
      output += `\n`;
    });

    output += `======================================================\n`;
    output += `NEED QUICK ASSISTANCE OR TRANSIT PICK-UP?\n`;
    output += `● Aerocity Flagship center: direct walk adjacent to top hotels\n`;
    output += `● Mahipalpur Annex suite: directly accessible via highway NH-8\n`;
    output += `Explore more insights or lock bookings online: ${window.location.host || 'Russian Spa Delhi'}\n`;
    output += `======================================================\n`;

    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Siberian_Spa_Preparation_Brief.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    triggerEphemeralNotice('Siberian protocol brief downloaded!');
  };

  // Standard window print layout driver
  const triggerPrintAction = () => {
    window.print();
  };

  return (
    <div id="spa-day-checklist-component" className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-850 p-6 sm:p-8 rounded-3xl text-left relative overflow-hidden transition-all duration-300">
      
      {/* Background decorations subtle */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-rose-500/5 dark:bg-rose-500/[0.01] rounded-full blur-2xl pointer-events-none" />

      {/* Header Info */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
              <ClipboardList className="w-3.5 h-3.5" />
              <span>{t('checklistLabel')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-905 dark:text-white font-display uppercase tracking-tight">
              {t('checklistTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl leading-relaxed">
              {t('checklistSub')}
            </p>
          </div>

          {/* Quick Global Action Controls */}
          <div className="flex flex-wrap items-center gap-2 select-none">
            {/* Download Text brief */}
            <button
              onClick={downloadTextProtocol}
              className="px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-950 border border-neutral-205 dark:border-neutral-850 hover:bg-neutral-200/60 dark:hover:bg-neutral-850 text-neutral-700 dark:text-neutral-200 hover:text-rose-550 text-[10.5px] font-mono font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1"
              title="Download local txt format diagnostic guide"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Brief</span>
            </button>

            {/* Print Friendly */}
            <button
              onClick={triggerPrintAction}
              className="px-2.5 py-1.5 bg-neutral-100 dark:bg-neutral-950 border border-neutral-205 dark:border-neutral-850 hover:bg-rose-500/5 dark:hover:bg-rose-500/5 text-neutral-750 dark:text-neutral-250 text-[10.5px] font-mono font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1"
              title="Open print panel for desktop copies"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Checklist</span>
            </button>

            {/* Factory Reset */}
            <button
              onClick={resetToDefaults}
              className="p-1.5 bg-neutral-50 dark:bg-neutral-950 hover:text-rose-550 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-850 rounded-lg cursor-pointer transition-colors"
              title="Reset items and progress"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Dynamic overall preparedness tracking bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mt-5 bg-neutral-50 dark:bg-neutral-950/60 p-4 rounded-2xl border border-neutral-150 dark:border-neutral-850/60 transition-all duration-300">
          <div className="sm:col-span-4 text-left">
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
              Personal Prep Metronome
            </span>
            <span className="text-xs sm:text-sm font-black uppercase font-display text-neutral-900 dark:text-white">
              Preparedness: {stats.overallCompleted} of {stats.overallTotal} parameters
            </span>
          </div>

          <div className="sm:col-span-6">
            <div className="w-full bg-neutral-150 dark:bg-neutral-900 h-2 rounded-full overflow-hidden border border-neutral-200/30 dark:border-neutral-800">
              <div 
                className="bg-linear-to-r from-emerald-555 to-rose-555 h-full transition-all duration-550"
                style={{ width: `${stats.overallPercent}%` }}
              />
            </div>
          </div>

          <div className="sm:col-span-2 text-right">
            <strong className="text-base sm:text-lg font-black font-display text-rose-500 dark:text-rose-400">
              {stats.overallPercent}% Ready
            </strong>
          </div>
        </div>
      </div>

      {/* Ephemeral alerts box inside component */}
      <AnimatePresence>
        {isSuccessNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/15 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wide flex items-center gap-1.5 select-none"
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>{isSuccessNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main split row layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Interactive Checklist Items Columns */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Category tabs */}
          <div className="flex border-b border-neutral-150 dark:border-neutral-850">
            {[
              { id: 'prep', label: '1. PRE-MASSAGE PREPS', icon: <Droplet className="w-3.5 h-3.5 shrink-0" /> },
              { id: 'pack', label: '2. GEAR TO PACK', icon: <Luggage className="w-3.5 h-3.5 shrink-0" /> },
              { id: 'aftercare', label: '3. AFTERCARE RULES', icon: <Flame className="w-3.5 h-3.5 shrink-0" /> }
            ].map((tab) => {
              const count = items.filter(item => item.category === tab.id).length;
              const isSelected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-[10.5px] sm:text-xs font-mono font-bold border-b-2 uppercase cursor-pointer select-none transition-colors ${
                    isSelected
                      ? 'border-rose-500 text-rose-600 dark:text-rose-400'
                      : 'border-transparent text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label} ({count})</span>
                </button>
              );
            })}
          </div>

          {/* Checklist items dynamic stack */}
          <div className="space-y-3 pt-1">
            <AnimatePresence mode="popLayout">
              {items
                .filter(item => item.category === activeTab)
                .map((item) => {
                  const isChecked = !!completedIds[item.id];
                  
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      id={`check-item-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className={`p-4 bg-white dark:bg-neutral-900 border rounded-2l transition-all flex items-start gap-3.5 cursor-pointer select-none group/item hover:shadow-xs relative ${
                        isChecked 
                          ? 'border-neutral-200 dark:border-neutral-850 opacity-60 bg-neutral-50/50 dark:bg-neutral-900/60' 
                          : item.highlighted
                            ? 'border-rose-500/40 bg-rose-500/[0.01]'
                            : 'border-neutral-200 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-750'
                      }`}
                    >
                      {/* Checkbox button box representation */}
                      <span className="mt-0.5 shrink-0 transition-transform duration-250 group-hover/item:scale-105">
                        {isChecked ? (
                          <div className="w-4.5 h-4.5 rounded-md bg-emerald-550 text-white flex items-center justify-center border border-emerald-600 shadow-xs">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        ) : (
                          <div className={`w-4.5 h-4.5 rounded-md border text-transparent flex items-center justify-center transition-colors ${
                            item.highlighted 
                              ? 'border-rose-500 text-rose-500 bg-rose-500/5' 
                              : 'border-neutral-305 dark:border-neutral-700 bg-white dark:bg-neutral-950'
                          }`}>
                            ■
                          </div>
                        )}
                      </span>

                      {/* Content block */}
                      <div className="space-y-0.8 text-left mr-5">
                        <h4 className={`text-xs sm:text-xs font-black uppercase font-display leading-tight tracking-wide ${
                          isChecked 
                            ? 'line-through text-neutral-400' 
                            : 'text-neutral-900 dark:text-white group-hover/item:text-rose-500 transition-colors'
                        }`}>
                          {item.text}
                          {item.highlighted && !isChecked && (
                            <span className="ml-1.5 px-1.5 py-0.2 bg-rose-500/10 text-rose-500 text-[8px] font-mono rounded-sm border border-rose-500/20 uppercase font-black tracking-widest">
                              CRITICAL
                            </span>
                          )}
                        </h4>
                        <p className={`text-[10.5px] sm:text-[11px] leading-relaxed font-sans ${isChecked ? 'text-neutral-400' : 'text-neutral-500'}`}>
                          {item.desc}
                        </p>
                      </div>

                      {/* Custom parameter deletion block */}
                      {item.id.startsWith('custom-') && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeItem(item.id);
                          }}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-2 text-neutral-400 hover:text-rose-550 cursor-pointer"
                          title="Delete custom checklist parameter"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </motion.div>
                  );
                })}
            </AnimatePresence>

            {items.filter(item => item.category === activeTab).length === 0 && (
              <div className="py-8 text-center text-neutral-400 bg-neutral-50 dark:bg-neutral-950 border border-dashed border-neutral-150 dark:border-neutral-850 rounded-2xl select-none">
                <Luggage className="w-8 h-8 mx-auto text-neutral-450 opacity-40 mb-1.5" />
                <p className="text-[10px] font-mono font-bold uppercase">No item variables mapped to this category view.</p>
                <p className="text-[9.5px] text-neutral-450 font-sans mt-0.5">Use the constructor on the right sidebar to register parameters.</p>
              </div>
            )}
          </div>

        </div>

        {/* Right Side Constructor Sidebar (Add your own customized params) */}
        <div className="lg:col-span-4 bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200/55 dark:border-neutral-850/60 p-5 rounded-3xl space-y-5">
          
          <div className="space-y-1 text-left">
            <span className="text-[8.5px] font-mono text-rose-500 uppercase font-bold block tracking-widest">PERSONAL DECORATIONS</span>
            <h3 className="text-xs font-black uppercase text-neutral-900 dark:text-white font-display tracking-tight border-b border-neutral-150 dark:border-neutral-805 pb-2">
              LIST PROTOCOL EXTENDER
            </h3>
            <p className="text-[10px] text-neutral-500 leading-normal font-sans">
              Would you like to enforce custom parameters to your schedule? (e.g. "Pack contact lens cases", "Request direct transit picking in Aerocity"). Extend the list instantly.
            </p>
          </div>

          <form onSubmit={addCustomItem} className="space-y-4">
            {/* Input 1: Parameter Title */}
            <div className="space-y-1 text-left">
              <label htmlFor="custom-param-title" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                Parameter Title (e.g., Pack Earplugs)
              </label>
              <input
                id="custom-param-title"
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Title..."
                required
                className="w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-900 dark:text-white font-sans"
              />
            </div>

            {/* Input 2: Brief Description */}
            <div className="space-y-1 text-left">
              <label htmlFor="custom-param-desc" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                Detailed Context Note
              </label>
              <textarea
                id="custom-param-desc"
                value={customDesc}
                onChange={(e) => setCustomDesc(e.target.value)}
                placeholder="Details of this packing or prep rule..."
                rows={2}
                className="w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-900 dark:text-white font-sans"
              />
            </div>

            {/* Input 3: Segment category */}
            <div className="space-y-1.5 text-left">
              <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                Immersion Step Category
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'prep', label: '1. PREP' },
                  { id: 'pack', label: '2. PACK' },
                  { id: 'aftercare', label: '3. AFTER' }
                ].map((categ) => {
                  const isSelected = customCategory === categ.id;
                  return (
                    <button
                      key={categ.id}
                      type="button"
                      onClick={() => setCustomCategory(categ.id as any)}
                      className={`py-1.5 text-[9px] font-mono font-bold rounded-lg border text-center transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-rose-500 text-white border-rose-500' 
                          : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-850 text-neutral-605'
                      }`}
                    >
                      {categ.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-neutral-905 dark:bg-white text-white dark:text-neutral-905 hover:bg-rose-550 dark:hover:bg-rose-500 hover:text-white text-xs font-bold font-mono uppercase rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Extend Roster list</span>
            </button>
          </form>

          {/* Safe Travel Alert info */}
          <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-[10.5px] rounded-2el space-y-1 block text-left">
            <span className="text-[8px] font-mono font-black uppercase text-amber-500 block">SIBERIAN TRADITION INSIGHT:</span>
            <p className="text-neutral-500 leading-normal font-sans text-[10px]">
              Our flagship banya chambers are equipped with organic wild timber benches, continuous heated river basalt stones, and clean locker systems. No advanced banya skills are needed—certified guides direct the thermal cycles for you.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

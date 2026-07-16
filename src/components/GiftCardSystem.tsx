import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles, Send, Copy, Check, Heart, ShieldCheck, Mail, ArrowRight, Paintbrush, DollarSign } from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';

interface VoucherTheme {
  id: string;
  name: string;
  bgClass: string;
  textClass: string;
  accentClass: string;
  accentText: string;
  badgeClass: string;
}

const VOID_THEMES: VoucherTheme[] = [
  {
    id: 'golden-luxury',
    name: 'Imperial Gold',
    bgClass: 'from-neutral-950 via-neutral-900 to-amber-955 bg-gradient-to-br border border-amber-500/30',
    textClass: 'text-stone-100',
    accentClass: 'text-amber-400 font-bold',
    accentText: 'text-amber-400',
    badgeClass: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
  },
  {
    id: 'rose-petals',
    name: 'Royal Eucalyptus',
    bgClass: 'from-stone-950 via-neutral-900 to-rose-955 bg-gradient-to-tr border border-rose-500/30',
    textClass: 'text-neutral-100',
    accentClass: 'text-rose-450 text-rose-400 font-bold',
    accentText: 'text-rose-400',
    badgeClass: 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
  },
  {
    id: 'midnight-mystery',
    name: 'Emerald Sanctuary',
    bgClass: 'from-zinc-950 via-stone-900 to-emerald-955 bg-gradient-to-br border border-emerald-500/30',
    textClass: 'text-gray-100',
    accentClass: 'text-emerald-450 text-emerald-400 font-bold',
    accentText: 'text-emerald-400',
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
  }
];

export default function GiftCardSystem() {
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [giftMessage, setGiftMessage] = useState('');
  
  // Amount selection: 'preset' | 'custom' | 'treatment'
  const [amountType, setAmountType] = useState<'preset' | 'custom' | 'treatment'>('preset');
  const [selectedPreset, setSelectedPreset] = useState<number>(2999);
  const [customAmount, setCustomAmount] = useState<string>('3500');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>('full-body');
  
  const [selectedThemeId, setSelectedThemeId] = useState('golden-luxury');
  const [isCopied, setIsCopied] = useState(false);
  const [generatedCode, setGeneratedCode] = useState(() => `SPA-GIFT-${Math.floor(100000 + Math.random() * 900000)}`);

  // Regenerate voucher code
  const regenerateCode = () => {
    setGeneratedCode(`SPA-GIFT-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  // Compute active voucher value based on inputs
  const voucherValue = useMemo(() => {
    if (amountType === 'preset') {
      return {
        label: `₹${selectedPreset.toLocaleString('en-IN')}`,
        subtitle: 'Cash Value Gift Card',
        rawVal: selectedPreset
      };
    }
    if (amountType === 'custom') {
      const cleanVal = parseInt(customAmount.replace(/[^0-9]/g, '')) || 0;
      return {
        label: `₹${cleanVal.toLocaleString('en-IN')}`,
        subtitle: 'Custom Value Gift Card',
        rawVal: cleanVal
      };
    }
    // Specific treatment
    const srv = SPA_SERVICES.find(s => s.id === selectedTreatmentId);
    return {
      label: srv ? srv.name : 'Royal Full Body Massage',
      subtitle: srv ? `VIP Treatment Voucher (Duration: ${srv.duration} Mins)` : 'Wellness Session Voucher',
      rawVal: srv ? srv.basePrice : 2499
    };
  }, [amountType, selectedPreset, customAmount, selectedTreatmentId]);

  const activeTheme = useMemo(() => {
    return VOID_THEMES.find(t => t.id === selectedThemeId) || VOID_THEMES[0];
  }, [selectedThemeId]);

  // Generate pre-loaded WhatsApp text
  const generateWhatsAppLink = () => {
    const giftLabel = voucherValue.label;
    const recipient = recipientName.trim() || 'Valued Guest';
    const sender = senderName.trim() || 'A Close Friend';
    const msg = giftMessage.trim() ? `"${giftMessage.trim()}"` : 'Wishing you absolute healing & wellness.';
    
    const textMessage = `Hello, I'd like to book/purchase a virtual luxury gift certificate with these details:
- **Gift Card Code**: ${generatedCode}
- **Voucher Value/Treatment**: ${giftLabel}
- **To**: ${recipient}
- **From**: ${sender}
- **Personal Message**: ${msg}
- **Selected Card Theme**: ${activeTheme.name}

Please send the invoice link and confirmation card to block this code now.`;

    return `https://wa.me/919310699132?text=${encodeURIComponent(textMessage)}`;
  };

  // Copy code to clipboard safely
  const handleCopyCode = () => {
    const textToCopy = `${generatedCode} - Russian Spa Gift Card (${voucherValue.label}) for ${recipientName || 'Valued Guest'}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <div id="spa-gift-card-system-root" className="space-y-6 text-left">
      {/* Component Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <Gift className="w-3.5 h-3.5 animate-bounce" />
          <span>Exclusive Gifting Studio</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          DIGITAL VOUCHERS & LUXURY GIFT CARDS
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Gift an unforgettable escape to your loved ones. Design a bespoke wellness gift card, choose custom values or specific Russian massages, and instantly receive a voucher code for immediate gifting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Input Form Configurator */}
        <div className="lg:col-span-6 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-5 sm:p-6 rounded-3xl flex flex-col justify-between space-y-6">
          
          <div className="space-y-5">
            <span className="text-[10px] font-mono font-bold text-rose-500 uppercase tracking-widest block border-b border-neutral-100 dark:border-neutral-800/60 pb-1.5">
              1. Customize Recipient Details
            </span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* To Recipient */}
              <div className="space-y-1">
                <label htmlFor="gift-to-input" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block font-bold">To (Recipient Name):</label>
                <input
                  id="gift-to-input"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Priyanshu Mehta"
                  maxLength={25}
                  className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 transition-all font-sans"
                />
              </div>

              {/* From Sender */}
              <div className="space-y-1">
                <label htmlFor="gift-from-input" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block font-bold">From (Sender Name):</label>
                <input
                  id="gift-from-input"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Rohit & Friends"
                  maxLength={25}
                  className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 transition-all font-sans"
                />
              </div>
            </div>

            {/* Personalized Message */}
            <div className="space-y-1">
              <label htmlFor="gift-msg-input" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block font-bold">Personal Blessing Message:</label>
              <input
                id="gift-msg-input"
                type="text"
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="e.g. Wishing you a healthy birthday! Enjoy a peaceful massage."
                maxLength={85}
                className="w-full text-xs px-3.5 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 transition-all font-sans"
              />
            </div>

            <span className="text-[10px] font-mono font-bold text-rose-500 uppercase tracking-widest block pt-3 border-b border-neutral-100 dark:border-neutral-800/60 pb-1.5">
              2. select voucher load type
            </span>

            {/* Selection modes filter buttons */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'preset', title: 'Gift Preset' },
                { id: 'custom', title: 'Custom Amount' },
                { id: 'treatment', title: 'Specific Massage' }
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  id={`amt-mode-${opt.id}`}
                  onClick={() => setAmountType(opt.id as any)}
                  className={`py-2 px-1 text-[11px] font-mono font-bold rounded-xl border select-none transition-all cursor-pointer text-center ${
                    amountType === opt.id
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500'
                      : 'bg-neutral-50 dark:bg-neutral-950/60 border-neutral-200 dark:border-neutral-850 text-neutral-500 hover:border-neutral-300 dark:hover:border-neutral-850'
                  }`}
                >
                  {opt.title}
                </button>
              ))}
            </div>

            {/* Load type specific sub controls with animated presence */}
            <div className="p-4 bg-neutral-50 dark:bg-neutral-955 rounded-2xl border border-neutral-200/50 dark:border-neutral-850/60 min-h-[75px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {amountType === 'preset' && (
                  <motion.div
                    key="preset-inputs"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex flex-wrap gap-2.5 justify-center w-full"
                  >
                    {[1999, 2999, 4999, 9999].map(p => (
                      <button
                        key={p}
                        type="button"
                        id={`gift-preset-${p}`}
                        onClick={() => setSelectedPreset(p)}
                        className={`px-4 py-2 text-xs font-mono font-extrabold rounded-xl border transition-all cursor-pointer ${
                          selectedPreset === p
                            ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-xs'
                            : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-350'
                        }`}
                      >
                        ₹{p.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </motion.div>
                )}

                {amountType === 'custom' && (
                  <motion.div
                    key="custom-inputs"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-1.5 w-full text-left"
                  >
                    <label htmlFor="gift-custom-amount-input" className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">Custom Load (₹):</label>
                    <div className="relative">
                      <input
                        id="gift-custom-amount-input"
                        type="text"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="e.g. 5000"
                        className="w-full pl-8 pr-12 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 font-mono text-rose-500 font-bold"
                      />
                      <span className="text-[11px] font-sans text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 select-none">
                        ₹
                      </span>
                    </div>
                  </motion.div>
                )}

                {amountType === 'treatment' && (
                  <motion.div
                    key="treatment-inputs"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-1 w-full text-left"
                  >
                    <label htmlFor="gift-selected-treatment-select" className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">Choose Massage treatment:</label>
                    <select
                      id="gift-selected-treatment-select"
                      value={selectedTreatmentId}
                      onChange={(e) => setSelectedTreatmentId(e.target.value)}
                      className="w-full text-xs px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 font-mono focus:outline-hidden focus:border-rose-500"
                    >
                      {SPA_SERVICES.map(s => (
                        <option key={s.id} value={s.id}>{s.name} (₹{s.basePrice})</option>
                      ))}
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Customizer: Theme Selector */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider block">
                <Paintbrush className="w-3.5 h-3.5 text-neutral-400 inline mr-1" />
                3. Choose Signature Card Theme:
              </span>
              <div className="flex gap-2">
                {VOID_THEMES.map(theme => (
                  <button
                    key={theme.id}
                    id={`gift-theme-btn-${theme.id}`}
                    onClick={() => setSelectedThemeId(theme.id)}
                    className={`px-3 py-1.5 flex items-center justify-center gap-1.5 rounded-xl border text-[11px] font-mono font-extrabold select-none transition-all cursor-pointer ${
                      selectedThemeId === theme.id
                        ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border-rose-500 scale-102 ring-1 ring-rose-500/35'
                        : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-900 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-250'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${theme.id === 'golden-luxury' ? 'bg-amber-400' : theme.id === 'rose-petals' ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                    {theme.name}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Auxiliary certification terms badge */}
          <div className="pt-4 border-t border-dashed border-neutral-150 dark:border-neutral-850 flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Redeemable across both Aerocity &amp; Mahipalpur branches
            </span>
            <span className="text-stone-450 dark:text-neutral-500">
              Validity: 1 Year
            </span>
          </div>

        </div>

        {/* Right Column: Live Highly-designed Presentation Canvas mockup preview */}
        <div className="lg:col-span-6 flex flex-col justify-between items-stretch space-y-6">
          
          {/* Main Visual Gift Voucher envelope card frame */}
          <div className={`p-6 sm:p-8 rounded-3xl ${activeTheme.bgClass} shadow-2xl relative overflow-hidden flex flex-col justify-between aspect-video min-h-[290px] sm:min-h-[330px] transition-all duration-500`}>
            
            {/* Soft backdrop radial highlights */}
            <div className="absolute inset-x-0 top-0 h-40 bg-radial from-white/[0.03] to-transparent pointer-events-none select-none" />
            
            {/* Top row elements: Logo watermark and unique Voucher Code sticker */}
            <div className="flex justify-between items-start z-10 select-none">
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono font-black tracking-widest text-white/50 block">
                  AEROCITY DELHI
                </span>
                <span className="text-xs sm:text-sm font-black font-display tracking-tight text-white uppercase flex items-center gap-1 bg-linear-to-r from-white to-white/60 bg-clip-text text-transparent">
                  <Sparkles className="w-4 h-4 text-amber-400 py-0.5" /> Russian Spa Pass
                </span>
              </div>

              <div className="text-right">
                <span className={`px-2.5 py-0.8 rounded-lg text-[10px] font-mono font-bold block ${activeTheme.badgeClass}`}>
                  {generatedCode}
                </span>
              </div>
            </div>

            {/* Center Row Details: Value Amount label in displays font */}
            <div className="space-y-1.5 my-4 z-10">
              <span className="text-[10px] font-mono font-medium tracking-widest block text-white/50 uppercase select-none">
                {voucherValue.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight uppercase leading-none">
                {voucherValue.label}
              </h3>
            </div>

            {/* Bottom Row Details: Recipient, sender and personalized messages */}
            <div className="border-t border-white/10 pt-4 z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-0.5 select-none">
                <span className="text-[8px] font-mono text-white/40 uppercase block">Presented to:</span>
                <strong className="text-xs text-white font-sans font-bold block truncate">
                  {recipientName.trim() || 'Valued Recipient Guest'}
                </strong>
                <span className="text-[8px] font-mono text-white/40 uppercase block pt-1.5">From sender:</span>
                <strong className="text-[11px] text-white/90 font-sans block truncate">
                  {senderName.trim() || 'Generous Friend'}
                </strong>
              </div>

              <div className="space-y-1">
                <span className="text-[8px] font-mono text-white/40 uppercase block select-none">Personal Blessing:</span>
                <p className="text-[10.5px] italic text-stone-250 text-stone-300 leading-normal line-clamp-2">
                  {giftMessage.trim() ? `"${giftMessage.trim()}"` : '“Wishing you absolute relaxation, quietude & professional healing massage sessions at Russian Spa Aerocity.”'}
                </p>
              </div>
            </div>

            {/* Top-right subtle brand crown icon decoration */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none select-none">
              <Gift className="w-48 h-48 text-white stroke-[0.5]" />
            </div>

          </div>

          {/* Booking / Checkout Call tools card */}
          <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200/50 dark:border-neutral-850 p-5 rounded-3xl space-y-4">
            
            <div className="space-y-1">
              <h4 className="text-xs font-black text-neutral-900 dark:text-white uppercase tracking-tight">
                SECURE THIS COMPILATION CODE
              </h4>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-450 leading-relaxed">
                Click below to copy your gift voucher config details or send it instantly via WhatsApp dispatcher to purchase and active this unique virtual voucher.
              </p>
            </div>

            {/* Interactive button layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {/* Copy Option */}
              <button
                type="button"
                id="gift-copy-action"
                onClick={handleCopyCode}
                className="w-full py-2.5 px-4 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-250 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-all text-xs font-bold font-sans rounded-xl cursor-pointer flex items-center justify-center gap-2 shadow-xs"
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Voucher Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-neutral-450 text-neutral-400" />
                    <span>Copy Voucher Code</span>
                  </>
                )}
              </button>

              {/* Share/WhatsApp Direct booking Option */}
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-rose-500 hover:bg-rose-600 text-white transition-all text-xs font-bold font-sans rounded-xl select-none flex items-center justify-center gap-2 shadow-lg shadow-rose-500/10 cursor-pointer"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Share Gift on WhatsApp</span>
              </a>
            </div>

            {/* Switch generator trigger mechanism layout */}
            <div className="flex justify-between items-center text-[9px] font-mono text-neutral-450 dark:text-neutral-400 pt-1.5 border-t border-neutral-200/50 dark:border-neutral-800">
              <span>Code Tracker: <strong className="text-rose-500">{generatedCode}</strong></span>
              <button
                type="button"
                onClick={regenerateCode}
                className="text-stone-450 hover:text-rose-500 hover:underline cursor-pointer"
              >
                Generate New Code
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

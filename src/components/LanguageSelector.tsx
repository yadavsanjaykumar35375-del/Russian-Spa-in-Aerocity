import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage, Language } from '../context/LanguageContext';
import { Globe, Check, Sparkles, Languages } from 'lucide-react';

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
    
    // Aesthetic notification of language transition
    const msg = lang === 'en' 
      ? 'Language updated to English' 
      : 'भाषा बदलकर हिंदी कर दी गई है';
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const currentLabel = language === 'en' ? 'EN / English' : 'HI / हिंदी';

  return (
    <div className="relative inline-block text-left" id="spa-language-selector-component">
      {/* Toast Confirmation Box */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 bg-neutral-900 border border-neutral-800 dark:bg-white dark:border-neutral-200 text-white dark:text-neutral-950 font-sans text-xs font-bold rounded-2xl shadow-xl backdrop-blur-xs"
          >
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Selector Button */}
      <button
        type="button"
        onClick={toggleDropdown}
        className="flex items-center gap-2 px-3.5 py-1.5 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 hover:border-rose-500/40 dark:hover:border-rose-500/40 rounded-full text-xs font-medium text-neutral-700 dark:text-neutral-300 transition-all shadow-2xs hover:shadow-xs cursor-pointer"
        aria-haspopup="true"
        aria-expanded={isOpen}
        id="language-selector-dropdown-btn"
      >
        <Languages className="w-3.5 h-3.5 text-rose-500 shrink-0" />
        <span className="font-mono tracking-tight font-semibold">{currentLabel}</span>
        <Globe className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 ml-0.5" />
      </button>

      {/* Dropdown Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click outside backdrop to auto-close */}
            <div 
              className="fixed inset-0 z-40 cursor-default" 
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 5, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2.5 w-44 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800/90 shadow-xl overflow-hidden z-50 p-1.5"
            >
              <div className="px-3.5 py-2 border-b border-neutral-100 dark:border-neutral-800/60 mb-1">
                <span className="text-[9px] font-mono font-bold uppercase text-neutral-400 dark:text-neutral-500 tracking-wider">
                  Select Accent
                </span>
              </div>
              
              <div className="space-y-0.5">
                {/* English choice */}
                <button
                  type="button"
                  onClick={() => changeLanguage('en')}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <span className="font-sans">English (Standard)</span>
                  {language === 'en' && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </button>

                {/* Hindi choice */}
                <button
                  type="button"
                  onClick={() => changeLanguage('hi')}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                    language === 'hi'
                      ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <span className="font-sans font-bold">हिंदी (Hindi)</span>
                  {language === 'hi' && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </button>
              </div>

              {/* Little Footer Hint Info */}
              <div className="p-2.5 mt-1 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-850 rounded-b-xl text-[9px] font-mono text-neutral-400 dark:text-neutral-500 leading-normal">
                Bilingual integration is active across spa segments.
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

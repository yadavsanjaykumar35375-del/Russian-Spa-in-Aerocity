import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Twitter, Youtube, Send, CheckCircle2, Heart, Sparkles, MessageSquare, ExternalLink, ShieldCheck } from 'lucide-react';

interface SocialPlatform {
  id: string;
  name: string;
  url: string;
  icon: React.ReactNode;
  colorClass: string;
  hoverColor: string;
  customUsername: string;
}

export default function ConnectWithUs() {
  const [emailSub, setEmailSub] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const PLATFORMS: SocialPlatform[] = [
    {
      id: 'instagram',
      name: 'Instagram',
      url: 'https://instagram.com/russianspa.delhi',
      icon: <Instagram className="w-5 h-5" />,
      colorClass: 'bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white',
      hoverColor: 'hover:text-pink-500',
      customUsername: '@russianspa.delhi'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      url: 'https://facebook.com/russianspa.aerocity',
      icon: <Facebook className="w-5 h-5" />,
      colorClass: 'bg-blue-600 text-white',
      hoverColor: 'hover:text-blue-500',
      customUsername: 'Russian Spa Aerocity'
    },
    {
      id: 'twitter',
      name: 'Twitter / X',
      url: 'https://twitter.com/RussianSpaDL',
      icon: <Twitter className="w-5 h-5" />,
      colorClass: 'bg-neutral-900 dark:bg-neutral-800 text-white border border-neutral-750',
      hoverColor: 'hover:text-neutral-400',
      customUsername: '@RussianSpaDL'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: 'https://youtube.com/@RussianSpaAerocity',
      icon: <Youtube className="w-5 h-5" />,
      colorClass: 'bg-rose-600 text-white',
      hoverColor: 'hover:text-rose-500',
      customUsername: 'Russian Spa India'
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub.trim()) return;
    setIsSubscribed(true);
    setEmailSub('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  return (
    <div id="connect-with-us-component" className="w-full mt-12 pt-10 border-t border-neutral-200/50 dark:border-neutral-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        
        {/* Left column: Brand Hook & Newsletter subscription */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Digital Frontdesk</span>
          </div>
          
          <h3 className="text-lg font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
            BE THE FIRST TO RECEIVE EXCLUSIVE VIP PERKS
          </h3>
          
          <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed max-w-sm">
            Sign up for premium member alerts, seasonal discounts, flash evening slots availability, and luxury weekend detox retreats updates right in your inbox.
          </p>

          {/* Elegant Subscribe micro-form */}
          <form onSubmit={handleSubscribe} className="relative max-w-sm">
            <label htmlFor="newsletter-email-field" className="sr-only">Email Address</label>
            <input
              id="newsletter-email-field"
              type="email"
              required
              value={emailSub}
              onChange={(e) => setEmailSub(e.target.value)}
              placeholder="Enter your VIP email address..."
              disabled={isSubscribed}
              className="w-full pl-3.5 pr-12 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-850 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-900 dark:text-neutral-100 font-sans"
            />
            
            <button
              type="submit"
              disabled={isSubscribed}
              aria-label="Subscribe"
              className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all font-sans text-xs font-bold cursor-pointer flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Subscribe success response trigger message */}
          <AnimatePresence>
            {isSubscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[10px] font-mono font-bold text-emerald-500 flex items-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Luxury alerts linked successfully! Check your inbox soon.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Center column: Beautifully designed grid of social media cards */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <h4 className="text-xs font-mono font-bold text-rose-500 uppercase tracking-widest">
              OFFICIAL SOCIAL PASS CHANNELS
            </h4>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">
              Follow our official verified portals for visual therapists portfolio, tour walkthrough videos, and luxury chamber previews.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PLATFORMS.map((platform) => (
              <a
                key={platform.id}
                id={`social-link-${platform.id}`}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3.5 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl flex flex-col justify-between hover:border-rose-500/30 hover:shadow-xs transition-all duration-300 relative text-left"
              >
                <div className="flex justify-between items-start">
                  {/* Platform Brand Styled Bubble */}
                  <span className={`p-2 rounded-xl ${platform.colorClass} shadow-md`}>
                    {platform.icon}
                  </span>
                  <ExternalLink className="w-3 h-3 text-neutral-300 group-hover:text-rose-500 transition-colors" />
                </div>

                <div className="mt-4 space-y-0.5">
                  <span className="text-[11px] font-extrabold text-neutral-900 dark:text-neutral-200 font-display group-hover:text-rose-500 transition-colors">
                    {platform.name}
                  </span>
                  <span className="text-[9px] text-neutral-400 font-mono block select-all truncate">
                    {platform.customUsername}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-neutral-400 select-none uppercase tracking-wider pt-2">
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> Delhi Spa Community Hub</span>
            <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5 text-sky-500" /> Live WhatsApp Dispatcher Active</span>
            <span className="text-emerald-500 flex items-center gap-0.5 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% SECURE DIRECTBOOK
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

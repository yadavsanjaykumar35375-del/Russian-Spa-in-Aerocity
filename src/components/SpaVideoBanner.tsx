import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Sparkles, Navigation, Calendar, Activity, ShieldCheck } from 'lucide-react';

export default function SpaVideoBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Auto-play recovery checks
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay blocked by browser rules, fallback to paused or muted
          setIsPlaying(false);
        });
    }
  }, []);

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      id="spa-cinematic-video-banner" 
      className="relative w-full rounded-3xl overflow-hidden bg-neutral-950 border border-neutral-200/40 dark:border-neutral-850 shadow-lg text-left"
    >
      {/* 16:9 aspect container */}
      <div className="relative aspect-[16/9] w-full min-h-[260px] sm:min-h-[420px] overflow-hidden">
        
        {/* Actual HTML5 Video element */}
        <video
          ref={videoRef}
          src="https://player.vimeo.com/external/435674703.sd.mp4?s=7feed6ee497e997d3147bb75c6964c0cbc06e781&profile_id=165&oauth2_token_id=57447761"
          loop
          muted={isMuted}
          playsInline
          autoPlay
          onLoadedData={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${videoLoaded ? 'opacity-70' : 'opacity-20'}`}
        />

        {/* Cinematic dark aesthetic gradients */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-neutral-950/40 to-black/30 pointer-events-none" />

        {/* Video Load Spinner indicator */}
        {!videoLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/80">
            <div className="flex flex-col items-center gap-2">
              <span className="w-8 h-8 rounded-full border-2 border-rose-500 border-t-transparent animate-spin" />
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Tuning Ambient Feed...</span>
            </div>
          </div>
        )}

        {/* Floating Custom Video Control Bar */}
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 select-none">
          {/* Play / Pause button */}
          <button
            onClick={togglePlayPause}
            type="button"
            className="p-2 sm:p-2.5 rounded-full bg-black/70 backdrop-blur-xs text-white border border-white/10 hover:border-white/30 transition-all cursor-pointer shadow-xs"
            title={isPlaying ? 'Pause Intro Video' : 'Play Intro Video'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />}
          </button>

          {/* Sound toggle */}
          <button
            onClick={toggleMute}
            type="button"
            className="p-2 sm:p-2.5 rounded-full bg-black/70 backdrop-blur-xs text-white border border-white/10 hover:border-white/30 transition-all cursor-pointer shadow-xs"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-450" />}
          </button>
        </div>

        {/* Overlaid Brand Copy & CTA Navigation */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 md:p-10 flex flex-col justify-end z-10 text-left space-y-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/90 text-white font-mono text-[9px] font-black uppercase tracking-widest rounded-md border border-rose-400/20 shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Cinematic Brand Preview</span>
            </div>

            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-white font-display uppercase tracking-tight leading-none drop-shadow-md">
              THE SIBERIAN LUXURY SANCTUM
            </h2>
            <p className="text-[11px] sm:text-xs md:text-sm text-neutral-200 drop-shadow-sm font-sans leading-relaxed">
              Step inside Delhi’s award-winning Russian spa retreats in <strong className="text-amber-400">Aerocity</strong> &amp; <strong className="text-amber-400">Mahipalpur</strong>. Watch our certified therapists pre-warm organic basalt lava stones and steep eucalyptus wild birch leaves for custom therapy chambers.
            </p>
          </div>

          {/* Connected Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 select-none">
            
            {/* CTA 1: Wellness assessment jump */}
            <button
              onClick={() => scrollToSection('spa-wellness-assessment')}
              type="button"
              className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-bold font-mono uppercase rounded-xl transition-all shadow-md shadow-rose-500/10 cursor-pointer flex items-center gap-1.5"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Start Clinical Survey</span>
            </button>

            {/* CTA 2: Pricing quick look */}
            <button
              onClick={() => scrollToSection('spa-pricing-tiers')}
              type="button"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold font-mono uppercase rounded-xl border border-white/20 transition-all cursor-pointer backdrop-blur-xs flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-neutral-300" />
              <span>View Packages</span>
            </button>

            {/* Branch Locations Badge */}
            <button
              onClick={() => scrollToSection('spa-location-map')}
              type="button"
              className="px-4 py-2 bg-neutral-950/70 hover:bg-neutral-900/70 text-neutral-300 text-xs sm:text-sm font-medium font-sans rounded-xl border border-neutral-800 transition-all cursor-pointer backdrop-blur-xs flex items-center gap-2"
            >
              <Navigation className="w-3.5 h-3.5 text-rose-500" />
              <span className="hidden sm:inline">Aerocity &amp; Mahipalpur branch locators</span>
              <span className="sm:hidden">Find Branches</span>
            </button>

          </div>
        </div>

      </div>

      {/* Trust & Accreditations bottom strip */}
      <div className="bg-neutral-100 dark:bg-neutral-950 px-5 py-3 border-t border-neutral-200/50 dark:border-neutral-850 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-505" />
          <span>Cinematic video showcases verified, ultra-hygienic 5-star therapy chambers in Delhi.</span>
        </span>
        <div className="flex items-center gap-3">
          <span>● ISO 9001 Certified Sanitation</span>
          <span>● Organic Ayurvedic &amp; Siberian Botanical Oils</span>
        </div>
      </div>

    </div>
  );
}

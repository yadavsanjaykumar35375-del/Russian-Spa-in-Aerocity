import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ChevronLeft, ChevronRight, Sparkles, MapPin, Calendar, Heart } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: 'interior' | 'therapy' | 'steam';
  categoryLabel: string;
  imageUrl: string;
  location: string;
  photographer: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-lobby',
    title: 'Aerocity Premium VIP Reception Lobby',
    description: 'An elegant reception arena with a charcoal and dark basalt backdrop, decorated with gold ambient lighting and tranquil candles to establish immediate peace.',
    category: 'interior',
    categoryLabel: 'Lobby & Lounges',
    imageUrl: '/src/assets/images/luxury_spa_banner_1781193061094.jpg',
    location: 'Aerocity Zone, Delhi',
    photographer: 'Luxury Spaces Studio'
  },
  {
    id: 'gallery-massage-1',
    title: 'High-End Russian Therapy Chamber',
    description: 'A cozy double bed therapist suite detailed with golden-brown accents and tranquil aromatherapy diffusers, providing maximum muscle relief under calibrated temperature settings.',
    category: 'therapy',
    categoryLabel: 'Therapy Chambers',
    imageUrl: '/src/assets/images/body_massage_session_1781193082753.jpg',
    location: 'Mahipalpur Main Road, Delhi',
    photographer: 'Sikhara Media'
  },
  {
    id: 'gallery-steam',
    title: 'Therapeutic Eucalyptus Steam Room',
    description: 'A dark slate modern steam cabin filling up with hot eucalyptus-infused vapors, melting physical core pressure before luxury showers.',
    category: 'steam',
    categoryLabel: 'Steam & vitalities',
    imageUrl: '/src/assets/images/steam_sauna_cabin_1781193098003.jpg',
    location: 'Aerocity Zone, Delhi',
    photographer: 'Prism Architectural'
  },
  {
    id: 'gallery-stones',
    title: 'Heated Volcanic stones & Orchids Set',
    description: 'A collection of black therapeutic basalt rocks resting beside fresh yellow orchids and rich sensory essential oils used for body balance synchronization.',
    category: 'therapy',
    categoryLabel: 'Therapy Chambers',
    imageUrl: '/src/assets/images/hot_stone_aroma_1781193112355.jpg',
    location: 'Aerocity Zone, Delhi',
    photographer: 'Visual Arts Delhi'
  },
  {
    id: 'gallery-glistening-stones',
    title: 'Deep Tissue Basalt Stones Placement',
    description: 'Glistening hot therapeutic stones on a resting custom grid formulation along standard energy nodes to discharge cellular stress.',
    category: 'therapy',
    categoryLabel: 'Therapy Chambers',
    imageUrl: '/src/assets/images/spa_thermal_stone_1781193424449.jpg',
    location: 'Mahipalpur Main Road, Delhi',
    photographer: 'Sikhara Media'
  },
  {
    id: 'gallery-relax-lounge',
    title: 'Post-Therapy Relaxation Parlor',
    description: 'A dedicated low-light chamber with premium off-white lounge recliners, fresh lemon-water infusions, and calming background audio frequencies where guests rest after a bath.',
    category: 'interior',
    categoryLabel: 'Lobby & Lounges',
    imageUrl: '/src/assets/images/spa_luxury_lounge_1781193443606.jpg',
    location: 'Aerocity Zone, Delhi',
    photographer: 'Luxury Spaces Studio'
  }
];

export default function SpaGallery() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'interior' | 'therapy' | 'steam'>('all');
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [likedList, setLikedList] = useState<Record<string, boolean>>({});

  const filteredItems = selectedCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    const currentItem = filteredItems[activePhotoIdx];
    const prevIndex = activePhotoIdx === 0 ? filteredItems.length - 1 : activePhotoIdx - 1;
    setActivePhotoIdx(prevIndex);
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    const currentItem = filteredItems[activePhotoIdx];
    const nextIndex = activePhotoIdx === filteredItems.length - 1 ? 0 : activePhotoIdx + 1;
    setActivePhotoIdx(nextIndex);
  };

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const isLiked = likedList[id];
    setLikedList(prev => ({ ...prev, [id]: !isLiked }));
    setLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + (isLiked ? -1 : 1)
    }));
  };

  const handleBookSession = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIdx(null);
    const target = document.getElementById('interactive-dashboard-workspace');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="spa-gallery-component" className="space-y-6 text-left">
      {/* Header and Information */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pristine Photo Gallery</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
            VIP INTERIORS & THERAPEUTIC SPACES
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-2xl leading-relaxed">
            Take a sensory walkthrough of our meticulously sanitized facilities near Aerocity and Mahipalpur. Each chamber is customized for deep relaxation, private steam loops, and world-class care.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-2">
          {['all', 'interior', 'therapy', 'steam'].map((cat) => {
            const isActive = selectedCategory === cat;
            const label = cat === 'all' ? 'All' : cat === 'interior' ? 'Lounges' : cat === 'therapy' ? 'Chambers' : 'Steam & Baths';
            return (
              <button
                key={cat}
                id={`cat-${cat}-trigger`}
                onClick={() => {
                  setSelectedCategory(cat as any);
                  setActivePhotoIdx(null); // Reset lightbox active state on filter change
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer select-none transition-all duration-300 font-mono ${
                  isActive 
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/15'
                    : 'bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* masonry CSS Grid structure */}
      <div 
        id="masonry-grid-viewport" 
        className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 [column-fill:_balance]"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => {
            const itemLikes = likes[item.id] || 12 + index * 4;
            const hasLiked = likedList[item.id];
            
            return (
              <motion.div
                key={item.id}
                layoutId={`gallery-card-${item.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActivePhotoIdx(index)}
                className="break-inside-avoid block overflow-hidden rounded-2xl group cursor-pointer relative shadow-xs hover:shadow-lg hover:shadow-rose-950/5 border border-neutral-200/50 dark:border-neutral-900 bg-white dark:bg-neutral-900 transition-all duration-300 transform-gpu"
              >
                {/* Image card wrapper */}
                <div className="relative overflow-hidden w-full">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    className="w-full h-auto object-cover opacity-95 group-hover:opacity-100 group-hover:scale-[1.03] duration-500 transition-transform origin-center select-none"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glass gradient overlay with labels visible on hover */}
                  <div className="absolute inset-0 bg-linear-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-rose-450 text-rose-300 uppercase mb-1 flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5" /> {item.location}
                    </span>
                    <h4 className="text-sm font-bold text-white font-display tracking-tight leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-neutral-300 mt-1 line-clamp-2 leading-relaxed font-sans">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/10 text-[10px] font-mono text-neutral-300">
                      <span>{item.categoryLabel}</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" /> View Room
                      </span>
                    </div>
                  </div>

                  {/* Absolute subtle Category Badge & Likes counter on top left/right */}
                  <div className="absolute top-3 left-3 flex gap-1.5 items-center">
                    <span className="bg-black/65 backdrop-blur-md border border-white/10 text-white text-[9px] font-bold font-mono px-2 py-0.5 rounded-full select-none uppercase tracking-wider">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <button
                    onClick={(e) => toggleLike(e, item.id)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-white hover:bg-neutral-950 transition-all cursor-pointer group/like flex items-center justify-center gap-1"
                  >
                    <Heart className={`w-3.5 h-3.5 transition-colors ${hasLiked ? 'text-rose-500 fill-rose-500' : 'text-neutral-300 group-hover/like:text-rose-400'}`} />
                    <span className="text-[10px] font-mono font-semibold pr-0.5">{itemLikes}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal display overlay */}
      <AnimatePresence>
        {activePhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-neutral-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActivePhotoIdx(null)}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-neutral-900 border border-neutral-850 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
            >
              {/* Left Column: Interactive Image Frame */}
              <div className="md:flex-1 relative bg-black flex items-center justify-center overflow-hidden min-h-[300px]">
                <img
                  src={filteredItems[activePhotoIdx].imageUrl}
                  alt={filteredItems[activePhotoIdx].title}
                  className="w-full h-full object-contain max-h-[45vh] md:max-h-[75vh] select-none"
                  referrerPolicy="no-referrer"
                />

                {/* Left Arrow Button */}
                <button
                  onClick={prevPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 border border-neutral-800 text-white hover:bg-black/85 transition-all text-xs font-bold cursor-pointer flex items-center justify-center shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Arrow Button */}
                <button
                  onClick={nextPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 border border-neutral-800 text-white hover:bg-black/85 transition-all text-xs font-bold cursor-pointer flex items-center justify-center shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Absolute Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-3 py-1 rounded-full text-[10px] font-mono text-neutral-400 border border-neutral-800">
                  {activePhotoIdx + 1} / {filteredItems.length}
                </div>
              </div>

              {/* Right Column: Room details & Call to Booking */}
              <div className="w-full md:w-[320px] p-6 flex flex-col justify-between bg-neutral-900 text-left border-t md:border-t-0 md:border-l border-neutral-800/80 overflow-y-auto">
                <div className="space-y-4">
                  {/* Close button inside modal sheet */}
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-800/60">
                    <span className="bg-rose-500/10 text-rose-400 border border-rose-500/10 text-[9px] font-bold font-mono px-2 py-0.5 rounded-full select-none uppercase tracking-wider">
                      {filteredItems[activePhotoIdx].categoryLabel}
                    </span>
                    <button
                      onClick={() => setActivePhotoIdx(null)}
                      className="p-1 px-2 rounded-lg bg-neutral-800 border border-neutral-700 hover:bg-neutral-700 text-neutral-300 transition-all cursor-pointer text-xs flex items-center gap-1 font-mono"
                    >
                      <X className="w-3.5 h-3.5" /> Close
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-black text-white font-display uppercase tracking-tight leading-snug">
                      {filteredItems[activePhotoIdx].title}
                    </h3>
                    <div className="flex flex-col gap-1.5 text-[10px] font-mono text-neutral-400">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-rose-500" /> {filteredItems[activePhotoIdx].location}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-neutral-400" /> Fully Sanitized Hourly Slots</span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                    {filteredItems[activePhotoIdx].description}
                  </p>

                  <div className="bg-neutral-850/50 border border-neutral-800/40 p-3 rounded-xl space-y-1 text-[10px] font-mono text-neutral-400">
                    <div>
                      <span className="text-neutral-500">Facility ID:</span> <span className="text-neutral-300">{filteredItems[activePhotoIdx].id}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500">Visuals by:</span> <span className="text-neutral-305 text-neutral-300">{filteredItems[activePhotoIdx].photographer}</span>
                    </div>
                  </div>
                </div>

                {/* Instant Book CTA */}
                <div className="pt-6 mt-6 border-t border-neutral-800/60 space-y-2.5">
                  <button
                    onClick={handleBookSession}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white text-xs font-bold font-sans shadow-lg shadow-rose-500/10 hover:shadow-rose-500/20 active:scale-95 transition-all cursor-pointer"
                  >
                    ⚡ Choose This Treatment
                  </button>
                  <p className="text-[10px] text-neutral-500 text-center leading-normal">
                    Secure private room reservations safely via Delhi Desk dispatcher.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

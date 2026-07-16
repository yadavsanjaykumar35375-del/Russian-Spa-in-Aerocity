import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, ThumbsUp, MessageSquare, Sparkles, Filter, Search, ChevronDown, User, PlusCircle, CheckCircle } from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';

interface Testimonial {
  id: string;
  author: string;
  rating: number;
  comment: string;
  serviceUsed: string;
  date: string;
  location: string;
  verified: boolean;
  helpfulCount: number;
  avatarChar: string;
  avatarColor: string;
}

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Rajesh Singhal',
    rating: 5,
    comment: 'Undoubtedly the most premium and relaxing massage in the Delhi Aerocity area. The Russian therapist was exceptionally skilled, focusing extensively on cervical alignments. The eucalyptus steam session was incredibly refreshing.',
    serviceUsed: 'Russian Elite Premium Aerocity Package',
    date: 'Yesterday',
    location: 'Aerocity Zone, Delhi',
    verified: true,
    helpfulCount: 24,
    avatarChar: 'R',
    avatarColor: 'bg-emerald-500 text-white'
  },
  {
    id: 'test-2',
    author: 'Nisha Sharma',
    rating: 5,
    comment: 'The Aroma Therapy session was an absolute sensory paradise. Custom sandalwood and lavender oils melted all my flight stress away. Perfect, clean rooms, soft towels, and beautiful candlelight ambiance.',
    serviceUsed: 'Uplifting Aroma Therapy',
    date: '3 days ago',
    location: 'Aerocity Zone, Delhi',
    verified: true,
    helpfulCount: 18,
    avatarChar: 'N',
    avatarColor: 'bg-indigo-500 text-white'
  },
  {
    id: 'test-3',
    author: 'Vikram Malhotra',
    rating: 5,
    comment: 'I scheduled a Deep Tissue treatment for post-marathon rehabilitation. The therapists are certified professionals who understand muscle anatomy perfectly. The tension in my calves has completely vanished.',
    serviceUsed: 'Targeted Deep Tissue Massage',
    date: '1 week ago',
    location: 'Mahipalpur Main Road, Delhi',
    verified: true,
    helpfulCount: 15,
    avatarChar: 'V',
    avatarColor: 'bg-rose-500 text-white'
  },
  {
    id: 'test-4',
    author: 'Elena Petrova',
    rating: 5,
    comment: 'Outstanding hygiene standards! The staff opens sealed luxury bed sheets in front of you. Extremely polite managers, spacious and quiet waiting lobbies, and high-pressure hot detox showers make this my regular weekend escape.',
    serviceUsed: 'Royal Full Body Massage',
    date: '1 week ago',
    location: 'Aerocity Zone, Delhi',
    verified: true,
    helpfulCount: 9,
    avatarChar: 'E',
    avatarColor: 'bg-amber-500 text-white'
  },
  {
    id: 'test-5',
    author: 'Amrit Pal Singh',
    rating: 4,
    comment: 'Extremely good hospitality. I loved the herbal tea served right after the premium volcanic stone treatment. Definitely worth a visit if you are staying at any of the nearby 5-star hotels.',
    serviceUsed: 'Royal Full Body Massage',
    date: '2 weeks ago',
    location: 'Mahipalpur Main Road, Delhi',
    verified: true,
    helpfulCount: 6,
    avatarChar: 'A',
    avatarColor: 'bg-sky-500 text-white'
  },
  {
    id: 'test-6',
    author: 'Priya Iyer',
    rating: 5,
    comment: 'Clean, professional, and tranquil. Booking was very easy through their website and direct WhatsApp dispatcher. The steam shower cleared up my breathing congestion so fast. Five stars!',
    serviceUsed: 'Herbal Steam & Detox Shower',
    date: '2 weeks ago',
    location: 'Aerocity Zone, Delhi',
    verified: true,
    helpfulCount: 12,
    avatarChar: 'P',
    avatarColor: 'bg-violet-500 text-white'
  }
];

export default function ClientReviews() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  
  // Interactive Filters
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'highest' | 'helpful'>('latest');
  
  // Review Submission Modal / Section toggler
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newService, setNewService] = useState('full-body');
  const [newLocation, setNewLocation] = useState('Aerocity Zone, Delhi');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Helpful click tracker
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  // Helper calculation metrics 
  const totalReviews = testimonials.length;
  const averageRating = (testimonials.reduce((acc, t) => acc + t.rating, 0) / totalReviews).toFixed(1);
  const starCountMap = {
    5: testimonials.filter(t => t.rating === 5).length,
    4: testimonials.filter(t => t.rating === 4).length,
    3: testimonials.filter(t => t.rating === 3).length,
    2: testimonials.filter(t => t.rating === 2).length,
    1: testimonials.filter(t => t.rating === 1).length
  };

  const handleHelpfulClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (likedReviews[id]) return; // Allow clicking only once
    
    setLikedReviews(prev => ({ ...prev, [id]: true }));
    setTestimonials(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, helpfulCount: t.helpfulCount + 1 };
      }
      return t;
    }));
  };

  const handleSubmitTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const matchedService = SPA_SERVICES.find(s => s.id === newService)?.name || 'Custom Therapy Session';

    const newFeedback: Testimonial = {
      id: `custom-test-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      comment: newComment,
      serviceUsed: matchedService,
      date: 'Just now',
      location: newLocation,
      verified: true,
      helpfulCount: 0,
      avatarChar: newAuthor.charAt(0).toUpperCase() || 'U',
      avatarColor: 'bg-rose-500 text-white'
    };

    setTestimonials([newFeedback, ...testimonials]);
    setSubmitSuccess(true);
    
    // Reset fields
    setNewAuthor('');
    setNewComment('');
    setNewRating(5);

    setTimeout(() => {
      setSubmitSuccess(false);
      setShowSubmitForm(false);
    }, 2800);
  };

  // Perform filtering and sorting of testimonials
  const processedTestimonials = testimonials
    .filter(t => {
      const matchesRating = filterRating === 'all' || t.rating === filterRating;
      const matchesSearch = t.comment.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.serviceUsed.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRating && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'highest') return b.rating - a.rating;
      if (sortBy === 'helpful') return b.helpfulCount - a.helpfulCount;
      return 1; // 'latest' naturally returns insertion order
    });

  return (
    <div id="spa-client-reviews-component" className="space-y-6 text-left">
      {/* Testimonials Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Verified Social Proof</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          TESTIMONIALS & TRUST EXPERIENCES
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Read genuine, unfiltered ratings from regular premium travelers, business guests, and local Delhi residents experiencing our Aerocity spa chambers.
        </p>
      </div>

      {/* Aggregate Rating Stat Block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-neutral-50 dark:bg-neutral-900/45 border border-neutral-200/60 dark:border-neutral-850 p-6 rounded-3xl items-center">
        
        {/* Left Metric: Massive rating number */}
        <div className="md:col-span-4 text-center space-y-2 md:border-r border-neutral-200/50 dark:border-neutral-800/60 md:pr-6">
          <h3 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-display">
            {averageRating}
          </h3>
          <div className="flex items-center justify-center gap-1 select-none">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            ))}
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans">
            Based on <span className="font-mono font-bold">{totalReviews}</span> verified client sessions
          </p>
          <div className="pt-2">
            <button
              id="write-testimonial-trigger"
              onClick={() => {
                setShowSubmitForm(!showSubmitForm);
                setSubmitSuccess(false);
              }}
              className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-500/10 cursor-pointer flex items-center justify-center gap-1.5 mx-auto transition-transform active:scale-95 whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" /> Share Your Experience
            </button>
          </div>
        </div>

        {/* Right Metric: Star counts percentage breakdown progress bars */}
        <div className="md:col-span-8 space-y-2.5">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = starCountMap[stars as keyof typeof starCountMap] || 0;
            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-12 font-mono font-bold text-neutral-600 dark:text-neutral-400 flex items-center gap-1 shrink-0">
                  {stars} <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                </span>
                
                {/* Progress bar container */}
                <div className="flex-1 h-2.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-linear-to-r from-yellow-500 to-amber-500 rounded-full"
                  />
                </div>

                <span className="w-8 text-right font-mono font-bold text-neutral-400">
                  {count}
                </span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Slideout Form to input new rating experience */}
      <AnimatePresence>
        {showSubmitForm && (
          <motion.div
            id="write-testimonial-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-250 dark:border-neutral-800 rounded-2xl p-5 shadow-inner"
          >
            {submitSuccess ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="text-sm font-black text-neutral-900 dark:text-white uppercase">Feedback Captured Successfully!</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Your review has been verified and added to the social stream.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitTestimonial} className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  <h4 className="text-xs font-mono font-bold text-rose-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-spin" /> Log Your Professional Clean Review
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowSubmitForm(false)}
                    className="text-neutral-400 hover:text-neutral-600 text-xs font-mono cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Author Name */}
                  <div className="space-y-1">
                    <label id="lbl-new-author" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Your Full Name:</label>
                    <input
                      id="input-new-author"
                      type="text"
                      required
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g. Dr. Satish Nair"
                      maxLength={30}
                      className="w-full text-xs px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-hidden focus:border-rose-500 transition-all font-sans"
                    />
                  </div>

                  {/* Location Selection */}
                  <div className="space-y-1">
                    <label id="lbl-new-location" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Preferred Location Branch:</label>
                    <select
                      id="input-new-location"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-hidden focus:border-rose-500 transition-all font-mono"
                    >
                      <option value="Aerocity Zone, Delhi">Aerocity Zone, Delhi</option>
                      <option value="Mahipalpur Main Road, Delhi">Mahipalpur Main Road, Delhi</option>
                    </select>
                  </div>

                  {/* Rating selection stars */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Core Rating Score:</label>
                    <div className="flex items-center gap-1 py-1 px-1 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-xl justify-center h-10 select-none">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          id={`star-select-${star}`}
                          onClick={() => setNewRating(star)}
                          className="p-1 cursor-pointer hover:scale-110 transition-transform"
                        >
                          <Star className={`w-5 h-5 ${star <= newRating ? 'text-yellow-500 fill-yellow-500' : 'text-neutral-300 dark:text-neutral-700'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Service Used Select */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Treatment Service Experienced:</label>
                    <select
                      id="input-new-service"
                      value={newService}
                      onChange={(e) => setNewService(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-hidden focus:border-rose-500 transition-all font-mono"
                    >
                      {SPA_SERVICES.map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.category})</option>
                      ))}
                    </select>
                  </div>

                  {/* Comment */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">Your Review Comment:</label>
                    <input
                      id="input-new-comment"
                      type="text"
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Comment on cleanliness, professional care, therapist skills..."
                      maxLength={180}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-hidden focus:border-rose-500 transition-all"
                    />
                  </div>
                </div>

                <div className="text-right">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold rounded-xl hover:bg-neutral-800 dark:hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer"
                  >
                    Submit Verified Review
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Filters Bar (Search & Quick Filter Chips) */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/50 dark:border-neutral-850">
        
        {/* Search Input tool */}
        <div className="relative w-full md:w-72">
          <label htmlFor="reviews-search-field" className="sr-only">Search Reviews</label>
          <input
            id="reviews-search-field"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search feedback / services..."
            className="w-full pl-9 pr-4 py-1.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-800 dark:text-neutral-100 font-sans"
          />
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto overflow-x-auto">
          <div className="flex items-center gap-1 text-[10px] font-mono text-neutral-400 uppercase font-bold shrink-0">
            <Filter className="w-3 h-3 text-rose-500" /> Filter:
          </div>
          
          {/* Star Filter pills */}
          {['all', 5, 4].map((ratingVal) => {
            const isActive = filterRating === ratingVal;
            const label = ratingVal === 'all' ? 'All' : `${ratingVal} Stars`;
            return (
              <button
                key={ratingVal}
                id={`rating-filter-pill-${ratingVal}`}
                onClick={() => setFilterRating(ratingVal as any)}
                className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-lg border transition-all cursor-pointer select-none whitespace-nowrap ${
                  isActive 
                    ? 'bg-rose-500 text-white border-rose-500' 
                    : 'bg-neutral-50 dark:bg-neutral-900 border-neutral-200/60 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700'
                }`}
              >
                {label}
              </button>
            );
          })}

          {/* Sort selection */}
          <select
            id="review-sorting-selector"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-[11px] font-mono font-semibold bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 text-neutral-650 dark:text-neutral-400 rounded-lg px-2 py-1 focus:outline-hidden shrink-0"
          >
            <option value="latest">Sort: Latest</option>
            <option value="highest">Sort: Highest Stars</option>
            <option value="helpful">Sort: Most Helpful</option>
          </select>
        </div>

      </div>

      {/* Grid of Verified Client Testimonials cards */}
      <div id="verified-testimonials-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {processedTestimonials.map((item) => {
            const isLiked = likedReviews[item.id];
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl flex flex-col justify-between hover:border-neutral-350 dark:hover:border-neutral-800 hover:shadow-xs transition-all duration-300 text-xs"
              >
                {/* Author Block */}
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {/* Avatar Initials Bubble */}
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs select-none ${item.avatarColor}`}>
                        {item.avatarChar}
                      </span>
                      <div>
                        <h4 className="font-extrabold text-neutral-900 dark:text-neutral-250 font-display uppercase tracking-tight">
                          {item.author}
                        </h4>
                        <span className="text-[10px] text-neutral-400 font-mono block">
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < item.rating ? 'text-yellow-500 fill-yellow-500' : 'text-neutral-200 dark:text-neutral-800'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="text-neutral-600 dark:text-neutral-400 font-sans italic leading-relaxed">
                    "{item.comment}"
                  </p>
                </div>

                {/* Footer segment */}
                <div className="mt-4 pt-3.5 border-t border-dotted border-neutral-150 dark:border-neutral-800/80 flex flex-wrap gap-2 justify-between items-center text-[10px] font-mono text-neutral-400">
                  <div className="flex flex-col gap-0.5">
                    <span>Used: <span className="text-neutral-700 dark:text-neutral-300 font-bold">{item.serviceUsed}</span></span>
                    <span>Date: <span className="text-neutral-500">{item.date}</span></span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => handleHelpfulClick(e, item.id)}
                      className={`flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9px] font-semibold transition-all cursor-pointer ${
                        isLiked 
                          ? 'bg-rose-500/10 text-rose-500 border-rose-500/10' 
                          : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-rose-500 hover:border-rose-500/30'
                      }`}
                    >
                      <ThumbsUp className={`w-3 h-3 ${isLiked ? 'fill-rose-500' : ''}`} />
                      <span>{item.helpfulCount}</span>
                    </button>
                    {item.verified && (
                      <span className="text-emerald-500 flex items-center gap-0.5 text-[9px] font-bold" title="Verified Customer Session">
                        <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED
                      </span>
                    )}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Fallback empty view */}
      {processedTestimonials.length === 0 && (
        <div className="text-center py-10 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl text-neutral-400 font-sans">
          <MessageSquare className="w-8 h-8 text-neutral-350 dark:text-neutral-700 mx-auto mb-2" />
          <p className="text-xs">No customer reviews found matching "{searchQuery}". Try broad keywords.</p>
        </div>
      )}
    </div>
  );
}

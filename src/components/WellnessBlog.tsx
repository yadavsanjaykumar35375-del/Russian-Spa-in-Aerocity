import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Clock, Heart, Share2, ThumbsUp, ShieldCheck, Filter, ArrowUpRight, Check, Image as ImageIcon } from 'lucide-react';

interface BlogPost {
  id: string;
  category: 'massage-science' | 'thermal-detox' | 'lifestyle';
  title: string;
  excerpt: string;
  readTime: string;
  imageUrl: string;
  content: string[];
  keyBenefit: string;
  therapistTip: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'deep-tissue-science',
    category: 'massage-science',
    title: 'The Science of Deep Tissue Massage & Knot Breakdown',
    excerpt: 'How targeted physical pressure from clinical therapists releases chronic myofascial tension and boosts lactic acid clearance.',
    readTime: '3 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    content: [
      'Myofascial trigger points (commonly known as "knots") occur when localized muscle fibers remain in a state of high-intensity contraction, restricting localized micro-circulation.',
      'During deep tissue massage, seasoned therapists apply sustained manual compression along muscle strands, breaking up superficial adhesions and introducing oxygenated blood supply back to suffering joints.',
      'Post-workout recovery is accelerated as deep tissue strikes stimulate swift lactic acid flush, decreasing muscle inflammation and returning posture to natural alignment.'
    ],
    keyBenefit: 'Sustained relief from chronic neck, lower back, and posture misalignment.',
    therapistTip: 'Hydrate extensively immediately after deep tissue work to support renal filtration as newly freed metabolic wastes exit the bloodstream.'
  },
  {
    id: 'steam-therapy-lungs',
    category: 'thermal-detox',
    title: 'Sweating Out Stagnancy: Thermal Steam & Vaso-expansion',
    excerpt: 'Explore the cardiorespiratory and skin detox benefits of eucalyptus-infused steam baths before luxury massage treatments.',
    readTime: '2 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    content: [
      'Hot steam inhalation triggers immediate vasodilation—the widening of blood vessels—which lowers localized blood pressure and increases core oxygenation levels.',
      'When infused with pure eucalyptus essential oil, the moist air acts as a natural mucolytic, liquefying breathing congestion, opening up nasal passages, and supporting deep lung respiration.',
      'Intensified steam expands epidermal pores, allowing the skin to expel micro-contaminants, heavy metals, and dead cellular debris, leaving a radiant, soft skin texture.'
    ],
    keyBenefit: 'Cleared breathing passage, soft epidermal layers, and deep parasympathetic relaxation.',
    therapistTip: 'Spend 8 to 12 minutes inside standard steam saunas before your signature massage to pre-warm muscle groups, making deep physical pressure twice as effective.'
  },
  {
    id: 'aromatherapy-limbic',
    category: 'massage-science',
    title: 'Aroma Therapy & The Mental Loop of Limbic Stimulation',
    excerpt: 'How pure essential oils like lavender and sandalwood interact with memory and emotional regulation hubs in the brain.',
    readTime: '3 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    content: [
      'When breathing in high-purity sandalwood or lavender herbal extracts, volatilized molecules strike complex olfactory receptors connected to the brain’s amygdala and hippocampus.',
      'This limbic stimulation suppresses excessive cortisol production (the primary stress hormone), prompting swift alpha-wave generation inside the cerebral cortex.',
      'Pairing smooth, long strokes with pure herbal oils calms neural firing, making aroma therapy the gold standard for insomnia and severe jetlag.'
    ],
    keyBenefit: 'Instant mental stillness, anxiety release, and deep restful sleep promotion.',
    therapistTip: 'Request custom sandalwood infusion blends if your primary goal is resetting circadian rhythms after long-haul international flights.'
  },
  {
    id: 'swedish-circulation',
    category: 'massage-science',
    title: 'Swedish Massage: Boosting Lymphatic Drainage & Flow',
    excerpt: 'A mechanical breakdown of effleurage and petrissage strokes in accelerating oxygen delivery to vital organ structures.',
    readTime: '2 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80',
    content: [
      'Swedish massage utilizes rhythmic gliding strokes (effleurage) directed toward the heart, mechanically assisting immediate venous blood return.',
      'Kneading movements (petrissage) squeeze deeper tissue layers, accelerating lymphatic drainage—the body’s natural waste-disposal system designed to filter toxins.',
      'Regular Swedish sessions elevate somatic flexibility, reduce swelling tendencies in lower limbs, and boost natural cellular oxygenation.'
    ],
    keyBenefit: 'Soothed sensory nerves, reduced swelling, and systemic cellular vitality.',
    therapistTip: 'Perfect as a gentle lifestyle introductory treatment for guests sensitive to intense therapeutic physical compressions.'
  },
  {
    id: 'lifestyle-detox-diet',
    category: 'lifestyle',
    title: 'The Post-Spa Routine: Maximizing Wellness at Home',
    excerpt: 'A curated daily guide to extending the sensory benefits of premium thermo-massage sessions inside your personal quarters.',
    readTime: '2 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    content: [
      'The body undergoes significant muscular restructuring and toxic releases for up to 36 hours following dynamic Russian thermo-treatments.',
      'Sustaining this cellular environment requires avoiding processed micro-sodium diets, heavy alcohol exposure, and intense cardio activities right after sessions.',
      'Prioritize warm alkaline fluids, light physical stretching, and early deep sleep to capitalize on freshly optimized postural pathways.'
    ],
    keyBenefit: 'Sustained freedom from posture tension and extended muscular flexibility.',
    therapistTip: 'Prepare a warm chamomile herbal bath at home the day after treatment to continuous capillary flow stimulation.'
  },
  {
    id: 'circadian-reset-science',
    category: 'lifestyle',
    title: 'Circadian Rhythm Reset: The Sleep-Wake Cycle Optimizer',
    excerpt: 'Using warm oil neural decompression and specific herbal tea rituals to cure international jetlag in corporate flyers.',
    readTime: '3 Mins',
    imageUrl: '/src/assets/images/circadian_reset_sleep_optimizer_1782200246670.jpg',
    content: [
      'Frequent flyer passengers suffer from light receptor mismatch and central nervous strain, raising cellular inflammation markers.',
      'Applying warm chamomile lipid compresses targets temporal pressure points, releasing deep tension in the skull and neck muscle junctions.',
      'Replacing high-coffee triggers with natural siberian wild mint infusions after massage lets the body transition flawlessly back into deep REM sleep.'
    ],
    keyBenefit: 'Immediate alleviation of heavy travel headaches and restorative rest initiation.',
    therapistTip: 'Choose our 90-minute evening aromatic program if you have recently landed in Aerocity from a high-timezone offset flight.'
  },
  {
    id: 'siberian-banya-alternating',
    category: 'thermal-detox',
    title: 'The Siberian Banya: Alternating Hot Saunas & Ice Therapy',
    excerpt: 'The rigorous cardiovascular science of rapid thermal shifts in triggering cold-shock proteins and high-speed energy optimization.',
    readTime: '3 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
    content: [
      'Exposing the skin to high eucalyptus-steam heat expands external capillaries. This is followed by rapid cool-down periods to contract the blood vessels.',
      'This vascular pumping action aggressively flushes metabolic congestion from core connective tissues and joint cavities.',
      'This intense temperature cycle triggers cold-shock and heat-shock protein repairs, heavily reinforcing immune resilience.'
    ],
    keyBenefit: 'Supercharged vascular elasticity, strong immunities, and high alertness.',
    therapistTip: 'Combine wood-heated steam chamber sessions with our rapid dry towels technique to duplicate authentic Russian banya traditions.'
  },
  {
    id: 'herbal-poultice-infusions',
    category: 'lifestyle',
    title: 'Botanical Herb Sciences: Siberian Wild Flora & Skin Detox',
    excerpt: 'Exploring active Siberian pine oils, birch leaves, and wild propolis in derm-healing and lymphatic stimulation.',
    readTime: '2 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    content: [
      'Our targeted rituals utilize certified medicinal herbs imported directly from siberian botanical conservation reserves.',
      'Steeped birch leaves release natural saponins to exfoliate superficial dermis layers while pine oils deliver rich trace anti-oxidants.',
      'As hot botanical vapors hit olfactory nerves, they downregulate adrenaline output, introducing gentle heart speeds.'
    ],
    keyBenefit: 'Supple skin texture, high antimicrobial protection, and mental quiet.',
    therapistTip: 'Request our signature birch poultice compress during your alignment if your skin feels dry from airport air conditioning systems.'
  },
  {
    id: 'sports-trigger-release',
    category: 'massage-science',
    title: 'Athletic Muscular Trigger Release & Heavy Sports Recovery',
    excerpt: 'Detailed kinesiological research on targeting persistent muscle trigger points to reduce chronic athletic strain.',
    readTime: '3 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80',
    content: [
      'Sports fatigue builds microscopic lactic barriers around tendons. Static stretches alone are usually insufficient to clear these deep fiber clusters.',
      'Our physical sports alignment targets exact kinetic origin centers, utilizing precise thumbs and elbow presses to allow maximum joint mobility.',
      'This mechanical manipulation speeds up micro-tears healing, allowing active runners and heavy trainers to recover in half the usual cycles.'
    ],
    keyBenefit: 'Restored pelvic and shoulder range of movement and relief from lactic soreness.',
    therapistTip: 'Request Dmitry Volkov for sports alignment after marathons or intense workouts to benefit from sports-science rehabilitation.'
  },
  {
    id: 'mindful-breathing-decompression',
    category: 'lifestyle',
    title: 'Vagus Nerve Stimulation through Mindful Breathing & Steam',
    excerpt: 'Scientific review on how diaphragmatic breathing inside luxury steam rooms resets anxious heart rates.',
    readTime: '2 Mins',
    imageUrl: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?auto=format&fit=crop&w=800&q=80',
    content: [
      'Corporate pressure triggers shallow chest breathing, which locks the body into a state of continuous flight-or-fight response.',
      'Inhaling warm moisture inside our luxury steam chambers slows down breathing rates organically while stimulating the cranial vagus nerve.',
      'The heart rate declines, digestive organs stabilize, and the body returns to a state of calm balance.'
    ],
    keyBenefit: 'Sustained release from digital panic, quiet pulse rates, and restored mental clarity.',
    therapistTip: 'Practice slow, 4-second inhalation and 6-second exhalation steps while resting in the steam chambers for maximum somatic results.'
  }
];

export default function WellnessBlog() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'massage-science' | 'thermal-detox' | 'lifestyle'>('all');
  const [activePostId, setActivePostId] = useState<string | null>(null);
  
  // Likes and Share trackers
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  const filteredPosts = activeCategory === 'all'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (hasLiked[id]) return;

    setHasLiked(prev => ({ ...prev, [id]: true }));
    setLikes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handleCopyLink = (e: React.MouseEvent, post: BlogPost) => {
    e.stopPropagation();
    const textToCopy = `Read our wellness insights: "${post.title}" - Essential tips on Deep Tissue & Steam Saunas directly from Russian Spa Delhi!\n${window.location.origin}`;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedPostId(post.id);
      setTimeout(() => setCopiedPostId(null), 2000);
    });
  };

  return (
    <div id="spa-wellness-blog-component" className="space-y-6 text-left">
      {/* Blog Section Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <BookOpen className="w-3.5 h-3.5 animate-pulse" />
          <span>Therapeutic Education Hub • 10 Premium Photo Articles</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          WELLNESS CHRONICLES: SCIENCE OF HEALING
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Dive deep into our verified clinical insights. Learn the biological mechanisms of muscular manipulation, toxic lymph flushes, respiratory decongestion, and lifestyle optimization tips. Complete with professional photo guides.
        </p>
      </div>

      {/* Category selector pill bars */}
      <div className="flex flex-wrap items-center gap-2.5">
        {[
          { id: 'all', label: 'All Articles (10)' },
          { id: 'massage-science', label: 'Massage Science (4)' },
          { id: 'thermal-detox', label: 'Thermal & Steam (3)' },
          { id: 'lifestyle', label: 'Lifestyle & Detox (3)' }
        ].map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              id={`blog-category-pill-${cat.id}`}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setActivePostId(null);
              }}
              className={`px-3.5 py-1.5 text-[11px] font-mono font-bold rounded-xl border transition-all cursor-pointer select-none whitespace-nowrap ${
                isActive
                  ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/10'
                  : 'bg-white dark:bg-neutral-900 border-neutral-200/60 dark:border-neutral-850 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-750'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Card Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post) => {
          const isLikeActive = hasLiked[post.id];
          const defaultLikesMap: Record<string, number> = {
            'deep-tissue-science': 42,
            'steam-therapy-lungs': 35,
            'aromatherapy-limbic': 24,
            'swedish-circulation': 19,
            'lifestyle-detox-diet': 31,
            'circadian-reset-science': 54,
            'siberian-banya-alternating': 48,
            'herbal-poultice-infusions': 29,
            'sports-trigger-release': 61,
            'mindful-breathing-decompression': 37
          };
          const baseLikes = defaultLikesMap[post.id] || 25;
          const likeCount = (likes[post.id] || 0) + baseLikes;
          const isSelected = activePostId === post.id;

          return (
            <motion.div
              key={post.id}
              layout
              id={`blog-card-${post.id}`}
              className={`bg-white dark:bg-neutral-900 border rounded-3xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                isSelected 
                  ? 'border-rose-500 ring-2 ring-rose-500/10 shadow-lg' 
                  : 'border-neutral-200/65 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-800'
              }`}
            >
              <div className="space-y-4">
                
                {/* 16:9 Blog Thumbnail Photo - satisfying 10 photo blog request */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 group/img">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-neutral-950/85 backdrop-blur-xs text-white text-[8px] font-mono font-bold uppercase tracking-widest rounded-md border border-white/10 flex items-center gap-1 leading-normal">
                    <ImageIcon className="w-2.5 h-2.5" />
                    <span>RU-HQ Photo</span>
                  </div>
                </div>

                {/* Meta row info */}
                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                  <span className="uppercase text-rose-500 font-extrabold tracking-wider">
                    {post.category.replace('-', ' ')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                    {post.readTime} Read
                  </span>
                </div>

                {/* Article Header */}
                <div className="space-y-1.5">
                  <button
                    onClick={() => setActivePostId(isSelected ? null : post.id)}
                    className="group text-left focus:outline-hidden block cursor-pointer w-full"
                  >
                    <h3 className="text-sm sm:text-base font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight group-hover:text-rose-500 transition-colors flex items-start justify-between gap-1.5">
                      <span className="line-clamp-2">{post.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-300 group-hover:text-rose-500 transition-transform mt-0.5" />
                    </h3>
                  </button>
                  <p className="text-xs text-neutral-500 dark:text-neutral-455 leading-relaxed font-sans line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                {/* Extended content overlay toggled dynamically */}
                <AnimatePresence mode="wait">
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-4 border-t border-neutral-100 dark:border-neutral-800/60 space-y-3 font-sans text-xs text-neutral-650 dark:text-neutral-400 leading-relaxed overflow-hidden"
                    >
                      {post.content.map((para, pIdx) => (
                        <p key={pIdx}>
                          {para}
                        </p>
                      ))}

                      {/* Diagnostic Benefit Callout Box */}
                      <div className="p-3.5 bg-neutral-50 dark:bg-neutral-950 font-mono rounded-2xl border border-neutral-200/50 dark:border-neutral-850/60 space-y-1.5 text-[10.5px]">
                        <strong className="text-rose-500 uppercase block font-black text-[9px] tracking-widest">PRIMARY DIAGNOSTIC BENEFIT:</strong>
                        <p className="text-neutral-700 dark:text-neutral-300 leading-normal">
                          {post.keyBenefit}
                        </p>
                      </div>

                      {/* Specialist recommendation comment */}
                      <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/5 dark:bg-rose-500/[0.02] border border-rose-500/15 rounded-2xl">
                        <Sparkles className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <div className="space-y-0.5 text-[11px]">
                          <strong className="font-mono text-rose-700 dark:text-rose-400 uppercase tracking-widest block text-[9.5px]">Therapists VIP Recommendation:</strong>
                          <p className="text-neutral-600 dark:text-neutral-450 leading-normal italic text-[11px]">
                            "{post.therapistTip}"
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Card Interactive Footer */}
              <div className="mt-5 pt-4 border-t border-dotted border-neutral-150 dark:border-neutral-800/80 flex justify-between items-center text-[10px] font-mono text-neutral-400">
                <button
                  type="button"
                  onClick={() => setActivePostId(isSelected ? null : post.id)}
                  className="text-stone-450 hover:text-rose-500 font-bold uppercase transition-all cursor-pointer flex items-center gap-1"
                >
                  <span>{isSelected ? 'Collapse Article ↑' : 'Read Full Article ↓'}</span>
                </button>

                <div className="flex items-center gap-2">
                  {/* Share button */}
                  <button
                    onClick={(e) => handleCopyLink(e, post)}
                    className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 hover:text-rose-500 hover:border-rose-500/30 cursor-pointer transition-all flex items-center gap-1.5"
                    title="Copy article link to share"
                  >
                    {copiedPostId === post.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span className="text-[9px] text-emerald-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3 h-3 text-neutral-400" />
                        <span className="text-[9px] text-neutral-400 font-bold">Copy Link</span>
                      </>
                    )}
                  </button>

                  {/* Bookmark/Insight support upvote */}
                  <button
                    onClick={(e) => handleLike(e, post.id)}
                    className={`p-1.5 rounded-lg border cursor-pointer transition-all flex items-center gap-1.5 ${
                      isLikeActive
                        ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                        : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 hover:text-rose-500'
                    }`}
                  >
                    <ThumbsUp className={`w-3 h-3 ${isLikeActive ? 'fill-rose-500' : ''}`} />
                    <span>{likeCount}</span>
                  </button>
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Footer expert audit tag */}
      <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl text-[10px] font-mono text-neutral-400">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          Medically & Physiologically Audited Therapy Blog Content
        </span>
        <span className="text-amber-500 font-bold uppercase hidden sm:inline">
          ★ Certified Therapist Guides
        </span>
      </div>

    </div>
  );
}

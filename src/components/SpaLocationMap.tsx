import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Plane, Train, Hotel, Star, Compass, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react';

interface Landmark {
  id: string;
  name: string;
  type: 'airport' | 'metro' | 'hotel' | 'spa';
  distance: string;
  time: string;
  x: number; // Percentage coordinate on map canvas
  y: number; // Percentage coordinate on map canvas
  description: string;
}

const LANDMARKS: Landmark[] = [
  {
    id: 'igi-airport',
    name: 'IGI Airport Terminal 3',
    type: 'airport',
    distance: '3.2 km',
    time: '6 mins',
    x: 12,
    y: 28,
    description: 'Delhi’s primary international airline hub. Direct road route to our reception lobby.'
  },
  {
    id: 'aerocity-metro',
    name: 'Aerocity Metro Station',
    type: 'metro',
    distance: '1.1 km',
    time: '3 mins',
    x: 42,
    y: 18,
    description: 'Airport Express line connecting directly to New Delhi Railway Station transit corridors.'
  },
  {
    id: 'pullman-hotel',
    name: 'Pullman & Novotel Hotels',
    type: 'hotel',
    distance: '0.8 km',
    time: '2 mins',
    x: 48,
    y: 42,
    description: 'Premium luxury accommodation zone in heart of Aerocity Delhi.'
  },
  {
    id: 'jwm-hotel',
    name: 'JW Marriott Luxury Hotel',
    type: 'hotel',
    distance: '0.9 km',
    time: '2 mins',
    x: 58,
    y: 32,
    description: 'Elite hospitality complex situated directly adjacent to our VIP spa block.'
  },
  {
    id: 'russian-spa-primary',
    name: 'Russian Spa Aerocity (Main Desk)',
    type: 'spa',
    distance: 'Central Hub',
    time: '0 mins',
    x: 75,
    y: 65,
    description: 'Our premier luxury spa sanctuary with Eucalyptus private steam rooms and suite packages.'
  },
  {
    id: 'mahipalpur-annex',
    name: 'Mahipalpur Elite Annex Gate',
    type: 'spa',
    distance: '1.5 km',
    time: '4 mins',
    x: 90,
    y: 82,
    description: 'Our secondary wellness suite zone bordering Mahipalpur Main Road.'
  }
];

export default function SpaLocationMap() {
  const [activeLandmark, setActiveLandmark] = useState<Landmark>(LANDMARKS[4]); // Default to Spa Main Desk
  const [showDirections, setShowDirections] = useState(false);

  useEffect(() => {
    const handleMapSelect = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const matched = LANDMARKS.find(l => l.id === customEvent.detail);
      if (matched) {
        setActiveLandmark(matched);
      }
    };
    window.addEventListener('map-select-landmark', handleMapSelect);
    return () => window.removeEventListener('map-select-landmark', handleMapSelect);
  }, []);

  const getIcon = (type: Landmark['type'], active: boolean) => {
    const size = active ? "w-5 h-5" : "w-4 h-4";
    const cl = active ? "text-white" : "text-neutral-500 dark:text-neutral-400";
    
    switch (type) {
      case 'airport':
        return <Plane className={`${size} ${cl}`} />;
      case 'metro':
        return <Train className={`${size} ${cl}`} />;
      case 'hotel':
        return <Hotel className={`${size} ${cl}`} />;
      case 'spa':
        return <Star className={`${size} ${cl} fill-rose-500 text-rose-500`} />;
    }
  };

  return (
    <div id="spa-location-map-component" className="space-y-6 text-left">
      {/* Header section */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
          <Navigation className="w-3.5 h-3.5 animate-pulse" />
          <span>Interactive Location Guide</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
          PREMIUM HOTSPOTS & NEIGHBOURHOOD ACCESS
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          Situated dynamically next to Indira Gandhi International Airport (IGI) Delhi. Click on any interactive marker to calculate the precise distance of travel from nearby 5-star hotels or airport hubs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Grid: Highly Stylized Vector-Themed Map Canvas */}
        <div className="lg:col-span-8 bg-neutral-950 rounded-3xl border border-neutral-850 overflow-hidden relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center p-4">
          
          {/* Subtle Abstract architectural Grid lines representation */}
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:3rem_3rem]" />
          
          {/* Stylized Simulated Airport Runways & Main NH-8 Highways vector pathing */}
          <svg className="absolute inset-0 w-full h-full z-0 opacity-25 p-2" preserveAspectRatio="none">
            {/* Runway 1 */}
            <line x1="5%" y1="15%" x2="45%" y2="55%" stroke="#666" strokeWidth="12" strokeDasharray="12,12" />
            <text x="8%" y="12%" fill="#888" className="text-[10px] font-mono font-bold">RUNWAY 28/10 (IGI)</text>
            
            {/* Express Highway Segment */}
            <path d="M 5,85 C 30,75 55,68 100,75" stroke="#E11D48" strokeWidth="3" fill="transparent" strokeDasharray="4,4" />
            
            {/* Roads connectivity and transit bridges */}
            <path d="M 12 28 Q 42 18 75 65" stroke="#3b82f6" strokeWidth="2.5" fill="transparent" strokeDasharray="6,6" className="animate-pulse" />
            <path d="M 48 42 Q 58 32 75 65" stroke="#10b981" strokeWidth="2.0" fill="transparent" />
            
            {/* Outer rings representing neighborhood limits */}
            <circle cx="75%" cy="65%" r="70" stroke="#f43f5e" strokeWidth="1" strokeDasharray="6,6" fill="transparent" className="opacity-40" />
            <circle cx="75%" cy="65%" r="140" stroke="#f43f5e" strokeWidth="1" strokeDasharray="12,12" fill="transparent" className="opacity-20" />
          </svg>

          {/* Map Compass */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/80 border border-neutral-800 text-neutral-400 text-[10px] sm:text-xs font-mono font-bold select-none">
            <Compass className="w-3.5 h-3.5 text-rose-500 animate-[spin_8s_linear_infinite]" />
            <span>N 28.5562° / E 77.1235°</span>
          </div>

          {/* Interactive Spot Markers */}
          {LANDMARKS.map((landmark) => {
            const isActive = activeLandmark.id === landmark.id;
            return (
              <button
                key={landmark.id}
                id={`map-marker-${landmark.id}`}
                onClick={() => setActiveLandmark(landmark)}
                style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 transition-transform duration-300 transform hover:scale-110 group cursor-pointer focus:outline-hidden"
              >
                {/* Circular pulse wave for active target */}
                {isActive && (
                  <span className="absolute -inset-4 rounded-full bg-rose-500/20 animate-ping opacity-75" />
                )}
                
                {/* Pin Head */}
                <div className={`p-2 rounded-xl transition-all duration-350 shadow-lg relative ${
                  isActive
                    ? 'bg-rose-500 scale-110 border-2 border-white dark:border-neutral-900 text-white'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-850'
                }`}>
                  {getIcon(landmark.type, isActive)}
                </div>

                {/* Highly elegant tooltip hovering over elements natively */}
                <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded-md bg-neutral-950 text-[9px] font-mono font-extrabold whitespace-nowrap text-white border border-neutral-850 transition-opacity duration-300 pointer-events-none shadow-xl ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}>
                  {landmark.name}
                </span>
              </button>
            );
          })}

          {/* High-Concept Legend */}
          <div className="absolute bottom-4 left-4 right-4 z-10 bg-black/90 backdrop-blur-md border border-neutral-850 p-3 rounded-2xl flex flex-wrap gap-x-4 gap-y-1 text-[9px] font-mono text-neutral-400 select-none uppercase tracking-wider justify-between">
            <div className="flex gap-4">
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Russian Spa Main</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-sky-500" /> Commute Lines</span>
              <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-neutral-500" /> Hotels Zone</span>
            </div>
            <span className="hidden sm:inline text-rose-450 text-rose-300 font-bold">Near standard Aerocity transit lines</span>
          </div>

        </div>

        {/* Right Grid: Landmark detail view panel and dispatcher info */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200/50 dark:border-neutral-850 p-5 rounded-3xl flex-1 space-y-4 text-left">
            
            {/* active info block */}
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-[10px] font-bold font-mono uppercase">
                {activeLandmark.type === 'spa' ? 'Our Location' : 'Local Landmark'}
              </span>
              
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
                  {activeLandmark.name}
                </h3>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-450 leading-relaxed font-sans mt-1">
                  {activeLandmark.description}
                </p>
              </div>
            </div>

            {/* Commute metrics ledger */}
            <div className="bg-white dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-250/20 dark:border-neutral-900 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[9px] font-mono text-neutral-400 block uppercase">
                  Approx Distance
                </span>
                <span className="text-sm font-black text-rose-500 font-display">
                  {activeLandmark.distance}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-neutral-400 block uppercase">
                  Cab Transit Time
                </span>
                <span className="text-sm font-black text-rose-500 font-display flex items-center gap-1">
                  ~ {activeLandmark.time}
                </span>
              </div>
            </div>

            {/* Path description summary */}
            <div className="space-y-2 text-xs">
              <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold">
                Access Route Overview:
              </span>
              <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-normal">
                {activeLandmark.type === 'spa' 
                  ? 'We features dynamic sanitization modules, cozy ambient warmth, customized private rooms, and instant digital coordination with Delhi Desks support.'
                  : `Easy routes exist along premium Aerocity Central Avenue directly to our lobby. Safe cab drop lanes and secure private spaces are fully active.`
                }
              </p>
            </div>
          </div>

          {/* Quick interactive directions coordination actions */}
          <div className="space-y-2">
            <button
              onClick={() => {
                const target = document.getElementById('interactive-dashboard-workspace');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full py-2.5 px-4 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold font-sans rounded-xl shadow-lg shadow-rose-500/10 transition-all cursor-pointer select-none text-center block uppercase tracking-wide"
            >
              🚀 Coordinate Free Pick &amp; Drop Info
            </button>
            <a
              href="https://wa.me/919310699132?text=Hello%20Russian%2520Spa%2520Aerocity%2C%20please%2520send%2520map%2520directions%2520link."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold font-sans rounded-xl transition-all cursor-pointer select-none flex items-center justify-center gap-1.5 uppercase tracking-wide"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span>Request Map Location Link</span>
            </a>
          </div>

        </div>
      </div>

      {/* Delhi NCR Spa Regional Hubs & Search Coverage for SEO rank boost */}
      <div id="spa-seo-coverage-panel" className="mt-8 pt-6 border-t border-dashed border-neutral-200 dark:border-neutral-850">
        <div className="flex items-center gap-1.5 text-rose-500 font-mono text-xs font-bold uppercase tracking-widest mb-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>SEO Verified Premium Delhi NCR Coverage</span>
        </div>
        <h3 className="text-base font-black text-neutral-900 dark:text-white uppercase font-display tracking-tight mb-2">
          DELHI NCR REGIONAL ACCESS CORRIDORS
        </h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed max-w-4xl">
          Our specialized therapists deliver ancient Siberian somatic realignment rituals across Delhi's premier commercial and hospitality sectors. Check-in directly or request luxurious transit pick-up options in the <strong className="text-rose-500">Mahipalpur</strong>, <strong className="text-rose-500">Aerocity</strong>, <strong className="text-rose-500">Vasant Kunj</strong>, and <strong className="text-rose-500">Dwarka</strong> zones. Optimized for quick access, safe wellness, and elite service.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Russian Spa in Aerocity",
              tagline: "Our Central Boutique Sanctuary",
              info: "Located on the direct Airport Transit corridor immediately adjacent to top tier 5-star hotels with secure parking and high-end steam systems.",
              time: "Walk in 2 mins",
              badge: "Flagship Hub",
              badgeBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
              slug: "aerocity-hub",
            },
            {
              title: "Russian Spa Mahipalpur",
              tagline: "Luxury Spa in Mahipalpur Annex",
              info: "Enjoy world-class wellness massage or Russian spa therapy at our highly sought-after Mahipalpur transit suite block right on NH-8. Ideal for express rejuvenation.",
              time: "4 mins transit",
              badge: "Top Rated",
              badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25",
              slug: "mahipalpur",
            },
            {
              title: "Russian Spa Vasant Kunj",
              tagline: "South Delhi Elite Sanctuary",
              info: "Exclusive premium therapist treatments serving South Delhi residential complexes. Escape to luxurious spaces built for divine alignment and recovery.",
              time: "8 mins transit",
              badge: "VIP Roster",
              badgeBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25",
              slug: "vasant-kunj",
            },
            {
              title: "Russian Spa in Dwarka",
              tagline: "Sub-City Express Access",
              info: "Directly connected via the high-speed Airport Metro route. Premium therapeutic alignments tailored for premium clients seeking absolute mental clarity.",
              time: "12 mins express transit",
              badge: "High Demand",
              badgeBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/25",
              slug: "dwarka",
            }
          ].map((loc, idx) => (
            <div
              key={idx}
              id={`seo-loc-card-${loc.slug}`}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 p-4.5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:border-rose-500/40 relative overflow-hidden group hover:shadow-xs text-left"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase font-display tracking-tight leading-tight group-hover:text-rose-500 transition-colors">
                    {loc.title}
                  </h4>
                  <span className={`px-2 py-0.5 rounded-md text-[8px] font-mono font-bold uppercase shrink-0 ${loc.badgeBg}`}>
                    {loc.badge}
                  </span>
                </div>
                
                <span className="text-[10px] font-mono text-emerald-500 font-bold block">
                  {loc.tagline}
                </span>

                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                  {loc.info}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-850 flex justify-between items-center text-[10px] font-mono">
                <span className="text-neutral-400">Transit: <strong className="text-neutral-700 dark:text-neutral-300">{loc.time}</strong></span>
                <button
                  onClick={() => {
                    const matchedLandmark = LANDMARKS.find(l => l.id === (loc.slug === 'mahipalpur' ? 'mahipalpur-annex' : 'russian-spa-primary'));
                    if (matchedLandmark) {
                      setActiveLandmark(matchedLandmark);
                    }
                    const mapEl = document.getElementById('spa-location-map-component');
                    if (mapEl) {
                      mapEl.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-rose-500 dark:text-rose-400 font-bold hover:underline cursor-pointer"
                >
                  Locate Pin →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Award, 
  Star, 
  Check, 
  UserCheck, 
  Heart, 
  Languages, 
  Sparkles, 
  ShieldCheck, 
  Search, 
  Clock, 
  Compass, 
  BookmarkCheck,
  ChevronRight,
  MessageSquare,
  ThumbsUp,
  User,
  Activity,
  AwardIcon
} from 'lucide-react';

interface TherapistProfile {
  id: string;
  name: string;
  englishInitials: string;
  title: string;
  yearsOfExperience: number;
  rating: number;
  totalReviews: number;
  origin: string;
  graduatedFrom: string;
  languages: string[];
  certifications: string[];
  specializations: string[];
  availability: 'Available Today' | 'In Session' | 'Fully Booked';
  nextSlotTime?: string;
  bio: string;
  clientKudos: string;
  kudosAuthor: string;
}

const SENIOR_THERAPISTS: TherapistProfile[] = [
  {
    id: 'therapist-katia',
    name: 'Katherine "Katia" Smirnova',
    englishInitials: 'KS',
    title: 'Elite Somatic Master Practitioner',
    yearsOfExperience: 9,
    rating: 4.97,
    totalReviews: 342,
    origin: 'Saint Petersburg, Russia',
    graduatedFrom: 'St. Petersburg Balneological Rehabilitation Academy',
    languages: ['Russian (Native)', 'English', 'Hindi (Intermediary conversational)'],
    certifications: [
      'Masters in Somatic Neuromuscular Dry Therapy',
      'Certified Russian Banya Thermal Steam Ritualist',
      'Advanced Myofascial Kinetic Release'
    ],
    specializations: ['Deep Muscle Rib Release', 'Chronic Neck & Lumbar Alignment', 'Siberian Aromatherapy Infusions'],
    availability: 'Available Today',
    nextSlotTime: '11:30 AM',
    bio: 'Katherine blends authentic St. Petersburg medical physical therapy with ancient Banya pressure patterns. Over 9 years, she has guided over 2,000 corporate clients to tension-free state optimization.',
    clientKudos: '"Katherine completely re-opened my stiff shoulders. Her signature Siberian strokes feel wonderfully targeted."',
    kudosAuthor: 'Amit S., Sr. Director, Aerocity Group'
  },
  {
    id: 'therapist-anya',
    name: 'Anastasia "Anya" Petrova',
    englishInitials: 'AP',
    title: 'Senior Lymphatic & Circulation Specialist',
    yearsOfExperience: 11,
    rating: 4.99,
    totalReviews: 418,
    origin: 'Irkutsk (Siberia), Russia',
    graduatedFrom: 'Siberian Botanical Balneotherapy & Wellness Institute',
    languages: ['Russian (Native)', 'English'],
    certifications: [
      'Advanced Lymphatic Fluid Kinesiology License',
      'Somatic Stress Fatigue De-escalation Diploma',
      'Certified Himalayan Salt Hot Stone Ritualist'
    ],
    specializations: ['Lymphatic Cleansing Flow', 'Insomnia & Neural Stress Fatigue', 'Uplifting Lavender Aromatherapy'],
    availability: 'Available Today',
    nextSlotTime: '01:30 PM',
    bio: 'Born near Lake Baikal, Anastasia incorporates Siberian flora and pure organic lipids in her relaxing circulation flow, clearing full-body stagnation and bringing profound neural calm.',
    clientKudos: '"The ultimate remedy for insomnia. Her aroma lymphatic massage is so deep. I fell asleep under five minutes."',
    kudosAuthor: 'Nisha S., Vasant Kunj Resident'
  },
  {
    id: 'therapist-dmitry',
    name: 'Dmitry "Dima" Volkov',
    englishInitials: 'DV',
    title: 'Acupressure & Deep Sports Alignment Expert',
    yearsOfExperience: 8,
    rating: 4.94,
    totalReviews: 295,
    origin: 'Ekaterinburg, Russia',
    graduatedFrom: 'Ural Somatic Sports Science & Kinesiology Trust',
    languages: ['Russian (Native)', 'English', 'Hindi (Basic greeting)'],
    certifications: [
      'Sports Kinesiology Trigger Point Release License',
      'Deep Muscle Acupressure Alignment Certification',
      'Post-Traumatic Somatic Restoration'
    ],
    specializations: ['Severe Athletic Post-Workout Spasms', 'Spinal Posture Corrective Ritual', 'Hot Volcanic basalt-stone alignment'],
    availability: 'In Session',
    nextSlotTime: '04:30 PM',
    bio: 'Dmitry specializing in structural and sports bio-restoration. He is highly sought after by regional athletes and heavy frequent flyers for de-knotting hardened muscular clusters.',
    clientKudos: '"Dmitry is amazing. His sports trigger release is intense but absolutely cures the chronic lower back knots."',
    kudosAuthor: 'Vikram G., Marathon Runner'
  },
  {
    id: 'therapist-elena',
    name: 'Elena Rozova',
    englishInitials: 'ER',
    title: 'Imperial Head Herb & Thermal Spa Guide',
    yearsOfExperience: 10,
    rating: 4.93,
    totalReviews: 212,
    origin: 'Krasnoyarsk (Siberia), Russia',
    graduatedFrom: 'Moscow Academy of Ancient Holistic Spa Arts',
    languages: ['Russian (Native)', 'English'],
    certifications: [
      'Thermal Basalt Healing Massage Therapist',
      'Certified Siberian Exfoliation and Derm-Scrub Guide',
      'Advanced Botanical Poultice Therapy'
    ],
    specializations: ['Volcanic Thermal Hot Stones', 'Signature Organic Pine-Cone Exfoliation', 'Restorative Body Wraps'],
    availability: 'Fully Booked',
    nextSlotTime: 'Tomorrow 09:00 AM',
    bio: 'Elena is our primary specialist in biological skin treatments and deep thermal heat absorption. She expertly pairs local volcanic stones with Siberian pinewood oil setups.',
    clientKudos: '"The hot stones setup by Elena combined with premium steam changed my entire week. Unbelievable relief."',
    kudosAuthor: 'Aarav M., Tech Advisor'
  }
];

export default function MeetOurTherapists() {
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [preferredTherapistId, setPreferredTherapistId] = useState<string | null>(null);
  const [demoAvailabilityStatus, setDemoAvailabilityStatus] = useState<Record<string, 'Available Today' | 'In Session' | 'Fully Booked'>>({});
  const [selectedTherapistForModal, setSelectedTherapistForModal] = useState<TherapistProfile | null>(null);

  // On mount, load preferred therapist from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('spa_preferred_therapist_payload');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed?.id) {
          setPreferredTherapistId(parsed.id);
        }
      } catch (e) {
        console.error('Error parsing preferred therapist', e);
      }
    }
  }, []);

  // Update preferred therapist choice
  const selectPreference = (therapist: TherapistProfile) => {
    if (preferredTherapistId === therapist.id) {
      // Toggle off
      setPreferredTherapistId(null);
      localStorage.removeItem('spa_preferred_therapist_payload');
    } else {
      setPreferredTherapistId(therapist.id);
      localStorage.setItem('spa_preferred_therapist_payload', JSON.stringify({
        id: therapist.id,
        name: therapist.name,
        title: therapist.title,
        experience: therapist.yearsOfExperience
      }));
    }
  };

  // Simulate local availability toggler for validation/testing
  const toggleAvailability = (id: string) => {
    const nextStates: Record<string, 'Available Today' | 'In Session' | 'Fully Booked'> = {
      'Available Today': 'In Session',
      'In Session': 'Fully Booked',
      'Fully Booked': 'Available Today'
    };

    const currentLocalState = demoAvailabilityStatus[id] || SENIOR_THERAPISTS.find(t => t.id === id)?.availability || 'Available Today';
    const nextState = nextStates[currentLocalState];

    setDemoAvailabilityStatus(prev => ({
      ...prev,
      [id]: nextState
    }));
  };

  // Extract all unique specializations for quick filters
  const allSpecialtyCategories = useMemo(() => {
    const set = new Set<string>();
    set.add('All');
    SENIOR_THERAPISTS.forEach(t => {
      t.specializations.forEach(s => {
        // Broad categories extraction for simpler UI matching
        if (s.toLowerCase().includes('deep') || s.toLowerCase().includes('knot') || s.toLowerCase().includes('muscle') || s.toLowerCase().includes('posture')) {
          set.add('Deep Kinetic & Sports');
        } else if (s.toLowerCase().includes('lymphatic') || s.toLowerCase().includes('circulation') || s.toLowerCase().includes('neutral') || s.toLowerCase().includes('calm') || s.toLowerCase().includes('fatigue')) {
          set.add('Aroma & Stress Flow');
        } else if (s.toLowerCase().includes('volcanic') || s.toLowerCase().includes('stone') || s.toLowerCase().includes('scrub') || s.toLowerCase().includes('thermal')) {
          set.add('Thermal Hot Stone');
        }
      });
    });
    return Array.from(set);
  }, []);

  // Filtering therapists based on search bar and category filters
  const filteredTherapists = useMemo(() => {
    return SENIOR_THERAPISTS.map(therapist => {
      // Apply simulated availability status
      const liveStatus = demoAvailabilityStatus[therapist.id] || therapist.availability;
      return {
        ...therapist,
        availability: liveStatus
      };
    }).filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.graduatedFrom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            t.specializations.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
                            t.certifications.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));

      if (!matchesSearch) return false;

      if (selectedSpecialty === 'All') return true;
      if (selectedSpecialty === 'Deep Kinetic & Sports') {
        return t.specializations.some(s => s.toLowerCase().includes('deep') || s.toLowerCase().includes('knot') || s.toLowerCase().includes('muscle') || s.toLowerCase().includes('posture'));
      }
      if (selectedSpecialty === 'Aroma & Stress Flow') {
        return t.specializations.some(s => s.toLowerCase().includes('lymphatic') || s.toLowerCase().includes('circulation') || s.toLowerCase().includes('stress') || s.toLowerCase().includes('fatigue') || s.toLowerCase().includes('aroma'));
      }
      if (selectedSpecialty === 'Thermal Hot Stone') {
        return t.specializations.some(s => s.toLowerCase().includes('volcanic') || s.toLowerCase().includes('stone') || s.toLowerCase().includes('exfoliate') || s.toLowerCase().includes('thermal'));
      }
      return true;
    });
  }, [searchTerm, selectedSpecialty, demoAvailabilityStatus]);

  return (
    <div id="spa-experts-roster-component" className="space-y-6 text-left">
      {/* Component Header Area */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <Award className="w-3.5 h-3.5 text-rose-500" />
              <span>{t('therapistLabel')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              {t('therapistTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl leading-relaxed">
              {t('therapistSub')}
            </p>
          </div>

          {/* Search bar inside header */}
          <div className="relative w-full sm:w-64 max-w-md">
            <input
              id="therapist-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search specialization/school..."
              className="w-full pl-9 pr-4 py-2 bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 text-xs rounded-xl focus:outline-hidden focus:border-rose-500 text-neutral-900 dark:text-neutral-100 font-sans"
            />
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Specialty Filters Row */}
        <div className="flex flex-wrap gap-2 mt-4 select-none">
          {allSpecialtyCategories.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3 py-1.5 text-[11px] font-mono font-bold rounded-lg transition-all cursor-pointer ${
                selectedSpecialty === spec
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/10'
                  : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-850'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Therapist Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredTherapists.map((therapist) => {
            const isPreferred = preferredTherapistId === therapist.id;
            
            // Dynamic theme based on status
            const statusConfig = {
              'Available Today': {
                bg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
                indicator: 'bg-emerald-500'
              },
              'In Session': {
                bg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
                indicator: 'bg-amber-500'
              },
              'Fully Booked': {
                bg: 'bg-stone-500/10 text-stone-500 border-stone-500/30',
                indicator: 'bg-stone-500'
              }
            }[therapist.availability];

            return (
              <motion.div
                key={therapist.id}
                layout
                id={`therapist-card-${therapist.id}`}
                className={`bg-white dark:bg-neutral-900 border rounded-3xl p-5 flex flex-col justify-between transition-all duration-350 overflow-hidden relative group hover:shadow-lg ${
                  isPreferred 
                    ? 'border-rose-500 ring-1 ring-rose-500/20' 
                    : 'border-neutral-250 dark:border-neutral-850 hover:border-neutral-400 dark:hover:border-neutral-700'
                }`}
              >
                {/* Active Preferred Marker Ribbon */}
                {isPreferred && (
                  <div className="absolute top-0 right-0 bg-rose-500 text-white font-mono font-bold text-[8.5px] uppercase tracking-widest px-3 py-1 rounded-bl-xl shadow-xs z-10">
                    My Selection
                  </div>
                )}

                <div className="space-y-4 text-left">
                  {/* Visual Header / Avatar Representation */}
                  <div className="flex items-center gap-3">
                    {/* Beautiful Avatar block with initial letters */}
                    <div className="relative">
                      <div className="w-13 h-13 rounded-2xl bg-linear-to-tr from-rose-500/10 to-indigo-600/10 dark:from-rose-500/15 dark:to-indigo-500/15 border border-rose-550/20 flex items-center justify-center text-rose-500 dark:text-rose-400 text-base font-black font-display tracking-tight group-hover:scale-105 transition-transform">
                        {therapist.englishInitials}
                      </div>
                      {/* Dynamic Availability status orb */}
                      <span className={`absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-neutral-900 flex items-center justify-center`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${statusConfig.indicator} animate-ping absolute opacity-70`} />
                        <span className={`h-1.5 w-1.5 rounded-full ${statusConfig.indicator}`} />
                      </span>
                    </div>

                    <div className="space-y-0.5 max-w-[calc(100%-60px)]">
                      <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block font-medium">
                        {therapist.origin}
                      </span>
                      <h3 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase font-display tracking-tight leading-tight group-hover:text-rose-550 transition-colors line-clamp-1">
                        {therapist.name}
                      </h3>
                      <p className="text-[10px] text-rose-500 dark:text-rose-400 font-mono font-bold uppercase leading-none">
                        {therapist.title}
                      </p>
                    </div>
                  </div>

                  {/* Rating & Fast Stats Row */}
                  <div className="flex items-center gap-3 bg-neutral-50 dark:bg-neutral-950 px-3 py-2 rounded-xl border border-neutral-150 dark:border-neutral-850/60 text-[10px] font-mono select-none">
                    <div className="flex items-center gap-1.1 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <strong className="text-neutral-850 dark:text-white font-extrabold">{therapist.rating}</strong>
                    </div>
                    <span className="text-neutral-300 dark:text-neutral-700">|</span>
                    <span className="text-neutral-500">({therapist.totalReviews} repeat client reviews)</span>
                    <span className="text-neutral-300 dark:text-neutral-700">|</span>
                    <span className="text-neutral-500">{therapist.yearsOfExperience} yrs exp</span>
                  </div>

                  {/* Short Bio Block */}
                  <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {therapist.bio}
                  </p>

                  {/* Specialties List */}
                  <div className="space-y-1.5 pt-1 border-t border-neutral-100 dark:border-neutral-850">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                      Therapy Focus Areas:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {therapist.specializations.map((spec, sIdx) => (
                        <span 
                          key={sIdx}
                          className="px-2 py-0.5 text-[9px] font-sans font-medium text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-950 rounded-md border border-neutral-200 dark:border-neutral-850/60"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Russian/Siberian Medical Academy Graduation */}
                  <div className="space-y-1">
                    <span className="text-[8.5px] font-mono uppercase text-neutral-400 block font-bold">Looming Credentials:</span>
                    <span className="text-[10px] leading-tight text-neutral-650 dark:text-neutral-300 font-sans block flex items-start gap-1">
                      <Award className="w-3.2 h-3.2 text-emerald-500 shrink-0 mt-0.5" />
                      {therapist.graduatedFrom}
                    </span>
                  </div>

                  {/* Languages Block */}
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400">
                    <Languages className="w-3.5 h-3.5 text-neutral-450" />
                    <span>Speaks: {therapist.languages.join(', ')}</span>
                  </div>

                  {/* Active Simulated Quote Bubble */}
                  <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-850/50 rounded-2xl relative text-[10.5px] italic text-neutral-500 dark:text-neutral-400 leading-normal">
                    {therapist.clientKudos}
                    <span className="font-mono text-[8px] font-bold text-rose-500 not-italic block uppercase mt-1">
                      — {therapist.kudosAuthor}
                    </span>
                  </div>

                  {/* Status Block Info */}
                  <div className={`p-2.5 rounded-xl border flex justify-between items-center text-[10px] ${statusConfig.bg}`}>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      <span className="font-mono font-bold uppercase">{therapist.availability}</span>
                    </div>
                    {therapist.nextSlotTime && (
                      <span className="font-mono">Next: <strong className="font-black">{therapist.nextSlotTime}</strong></span>
                    )}
                  </div>

                </div>

                {/* Card Control Buttons Section */}
                <div className="mt-5 pt-3 border-t border-dashed border-neutral-200 dark:border-neutral-800 space-y-2 flex flex-col">
                  {/* Select Preferred Button */}
                  <button
                    type="button"
                    onClick={() => selectPreference(therapist)}
                    className={`w-full py-2 text-xs font-bold font-mono uppercase rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                      isPreferred
                        ? 'bg-rose-550 hover:bg-rose-600 text-white shadow-md shadow-rose-500/10'
                        : 'bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 text-neutral-700 dark:text-neutral-300 hover:border-rose-500/50 hover:bg-rose-500/5 dark:hover:bg-rose-500/5'
                    }`}
                  >
                    {isPreferred ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Selected Therapist</span>
                      </>
                    ) : (
                      <span>Request Therapist</span>
                    )}
                  </button>

                  <div className="flex gap-2">
                    {/* View Certifications Detail Modal Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedTherapistForModal(therapist)}
                      className="w-1/2 py-1.5 text-[10px] font-bold font-mono uppercase bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-850 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 rounded-lg text-center cursor-pointer transition-all"
                    >
                      Certificates
                    </button>

                    {/* Simulate Status Change (For testing Sandbox) */}
                    <button
                      type="button"
                      onClick={() => toggleAvailability(therapist.id)}
                      className="w-1/2 py-1.5 text-[10px] font-mono text-neutral-400 hover:text-rose-500 dark:hover:text-rose-400 text-center cursor-pointer transition-all uppercase"
                    >
                      ⚡ Toggle State
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredTherapists.length === 0 && (
          <div className="col-span-full py-12 text-center text-neutral-400 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/55 dark:border-neutral-850 rounded-3xl">
            <User className="w-8 h-8 text-neutral-450 mx-auto opacity-50 mb-2 animate-bounce" />
            <p className="text-xs font-mono font-bold uppercase">No therapists found matching your query.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedSpecialty('All'); }} 
              className="mt-2.5 text-xs text-rose-500 hover:underline hover:font-bold"
            >
              Clear filters and search
            </button>
          </div>
        )}
      </div>

      {/* Trust Badge Banner Column */}
      <div className="p-4 bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/55 dark:border-neutral-850 rounded-2xl text-[10px] font-mono text-neutral-400 flex flex-wrap justify-between items-center gap-4">
        <span className="flex items-center gap-1.5 text-left">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          Every regional therapist undergoes a rigorous bi-annual medical physical therapy optimization verification and holds authentic certified credentials.
        </span>
        <button
          onClick={() => {
            const target = document.getElementById('interactive-dashboard-workspace');
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="text-rose-500 hover:underline font-bold uppercase shrink-0"
        >
          Proceed to Slot Dashboard →
        </button>
      </div>

      {/* Modal to display precise Russian certifications */}
      <AnimatePresence>
        {selectedTherapistForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTherapistForModal(null)}
              className="absolute inset-0 bg-neutral-950/85 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 rounded-3xl p-6 shadow-2xl relative max-w-md w-full z-10 text-left overflow-hidden"
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-850 pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-rose-500" />
                    <h3 className="text-base font-black font-display text-neutral-900 dark:text-white uppercase tracking-tight">
                      Siberian Therapist Credentials
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedTherapistForModal(null)}
                    className="text-[10px] font-mono hover:text-rose-500 text-neutral-400 font-bold"
                  >
                    [Close]
                  </button>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-rose-500 block uppercase font-bold">Practitioner:</span>
                  <strong className="text-sm font-black uppercase text-neutral-900 dark:text-white font-display block">
                    {selectedTherapistForModal.name}
                  </strong>
                  <span className="text-xs text-neutral-450 block font-mono">
                    {selectedTherapistForModal.title}
                  </span>
                </div>

                <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-150 dark:border-neutral-800 space-y-2.5">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                    Official Russian Academy Registries:
                  </span>
                  
                  <div className="space-y-2.5">
                    {selectedTherapistForModal.certifications.map((cert, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2.5">
                        <div className="p-0.5 rounded-md bg-emerald-500/10 text-emerald-500 shrink-0 mt-0.5 border border-emerald-500/20">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-xs text-neutral-800 dark:text-neutral-200 font-bold block font-sans">
                            {cert}
                          </span>
                          <span className="text-[9px] text-neutral-400 font-mono block">
                            Reg Code: RU-{selectedTherapistForModal.id.toUpperCase()}-00{cIdx + 4}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 bg-neutral-950 border border-neutral-850 rounded-2xl text-[10.5px]">
                  <span className="font-mono text-neutral-400 block mb-1 uppercase text-[8px] tracking-wider">Institution Alma Mater:</span>
                  <span className="font-sans text-white font-semibold">
                    🔑 {selectedTherapistForModal.graduatedFrom}
                  </span>
                  <p className="text-[9.5px] text-neutral-500 font-mono mt-1 leading-normal">
                    Verified through official diplomatic physical therapist exchange registries.
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTherapistForModal(null)}
                    className="w-full py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold font-mono uppercase rounded-lg text-center cursor-pointer transition-all"
                  >
                    Confirm Credentials &amp; Close
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

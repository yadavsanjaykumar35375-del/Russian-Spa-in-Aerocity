import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Plus, 
  Trash2, 
  Sparkles, 
  Activity, 
  TrendingUp, 
  Heart, 
  CheckCircle2, 
  Flower, 
  Star, 
  Award, 
  Timer,
  AlertCircle
} from 'lucide-react';
import { SPA_SERVICES } from '../data/spaData';

interface HistoricalSession {
  id: string;
  serviceId: string;
  serviceName: string;
  addonsName: string;
  duration: number;
  price: number;
  date: string;
  branch: 'Aerocity' | 'Mahipalpur';
  rating: number;
  reflectionNotes?: string;
}

const DEFAULT_HISTORY: HistoricalSession[] = [
  {
    id: 'hist-1',
    serviceId: 'premium-package-royal',
    serviceName: 'Russian Elite Premium Aerocity Package',
    addonsName: 'Volcanic Hot Stones addition',
    duration: 135,
    price: 4998,
    date: '2026-05-18',
    branch: 'Aerocity',
    rating: 5,
    reflectionNotes: 'Immense relief and complete purification. Perfect recovery session after my long flight back from Singapore.'
  },
  {
    id: 'hist-2',
    serviceId: 'aroma-therapy',
    serviceName: 'Uplifting Aroma Therapy',
    addonsName: 'None',
    duration: 75,
    price: 2499,
    date: '2026-06-01',
    branch: 'Mahipalpur',
    rating: 5,
    reflectionNotes: 'Sandalwood scent was beautiful. Fell asleep during the mid-treatment head massage alignment.'
  }
];

export default function BookingHistory() {
  const [sessions, setSessions] = useState<HistoricalSession[]>([]);
  const [showLogForm, setShowLogForm] = useState(false);
  
  // Log form state
  const [selectedServiceId, setSelectedServiceId] = useState(SPA_SERVICES[0].id);
  const [selectedAddon, setSelectedAddon] = useState('None');
  const [selectedBranch, setSelectedBranch] = useState<'Aerocity' | 'Mahipalpur'>('Aerocity');
  const [sessionDate, setSessionDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [sessionRating, setSessionRating] = useState(5);
  const [reflectionNotes, setReflectionNotes] = useState('');
  const [showFormError, setShowFormError] = useState('');

  // Initial Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('spa_booking_journey_history');
    if (saved) {
      try {
        setSessions(JSON.parse(saved));
      } catch (e) {
        setSessions(DEFAULT_HISTORY);
      }
    } else {
      setSessions(DEFAULT_HISTORY);
      localStorage.setItem('spa_booking_journey_history', JSON.stringify(DEFAULT_HISTORY));
    }
  }, []);

  // Save changes
  const saveToStorage = (updatedList: HistoricalSession[]) => {
    setSessions(updatedList);
    localStorage.setItem('spa_booking_journey_history', JSON.stringify(updatedList));
  };

  // Metrics for Wellness Journey progress
  const journeyMetrics = useMemo(() => {
    const totalSessions = sessions.length;
    const totalMinutes = sessions.reduce((acc, cr) => acc + cr.duration, 0);
    const totalInvestment = sessions.reduce((acc, cr) => acc + cr.price, 0);
    const averageRating = totalSessions > 0 
      ? parseFloat((sessions.reduce((acc, cr) => acc + cr.rating, 0) / totalSessions).toFixed(1))
      : 5;

    // Define Level Badging based on sessions
    // Level 1: Seeker (0-1 sessions)
    // Level 2: Rejuvenated (2-3 sessions)
    // Level 3: Zen Master (4+ sessions)
    let wellnessTier = 'Quiet Seeker';
    let wellnessPercent = 20;
    let rankColor = 'text-sky-500';
    let nextTierDesc = 'Log 2 more sessions to reach Rejuvenated Soul tier';

    if (totalSessions >= 2 && totalSessions < 4) {
      wellnessTier = 'Rejuvenated Soul';
      wellnessPercent = 60;
      rankColor = 'text-rose-500';
      nextTierDesc = 'Log 2 more sessions to reach Royal Zen Warrior tier';
    } else if (totalSessions >= 4) {
      wellnessTier = 'Royal Zen Warrior';
      wellnessPercent = 100;
      rankColor = 'text-amber-500';
      nextTierDesc = 'Maximum level achieved! You are fully aligned.';
    }

    return {
      totalSessions,
      totalMinutes,
      totalInvestment,
      averageRating,
      wellnessTier,
      wellnessPercent,
      rankColor,
      nextTierDesc
    };
  }, [sessions]);

  // Handle logging a new simulated session
  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFormError('');

    const targetService = SPA_SERVICES.find(s => s.id === selectedServiceId);
    if (!targetService) {
      setShowFormError('Invalid service selected.');
      return;
    }

    let extraPrice = 0;
    let extraDuration = 0;
    if (selectedAddon === 'Hot Stone') {
      extraPrice = 499;
      extraDuration = 15;
    } else if (selectedAddon === 'Facial Gold') {
      extraPrice = 799;
      extraDuration = 20;
    } else if (selectedAddon === 'Foot Reflex') {
      extraPrice = 399;
      extraDuration = 15;
    }

    const calculatedPrice = targetService.basePrice + extraPrice;
    const calculatedDuration = targetService.duration + extraDuration;

    const newLogItem: HistoricalSession = {
      id: `hist-${Date.now()}`,
      serviceId: targetService.id,
      serviceName: targetService.name,
      addonsName: selectedAddon === 'None' ? 'None' : selectedAddon,
      duration: calculatedDuration,
      price: calculatedPrice,
      date: sessionDate,
      branch: selectedBranch,
      rating: sessionRating,
      reflectionNotes: reflectionNotes.trim() || 'A relaxing full structural realignment session.'
    };

    const nextList = [newLogItem, ...sessions];
    saveToStorage(nextList);

    // Reset Form
    setSelectedAddon('None');
    setReflectionNotes('');
    setSessionRating(5);
    setShowLogForm(false);
  };

  const handleDeleteSession = (id: string) => {
    const nextList = sessions.filter(s => s.id !== id);
    saveToStorage(nextList);
  };

  const handleClearAllHistory = () => {
    if (window.confirm('Are you sure you want to clear your local wellness journey log? This action is local and irreversible.')) {
      saveToStorage([]);
    }
  };

  return (
    <div id="spa-booking-history-journey-root" className="space-y-6 text-left">
      
      {/* Component Header with Journey Badge */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>Somatic Tracking Analytics</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              MY WELLNESS JOURNEY LOG
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Track your physical recovery trajectory. Maintain a continuous log of your previous premium Russian therapeutic encounters to monitor posture healing, accumulated relaxation hours, and check-in consistency.
            </p>
          </div>

          <button
            onClick={() => setShowLogForm(!showLogForm)}
            type="button"
            className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-rose-500/10"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showLogForm ? 'Close Simulator' : 'Log Past Session'}</span>
          </button>
        </div>
      </div>

      {/* Wellness Dashboard Metrics Bento Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        
        {/* Progress level slider gauge */}
        <div className="md:col-span-5 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850 p-5 rounded-3xl flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-black uppercase tracking-wider text-neutral-400">
                Current Alignment Level
              </span>
              <Award className={`w-5 h-5 ${journeyMetrics.rankColor}`} />
            </div>

            <div className="space-y-1 text-left">
              <h3 className={`text-xl font-black uppercase font-display leading-tight ${journeyMetrics.rankColor}`}>
                {journeyMetrics.wellnessTier}
              </h3>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 leading-normal font-sans">
                {journeyMetrics.nextTierDesc}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/60 space-y-2">
            <div className="h-2 bg-neutral-100 dark:bg-neutral-950 rounded-full overflow-hidden relative">
              <div 
                className="absolute top-0 bottom-0 left-0 bg-rose-500 rounded-full transition-all duration-700" 
                style={{ width: `${journeyMetrics.wellnessPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[9px] font-mono text-neutral-450 dark:text-neutral-500">
              <span>Level Progress</span>
              <span>{journeyMetrics.wellnessPercent}%</span>
            </div>
          </div>
        </div>

        {/* Total Time & Core Stats Box */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Total hours */}
          <div className="bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-850 p-5 rounded-2xl flex flex-col justify-between text-left">
            <span className="text-[10px] font-mono text-neutral-400 uppercase font-black tracking-widest block">Accumulated Rest</span>
            <div className="my-2.5">
              <span className="text-3xl font-black font-display text-neutral-900 dark:text-white tabular-nums">
                {journeyMetrics.totalMinutes}
              </span>
              <span className="text-xs font-mono text-neutral-400 ml-1">Mins</span>
            </div>
            <span className="text-[10px] text-neutral-500 font-sans">Sustained myofascial alignment duration</span>
          </div>

          {/* Core session counts */}
          <div className="bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-850 p-5 rounded-2xl flex flex-col justify-between text-left">
            <span className="text-[10px] font-mono text-neutral-400 uppercase font-black tracking-widest block">Sessions Attended</span>
            <div className="my-2.5">
              <span className="text-3xl font-black font-display text-neutral-900 dark:text-white tabular-nums">
                {journeyMetrics.totalSessions}
              </span>
              <span className="text-xs font-mono text-neutral-500 ml-1">Tours</span>
            </div>
            <span className="text-[10px] text-neutral-500 font-sans">Therapies catalogued on local client profile</span>
          </div>

          {/* Average satisfaction review */}
          <div className="bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200/50 dark:border-neutral-850 p-5 rounded-2xl flex flex-col justify-between text-left">
            <span className="text-[10px] font-mono text-neutral-400 uppercase font-black tracking-widest block">Average feedback</span>
            <div className="my-2.5">
              <span className="text-3xl font-black font-display text-neutral-900 dark:text-white tabular-nums">
                {journeyMetrics.averageRating}
              </span>
              <span className="text-xs text-amber-500 ml-1">★</span>
            </div>
            <span className="text-[10px] text-neutral-500 font-sans">Average index of wellness rating</span>
          </div>

        </div>

      </div>

      {/* Simulator Log Session Input collapsible form */}
      <AnimatePresence>
        {showLogForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-rose-500/[0.02] dark:bg-rose-500/[0.01] border border-rose-500/15 rounded-3xl p-5 sm:p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-[10px] font-mono font-black text-rose-500 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulate a Completed Massage Event</span>
              </div>

              <form onSubmit={handleAddSession} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                
                {/* Service choice */}
                <div className="space-y-1 text-left">
                  <label htmlFor="log-service-select" className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase block">Treatment Type:</label>
                  <select
                    id="log-service-select"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-mono"
                  >
                    {SPA_SERVICES.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                {/* Add-ons choice */}
                <div className="space-y-1 text-left">
                  <label htmlFor="log-addon-select" className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase block">Add-On Included:</label>
                  <select
                    id="log-addon-select"
                    value={selectedAddon}
                    onChange={(e) => setSelectedAddon(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-mono"
                  >
                    <option value="None">None (Standard Spa)</option>
                    <option value="Hot Stone">Volcanic Hot Stones (+₹499)</option>
                    <option value="Facial Gold">24K Gold Scrub (+₹799)</option>
                    <option value="Foot Reflex">Foot Acupressure (+₹399)</option>
                  </select>
                </div>

                {/* Location choice */}
                <div className="space-y-1 text-left">
                  <label htmlFor="log-branch-select" className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase block">Spa Branch Zone:</label>
                  <select
                    id="log-branch-select"
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value as any)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-mono"
                  >
                    <option value="Aerocity">Aerocity Luxury Branch</option>
                    <option value="Mahipalpur">Mahipalpur Airport Block</option>
                  </select>
                </div>

                {/* Date completed */}
                <div className="space-y-1 text-left">
                  <label htmlFor="log-date-input" className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase block">Date Completed:</label>
                  <input
                    id="log-date-input"
                    type="date"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-mono"
                  />
                </div>

                {/* Rating selection (1 - 5) */}
                <div className="space-y-1 text-left">
                  <label htmlFor="log-rating-select" className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase block">Physiological Score Rating:</label>
                  <select
                    id="log-rating-select"
                    value={sessionRating}
                    onChange={(e) => setSessionRating(parseInt(e.target.value))}
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-mono"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (Outstanding Alignment)</option>
                    <option value={4}>⭐⭐⭐⭐ (Great Relief)</option>
                    <option value={3}>⭐⭐⭐ (Fair/Relaxed)</option>
                  </select>
                </div>

                {/* Client Reflection notes entry field */}
                <div className="space-y-1 text-left">
                  <label htmlFor="log-notes-input" className="text-[9.5px] font-mono font-bold text-neutral-400 uppercase block">Somatic Reflections &amp; Feeling Notes:</label>
                  <input
                    id="log-notes-input"
                    type="text"
                    value={reflectionNotes}
                    onChange={(e) => setReflectionNotes(e.target.value)}
                    placeholder="e.g. Cleared my sinus congestion and posture stiffness..."
                    className="w-full text-xs px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-sans"
                  />
                </div>

                <div className="sm:col-span-3 flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-mono font-bold rounded-xl cursor-pointer hover:bg-neutral-850"
                  >
                    Save to Wellness History
                  </button>
                </div>

              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Historical List Log Timeline block */}
      <div className="space-y-4">
        {sessions.length === 0 ? (
          <div className="p-8 border border-dashed border-neutral-200 dark:border-neutral-800 text-center rounded-2xl">
            <AlertCircle className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
            <h4 className="text-xs font-black text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
              No Rejuvenation Logs Recorded
            </h4>
            <p className="text-[11px] text-neutral-400 max-w-sm mx-auto mt-1">
              Your wellness journey path is currently empty. Click "Log Past Session" to simulate and keep track of your physical alignment logs!
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-black uppercase text-neutral-400 tracking-wider">
                Rejuvenation History Timeline
              </span>

              <button
                type="button"
                onClick={handleClearAllHistory}
                className="text-[9px] font-mono font-bold text-neutral-450 hover:text-rose-500 hover:underline cursor-pointer"
              >
                Clear All Logs
              </button>
            </div>

            <div className="space-y-3">
              {sessions.map((sess) => (
                <div
                  key={sess.id}
                  id={`history-row-${sess.id}`}
                  className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-850/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300 hover:border-neutral-300 dark:hover:border-neutral-750"
                >
                  <div className="space-y-2 flex-1 text-left min-w-0">
                    
                    {/* Top sub line: Rating and Date / branch badges */}
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono select-none">
                      <span className="px-2 py-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-800 text-neutral-600 dark:text-neutral-450 flex items-center gap-1 font-bold">
                        <Calendar className="w-3 h-3" />
                        {sess.date}
                      </span>

                      <span className="px-2 py-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-800 text-neutral-600 dark:text-neutral-450 flex items-center gap-1 font-bold">
                        <MapPin className="w-3 h-3 text-rose-500" />
                        {sess.branch} Branch
                      </span>

                      <span className="text-amber-500 font-extrabold">
                        {Array.from({ length: sess.rating }).map((_, idx) => (
                          <span key={idx}>★</span>
                        ))}
                      </span>
                    </div>

                    {/* Main Treatment title & parameters */}
                    <div className="space-y-0.5">
                      <h4 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase tracking-tight font-display">
                        {sess.serviceName}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-neutral-400 font-mono">
                        <span>Add-On: <strong className="text-neutral-600 dark:text-neutral-300 font-bold">{sess.addonsName}</strong></span>
                        <span className="text-neutral-250 dark:text-neutral-800">•</span>
                        <span className="flex items-center gap-0.5">
                          <Timer className="w-3.5 h-3.5 text-neutral-400" />
                          Duration: <strong className="text-neutral-600 dark:text-neutral-300 font-bold">{sess.duration} Mins</strong>
                        </span>
                        <span className="text-neutral-250 dark:text-neutral-800">•</span>
                        <span>Amount Paid: <strong className="text-rose-500 font-extrabold">₹{sess.price}</strong></span>
                      </div>
                    </div>

                    {/* Inner note card reflection */}
                    <div className="p-3 bg-neutral-50 dark:bg-neutral-955 rounded-xl border border-neutral-200/40 dark:border-neutral-850/60 font-sans text-xs italic text-neutral-500 dark:text-neutral-450 leading-relaxed">
                      " {sess.reflectionNotes} "
                    </div>

                  </div>

                  {/* Operational controls */}
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDeleteSession(sess.id)}
                      className="p-2 border border-neutral-200 dark:border-neutral-800 rounded-xl text-neutral-400 hover:text-rose-500 hover:border-rose-500/30 bg-neutral-50 dark:bg-neutral-950 transition-all cursor-pointer"
                      title="Delete log item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Sparkles, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  Sliders, 
  HelpCircle, 
  RefreshCw, 
  Coffee, 
  Sun, 
  Moon, 
  ShieldCheck, 
  MapPinCheck,
  ChevronRight,
  Flame,
  Plane
} from 'lucide-react';

interface BranchHours {
  id: string;
  name: string;
  shortName: string;
  address: string;
  openTime: string; // "HH:MM" in 24h
  closeTime: string; // "HH:MM" in 24h
  days: { [key: number]: { open: string, close: string, label: string } }; // Sunday (0) to Saturday (6)
  specialNotice?: string;
  happyHourStart?: string; // "HH:MM"
  happyHourEnd?: string; // "HH:MM"
}

// Full weekly configured schedules for both regional branches
const BRANCHES_SCHEDULES: BranchHours[] = [
  {
    id: 'aerocity-branch',
    name: 'Siberian Flagship Hub — Aerocity',
    shortName: 'Aerocity Hub',
    address: 'Asset Area 4, Near Hospitality District, Aerocity, Delhi NCR',
    openTime: '09:00',
    closeTime: '23:30',
    days: {
      0: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }, // Sun
      1: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }, // Mon
      2: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }, // Tue
      3: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }, // Wed
      4: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }, // Thu
      5: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }, // Fri
      6: { open: '09:00', close: '23:30', label: '09:00 AM - 11:30 PM' }  // Sat
    },
    specialNotice: 'Located 3 mins away from Delhi Airport Terminal 3. Shower & premium steam rooms open till midnight.',
    happyHourStart: '11:00',
    happyHourEnd: '16:00'
  },
  {
    id: 'mahipalpur-branch',
    name: 'Russian Wellness Sanctum — Mahipalpur',
    shortName: 'Mahipalpur Annex',
    address: 'Main NH-8 Corridor, Opposite Hotel Block, Mahipalpur, New Delhi',
    openTime: '10:00',
    closeTime: '23:00',
    days: {
      0: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }, // Sun
      1: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }, // Mon
      2: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }, // Tue
      3: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }, // Wed
      4: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }, // Thu
      5: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }, // Fri
      6: { open: '10:00', close: '23:00', label: '10:00 AM - 11:00 PM' }  // Sat
    },
    specialNotice: 'Convenient NH-8 national highway roadside access. Specialized sports-therapy roster bookings prioritized.',
    happyHourStart: '12:00',
    happyHourEnd: '17:00'
  }
];

export default function SpaOpeningHours() {
  // Read initial system state or clock ticking
  const [currentDateState, setCurrentDateState] = useState<Date>(new Date());
  const [isLiveClockActive, setIsLiveClockActive] = useState(true);
  
  // Simulation modifiers: Allow users to change hour, minute and day to verify the status logic easily (Time Travel Sandbox)
  const [simulatedDayIndex, setSimulatedDayIndex] = useState<number>(new Date().getDay());
  const [simulatedHour, setSimulatedHour] = useState<number>(new Date().getHours());
  const [simulatedMinute, setSimulatedMinute] = useState<number>(new Date().getMinutes());

  // Weekly days array helper
  const WEEK_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Handle live ticking clock
  useEffect(() => {
    if (!isLiveClockActive) return;

    const timer = setInterval(() => {
      const now = new Date();
      setCurrentDateState(now);
      setSimulatedDayIndex(now.getDay());
      setSimulatedHour(now.getHours());
      setSimulatedMinute(now.getMinutes());
    }, 30000); // update every 30s to keep it accurate without heavy re-renders

    return () => clearInterval(timer);
  }, [isLiveClockActive]);

  // Handle immediate manual system sync
  const syncWithRealSystemTime = () => {
    const realNow = new Date();
    setCurrentDateState(realNow);
    setSimulatedDayIndex(realNow.getDay());
    setSimulatedHour(realNow.getHours());
    setSimulatedMinute(realNow.getMinutes());
    setIsLiveClockActive(true);
  };

  const handleSimulatedTimeChange = (type: 'day' | 'hour' | 'minute', val: number) => {
    setIsLiveClockActive(false); // Pause live update when user edits manually
    if (type === 'day') {
      setSimulatedDayIndex(val);
    } else if (type === 'hour') {
      setSimulatedHour(val);
    } else if (type === 'minute') {
      setSimulatedMinute(val);
    }
  };

  // Convert hours & minutes to minutes since midnight for robust comparison
  const getMinutesOfDay = (hour: number, min: number) => {
    return hour * 60 + min;
  };

  // Compute status for all branches
  const branchesCurrentStatus = useMemo(() => {
    return BRANCHES_SCHEDULES.map((branch) => {
      const daySchedule = branch.days[simulatedDayIndex];
      const todayOpenStr = daySchedule.open;
      const todayCloseStr = daySchedule.close;

      const [openH, openM] = todayOpenStr.split(':').map(Number);
      const [closeH, closeM] = todayCloseStr.split(':').map(Number);

      const targetMinutes = getMinutesOfDay(simulatedHour, simulatedMinute);
      const openMinutes = getMinutesOfDay(openH, openM);
      const closeMinutes = getMinutesOfDay(closeH, closeM);

      const isOpen = targetMinutes >= openMinutes && targetMinutes < closeMinutes;

      // Calculate minutes remaining till closure, or minutes remaining till next opening
      let countdownText = '';
      if (isOpen) {
        const remainingMinutes = closeMinutes - targetMinutes;
        const hr = Math.floor(remainingMinutes / 60);
        const mn = remainingMinutes % 60;
        countdownText = hr > 0 ? `Closes in ${hr}h ${mn}m` : `Closes in ${mn} mins`;
      } else {
        if (targetMinutes < openMinutes) {
          const waitMinutes = openMinutes - targetMinutes;
          const hr = Math.floor(waitMinutes / 60);
          const mn = waitMinutes % 60;
          countdownText = hr > 0 ? `Opens in ${hr}h ${mn}m` : `Opens in ${mn} mins`;
        } else {
          // It's after closing, open tomorrow
          const tomorrowDayIndex = (simulatedDayIndex + 1) % 7;
          const tomorrowSchedule = branch.days[tomorrowDayIndex];
          const [tOpenH, tOpenM] = tomorrowSchedule.open.split(':').map(Number);
          const minutesToMidnight = getMinutesOfDay(24, 0) - targetMinutes;
          const totalWait = minutesToMidnight + getMinutesOfDay(tOpenH, tOpenM);
          const hr = Math.floor(totalWait / 60);
          const mn = totalWait % 60;
          countdownText = `Closed • Opens in ${hr}h ${mn}m tomorrow`;
        }
      }

      // Check Happy Hour status
      let isHappyHourActive = false;
      if (branch.happyHourStart && branch.happyHourEnd && isOpen) {
        const [hpStartH, hpStartM] = branch.happyHourStart.split(':').map(Number);
        const [hpEndH, hpEndM] = branch.happyHourEnd.split(':').map(Number);
        const happyHourStartMinutes = getMinutesOfDay(hpStartH, hpStartM);
        const happyHourEndMinutes = getMinutesOfDay(hpEndH, hpEndM);
        isHappyHourActive = targetMinutes >= happyHourStartMinutes && targetMinutes < happyHourEndMinutes;
      }

      return {
        ...branch,
        isOpen,
        countdownText,
        isHappyHourActive,
        todayHoursLabel: daySchedule.label
      };
    });
  }, [simulatedDayIndex, simulatedHour, simulatedMinute]);

  // Formatted string to show active simulation date/time in human-readable terms
  const formattedSimulatedDate = useMemo(() => {
    const pad = (num: number) => String(num).padStart(2, '0');
    const ampm = simulatedHour >= 12 ? 'PM' : 'AM';
    const displayHr = simulatedHour % 12 === 0 ? 12 : simulatedHour % 12;
    return `${WEEK_DAYS[simulatedDayIndex]} • ${pad(displayHr)}:${pad(simulatedMinute)} ${ampm}`;
  }, [simulatedDayIndex, simulatedHour, simulatedMinute]);

  return (
    <div id="spa-opening-hours-component" className="space-y-6 text-left">
      
      {/* Component Header */}
      <div className="border-b border-neutral-200/50 dark:border-neutral-800/60 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1.5">
              <Clock className="w-3.5 h-3.5 animate-spin-pulse" />
              <span>Siberian Wellness Real-time Timings</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              BRANCH OPERATIONAL SESSIONS
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl leading-relaxed">
              Step into restorative silence. Direct terminal transport links enable immediate access to our fully heated Russian pine steam chambers and certified somatic massage tables in Aerocity and Mahipalpur.
            </p>
          </div>

          {/* Action indicator stating if checking live system or simulated */}
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
              isLiveClockActive 
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
            }`}>
              <span className={`h-1.5 w-1.5 rounded-full ${isLiveClockActive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              {isLiveClockActive ? 'Live System Clock' : 'Simulating Sandbox'}
            </span>

            {!isLiveClockActive && (
              <button
                type="button"
                onClick={syncWithRealSystemTime}
                className="p-1 px-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 hover:bg-neutral-200 text-[10px] font-mono font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1 text-neutral-600 dark:text-neutral-300"
                title="Sync with current system time"
              >
                <RefreshCw className="w-3 h-3" />
                Sync Clock
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid: Left side Branch Statuses, Right side Time Sandbox Slider */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Branch Status Lists (Bento Grid) */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {branchesCurrentStatus.map((branch) => {
              const currentDayIndex = simulatedDayIndex;

              return (
                <motion.div
                  key={branch.id}
                  layout
                  id={`branch-hours-${branch.id}`}
                  className={`bg-white dark:bg-neutral-900 border rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                    branch.isOpen
                      ? 'border-emerald-500/50 shadow-md shadow-emerald-500/5'
                      : 'border-neutral-200 dark:border-neutral-850 hover:border-neutral-300'
                  }`}
                >
                  {/* Subtle background icons/glow depending on if open */}
                  <div className={`absolute top-0 right-0 h-24 w-24 bg-linear-to-b opacity-5 pointer-events-none ${
                    branch.isOpen ? 'from-emerald-500 to-transparent' : 'from-stone-500 to-transparent'
                  }`} />

                  <div className="space-y-4 text-left z-10">
                    {/* Branch Title Block */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                        <h3 className="text-xs sm:text-sm font-black text-neutral-900 dark:text-white uppercase font-display tracking-tight leading-tight group-hover:text-rose-500 transition-colors">
                          {branch.name}
                        </h3>
                      </div>
                      <p className="text-[10.5px] text-neutral-450 dark:text-neutral-400 line-clamp-1">
                        {branch.address}
                      </p>
                    </div>

                    {/* Operational Status Box */}
                    <div className="flex items-center gap-3 bg-neutral-50 dark:bg-neutral-950 px-3 py-2.5 rounded-2xl border border-neutral-150 dark:border-neutral-850/60 select-none">
                      {branch.isOpen ? (
                        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-bold uppercase tracking-wider">
                          <CheckCircle className="w-4 h-4" />
                          <span>OPEN NOW</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 font-mono text-[11px] font-bold uppercase tracking-wider">
                          <XCircle className="w-4 h-4" />
                          <span>CLOSED</span>
                        </div>
                      )}
                      
                      <span className="text-neutral-300 dark:text-neutral-700 font-mono">•</span>
                      <span className="text-neutral-600 dark:text-neutral-300 font-mono text-xs font-black">
                        {branch.todayHoursLabel}
                      </span>
                    </div>

                    {/* Timings countdown & special warning alert */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 block font-semibold">
                        Syllabus Status:
                      </span>
                      <p className={`text-xs font-bold font-mono ${branch.isOpen ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                        ⏳ {branch.countdownText}
                      </p>
                    </div>

                    {/* Happy Hour Banner if relevant */}
                    {branch.happyHourStart && branch.happyHourEnd && (
                      <div className={`p-3 rounded-2xl border ${
                        branch.isHappyHourActive 
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-400' 
                          : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200/50 dark:border-neutral-850 text-neutral-400'
                      } text-[10.5px] leading-relaxed transition-all duration-300`}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-mono font-black uppercase tracking-wider flex items-center gap-1">
                            <Flame className={`w-3.5 h-3.5 ${branch.isHappyHourActive ? 'text-amber-500 animate-bounce' : 'text-neutral-400'}`} />
                            Happy Hour Rituals
                          </span>
                          <span className="px-1.5 py-0.2 bg-amber-500 text-neutral-905 text-[8.5px] rounded-sm font-bold uppercase">
                            ₹2,000 Off
                          </span>
                        </div>
                        <p className={branch.isHappyHourActive ? 'text-neutral-700 dark:text-neutral-350' : 'text-neutral-450 dark:text-neutral-500'}>
                          Daily between <strong className="font-mono text-xs">12:00 PM - 05:00 PM</strong>. Enjoy complimentary eucalyptus steam infusions or deep tissue upgrades on alignment sessions booked in this window.
                        </p>
                      </div>
                    )}

                    {/* Weekday Schedule List accordion style */}
                    <div className="space-y-1.5 pt-1 border-t border-neutral-150 dark:border-neutral-850">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                        Full Weekly Roster Hours:
                      </span>
                      <div className="space-y-1">
                        {[1, 2, 3, 4, 5, 6, 0].map((dayIdx) => {
                          const isToday = currentDayIndex === dayIdx;
                          const daySched = branch.days[dayIdx];
                          return (
                            <div 
                              key={dayIdx} 
                              className={`flex justify-between items-center px-2.5 py-1.1 rounded-lg text-[10.5px] font-mono transition-colors ${
                                isToday 
                                  ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold border border-rose-500/15'
                                  : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-950/40'
                              }`}
                            >
                              <span>{WEEK_DAYS[dayIdx]} {isToday && '(Today)'}</span>
                              <span className={isToday ? 'text-rose-500' : 'text-neutral-700 dark:text-neutral-300'}>
                                {daySched.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Special Branch Notice text block */}
                    <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-850/55 rounded-2xl text-[11px] text-neutral-550 dark:text-neutral-400 leading-relaxed font-sans">
                      💡 {branch.specialNotice}
                    </div>

                  </div>

                  {/* Actions to book instantly or navigate coordinates */}
                  <div className="mt-5 pt-3 border-t border-dashed border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                      Branch ID: {branch.id.toUpperCase()}
                    </span>

                    <button
                      onClick={() => {
                        const target = document.getElementById('interactive-dashboard-workspace');
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-rose-500 dark:text-rose-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5"
                    >
                      <span>Book Seat</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right Side: Interactive Sandbox (Time-Travel Sandbox Panel) */}
        <div className="lg:col-span-4 bg-linear-to-b from-neutral-900 to-neutral-950 text-white rounded-3xl p-6 border border-neutral-850 flex flex-col justify-between items-stretch min-h-[380px] relative overflow-hidden">
          
          <div className="space-y-6">
            
            {/* Header Title inside Sandbox */}
            <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center shrink-0">
                <Sliders className="w-4 h-4 animate-pulse" />
              </div>
              <div className="space-y-0.5 text-left">
                <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 block font-bold">Simulator Controls</span>
                <h3 className="text-xs font-black uppercase text-white font-display tracking-wide">
                  TIME TRAVEL SANDBOX
                </h3>
              </div>
            </div>

            {/* Simulated Live status preview banner */}
            <div className="text-left space-y-2">
              <span className="text-[8.5px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                Evaluating Status For:
              </span>
              <div className="p-3.5 bg-neutral-950/80 rounded-2xl border border-neutral-800/80 text-left relative">
                <span className="text-xs text-rose-400 font-black font-mono block uppercase">
                  Simulated Target Hour:
                </span>
                <strong className="text-sm font-black text-white block tracking-wide font-display mt-0.5 shrink-0 uppercase">
                  🕒 {formattedSimulatedDate}
                </strong>
                {simulatedHour >= 22 && (
                  <div className="text-[9.5px] text-amber-500 font-mono font-bold mt-1.2 flex items-center gap-0.5 animate-pulse">
                    <Moon className="w-3 h-3 text-amber-500" />
                    Night alignment session rules apply.
                  </div>
                )}
                {simulatedHour < 10 && (
                  <div className="text-[9.5px] text-orange-400 font-mono font-bold mt-1.2 flex items-center gap-0.5">
                    <Sun className="w-3 h-3 text-orange-400" />
                    Early morning Russian steam warm preparations.
                  </div>
                )}
              </div>
            </div>

            {/* Set Simulated Day factor */}
            <div className="space-y-2 text-left">
              <label htmlFor="sim-day-slider" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block justify-between flex">
                <span>Select Target Day:</span>
                <strong className="text-white uppercase">{WEEK_DAYS[simulatedDayIndex]}</strong>
              </label>
              <input
                id="sim-day-slider"
                type="range"
                min={0}
                max={6}
                value={simulatedDayIndex}
                onChange={(e) => handleSimulatedTimeChange('day', Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-hidden"
              />
              <div className="flex justify-between text-[8px] text-neutral-500 font-mono select-none pt-0.5">
                <span>Sun (0)</span>
                <span>Wed (3)</span>
                <span>Sat (6)</span>
              </div>
            </div>

            {/* Set Simulated Hour factor */}
            <div className="space-y-2 text-left">
              <label htmlFor="sim-hour-slider" className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 block justify-between flex">
                <span>Adjust Target Hour:</span>
                <strong className="text-white">
                  {simulatedHour % 12 === 0 ? 12 : simulatedHour % 12}:00 {simulatedHour >= 12 ? 'PM' : 'AM'} ({simulatedHour}:00)
                </strong>
              </label>
              <input
                id="sim-hour-slider"
                type="range"
                min={0}
                max={23}
                value={simulatedHour}
                onChange={(e) => handleSimulatedTimeChange('hour', Number(e.target.value))}
                className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-hidden"
              />
              <div className="flex justify-between text-[8px] text-neutral-500 font-mono select-none pt-0.5">
                <span>Midnight (00)</span>
                <span>Noon (12)</span>
                <span>11 PM (23)</span>
              </div>
            </div>

            {/* Quick Sandbox Preset Buttons */}
            <div className="space-y-2.5 text-left">
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-550 block">
                Quick Scenario Presets:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsLiveClockActive(false);
                    setSimulatedDayIndex(0); // Sunday
                    setSimulatedHour(14);    // 2 PM
                    setSimulatedMinute(0);
                  }}
                  className="p-2 bg-neutral-900 border border-neutral-800 text-[10.5px] font-mono font-bold hover:border-rose-500/50 rounded-xl transition-all cursor-pointer text-neutral-300 hover:text-white"
                >
                  ☀️ Sun 2:00 PM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsLiveClockActive(false);
                    setSimulatedDayIndex(1); // Monday
                    setSimulatedHour(9);     // 9 AM
                    setSimulatedMinute(15);
                  }}
                  className="p-2 bg-neutral-900 border border-neutral-800 text-[10.5px] font-mono font-bold hover:border-rose-500/50 rounded-xl transition-all cursor-pointer text-neutral-300 hover:text-white"
                >
                  🌅 Mon 9:15 AM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsLiveClockActive(false);
                    setSimulatedDayIndex(5); // Friday
                    setSimulatedHour(23);    // 11 PM
                    setSimulatedMinute(15);
                  }}
                  className="p-2 bg-neutral-900 border border-neutral-800 text-[10.5px] font-mono font-bold hover:border-rose-500/50 rounded-xl transition-all cursor-pointer text-neutral-300 hover:text-white"
                >
                  🚀 Fri 11:15 PM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsLiveClockActive(false);
                    setSimulatedDayIndex(2); // Tuesday
                    setSimulatedHour(2);     // 2 AM
                    setSimulatedMinute(0);
                  }}
                  className="p-2 bg-neutral-900 border border-neutral-800 text-[10.5px] font-mono font-bold hover:border-rose-500/50 rounded-xl transition-all cursor-pointer text-neutral-300 hover:text-white"
                >
                  💤 Tue 2:00 AM
                </button>
              </div>
            </div>

          </div>

          {/* Transit and security warning banner at footer */}
          <div className="mt-6 pt-4 border-t border-neutral-800 text-left space-y-2">
            <div className="flex items-start gap-2 text-[10px] text-neutral-400 font-sans leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>
                Both flagship centers features continuous security patrols and are accessible round the clock via the high-speed Delhi Airport Metro Express routes.
              </span>
            </div>
            
            <button
              onClick={syncWithRealSystemTime}
              className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-[10.5px] font-mono font-bold rounded-xl transition-all uppercase cursor-pointer"
            >
              Reset to Sync Real-Time Clock
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

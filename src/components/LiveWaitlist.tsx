import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Clock, 
  MessageCircle, 
  Phone, 
  Sparkles, 
  UserPlus, 
  Loader2, 
  CheckCircle2, 
  UserCheck, 
  AlertCircle,
  TrendingDown,
  Info
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TherapistQueue {
  id: string;
  shortName: string;
  name: string;
  title: string;
  baseWaitMinutes: number;
  activeClients: number;
  avgTreatmentTime: number;
  availability: 'Available' | 'Busy' | 'In Session';
}

const THERAPEUTIC_QUEUES: TherapistQueue[] = [
  {
    id: 'waitlist-katia',
    shortName: 'Katia Smirnova',
    name: 'Katherine "Katia" Smirnova',
    title: 'Elite Somatic Master Practitioner',
    baseWaitMinutes: 0, // Available immediately or short wait
    activeClients: 0,
    avgTreatmentTime: 60,
    availability: 'Available'
  },
  {
    id: 'waitlist-anya',
    shortName: 'Anya Petrova',
    name: 'Anastasia "Anya" Petrova',
    title: 'Senior Lymphatic & Circulation Specialist',
    baseWaitMinutes: 15,
    activeClients: 1,
    avgTreatmentTime: 60,
    availability: 'In Session'
  },
  {
    id: 'waitlist-dmitry',
    shortName: 'Dmitry "Dima" Volkov',
    name: 'Dmitry "Dima" Volkov',
    title: 'Acupressure & Deep Sports Alignment Expert',
    baseWaitMinutes: 45,
    activeClients: 2,
    avgTreatmentTime: 90,
    availability: 'Busy'
  },
  {
    id: 'waitlist-elena',
    shortName: 'Elena Rozova',
    name: 'Elena Rozova',
    title: 'Imperial Head Herb & Thermal Spa Guide',
    baseWaitMinutes: 35,
    activeClients: 2,
    avgTreatmentTime: 60,
    availability: 'Busy'
  }
];

export default function LiveWaitlist() {
  const { language } = useLanguage();
  const [queues, setQueues] = useState<TherapistQueue[]>(THERAPEUTIC_QUEUES);
  const [selectedTherapistId, setSelectedTherapistId] = useState<string>('waitlist-katia');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Simulated interactive waitlist join states
  const [clientName, setClientName] = useState('');
  const [clientService, setClientService] = useState('Deep Tissue Massage');
  const [isJoining, setIsJoining] = useState(false);
  const [joinedTherapistId, setJoinedTherapistId] = useState<string | null>(null);
  const [joinedPosition, setJoinedPosition] = useState<number | null>(null);
  const [joinedWaitTime, setJoinedWaitTime] = useState<number | null>(null);
  const [countdownTimer, setCountdownTimer] = useState<number>(0);

  // Dynamic search tracking
  const [activeUsersSeeking, setActiveUsersSeeking] = useState(14);

  // Random variations to simulate live background fluctuations
  useEffect(() => {
    const fluctuationInterval = setInterval(() => {
      // Fluctuate seekers
      setActiveUsersSeeking(prev => {
        const delta = Math.floor(Math.random() * 3) - 1; // -1 to +1
        const next = prev + delta;
        return next < 8 ? 9 : next > 22 ? 15 : next;
      });

      // Gently fluctuate other therapist wait times to look realistic
      setQueues(prevQueues => 
        prevQueues.map(q => {
          // Skip the therapist the user actively joined to prevent resetting their state
          if (q.id === joinedTherapistId) return q;

          const changeSeed = Math.random();
          let nextWait = q.baseWaitMinutes;
          let nextClients = q.activeClients;

          if (changeSeed > 0.8) {
            // Wait time drops
            nextWait = Math.max(0, q.baseWaitMinutes - 5);
            if (nextWait === 0) {
              nextClients = Math.max(0, q.activeClients - 1);
            }
          } else if (changeSeed < 0.15) {
            // Wait time increases as queue gets busy
            nextWait = Math.min(120, q.baseWaitMinutes + 5);
            nextClients = Math.min(5, q.activeClients + 1);
          }

          const availabilityStatus = nextWait === 0 
            ? 'Available' 
            : nextWait > 40 ? 'Busy' : 'In Session';

          return {
            ...q,
            baseWaitMinutes: nextWait,
            activeClients: nextClients,
            availability: availabilityStatus
          };
        })
      );
    }, 12000);

    return () => clearInterval(fluctuationInterval);
  }, [joinedTherapistId]);

  // Handle local simulation countdown for the joined slot
  useEffect(() => {
    if (!joinedTherapistId || countdownTimer <= 0) return;

    const timer = setInterval(() => {
      setCountdownTimer(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [joinedTherapistId, countdownTimer]);

  // Multilingual labels dictionary
  const copy = {
    en: {
      lblHeaderBadge: "Real-Time Response Desk",
      lblTitle: "LIVE THERAPIST WAITLIST MONITOR",
      lblSubText: "Track real-time queue lengths and estimated wait times for each Siberian & Russian master therapist. Secure prioritized bypass access instantly to dodge the physical queue.",
      placeholderSearch: "Search therapists or specialized focus...",
      btnRefresh: "Refresh Queue Stats",
      lblSeekers: "guests currently looking for quick departures in Mahipalpur.",
      lblActiveWait: "Active Wait Time",
      lblActiveClients: "Clients Ahead",
      lblAvailability: "Availability Status",
      lblEstTime: "Estimated start:",
      mins: "mins",
      min: "min",
      instant: "Vip Skip Check-In",
      lblJoinHeader: "Join Virtual Waitlist Queue",
      lblJoinSub: "Simulate joining the local waiting list queue to receive instant updates.",
      lblPlaceholderName: "Enter your name or initials",
      lblSelectService: "Select Treatment:",
      btnJoin: "Add Me to Virtual Waitlist",
      successTitle: "Successfully Registered!",
      successSub: "You are added to the waitlist queue. A virtual slot is earmarked.",
      priorityBypass: "🔒 UNLOCK PRIORITY BYPASS BATCH",
      priorityBypassSub: "Skip the queues completely. Contact us on WhatsApp or Call Hotline instantly to book an immediately available premium room.",
      btnWhatsApp: "Send Instant WhatsApp Bypass Request",
      btnCall: "Call Hotline +91 9310699132",
      badgeEst: "Estimated waiting time",
      availableNow: "No Wait - Available Instantly!"
    },
    hi: {
      lblHeaderBadge: "फीडबैक और लाइव अपडेट डेस्क",
      lblTitle: "लाइव थेरेपिस्ट वेटलिस्ट मॉनिटर",
      lblSubText: "प्रत्येक रूसी और साइबेरियाई मास्टर थेरेपिस्ट के लिए वास्तविक समय कतार की लंबाई और अनुमानित प्रतीक्षा समय को ट्रैक करें। कतार से बचने के लिए तुरंत प्राथमिकता प्राप्त करें।",
      placeholderSearch: "चिकित्सक या विशेषज्ञता खोजें...",
      btnRefresh: "वेटलिस्ट आँकड़े रीफ्रेश करें",
      lblSeekers: "अतिथि वर्तमान में महिपालपुर में त्वरित अपॉइंटमेंट स्लॉट ढूंढ रहे हैं।",
      lblActiveWait: "प्रतीक्षा समय",
      lblActiveClients: "कतार में ग्राहक Ahead",
      lblAvailability: "उपलब्धता की स्थिति",
      lblEstTime: "अनुमानित समय:",
      mins: "मिनट",
      min: "मिनट",
      instant: "वीआईपी बाईपास",
      lblJoinHeader: "वर्चुअल कतार में शामिल हों",
      lblJoinSub: "त्वरित अपडेट प्राप्त करने के लिए स्थानीय प्रतीक्षा सूची कतार में शामिल होने का अनुकरण करें।",
      lblPlaceholderName: "अपना नाम या शुरुआती अक्षर दर्ज करें",
      lblSelectService: "उपचार विधि चुनें:",
      btnJoin: "मुझे वर्चुअल कतार में जोड़ें",
      successTitle: "सफलतापूर्वक पंजीकृत किया गया!",
      successSub: "आपको प्रतीक्षा सूची कतार में जोड़ा गया है। एक वर्चुअल स्लॉट आरक्षित है।",
      priorityBypass: "🔒 प्राथमिकता बाईपास अनलॉक करें",
      priorityBypassSub: "कतारों को पूरी तरह से छोड़ें। तत्काल उपलब्ध प्रीमियम रूम बुक करने के लिए अभी व्हाट्सएप या कॉल हॉटलाइन पर संपर्क करें।",
      btnWhatsApp: "व्हाट्सएप बाईपास भेजें",
      btnCall: "कॉल हॉटलाइन: +91 9310699132",
      badgeEst: "अनुमानित प्रतीक्षा समय",
      availableNow: "कोई प्रतीक्षा नहीं - तुरंत उपलब्ध!"
    }
  };

  const t = copy[language === 'hi' ? 'hi' : 'en'];

  // Calculate selected therapist stats
  const currentSelected = useMemo(() => {
    return queues.find(q => q.id === selectedTherapistId) || queues[0];
  }, [queues, selectedTherapistId]);

  // Trigger simulated check-in
  const handleJoinWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;

    setIsJoining(true);

    setTimeout(() => {
      // Calculate dynamic simulated position and wait time
      const targetTherapist = queues.find(q => q.id === selectedTherapistId) || queues[0];
      const positionInQueue = targetTherapist.activeClients + 1;
      const computedWait = targetTherapist.baseWaitMinutes + 10; // offset joined penalty

      // Update queues state
      setQueues(prev => 
        prev.map(q => q.id === selectedTherapistId ? {
          ...q,
          activeClients: positionInQueue,
          baseWaitMinutes: computedWait,
          availability: 'Busy'
        } : q)
      );

      setJoinedTherapistId(selectedTherapistId);
      setJoinedPosition(positionInQueue);
      setJoinedWaitTime(computedWait);
      setCountdownTimer(computedWait * 60); // minutes converted to seconds countdown helper
      setIsJoining(false);
    }, 1000);
  };

  // Skip Waitlist and dispatch WhatsApp CTA
  const handleLeaveWaitlist = () => {
    if (!joinedTherapistId) return;
    
    // Revert state
    setQueues(prev => 
      prev.map(q => q.id === joinedTherapistId ? {
        ...q,
        activeClients: Math.max(0, q.activeClients - 1),
        baseWaitMinutes: Math.max(0, q.baseWaitMinutes - 10),
        availability: q.baseWaitMinutes - 10 === 0 ? 'Available' : 'In Session'
      } : q)
    );
    setJoinedTherapistId(null);
    setJoinedPosition(null);
    setJoinedWaitTime(null);
  };

  // Dispatch live WhatsApp bypass text
  const getWhatsAppMessageUrl = () => {
    const selectedTherapist = queues.find(q => q.id === selectedTherapistId) || queues[0];
    const textPattern = `Hello Siberian Spa Mahipalpur! I am looking up options on your Live Therapist Waitlist.
- **Therapist Priority**: ${selectedTherapist.name}
- **Required Treatment**: ${clientService}
- **Current Queue Waitlist**: ${selectedTherapist.baseWaitMinutes} Mins (${selectedTherapist.activeClients} clients ahead)
- **Request Type**: Priority Bypass Access Lock! Please secure an immediate block slot today.`;
    return `https://wa.me/919310699132?text=${encodeURIComponent(textPattern)}`;
  };

  const getCallHref = () => {
    return "tel:+919310699132";
  };

  return (
    <div id="live-waitlist-monitoring-station" className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 rounded-3xl overflow-hidden shadow-xs text-left transition-all duration-300">
      
      {/* Component Header / Diagnostic bar */}
      <div className="bg-linear-to-r from-stone-50 to-neutral-100/40 dark:from-neutral-950 dark:to-neutral-900/60 p-6 md:p-8 border-b border-neutral-200/50 dark:border-neutral-850">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-rose-600 dark:text-rose-450 font-mono text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
              </span>
              <span>{t.lblHeaderBadge}</span>
            </div>
            <h2 className="text-lg md:text-2xl font-black text-neutral-950 dark:text-white font-display tracking-tight uppercase leading-none">
              {t.lblTitle}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 max-w-4xl leading-relaxed">
              {t.lblSubText}
            </p>
          </div>

          {/* Sparkles Seeking counter */}
          <div className="px-4 py-2 bg-rose-500/5 border border-rose-500/15 rounded-xl shrink-0 flex items-center gap-2 text-xs">
            <Users className="w-4 h-4 text-rose-500 animate-pulse" />
            <span className="font-sans font-semibold text-neutral-800 dark:text-neutral-200">
              🔥 <strong className="font-mono text-rose-500 font-extrabold">{activeUsersSeeking}</strong> {t.lblSeekers}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Therapist Selection and Queue Diagnostics (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
            Select Therapist to view exact wait time:
          </span>

          {/* Grid of Interactive Clinicians Wait times */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {queues.map((q) => {
              const isSelected = selectedTherapistId === q.id;
              const hasJoinedThis = joinedTherapistId === q.id;
              
              const statusColors = {
                'Available': 'bg-emerald-500 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
                'In Session': 'bg-rose-500 text-rose-600 dark:text-rose-400 border-rose-500/25',
                'Busy': 'bg-amber-500 text-amber-600 dark:text-amber-400 border-amber-500/25'
              }[q.availability];

              return (
                <button
                  key={q.id}
                  onClick={() => setSelectedTherapistId(q.id)}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                    isSelected 
                      ? 'border-neutral-950 ring-2 ring-neutral-950/10 dark:border-white bg-neutral-50 dark:bg-neutral-950' 
                      : 'border-neutral-200/80 dark:border-neutral-850 hover:border-neutral-350 dark:hover:border-neutral-800'
                  }`}
                >
                  <div className="space-y-1 w-full">
                    <div className="flex items-center justify-between w-full">
                      {/* Name of therapist */}
                      <strong className="text-xs font-black uppercase tracking-tight text-neutral-955 dark:text-white font-display">
                        {q.shortName}
                      </strong>

                      {/* Wait Pill */}
                      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-mono font-black uppercase ${
                        q.baseWaitMinutes === 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-neutral-100 dark:bg-neutral-850 text-neutral-500'
                      }`}>
                        {q.baseWaitMinutes === 0 ? 'INSTANT' : `${q.baseWaitMinutes} ${t.min}`}
                      </span>
                    </div>

                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono block truncate">
                      {q.title}
                    </span>
                  </div>

                  {/* Micro stats footer */}
                  <div className="mt-4 pt-2.5 border-t border-neutral-220/30 dark:border-neutral-855/35 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-neutral-500">
                      Ahead: <strong className="text-neutral-900 dark:text-neutral-200 font-bold">{q.activeClients} user(s)</strong>
                    </span>
                    
                    {/* Status Pill */}
                    <span className="opacity-90 flex items-center gap-1.1">
                      <span className={`w-1.5 h-1.5 rounded-full ${q.baseWaitMinutes === 0 ? 'bg-emerald-555' : q.baseWaitMinutes > 40 ? 'bg-amber-555' : 'bg-indigo-555'}`} />
                      {q.baseWaitMinutes === 0 ? 'Ready' : 'In Therapy'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Therapist diagnostic pane */}
          <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/30 border border-neutral-200/60 dark:border-neutral-850/70 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200/50 dark:border-neutral-850">
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">Selected therapist queue details:</span>
                <strong className="text-xs font-black uppercase text-neutral-900 dark:text-white font-display">
                  {currentSelected.name}
                </strong>
              </div>
              <span className="px-2 py-1 bg-rose-500/10 text-rose-500 text-[9px] font-mono rounded-lg font-bold">
                Level {currentSelected.activeClients === 0 ? '0' : currentSelected.activeClients} Active queue
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white dark:bg-neutral-950 p-3 rounded-xl border border-neutral-200/50 dark:border-neutral-850/60">
                <span className="text-[9.5px] font-mono text-neutral-400 uppercase tracking-tight block">
                  {t.lblActiveWait}
                </span>
                <span className="text-base font-black font-display text-rose-500 block mt-1">
                  {currentSelected.baseWaitMinutes === 0 ? '0 mins' : `${currentSelected.baseWaitMinutes} mins`}
                </span>
              </div>
              <div className="bg-white dark:bg-neutral-950 p-3 rounded-xl border border-neutral-200/50 dark:border-neutral-850/60">
                <span className="text-[9.5px] font-mono text-neutral-400 uppercase tracking-tight block">
                  {t.lblActiveClients}
                </span>
                <span className="text-base font-black font-display text-indigo-500 block mt-1">
                  {currentSelected.activeClients}
                </span>
              </div>
              <div className="bg-white dark:bg-neutral-950 p-3 rounded-xl border border-neutral-200/50 dark:border-neutral-850/60">
                <span className="text-[9.5px] font-mono text-neutral-400 uppercase tracking-tight block">
                  {t.lblAvailability}
                </span>
                <span className={`text-[10px] font-black font-mono uppercase block mt-2 text-rose-500`}>
                  {currentSelected.baseWaitMinutes === 0 ? 'AVAILABLE NOW' : 'BUSY'}
                </span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
              <span>
                {currentSelected.baseWaitMinutes === 0 
                  ? t.availableNow 
                  : `${t.lblEstTime} Katia takes clients on average ${currentSelected.avgTreatmentTime} minutes per somatic block.`}
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Virtual check-in simulation & Quick WhatsApp dispatch (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            
            {/* Success state if they joined virtual queue */}
            {joinedTherapistId ? (
              <motion.div
                key="joined-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-emerald-500/5 border border-emerald-500/20 p-5 rounded-3xl space-y-5"
              >
                <div className="flex items-start gap-3">
                  <span className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl mt-0.5">
                    <CheckCircle2 className="w-5 h-5 font-bold" />
                  </span>
                  
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-emerald-800 dark:text-emerald-400 uppercase font-display tracking-tight">
                      {t.successTitle}
                    </h3>
                    <p className="text-[10.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.successSub}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-850 rounded-2xl text-left space-y-3 font-mono">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Waiting queue Diagnostics:</div>
                  
                  <div className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                    <div>👤 Lead Name: <strong className="float-right text-neutral-900 dark:text-white uppercase font-black">{clientName}</strong></div>
                    <div>🛋 Target therapist: <strong className="float-right text-rose-500 font-bold">{(queues.find(q => q.id === joinedTherapistId))?.shortName}</strong></div>
                    <div>💆 Required: <strong className="float-right text-neutral-900 dark:text-white font-bold">{clientService}</strong></div>
                    <div>🏆 Queue Position: <strong className="float-right text-indigo-500 font-black">#{joinedPosition} in line</strong></div>
                  </div>

                  <div className="border-t border-dashed border-neutral-150 dark:border-neutral-800 pt-2 text-center">
                    <span className="text-[9.5px] text-neutral-400 uppercase block mb-0.5">{t.badgeEst}</span>
                    <span className="text-[18px] font-black font-display text-rose-500">
                      {joinedWaitTime} mins
                    </span>
                  </div>
                </div>

                {/* Cancel interactive check-in */}
                <button
                  type="button"
                  onClick={handleLeaveWaitlist}
                  className="w-full py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-950 dark:hover:bg-neutral-955 border border-neutral-200 dark:border-neutral-800 rounded-xl text-[10px] font-mono font-bold uppercase text-neutral-500 hover:text-neutral-800 cursor-pointer text-center transition-all"
                >
                  Cancel Virtual Waiting Check-in
                </button>

              </motion.div>
            ) : (
              
              /* Form state to simulate queue check-in */
              <motion.form
                key="form-waitlist"
                onSubmit={handleJoinWaitlist}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-neutral-50 dark:bg-neutral-950/40 p-5 rounded-3xl border border-neutral-200 dark:border-neutral-850 text-left space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-neutral-200/60 dark:border-neutral-850/60 pb-3">
                  <UserCheck className="w-5 h-5 text-rose-500" />
                  <h3 className="text-xs font-black font-display text-neutral-900 dark:text-white uppercase tracking-tight">
                    {t.lblJoinHeader}
                  </h3>
                </div>

                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                  {t.lblJoinSub}
                </p>

                {/* Client name input */}
                <div className="space-y-1">
                  <label htmlFor="waitlist-lead-name" className="text-[9px] font-mono uppercase text-neutral-450 tracking-wider block font-bold">
                    {t.lblPlaceholderName}
                  </label>
                  <input
                    id="waitlist-lead-name"
                    required
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g., Rohan B. or SK"
                    className="w-full text-xs px-3.5 py-2.5 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 font-sans"
                  />
                </div>

                {/* Service selector */}
                <div className="space-y-1">
                  <label htmlFor="waitlist-service-select" className="text-[9px] font-mono uppercase text-neutral-450 tracking-wider block font-bold">
                    {t.lblSelectService}
                  </label>
                  <select
                    id="waitlist-service-select"
                    value={clientService}
                    onChange={(e) => setClientService(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-950 dark:text-neutral-100 rounded-xl focus:outline-hidden focus:border-rose-500 cursor-pointer font-sans"
                  >
                    <option value="Somatic Massage Therapy">Royal Somatic Massage</option>
                    <option value="Uplifting Aroma Therapy">Uplifting Aroma Therapy</option>
                    <option value="Deep Tissue Muscle Massage">Deep Tissue Muscle Massage</option>
                    <option value="Steam Shower & Banya">Eucalyptus Steam & Shower</option>
                    <option value="VIP Premium Retreat Package">VIP Premium Suite Retreat</option>
                  </select>
                </div>

                {/* Join button */}
                <button
                  type="submit"
                  disabled={isJoining}
                  className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-mono font-bold uppercase rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all border border-neutral-850"
                >
                  {isJoining ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Syncing Waitlist...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>{t.btnJoin}</span>
                    </>
                  )}
                </button>

              </motion.form>

            )}

          </AnimatePresence>

          {/* Urgent Bypass CTA Box encouraging direct inquiry */}
          <div className="p-5 rounded-3xl bg-linear-to-b from-rose-500/5 to-transparent border border-rose-500/15 text-left space-y-4">
            <div className="space-y-1">
              <strong className="text-[11px] font-mono font-bold text-rose-500 uppercase tracking-widest block">
                {t.priorityBypass}
              </strong>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-normal">
                {t.priorityBypassSub}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-neutral-200/40 dark:border-neutral-805/40">
              {/* WhatsApp direct Priority button */}
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md shadow-emerald-500/10"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.btnWhatsApp}</span>
              </a>

              {/* Call Hotline Priority button */}
              <a
                href={getCallHref()}
                className="w-full py-2.5 bg-neutral-950 hover:bg-neutral-900 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-955 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs border border-neutral-850"
              >
                <Phone className="w-4 h-4" />
                <span>{t.btnCall}</span>
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

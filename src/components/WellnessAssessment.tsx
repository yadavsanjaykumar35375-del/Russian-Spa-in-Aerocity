import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Brain, 
  Activity, 
  Clock, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  RefreshCw, 
  User, 
  Flame, 
  Compass, 
  Heart,
  ChevronRight,
  BookmarkCheck,
  Award
} from 'lucide-react';

interface Question {
  id: number;
  text: string;
  subtitle: string;
  icon: React.ReactNode;
  options: {
    key: string;
    label: string;
    desc: string;
    score: Record<string, number>; // Maps treatment key -> weight
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What is your primary mind-body symptom right now?",
    subtitle: "Select the most critical area requiring immediate somatic intervention.",
    icon: <Brain className="w-5 h-5 text-rose-500 animate-pulse" />,
    options: [
      {
        key: 'A',
        label: "😫 Deep Muscular Knots & Posture Stiffness",
        desc: "Hardened knots in the upper cervical neck, lower back lumbar, or shoulders.",
        score: { deep: 5, stone: 3, lymphatic: 1, custom: 2 }
      },
      {
        key: 'B',
        label: "😴 Insomnia, Jetlag & Chronic Brain Fatigue",
        desc: "Tired but unable to rest, high travel burnout, memory fatigue, or over-stimulated mind.",
        score: { lymphatic: 5, deep: 1, stone: 2, custom: 4 }
      },
      {
        key: 'C',
        label: "🧊 Cold Lymph Stagnation & Body Sluggishness",
        desc: "Water retention, poor capillary circulation, or physical exhaustion.",
        score: { stone: 5, lymphatic: 3, deep: 2, custom: 3 }
      },
      {
        key: 'D',
        label: "🔥 Severe Stress & Nervous Anxiety",
        desc: "Lacking warmth, needing to switch off work mode, emotional overload.",
        score: { custom: 5, lymphatic: 4, stone: 3, deep: 1 }
      }
    ]
  },
  {
    id: 2,
    text: "How would you describe your physical activity over the past 3 days?",
    subtitle: "This helps our therapists adapt the mechanical pressure of their strokes.",
    icon: <Activity className="w-5 h-5 text-rose-500" />,
    options: [
      {
        key: 'A',
        label: "✈️ High Travel / Prolonged Sitting",
        desc: "Spent hours in long-haul international flights or tight highway taxi seats.",
        score: { lymphatic: 4, deep: 3, stone: 5, custom: 2 }
      },
      {
        key: 'B',
        label: "🏋️ Intense Physical Activity / Sports Cramps",
        desc: "Marathon runs, muscular training stress, or spinal workout fatigue.",
        score: { deep: 5, stone: 4, lymphatic: 1, custom: 2 }
      },
      {
        key: 'C',
        label: "💻 Prolonged Corporate Screen Sprints",
        desc: "12+ hour coding, financial spreadsheets, or high-stakes online negotiations.",
        score: { custom: 4, lymphatic: 5, deep: 3, stone: 2 }
      },
      {
        key: 'D',
        label: "🧘 Light Wellness & Holistic Maintenance",
        desc: "Looking for pure siberian pampering, deep breathing, and general luxury steam.",
        score: { lymphatic: 3, stone: 3, custom: 5, deep: 1 }
      }
    ]
  },
  {
    id: 3,
    text: "Select your preferred session duration & focus depth:",
    subtitle: "Longer sessions allow our practitioners to integrate organic exfoliating herbal poultices.",
    icon: <Clock className="w-5 h-5 text-rose-550" />,
    options: [
      {
        key: 'A',
        label: "⏱️ 60 Minutes (Express Muscular De-knotting)",
        desc: "Focused purely on high-tension zones (e.g., upper neck or lumbar focus).",
        score: { deep: 4, lymphatic: 3, stone: 2, custom: 2 }
      },
      {
        key: 'B',
        label: "🕒 90 Minutes (Highly Recommended Optimal Flow)",
        desc: "Full-body alignment combined with deep eucalyptus thermal steam inhalation.",
        score: { deep: 5, stone: 5, lymphatic: 5, custom: 5 }
      },
      {
        key: 'C',
        label: "⏳ 120 Minutes (Siberian Imperial Royal Escape)",
        desc: "Continuous luxury therapy: hot basalt-stones, mineral clay scrub, and sound bath alignment.",
        score: { stone: 5, custom: 5, deep: 3, lymphatic: 4 }
      }
    ]
  }
];

interface Recommendation {
  id: string;
  name: string;
  subtitle: string;
  duration: string;
  pricing: string;
  desc: string;
  benefit: string;
  matchBranch: string;
  assignedTherapist: {
    name: string;
    initials: string;
    special: string;
    experience: string;
  };
  features: string[];
}

const RECOMMENDATIONS: Record<string, Recommendation> = {
  deep: {
    id: 'deep',
    name: "Siberian Myofascial Deep-Tissue Alignment",
    subtitle: "Severe tension breakdown & lactic flush",
    duration: "90 Minutes Recommended",
    pricing: "₹3,999",
    desc: "A highly focused therapeutic program using intense, slow isometric hand pressure directly on contracted myofascial trigger nodes. Perfect for resolving persistent neck stiffness, posture distortion, or post-workout back contractions.",
    benefit: "Mechanically breaks deep adhesions, clears lactic build-up, and returns spinal symmetry.",
    matchBranch: "Aerocity Flagship Hub (Direct Airport Metro corridor)",
    assignedTherapist: {
      name: 'Katherine "Katia" Smirnova',
      initials: 'KS',
      special: 'Elite Somatic Master Practitioner',
      experience: '9 Years on VIP roster'
    },
    features: [
      "Custom eucalyptus trigger-point rub",
      "Dynamic back-rib stress-release strokes",
      "Included: 15-min therapeutic steam access"
    ]
  },
  lymphatic: {
    id: 'lymphatic',
    name: "Royal Sandalwood Lymphatic Flow & Calm",
    subtitle: "Neurological relaxation & jetlag reset",
    duration: "90 Minutes Recommended",
    pricing: "₹3,799",
    desc: "An incredibly smooth, rhythmic full-body circulation ritual using botanical sandalwood extracts. Specially designed to stimulate lymphatic drainage, relieve water retention, and reset the central nervous system after high-mileage travel.",
    benefit: "Flushes cellular metabolic waste, triggers alpha sleep waves, and instantly resets sleep cycles.",
    matchBranch: "Mahipalpur Transit Sanctum (NH8 Roadside Accessible)",
    assignedTherapist: {
      name: 'Anastasia "Anya" Petrova',
      initials: 'AP',
      special: 'Senior Lymphatic & Circulation Specialist',
      experience: '11 Years Siberian expert'
    },
    features: [
      "Signature full-body effleurage strokes",
      "Pure organic Sandalwood oil lipid infusions",
      "Complimentary lavender chamomile calming tea"
    ]
  },
  stone: {
    id: 'stone',
    name: "Imperial Volcanic Basalt Hot Stone Melt",
    subtitle: "Thermal heat absorption & joint release",
    duration: "120 Minutes Recommended",
    pricing: "₹4,499",
    desc: "Harnesses the mineral powers of heated black basalt volcanic stones. Placed strategically on energetic meridians and glided along muscles to deliver deep thermal heat directly into rigid connective tissue layers.",
    benefit: "Melts muscle spasms without forceful pressure, intensely soothing stiff joints and cold tension.",
    matchBranch: "Aerocity Flagship Hub (Direct Airport Metro corridor)",
    assignedTherapist: {
      name: 'Dmitry "Dima" Volkov',
      initials: 'DV',
      special: 'Acupressure & Deep Sports Alignment',
      experience: '8 Years structural rehabilitation'
    },
    features: [
      "Therapeutic hot basalt lava mineral stones",
      "Siberian pine essential oil lubrication",
      "Himalayan Pink Salt back scrub treatment"
    ]
  },
  custom: {
    id: 'custom',
    name: "Aroma-Somatic Botanical Poultice Escape",
    subtitle: "Anti-stress mind reset & herbal purification",
    duration: "90 Minutes Recommended",
    pricing: "₹3,899",
    desc: "Combines warm medicinal herbal compresses with soothing, long, continuous fluid strokes. Designed for professionals suffering from extreme mental strain, digital device muscle neck fatigue, or chronic work exhaustion.",
    benefit: "Completely de-escalates stress hormones (cortisol) and restores deep breathing capacity.",
    matchBranch: "Mahipalpur Transit Sanctum (NH8 Roadside Accessible)",
    assignedTherapist: {
      name: 'Elena Rozova',
      initials: 'ER',
      special: 'Imperial Head Herb & Thermal Spa Guide',
      experience: '10 Years holistic veteran'
    },
    features: [
      "Thermotherapy utilizing organic pine-cone compresses",
      "Gentle face acupressure stress-release points",
      "Detoxifying cold-pressed herbal carrier oils"
    ]
  }
};

export default function WellnessAssessment() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [accumulatedScores, setAccumulatedScores] = useState<Record<string, number>>({
    deep: 0,
    lymphatic: 0,
    stone: 0,
    custom: 0
  });
  const [showResult, setShowResult] = useState(false);
  const [finalRecommendationKey, setFinalRecommendationKey] = useState<string>('deep');
  const [isCtaClicked, setIsCtaClicked] = useState(false);

  // Handle option selection
  const handleOptionSelect = (optionKey: string, scoreGains: Record<string, number>) => {
    // Record answer
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: optionKey
    }));

    // Update Scores
    setAccumulatedScores(prev => {
      const next = { ...prev };
      Object.keys(scoreGains).forEach((k) => {
        if (next[k] !== undefined) {
          next[k] += scoreGains[k];
        }
      });
      return next;
    });

    // Advance or Show Result
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate winner treatment base key
      const scores = { ...accumulatedScores };
      // Also add the final question score
      Object.keys(scoreGains).forEach((k) => {
        if (scores[k] !== undefined) {
          scores[k] += scoreGains[k];
        }
      });

      let bestKey = 'deep';
      let highestScore = -1;
      Object.keys(scores).forEach((k) => {
        if (scores[k] > highestScore) {
          highestScore = scores[k];
          bestKey = k;
        }
      });

      setFinalRecommendationKey(bestKey);
      setShowResult(true);
    }
  };

  const resetAssessment = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setAccumulatedScores({
      deep: 0,
      lymphatic: 0,
      stone: 0,
      custom: 0
    });
    setShowResult(false);
    setIsCtaClicked(false);
  };

  const handlePreSelectBooking = (rec: Recommendation) => {
    setIsCtaClicked(true);
    
    // Write client choices directly into local persistence to pre-populate booking panels
    localStorage.setItem('spa_survey_treatment_choice', rec.name);
    localStorage.setItem('spa_survey_therapist_choice', rec.assignedTherapist.name);
    localStorage.setItem('spa_preferred_therapist_payload', JSON.stringify({
      id: `therapist-${rec.assignedTherapist.initials.toLowerCase()}`,
      name: rec.assignedTherapist.name,
      title: rec.assignedTherapist.special,
      experience: 9
    }));

    // Scroll to interactive dashboard
    const dashboardSection = document.getElementById('interactive-dashboard-workspace');
    if (dashboardSection) {
      setTimeout(() => {
        dashboardSection.scrollIntoView({ behavior: 'smooth' });
      }, 800);
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progressPercent = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  return (
    <div id="spa-wellness-assessment-component" className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-850 p-6 sm:p-8 rounded-3xl text-left relative overflow-hidden transition-all duration-300">
      
      {/* Background glow filters */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/5 dark:bg-rose-500/[0.02] rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-48 h-48 bg-indigo-500/5 dark:bg-indigo-500/[0.01] rounded-full blur-2xl pointer-events-none" />

      {!showResult ? (
        <div className="space-y-6">
          {/* Header Title */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-spin-slow" />
              <span>Diagnostic Somatic Profiler</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              3-MINUTE SIberian WELLNESS ASSESSMENT
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium leading-relaxed max-w-2xl">
              Answer 3 swift clinical questions about your lifestyle, sitting fatigue, and stress levels. Our algorithm instant-matches the optimal banya thermo-steam routine and therapists.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
              <span className="uppercase font-bold text-rose-500">Step {currentQuestionIndex + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progressPercent)}% Assessment Processed</span>
            </div>
            <div className="w-full bg-neutral-100 dark:bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-200/50 dark:border-neutral-850/60">
              <div 
                className="bg-linear-to-r from-rose-550 to-indigo-550 h-full transition-all duration-500" 
                style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Active Question Panel */}
          <div className="p-5 bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-150 dark:border-neutral-850 rounded-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 shrink-0 border border-rose-500/25">
                {currentQuestion.icon}
              </span>
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-neutral-400">Question {currentQuestion.id}</span>
                <h4 className="text-xs sm:text-sm font-black uppercase font-display text-neutral-900 dark:text-white leading-tight">
                  {currentQuestion.text}
                </h4>
              </div>
            </div>
            <p className="text-[11px] text-neutral-450 dark:text-neutral-400 italic">
              {currentQuestion.subtitle}
            </p>

            {/* List of answers/options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 select-none">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => handleOptionSelect(opt.key, opt.score)}
                  type="button"
                  className="p-3.5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 hover:border-rose-500/50 hover:bg-rose-500/[0.02] dark:hover:bg-rose-550/[0.02] rounded-xl text-left cursor-pointer transition-all flex flex-col justify-between group h-full hover:shadow-xs"
                >
                  <span className="text-[11px] font-black font-sans uppercase text-neutral-900 dark:text-white group-hover:text-rose-550 transition-colors">
                    {opt.label}
                  </span>
                  <span className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-normal mt-1 block">
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Recommendation Results View */
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header Title for Results */}
          <div className="space-y-1 border-b border-neutral-105 dark:border-neutral-800 pb-4">
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Somatic Profiler Diagnostic Resolved</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white font-display uppercase tracking-tight">
              YOUR PERSONAL SIberian RITUAL MATCH
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans max-w-2xl">
              Based on your stress patterns, biological stiffness, and localized posture bottlenecks, our senior rehabilitative council prescribes the following targeted session.
            </p>
          </div>

          {/* Majestic Recommendation Layout split columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Column: Treatment prescription details */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-850 rounded-2xl space-y-3.5 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-rose-500 text-white font-mono font-black text-[9px] uppercase tracking-widest px-3 py-1 rounded-bl-xl shadow-xs">
                  Optimal Match
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-rose-500 uppercase font-black block tracking-wider">PRESCRIBED PROGRAM:</span>
                  <h4 className="text-sm sm:text-base font-black uppercase text-neutral-900 dark:text-white font-display tracking-tight leading-tight">
                    {RECOMMENDATIONS[finalRecommendationKey].name}
                  </h4>
                  <span className="text-[10px] text-emerald-500 font-mono font-bold uppercase block">
                    ✨ {RECOMMENDATIONS[finalRecommendationKey].subtitle}
                  </span>
                </div>

                <p className="text-xs text-neutral-550 dark:text-neutral-400 leading-relaxed font-sans">
                  {RECOMMENDATIONS[finalRecommendationKey].desc}
                </p>

                {/* Pricing & Duration tags */}
                <div className="flex items-center gap-4 text-xs font-mono select-none pt-2 border-t border-neutral-100 dark:border-neutral-800">
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-neutral-400 uppercase block font-bold">Standard Value</span>
                    <strong className="text-base text-neutral-900 dark:text-white font-black">
                      {RECOMMENDATIONS[finalRecommendationKey].pricing}
                    </strong>
                  </div>
                  <span className="text-neutral-200 dark:text-neutral-800 font-mono">|</span>
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-neutral-400 uppercase block font-bold">Session Grid</span>
                    <strong className="text-xs text-rose-500 font-bold block bg-rose-500/5 px-2 py-0.5 rounded-md border border-rose-500/10">
                      {RECOMMENDATIONS[finalRecommendationKey].duration}
                    </strong>
                  </div>
                  <span className="text-neutral-200 dark:text-neutral-800 font-mono">|</span>
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-neutral-400 uppercase block font-bold">Direct Access Hub</span>
                    <strong className="text-xs text-neutral-700 dark:text-neutral-300 font-semibold block">
                      {RECOMMENDATIONS[finalRecommendationKey].matchBranch.replace(/\s*\(.*\)/, '')}
                    </strong>
                  </div>
                </div>

                {/* Keys points list */}
                <div className="space-y-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                  <span className="text-[8px] font-mono text-neutral-400 uppercase font-black block tracking-wider">PROCEDURAL COMPONENTS:</span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-neutral-600 dark:text-neutral-300 font-sans font-medium">
                    {RECOMMENDATIONS[finalRecommendationKey].features.map((feat, fId) => (
                      <li key={fId} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-505 shrink-0 stroke-[3]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary anatomical outcome */}
                <div className="p-3 bg-white dark:bg-neutral-900/60 border border-neutral-200/55 dark:border-neutral-850 rounded-xl text-[10.5px] italic text-neutral-500 dark:text-neutral-400 leading-normal font-sans">
                  <strong className="font-mono text-[9px] text-rose-500 not-italic block uppercase font-black tracking-wider mb-0.5">ANATOMICAL DIAGNOSTIC TARGET:</strong>
                  {RECOMMENDATIONS[finalRecommendationKey].benefit}
                </div>
              </div>
            </div>

            {/* Right Column: Matched Certified Therapist info */}
            <div className="lg:col-span-5 bg-neutral-900 text-white rounded-2xl p-5 flex flex-col justify-between items-stretch relative overflow-hidden border border-neutral-800">
              
              <div className="space-y-4 text-left">
                {/* Header detail */}
                <div className="flex items-center gap-1.5 border-b border-neutral-800 pb-3">
                  <Award className="w-5 h-5 text-amber-500" />
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono uppercase tracking-widest text-neutral-400 block font-bold">Assigned Specialist Match</span>
                    <h4 className="text-xs font-black uppercase text-white font-display tracking-wide">
                      HIGHLY CERTIFIED NATIVE PRACTITIONER
                    </h4>
                  </div>
                </div>

                {/* Therapist Badge */}
                <div className="flex items-center gap-3 bg-neutral-950 p-3 rounded-xl border border-neutral-850">
                  <div className="w-11 h-11 rounded-xl bg-linear-to-tr from-amber-500/10 to-rose-550/15 border border-amber-500/20 text-amber-500 flex items-center justify-center font-black text-sm font-display shrink-0">
                    {RECOMMENDATIONS[finalRecommendationKey].assignedTherapist.initials}
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono text-amber-500 block uppercase font-bold">Native Russian Expert:</span>
                    <strong className="text-xs font-black uppercase text-white block">
                      {RECOMMENDATIONS[finalRecommendationKey].assignedTherapist.name}
                    </strong>
                    <span className="text-[10px] text-neutral-400 block font-mono">
                      {RECOMMENDATIONS[finalRecommendationKey].assignedTherapist.special}
                    </span>
                  </div>
                </div>

                {/* Registry code info */}
                <div className="p-3 bg-neutral-950/60 rounded-xl border border-neutral-850/60 space-y-1.5 text-[10px] font-mono">
                  <span className="text-[8px] font-bold text-neutral-500 uppercase block tracking-wider">Verifiable Credentials:</span>
                  <div className="space-y-1 text-neutral-350">
                    <p className="flex justify-between">
                      <span>Experience:</span>
                      <strong className="text-white">{RECOMMENDATIONS[finalRecommendationKey].assignedTherapist.experience}</strong>
                    </p>
                    <p className="flex justify-between">
                      <span>Registry Academy:</span>
                      <strong className="text-white">St. Petersburg Rehab</strong>
                    </p>
                    <p className="flex justify-between">
                      <span>License Status:</span>
                      <strong className="text-emerald-400 uppercase font-black">Active RU-Verified</strong>
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-amber-500/10 border border-amber-500/15 rounded-xl text-[10.5px] leading-relaxed text-neutral-300">
                  🛡️ Selected therapist holds authentic accreditation. They will customize your banya thermal pre-steam timing parameters to fit this precise recommendation.
                </div>
              </div>

              {/* Action and Reset controls */}
              <div className="pt-4 border-t border-neutral-800 mt-4 space-y-2 flex flex-col">
                <button
                  type="button"
                  onClick={() => handlePreSelectBooking(RECOMMENDATIONS[finalRecommendationKey])}
                  className={`w-full py-2.5 text-xs font-bold font-mono uppercase bg-rose-500 text-white rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shadow-rose-500/15 cursor-pointer hover:bg-rose-600 ${
                    isCtaClicked ? 'opacity-80' : ''
                  }`}
                >
                  {isCtaClicked ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300 stroke-[3]" />
                      <span>Preferences Saved • Loading Slot...</span>
                    </>
                  ) : (
                    <>
                      <span>Lock Options &amp; Book Free Slot Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={resetAssessment}
                  className="text-[10px] font-mono text-neutral-400 hover:text-white uppercase transition-colors py-1 cursor-pointer flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Restart Clinical Survey</span>
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      )}

    </div>
  );
}

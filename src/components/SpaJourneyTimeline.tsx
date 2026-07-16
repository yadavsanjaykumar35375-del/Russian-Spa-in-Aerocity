import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Flame, 
  Sparkles, 
  Gem, 
  Coffee, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle,
  Play,
  Moon,
  Info
} from 'lucide-react';

interface JourneyStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  icon: any;
  iconBg: string;
  iconColor: string;
  description: string;
  therapistTip: string;
  sensation: string;
  temperature: string;
  detailsList: string[];
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: 1,
    title: "Welcome & Botanical Consultation",
    subtitle: "Aroma Alignment",
    duration: "10-15 Mins",
    icon: Compass,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    description: "Your journey begins in our custom Russian lounge. You will consult with senior Siberian practitioners to diagnose deep muscular tension, identify key lymphatic blocks, and custom-blend luxury Siberian pine, sandalwood, and lavender botanical oils specifically tailored to your body's strain.",
    therapistTip: "Drink the complimentary warm mint water upon arrival. It helps open cellular receptors and prepares your body for thermal fluid alignment.",
    sensation: "Grounding, aromatic first-contact",
    temperature: "Airy 22°C (Therapeutic Lounge)",
    detailsList: [
      "Lobby reception with custom hot towels",
      "Interactive scent profiling with premium essential oils",
      "Pulse check and personal stress assessment profile card"
    ]
  },
  {
    stepNumber: 2,
    title: "Soman Purifying Steam Mist",
    subtitle: "Pine Steam Prep",
    duration: "15-20 Mins",
    icon: Flame,
    iconBg: "bg-cyan-500/10 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    description: "Enter our hand-carved organic banya chambers. Here, a premium high-pressure eucalyptus herbal steam mist gently raises your skin temperature, opening locked dermal pores, removing environmental flight pollutants, and relaxing your deep sensory nervous system parameters.",
    therapistTip: "Breathe deeply through your nose only. Let the hot eucalyptus vapor naturally decongest bronchial airways.",
    sensation: "Warm enveloping humidity, deep respiratory cleansing",
    temperature: "Comforting 42°C (Eucalyptus Steam Room)",
    detailsList: [
      "Natural Siberian timber benches with warm support",
      "Infused steam cycles utilizing continuous heated river basalt stones",
      "Refreshing cool rain deluge to firm muscles and boost circulation"
    ]
  },
  {
    stepNumber: 3,
    title: "Premium Posture Rejuvenation",
    subtitle: "Siberian Deep Polish",
    duration: "60-90 Mins",
    icon: Sparkles,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    description: "The core healing. Certified expert practitioners execute rhythmic deep-tissue muscle alignments, targeting travel-induced pelvic/scapular constraints and kneading away stubborn lactic acid crystals using the hand-selected essential oil blends.",
    therapistTip: "Do not shy away from communicating preferred pressure points. Standard Russian stroke adjustments work specifically on myofascial intersections.",
    sensation: "Intense deep-fiber relief, fluid joint articulation",
    temperature: "Cozy 25°C (Heated Premium Massage Table)",
    detailsList: [
      "Custom trigger-point pressure adjustments",
      "Rhythmic kneading along major spinal and pelvic pathways",
      "Stretching sequences to optimize joint movement"
    ]
  },
  {
    stepNumber: 4,
    title: "Thermal Basalt Stone Press",
    subtitle: "Magma Cell Healing",
    duration: "15 Mins",
    icon: Gem,
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
    description: "Polished volcanic basalt stones, enriched with deep earth minerals and heated to ideal therapeutic levels, are placed strategically along your spine, palms, and feet. The rich, radiant heat sinks deeper than hands can reach, completely melting residual muscle density.",
    therapistTip: "Close your eyes and focus on the weight of the basalt stones. The uniform deep compression creates a highly meditative neuro-tranquility.",
    sensation: "Radiant, enveloping primal heat with deep weight security",
    temperature: "Soothing 50°C (Volcanic Basalts Zone)",
    detailsList: [
      "Warm premium mineral placement across standard spinal meridians",
      "Friction oil sweeps using warm smooth stone edges",
      "Localized compression therapy on fatigued sole regions"
    ]
  },
  {
    stepNumber: 5,
    title: "Post-Session Restorative Tea Elixir",
    subtitle: "Siberian Banya Banish",
    duration: "15 Mins",
    icon: Coffee,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    description: "Complete your premium cycle in our velvet recliners. A slow cool-down ritual is paired with our signature freshly brewed organic Ivan-Chai (Siberian Willowherb) tea, infused with pure wildflower honey, serving to thoroughly cleanse internal kidneys and lock in long-term cellular vitality.",
    therapistTip: "Resist taking hot showers on the same day if possible. Let the nourishing essential oils continue penetrating deep layers overnight.",
    sensation: "Complete mental tranquility, supreme muscle weightlessness",
    temperature: "Serene 23°C (Relaxation Lounge)",
    detailsList: [
      "Private relaxation dome with zero ambient noise overhead",
      "Signature organic Ivan-Chai (Willowherb) and honey honeycombs serve",
      "Post-session lifestyle prescription card provided by therapist"
    ]
  }
];

export default function SpaJourneyTimeline() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlayingGuide, setIsPlayingGuide] = useState<boolean>(false);

  const currentStepData = JOURNEY_STEPS.find(s => s.stepNumber === activeStep) || JOURNEY_STEPS[0];

  const handleNext = () => {
    setActiveStep(prev => (prev < 5 ? prev + 1 : 1));
  };

  const handlePrev = () => {
    setActiveStep(prev => (prev > 1 ? prev - 1 : 5));
  };

  const IconComponent = currentStepData.icon;

  return (
    <div id="spa-journey-timeline-section" className="space-y-6 text-left">
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 dark:bg-amber-500/25 text-amber-600 dark:text-amber-400 text-[10px] font-extrabold uppercase tracking-widest font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            Sensory Walkthrough
          </div>
          <h2 className="text-2xl font-black text-neutral-900 dark:text-white mt-1.5 font-display tracking-tight">
            Our Signature 5-Step Spa Journey
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl leading-relaxed">
            Every step is masterfully structured to systematically purge systemic traveler fatigue, restore joint articulation, and guide you to supreme modern tranquility.
          </p>
        </div>

        {/* Action simulator for interactive feel */}
        <button
          onClick={() => {
            setIsPlayingGuide(!isPlayingGuide);
            if (!isPlayingGuide) {
              setActiveStep(1);
            }
          }}
          className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            isPlayingGuide 
              ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-md shadow-amber-500/10'
              : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900'
          }`}
        >
          {isPlayingGuide ? (
            <>
              <Moon className="w-3.5 h-3.5 animate-spin" />
              <span>Sensory Mode Active</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Preview Guided Meditation</span>
            </>
          )}
        </button>
      </div>

      {/* Main card grid layout including horizontal progress bar */}
      <div className="bg-neutral-50 dark:bg-neutral-950/20 rounded-3xl border border-neutral-200/60 dark:border-neutral-850 p-6 md:p-8 space-y-8 relative overflow-hidden backdrop-blur-xs">
        
        {/* Subtle background ambient glow linked to selected step */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-radial from-amber-500/5 to-transparent rounded-full pointer-events-none blur-3xl transform translate-x-20 -translate-y-20"></div>

        {/* Step Indicator Bullets / Horizontal Bar */}
        <div className="relative z-10">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-neutral-200 dark:bg-neutral-800 -translate-y-1/2 rounded-full pointer-events-none"></div>
          
          {/* Active progress track */}
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-amber-500 to-indigo-500 -translate-y-1/2 rounded-full pointer-events-none"
            initial={{ width: '0%' }}
            animate={{ width: `${((activeStep - 1) / 4) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          ></motion.div>

          {/* Interactive Steps Buttons */}
          <div className="flex justify-between items-center relative z-10">
            {JOURNEY_STEPS.map((step) => {
              const StepIcon = step.icon;
              const isActive = activeStep === step.stepNumber;
              const isPast = activeStep > step.stepNumber;

              return (
                <button
                  key={step.stepNumber}
                  onClick={() => {
                    setActiveStep(step.stepNumber);
                    setIsPlayingGuide(false);
                  }}
                  className="flex flex-col items-center group relative cursor-pointer"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isActive 
                      ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-amber-500 scale-110 shadow-lg shadow-amber-500/15' 
                      : isPast
                        ? 'bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-500 border-indigo-400/40'
                        : 'bg-white dark:bg-neutral-900 text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                  }`}>
                    {isPast ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <StepIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    )}
                  </div>
                  
                  {/* Floating active crown */}
                  {isActive && (
                    <span className="absolute -top-1 w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping"></span>
                  )}

                  {/* Desktop Step Label */}
                  <span className={`hidden md:block mt-3 text-[11px] font-bold uppercase tracking-wider font-display transition-colors max-w-[120px] text-center ${
                    isActive 
                      ? 'text-neutral-900 dark:text-white' 
                      : 'text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300'
                  }`}>
                    {step.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Box for Selected Step */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10"
          >
            {/* Left layout details & state metrics */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <span className={`p-3 rounded-2xl shrink-0 inline-flex items-center justify-center ${currentStepData.iconBg} ${currentStepData.iconColor}`}>
                  <IconComponent className="w-6 h-6" />
                </span>
                
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-amber-500 font-extrabold uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded">
                      Step {currentStepData.stepNumber} of 5
                    </span>
                    <span className="text-xs text-neutral-400 font-medium">
                      Duration: {currentStepData.duration}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-neutral-900 dark:text-white mt-1">
                    {currentStepData.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 font-sans">
                {currentStepData.description}
              </p>

              {/* Bullet details specific to the step */}
              <div className="space-y-2 bg-white dark:bg-neutral-900/45 p-4 rounded-2xl border border-neutral-100 dark:border-neutral-850">
                <h4 className="text-[10px] font-extrabold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  Included Experiences
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-1 gap-2 pt-1">
                  {currentStepData.detailsList.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <span className="text-neutral-400 font-mono mt-0.5 select-none">{idx + 1}.</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Navigation controls */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handlePrev}
                  className="px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  onClick={handleNext}
                  className="px-4 py-2 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:opacity-90 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                >
                  <span>{activeStep === 5 ? 'Restart Walkthrough' : 'Next Step'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right side diagnostics metadata box (Therapist Tip, Sensation, Temperature) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-neutral-100/50 dark:bg-neutral-900/60 rounded-2xl border border-neutral-200/50 dark:border-neutral-800/50 p-5 space-y-4 text-xs">
                
                {/* Micro Ambient metrics readouts */}
                <div className="grid grid-cols-2 gap-3 pb-3 border-b border-neutral-200/50 dark:border-neutral-800/60">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase">Target environment temp</span>
                    <p className="font-extrabold text-neutral-900 dark:text-white font-mono text-xs">
                      {currentStepData.temperature}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase">Primary sensation</span>
                    <p className="font-extrabold text-neutral-900 dark:text-white text-xs">
                      {currentStepData.sensation}
                    </p>
                  </div>
                </div>

                {/* Therapist tip with custom layout */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase font-mono">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>Senior Russian Therapist Protocol</span>
                  </div>
                  <p className="italic text-neutral-600 dark:text-neutral-300 bg-white dark:bg-neutral-950/20 p-3.5 rounded-xl border border-neutral-150 dark:border-neutral-850 leading-relaxed">
                    "{currentStepData.therapistTip}"
                  </p>
                </div>

                {/* Audio or Meditation Simulator guidance */}
                {isPlayingGuide ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 bg-emerald-500/10 dark:bg-emerald-500/25 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-500/20 text-center space-y-2"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <p className="text-[10px] font-black uppercase tracking-wider font-mono">Simulating Solfeggio 528Hz Ambient Loop</p>
                    </div>
                    <div className="flex justify-center gap-1 items-end h-4 py-1">
                      <motion.div className="w-0.5 bg-emerald-500" animate={{ height: [4, 16, 4] }} transition={{ repeat: Infinity, duration: 1 }}></motion.div>
                      <motion.div className="w-0.5 bg-emerald-500" animate={{ height: [8, 4, 12, 8] }} transition={{ repeat: Infinity, duration: 0.8 }}></motion.div>
                      <motion.div className="w-0.5 bg-emerald-500" animate={{ height: [2, 14, 6, 2] }} transition={{ repeat: Infinity, duration: 1.2 }}></motion.div>
                      <motion.div className="w-0.5 bg-emerald-500" animate={{ height: [6, 12, 4, 6] }} transition={{ repeat: Infinity, duration: 0.7 }}></motion.div>
                      <motion.div className="w-0.5 bg-emerald-500" animate={{ height: [12, 6, 16, 12] }} transition={{ repeat: Infinity, duration: 0.9 }}></motion.div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-center py-1">
                    <p className="text-[9px] text-neutral-400 dark:text-neutral-500 font-mono uppercase tracking-wider">
                      Fully offline-supported sound simulation
                    </p>
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

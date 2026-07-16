import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Flame, 
  Wind, 
  Activity, 
  Compass, 
  Phone, 
  MessageCircle, 
  CalendarCheck, 
  CheckCircle2, 
  TrendingUp, 
  Heart,
  ChevronRight,
  ShieldCheck,
  Award,
  Crown
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MahipalpurSpaCopy() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'benefits' | 'russian-ritual' | 'pricing-cta'>('benefits');

  // Multi-lingual copy dictionary
  const content = {
    en: {
      tag: "Premium Delhi NCR Transit Sanctuary",
      title: "EXCLUSIVE MASSAGE & SPA RESERVATIONS IN MAHIPALPUR",
      subTitle: "Rebalance your body, revive your neural senses, and recover from travel exhaustion with Delhi NCR's top certified Russian & Siberian thermal therapist team. Centrally located in Mahipalpur near Indira Gandhi International Airport & Aerocity.",
      
      // Core Benefits headers & details
      benefitsTab: "Somatic Treatment Benefits",
      russianTab: "The Russian Spa Secret",
      bookingTab: "Direct Instant CTAs",

      head1: "MASSAGE",
      desc1: "Royal holistic session designed to melt muscular exhaustion, restore spinal posture, and lower travel stress.",
      benDesc1: [
        "Unblocks physical lymph flow and activates deep cardiovascular oxygenation.",
        "Corrects neck, spine, and lower-back pelvic alignment constraints.",
        "Triggers natural endorphin production to calm daily cognitive hustle."
      ],

      head2: "AROMA THERAPY",
      desc2: "Sensory restoration incorporating 100% pure organic botanicals to quiet brain fog and ease neural anxiety.",
      benDesc2: [
        "Uses pure oils like lavender, cooling lemongrass, and rich sandalwood.",
        "Naturally mitigates stress-induced insomnia and psychological tension.",
        "Leaves skin supple, hydrated, and protected with active organic lipids."
      ],

      head3: "DEEP TISSUE MASSAGE",
      desc3: "Rigorous physical alignment targetting deeper muscle fascia layers to dissolve post-travel posture tightness.",
      benDesc3: [
        "Focuses on chronic muscle stiffness and long-haul flight posture lock.",
        "Speeds up micro-tears healing and post-workout lactic acid drainage.",
        "Utilizes specialized elbow and forearm myofascial release strokes."
      ],

      head4: "HERBAL STEAM & SHOWER",
      desc4: "Eucalyptus-infused hot vapor mist to purify your breathing cavity followed by a high-pressure hot rain shower.",
      benDesc4: [
        "Opens blocked skin pores to expel system toxins and sweat impurities.",
        "Relieves sinus blockages and clears bronchial congestion.",
        "Energizing contrasts that elevate cardiovascular circulation instantly."
      ],

      head5: "PREMIUM SPA PACKAGES",
      desc5: "Our ultimate multi-hour wellness retreats blending custom massage sessions, body scrubs, and VIP banya access.",
      benDesc5: [
        "Includes body polishing scrubs, private sauna blocks, and targeted massage.",
        "Complimentary hot organic herbal tea and fresh mineral dynamic hydration serving.",
        "Provides priority private room selection with attached showers."
      ],

      // Russian section copy
      russianHeader: "The Siberian Touch: Premium Russian Spa Legacy",
      russianP1: "What defines an authentic Russian Spa experience? Unlike standard therapies, Russian physical therapy focuses on deep, sensory thermal heat manipulation. Incorporating ancient Euro-Asiatic stretching techniques and traditional Banya (hot mist) vapor procedures, we build customized physical therapies that heal.",
      russianP2: "Our luxury chambers feature premium thermal wood, absolute acoustic privacy, safety protocols, and deep muscular strokes by internationally qualified Russian therapists. It's the ultimate premium treatment for travelers, executives, and those seeking absolute therapeutic privacy in Delhi.",
      russianStat1: "International Certified Team",
      russianStat2: "100% Shielded VIP Cabins",
      russianStat3: "Ancient Thermal Banya Woods",

      // Call-to-action copy
      ctaHeader: "RESERVE YOUR WELLNESS HOUR INSTANTLY",
      ctaSub: "Lock in premium quality slots. High-demand weekend hours book up quickly. Select your preferred contact channel below:",
      whatsappTitle: "Book on WhatsApp",
      whatsappSub: "Get live slot confirmation in 60 seconds with our reception desk.",
      whatsappBtn: "Chat & Schedule",
      callTitle: "Direct Phone Call",
      callSub: "Speak instantly with our front desk coordinator for instant slot locking.",
      callBtn: "Call +91 9310699132",
      webTitle: "Online Interactive Booking",
      webSub: "Select rooms, addons, and calculate live transparent Indian rupee pricing below.",
      webBtn: "Scroll to Booking Tool",

      badgeSecure: "100% Secure Safe-Client Environment",
      badgeGenuine: "Zero Hidden Charges • Genuine Oils",
      badgeNear: "Located 5 Mins from Aerocity Metro"
    },
    hi: {
      tag: "प्रीमियम दिल्ली एनसीआर पारगमन अभयारण्य",
      title: "महिपालपुर में विशिष्ट बॉडी मसाज और स्पा रिजर्वेशन",
      subTitle: "दिल्ली एनसीआर की शीर्ष प्रमाणित रूसी और साइबेरियाई थर्मल थेरेपिस्ट टीम के साथ अपने शरीर को संतुलित करें, अपनी तंत्रिकाओं को पुनर्जीवित करें और यात्रा की थकान से उबरें। महिपालपुर में इंदिरा गांधी अंतर्राष्ट्रीय हवाई अड्डे और एयरोसिटी के पास केंद्रीय रूप से स्थित।",
      
      benefitsTab: "शारीरिक उपचार के लाभ",
      russianTab: "रूसी स्पा का रहस्य",
      bookingTab: "त्वरित बुकिंग चैनल",

      head1: "बॉडी मसाज",
      desc1: "मांसपेशियों की थकान दूर करने, रीढ़ की हड्डी की मुद्रा को बहाल करने और यात्रा के तनाव को कम करने के लिए डिज़ाइन किया गया शाही समग्र सत्र।",
      benDesc1: [
        "शारीरिक लिम्फ प्रवाह को सुचारू करता है और गहरे हृदय ऑक्सीजनकरण को बढ़ावा देता है।",
        "गर्दन, रीढ़ और पीठ के निचले हिस्से के संरेखण दोष को ठीक करता है।",
        "दैनिक मानसिक तनाव को शांत करने के लिए प्राकृतिक एंडोर्फिन के स्राव को उत्तेजित करता है।"
      ],

      head2: "अरोमा थेरेपी",
      desc2: "मानसिक धुंध को शांत करने और तंत्रिका संबंधी चिंता को कम करने के लिए 100% शुद्ध जैविक जड़ी-बूटियों से युक्त संवेदी बहाली।",
      benDesc2: [
        "लैवेंडर, लेमनग्रास और समृद्ध चंदन जैसे विशुद्ध प्राकृतिक तेलों का उपयोग।",
        "तनाव से प्रेरित अनिद्रा और मनोवैज्ञानिक तनाव को प्राकृतिक रूप से कम करता है।",
        "सक्रिय कार्बनिक लिपिड के साथ त्वचा को कोमल, नमीयुक्त और संरक्षित रखता है।"
      ],

      head3: "डीप टिश्यू मसाज",
      desc3: "लंबी दूरी की उड़ानों के बाद मांसपेशियों की जकड़न को दूर करने के लिए गहरी मांसपेशियों के प्रावरणी पर लक्षित भौतिक संरेखण।",
      benDesc3: [
        "पुरानी मांसपेशियों की जकड़न और खराब मुद्रा पर विशेष रूप से ध्यान केंद्रित करता है।",
        "मांसपेशियों के सूक्ष्म खिंचाव का उपचार और व्यायाम के बाद लैक्टिक एसिड संचय को रोकता है।",
        "विशेष कोहनी और अग्रभाग मायोफेशियल रिलीज थेरेपी का उपयोग।"
      ],

      head4: "हर्बल स्टीम और शावर",
      desc4: "यूकेलिप्टस से भरपूर गर्म वाष्प धुंध श्वसन तंत्र को शुद्ध करने के लिए, जिसके बाद एक उच्च दबाव वाला गर्म पानी का शावर होता है।",
      benDesc4: [
        "त्वचा के रोमकूपों को खोलता है जिससे शरीर की अशुद्धियां और विषाक्त तत्व पसीने के माध्यम से बाहर निकल जाते हैं।",
        "साइनस की रुकावटों को दूर करता है और फेफड़ों की जकड़न को साफ करता है।",
        "हृदय संचार को तुरंत बढ़ाने वाले स्फूर्तिदायक और ताज़गी भरे अहसास।"
      ],

      head5: "प्रीमियम स्पा पैकेज",
      desc5: "कस्टम मसाज सत्र, बॉडी स्क्रब और वीआईपी बान्या स्टीम रूम एक्सेस का संकलन करने वाला हमारा परम वेलनेस अनुष्ठान।",
      benDesc5: [
        "बॉडी पॉलिशिंग स्क्रब, निजी सौना ब्लॉक और लक्षित मालिश शामिल है।",
        "निःशुल्क गर्म जैविक हर्बल चाय और ताज़ा खनिज वाटर सेवन सेवा।",
        "अटैच शावर के साथ प्राथमिकता वाले निजी लक्जरी रूम प्रदान करता है।"
      ],

      russianHeader: "साइबेरियाई स्पर्श: प्रीमियम रशियन स्पा विरासत",
      russianP1: "एक प्रामाणिक रूसी स्पा अनुभव को क्या परिभाषित करता है? सामान्य उपचारों के विपरीत, रूसी शारीरिक उपचार गहरे, संवेदी थर्मल हीट हेरफेर पर केंद्रित होते हैं। प्राचीन यूरो-एशियाई स्ट्रेचिंग तकनीकों और पारंपरिक बान्या (गर्म भाप) वाष्प प्रक्रियाओं को शामिल करते हुए, हम अनुकूलित शारीरिक उपचार प्रदान करते हैं।",
      russianP2: "हमारे लक्जरी केबिनों में प्रीमियम थर्मल लकड़ी, पूर्ण ध्वनिक गोपनीयता, सुरक्षा प्रोटोकॉल और अंतरराष्ट्रीय स्तर पर योग्य रूसी थेरेपिस्ट द्वारा गहरी मालिश की सुविधा है। यह यात्रियों, अधिकारियों और दिल्ली में पूर्ण गोपनीयता चाहने वालों के लिए सर्वोत्तम प्रीमियम उपचार है।",
      russianStat1: "अंतरराष्ट्रीय प्रमाणित टीम",
      russianStat2: "100% सुरक्षित और वीआईपी केबिन",
      russianStat3: "प्राचीन थर्मल बान्या वुड्स",

      ctaHeader: "अपना वेलनेस सत्र तुरंत बुक करें",
      ctaSub: "प्रीमियम गुणवत्ता वाले स्लॉट लॉक करें। सप्ताहांत में मांग अधिक रहती है, स्लॉट जल्दी बुक होते हैं। अपनी पसंद का संपर्क माध्यम चुनें:",
      whatsappTitle: "व्हाट्सएप पर बुक करें",
      whatsappSub: "हमारे रिसेप्शन डेस्क के साथ केवल 60 सेकंड में लाइव स्लॉट की पुष्टि प्राप्त करें।",
      whatsappBtn: "चैट करें और बुक करें",
      callTitle: "सीधा फोन कॉल",
      callSub: "स्लॉट तुरंत लॉक करने के लिए हमारे फ्रंट डेस्क समन्वयक से सीधे बात करें।",
      callBtn: "कॉल करें: +91 9310699132",
      webTitle: "ऑनलाइन इंटरैक्टिव बुकिंग",
      webSub: "नीचे दिए गए बुकिंग टूल से कमरे, ऐडऑन्स चुनें और पारदर्शी भारतीय रुपये में कीमतों की गणना करें।",
      webBtn: "बुकिंग टूल पर जाएं",

      badgeSecure: "100% सुरक्षित और अनुकूल ग्राहक वातावरण",
      badgeGenuine: "कोई अतिरिक्त शुल्क नहीं • शुद्ध प्राकृतिक तेल",
      badgeNear: "एयरोसिटी मेट्रो स्टेशन से मात्र 5 मिनट दूर"
    }
  };

  const t = content[language === 'hi' ? 'hi' : 'en'];

  // Smooth scroll helper to direct-scroll user to booking form element
  const scrollToBookingDashboard = () => {
    const element = document.getElementById('interactive-dashboard-workspace');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="mahipalpur-spa-copywriting-section" className="w-full bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800/80 rounded-3xl overflow-hidden shadow-xs text-left transition-all duration-300">
      
      {/* Visual Header Banner styled as an editorial presentation Card */}
      <div className="bg-linear-to-br from-neutral-50 to-neutral-100/50 dark:from-neutral-950 dark:to-neutral-900/40 p-6 md:p-8 border-b border-neutral-200/60 dark:border-neutral-850 relative">
        <div className="absolute top-0 right-0 w-[200px] h-full bg-linear-to-l from-rose-500/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-1.5 text-[10px] md:text-xs font-mono font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>{t.tag}</span>
        </div>

        <h2 className="text-xl md:text-3xl font-black text-neutral-950 dark:text-white font-display uppercase tracking-tight leading-none">
          {t.title}
        </h2>
        <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed max-w-4xl">
          {t.subTitle}
        </p>

        {/* Section Navigation Tabs for interactive engagement */}
        <div className="flex gap-2.5 mt-6 border-b border-neutral-200 dark:border-neutral-800 pb-0.5 overflow-x-auto whitespace-nowrap scrollbar-none">
          <button
            onClick={() => setActiveTab('benefits')}
            className={`pb-2.5 text-xs font-bold transition-all border-b-2 px-1 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'benefits' 
                ? 'border-neutral-950 dark:border-white text-neutral-950 dark:text-white' 
                : 'border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            {t.benefitsTab}
          </button>
          
          <button
            onClick={() => setActiveTab('russian-ritual')}
            className={`pb-2.5 text-xs font-bold transition-all border-b-2 px-1 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'russian-ritual' 
                ? 'border-neutral-950 dark:border-white text-neutral-950 dark:text-white' 
                : 'border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300'
            }`}
          >
            <Crown className="w-3.5 h-3.5 text-amber-500" />
            {t.russianTab}
          </button>

          <button
            onClick={() => setActiveTab('pricing-cta')}
            className={`pb-2.5 text-xs font-bold transition-all border-b-2 px-1 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'pricing-cta' 
                ? 'border-neutral-950 dark:border-white text-neutral-950 dark:text-white' 
                : 'border-transparent text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300'
            }`}
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            {t.bookingTab}
          </button>
        </div>
      </div>

      {/* Main Content Pane */}
      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: Core Somatic treatment benefits copy layout */}
          {activeTab === 'benefits' && (
            <motion.div
              key="benefits-grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* 1. Royal General Massage Card */}
                <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-200/50 dark:border-neutral-850 flex flex-col justify-between transition-all hover:border-neutral-350 dark:hover:border-neutral-800">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-[9px] font-bold">01</span>
                      <h4 className="text-xs font-black font-mono tracking-wider text-orange-600 dark:text-orange-400">{t.head1}</h4>
                    </div>
                    <p className="text-[11px] font-medium leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.desc1}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-neutral-200/50 dark:border-neutral-850">
                      {t.benDesc1.map((item, idx) => (
                        <li key={idx} className="text-[10px] text-neutral-600 dark:text-neutral-300 flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 className="w-3 h-3 text-orange-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 2. Aroma Therapy Card */}
                <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-200/50 dark:border-neutral-850 flex flex-col justify-between transition-all hover:border-neutral-350 dark:hover:border-neutral-800">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 font-mono text-[9px] font-bold">02</span>
                      <h4 className="text-xs font-black font-mono tracking-wider text-rose-600 dark:text-rose-400">{t.head2}</h4>
                    </div>
                    <p className="text-[11px] font-medium leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.desc2}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-neutral-200/50 dark:border-neutral-850">
                      {t.benDesc2.map((item, idx) => (
                        <li key={idx} className="text-[10px] text-neutral-600 dark:text-neutral-300 flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 className="w-3 h-3 text-rose-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 3. Deep Tissue Massage Card */}
                <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-200/50 dark:border-neutral-850 flex flex-col justify-between transition-all hover:border-neutral-350 dark:hover:border-neutral-800">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-[9px] font-bold">03</span>
                      <h4 className="text-xs font-black font-mono tracking-wider text-indigo-600 dark:text-indigo-400">{t.head3}</h4>
                    </div>
                    <p className="text-[11px] font-medium leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.desc3}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-neutral-200/50 dark:border-neutral-850">
                      {t.benDesc3.map((item, idx) => (
                        <li key={idx} className="text-[10px] text-neutral-600 dark:text-neutral-300 flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 className="w-3 h-3 text-indigo-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 4. Steam Room & Hot Shower Card */}
                <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-200/50 dark:border-neutral-850 flex flex-col justify-between transition-all hover:border-neutral-350 dark:hover:border-neutral-800">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 font-mono text-[9px] font-bold">04</span>
                      <h4 className="text-xs font-black font-mono tracking-wider text-teal-600 dark:text-teal-400">{t.head4}</h4>
                    </div>
                    <p className="text-[11px] font-medium leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.desc4}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-neutral-200/50 dark:border-neutral-850">
                      {t.benDesc4.map((item, idx) => (
                        <li key={idx} className="text-[10px] text-neutral-600 dark:text-neutral-300 flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 className="w-3 h-3 text-teal-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 5. Premium Retreat Packes Card */}
                <div className="md:col-span-2 lg:col-span-2 p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/45 border border-neutral-200/50 dark:border-neutral-850 flex flex-col justify-between transition-all hover:border-neutral-350 dark:hover:border-neutral-800">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-[9px] font-bold">05</span>
                      <h4 className="text-xs font-black font-mono tracking-wider text-amber-600 dark:text-amber-400">{t.head5}</h4>
                    </div>
                    <p className="text-[11px] font-medium leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.desc5}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2.5 border-t border-neutral-200/50 dark:border-neutral-850">
                      {t.benDesc5.map((item, idx) => (
                        <div key={idx} className="text-[10px] text-neutral-600 dark:text-neutral-300 flex items-start gap-1.5 leading-relaxed bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-2.5 rounded-lg">
                          <CheckCircle2 className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: Siberian & Russian Spa Traditional Legacy description */}
          {activeTab === 'russian-ritual' && (
            <motion.div
              key="russian-legacy"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2 text-amber-500 font-mono text-xs font-bold uppercase tracking-wide">
                  <Crown className="w-4 h-4" />
                  <span>Siberian Elite Rituals</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold font-display text-neutral-900 dark:text-white uppercase tracking-tight">
                  {t.russianHeader}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {t.russianP1}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {t.russianP2}
                </p>

                {/* Bullet tags */}
                <div className="flex flex-wrap gap-2.5 pt-3">
                  <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-850 text-[10px] font-mono text-neutral-600 dark:text-neutral-300 rounded-full border border-neutral-200/60 dark:border-neutral-800">
                    Siberian Pine & Birch Oils
                  </span>
                  <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-850 text-[10px] font-mono text-neutral-600 dark:text-neutral-300 rounded-full border border-neutral-200/60 dark:border-neutral-800">
                    Premium Aerocity Transit Cabins
                  </span>
                  <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-850 text-[10px] font-mono text-neutral-600 dark:text-neutral-300 rounded-full border border-neutral-200/60 dark:border-neutral-800">
                    Traditional Russian Banya Steam Room
                  </span>
                </div>
              </div>

              {/* Stats column with aesthetic pairings */}
              <div className="lg:col-span-4 bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/60 dark:border-neutral-850 space-y-5">
                <div className="space-y-1">
                  <p className="text-[20px] font-black font-display text-rose-500">100%</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">{t.russianStat1}</p>
                </div>
                <div className="border-t border-neutral-200/60 dark:border-neutral-850 pt-3 space-y-1">
                  <p className="text-[20px] font-black font-display text-emerald-500">SECURE</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">{t.russianStat2}</p>
                </div>
                <div className="border-t border-neutral-200/60 dark:border-neutral-850 pt-3 space-y-1">
                  <p className="text-[20px] font-black font-display text-amber-500">AUTHENTIC</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">{t.russianStat3}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Conversion action booking grid */}
          {activeTab === 'pricing-cta' && (
            <motion.div
              key="cta-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="text-center md:text-left">
                <h3 className="text-sm font-mono font-bold text-rose-500 uppercase tracking-widest">
                  {t.ctaHeader}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                  {t.ctaSub}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Route A: WhatsApp Smart Dispatcher */}
                <div className="bg-neutral-50 dark:bg-neutral-950/50 p-5 rounded-2xl border border-neutral-200/60 dark:border-neutral-850 flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                        <MessageCircle className="w-5 h-5 font-bold animate-pulse" />
                      </span>
                      <h4 className="text-xs font-extrabold text-neutral-900 dark:text-white font-display">
                        {t.whatsappTitle}
                      </h4>
                    </div>
                    <p className="text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.whatsappSub}
                    </p>
                  </div>
                  
                  <div className="pt-4">
                    <a
                      href="https://wa.me/919310699132?text=Hello%20Russian%20Spa!%2520I%2520would%2520like%2520to%2520reserve%2520a%2520Massage%2520or%2520Steam%2520session%2520at%2520your%2520Mahipalpur%2520/%2520Aerocity%2520branch.%2520Please%2520confirm%2520current%2520slot%2520availability%2520for%2520today."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold shadow-md hover:shadow-emerald-500/10 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.whatsappBtn}</span>
                    </a>
                  </div>
                </div>

                {/* Route B: Direct Telefon Call Hotline */}
                <div className="bg-neutral-50 dark:bg-neutral-950/50 p-5 rounded-2xl border border-neutral-200/60 dark:border-neutral-850 flex flex-col justify-between hover:border-rose-500/30 transition-all duration-300">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-rose-500/10 text-rose-500">
                        <Phone className="w-5 h-5" />
                      </span>
                      <h4 className="text-xs font-extrabold text-neutral-900 dark:text-white font-display">
                        {t.callTitle}
                      </h4>
                    </div>
                    <p className="text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.callSub}
                    </p>
                  </div>
                  
                  <div className="pt-4">
                    <a
                      href="tel:+919310699132"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-100 rounded-xl text-xs font-semibold shadow-md transition-all cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t.callBtn}</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Footer Trust bar */}
        <div className="mt-8 pt-5 border-t border-neutral-200/50 dark:border-neutral-800 flex flex-wrap gap-4 items-center justify-between text-[11px] font-mono text-neutral-400">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{t.badgeSecure}</span>
          </div>
          <div className="flex items-center gap-1">
            <Award className="w-4 h-4 text-amber-500" />
            <span>{t.badgeGenuine}</span>
          </div>
          <div className="flex items-center gap-1">
            <Compass className="w-4 h-4 text-rose-500" />
            <span>{t.badgeNear}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

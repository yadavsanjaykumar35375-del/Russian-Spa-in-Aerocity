import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi';

interface TranslationDictionary {
  [key: string]: {
    en: string;
    hi: string;
  };
}

export const translations: TranslationDictionary = {
  // Brand Header
  brandTitle: {
    en: 'RUSSIAN SPA',
    hi: 'रशियन स्पा'
  },
  brandLocation: {
    en: 'Aerocity Delhi',
    hi: 'एयरोसिटी दिल्ली'
  },
  brandSub: {
    en: 'Premier Aromatherapy, Body Massages & Detox Steam',
    hi: 'प्रीमियर अरोमाथेरेपी, बॉडी मसाज और डिटॉक्स स्टीम'
  },
  whatsappText: {
    en: 'WhatsApp: 9310699132',
    hi: 'व्हाट्सएप: 9310699132'
  },
  syncing: {
    en: 'Syncing...',
    hi: 'सिंक हो रहा है...'
  },
  profileTitle: {
    en: 'Client',
    hi: 'ग्राहक'
  },

  // Sections or core navigation
  exclusivePackages: {
    en: 'SIBERIAN WELLNESS EXPERIENCE & RITUALS',
    hi: 'साइबेरियन वेलनेस अनुभव और अनुष्ठान'
  },
  exclusivePackagesSub: {
    en: 'Indulge in authentic thermal therapies and precision physical layouts carefully tailored for active city lifestyles.',
    hi: 'सक्रिय शहरी जीवन शैली के लिए विशेष रूप से तैयार किए गए प्रामाणिक थर्मल थेरेपी और सटीक शारीरिक लेआउट का आनंद लें।'
  },
  pricingTitle: {
    en: 'AUTHENTIC THERAPEUTIC RITUALS & PRICE LIST',
    hi: 'प्रामाणिक चिकित्सीय अनुष्ठान और मूल्य सूची'
  },
  pricingSub: {
    en: 'Full transparency of pricing for both Aerocity flagship and Mahipalpur transit locations. No hidden surcharges.',
    hi: 'एयरोसिटी फ्लैगशिप और महिपालपुर ट्रांजिट दोनों स्थानों के लिए मूल्य निर्धारण की पूर्ण पारदर्शिता। कोई छिपा हुआ अतिरिक्त शुल्क नहीं।'
  },

  // Buttons & Controls
  bookNowBtn: {
    en: 'Reserve Appointment',
    hi: 'अपॉइंटमेंट बुक करें'
  },
  learnMoreBtn: {
    en: 'Explore Rituals',
    hi: 'अनुष्ठान देखें'
  },
  calculateTherapyBtn: {
    en: 'Calculate Personalized Price',
    hi: 'व्यक्तिगत मूल्य की गणना करें'
  },
  languageToggleSuccess: {
    en: 'Language changed to English successfully.',
    hi: 'सफलतापूर्वक भाषा बदलकर हिंदी कर दी गई है।'
  },

  // Location Map labels
  locationLabel: {
    en: 'LOCATION DEVIATION GATES',
    hi: 'स्थान विचलन द्वार'
  },
  locationTitle: {
    en: 'DISCOVER SIBERIAN SANCTUM BRANCHES IN DELHI',
    hi: 'दिल्ली में साइबेरियन सैंक्टम शाखाओं की खोज करें'
  },
  locationSub: {
    en: 'Easy highway transit access near Indira Gandhi International Airport and central Delhi business hubs.',
    hi: 'इंदिरा गांधी अंतर्राष्ट्रीय हवाई अड्डे और मध्य दिल्ली के व्यावसायिक केंद्रों के पास आसान राजमार्ग पारगमन पहुंच।'
  },

  // Meets Therapists Section
  therapistLabel: {
    en: 'CERTIFIED LUXURY PRACTITIONERS',
    hi: 'प्रमाणित लक्जरी चिकित्सक'
  },
  therapistTitle: {
    en: 'MEET OUR SENIOR RUSSIAN THERAPISTS',
    hi: 'हमारे वरिष्ठ रूसी थेरेपिस्ट से मिलें'
  },
  therapistSub: {
    en: 'Every physical therapist undergoes active background clearance and brings exceptional knowledge of Northern banya vapor alignments.',
    hi: 'प्रत्येक भौतिक चिकित्सक सक्रिय पृष्ठभूमि मंजूरी से गुजरता है और उत्तरी बान्या वाष्प संरेखण का असाधारण ज्ञान लाता है।'
  },

  // Booking history section
  historyLabel: {
    en: 'PERSONAL SOMATIC DASHBOARD',
    hi: 'व्यक्तिगत दैहिक डैशबोर्ड'
  },
  historyTitle: {
    en: 'ACTIVE APPOINTMENT TRACKING & BILLING',
    hi: 'सक्रिय अपॉइंटमेंट ट्रैकिंग और बिलिंग'
  },
  historySub: {
    en: 'Monitor booked session state, current reward loyalty tier balances, and download past thermal detox invoices natively.',
    hi: 'बुक किए गए सत्र की स्थिति, वर्तमान इनाम लॉयल्टी टियर बैलेंस की निगरानी करें और पिछले थर्मल डिटॉक्स चालान को मूल रूप से डाउनलोड करें।'
  },

  // Booking Reminder Section
  reminderLabel: {
    en: 'Appointment Care & Client Reliability Hub',
    hi: 'अपॉइंटमेंट केयर और क्लाइंट विश्वसनीयता हब'
  },
  reminderTitle: {
    en: 'SIBERIAN SESSION RETENTION REMINDER',
    hi: 'साइबेरियन सत्र प्रतिधारण अनुस्मारक'
  },
  reminderSub: {
    en: 'Lock in your selected session parameters by securing browser alarm alerts and instant cal-synchronization.',
    hi: 'ब्राउज़र अलार्म अलर्ट और त्वरित कैलेंडर-सिंक्रनाइज़ेशन सुरक्षित करके अपने चयनित सत्र मापदंडों को लॉक करें।'
  },

  // Gift Card System Section
  giftLabel: {
    en: 'GIFTING EMPIRE OF HEALTH & STEAM',
    hi: 'स्वास्थ्य और स्टीम का उपहार साम्राज्य'
  },
  giftTitle: {
    en: 'SIBERIAN HOLISTIC GIFT CARDS STUDIO',
    hi: 'साइबेरियन होलिस्टिक गिफ्ट कार्ड स्टूडियो'
  },
  giftSub: {
    en: 'Surprise counterparts, business partners, or family members with digital wellness credits instantly redeemable at our banya locations.',
    hi: 'हमारे बान्या स्थानों पर तुरंत भुनाए जाने वाले डिजिटल वेलनेस क्रेडिट के साथ अपने समकक्षों, व्यावसायिक भागीदारों या परिवार के सदस्यों को आश्चर्यचकित करें।'
  },

  // Spa Day Checklist
  checklistLabel: {
    en: 'Immersion Preparation Protocol',
    hi: 'विसर्जन तैयारी प्रोटोकॉल'
  },
  checklistTitle: {
    en: 'PRE-MASSAGE TIPS & SIBERIAN BANYA CHECKLIST',
    hi: 'मसाज से पहले की युक्तियां और साइबेरियन बान्या चेकलिस्ट'
  },
  checklistSub: {
    en: 'Optimize alignment outcomes by adhering to clinical hydration levels, light meal restrictions, and traditional dress guidelines.',
    hi: 'नैदानिक हाइड्रेशन स्तर, हल्के भोजन प्रतिबंधों और पारंपरिक पोशाक दिशानिर्देशों का पालन करके संरेखण परिणामों को अनुकूलित करें।'
  },

  // FAQ section
  faqLabel: {
    en: 'VERIFIED TRUTH DATABASE & FAQS',
    hi: 'सत्यापित सत्य डेटाबेस और अक्सर पूछे जाने वाले प्रश्न'
  },
  faqTitle: {
    en: 'RELIABILITY & APPOINTMENT FAQ',
    hi: 'विश्वसनीयता और अपॉइंटमेंट अक्सर पूछे जाने वाले प्रश्न'
  },
  faqSub: {
    en: 'Everything you need to verify about therapist certification, private showers, banya thermal regulations, and booking policies.',
    hi: 'थेरेपिस्ट प्रमाणन, निजी शावर, बान्या थर्मल नियमों और बुकिंग नीतियों के बारे में सत्यापित करने के लिए आवश्यक सब कुछ।'
  },

  // Assessment section
  assessmentLabel: {
    en: 'AUTONOMIC ADVISORY SURVEY',
    hi: 'स्वायत्त सलाहकार सर्वेक्षण'
  },
  assessmentTitle: {
    en: 'WELLNESS THERAPY RECOMMENDER & QUIZ',
    hi: 'वेलनेस थेरेपी अनुशंसक और प्रश्नोत्तरी'
  },
  assessmentSub: {
    en: 'Receive personalized biological treatment recommendations based on your active stress, physical posture, and heat tolerances.',
    hi: 'अपने सक्रिय तनाव, शारीरिक मुद्रा और गर्मी सहनशीलता के आधार पर व्यक्तिगत जैविक उपचार सिफारिशें प्राप्त करें।'
  },

  // Interactive Calculator
  calculatorLabel: {
    en: 'DYNAMIC QUOTATION ENGINE',
    hi: 'गतिशील उद्धरण इंजन'
  },
  calculatorTitle: {
    en: 'CUSTOM THERAPY PRICE & DURATION ESTIMATOR',
    hi: 'कस्टम थेरेपी मूल्य और अवधि अनुमानक'
  },
  calculatorSub: {
    en: 'Select desired base programs and exclusive thermal addons to preview exact pricing in real Indian Rupees dynamically.',
    hi: 'वास्तविक भारतीय रुपये में सटीक मूल्य निर्धारण का गतिशील रूप से पूर्वावलोकन करने के लिए वांछित आधार कार्यक्रम और विशिष्ट थर्मल ऐडऑन चुनें।'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('spa-display-language') as Language;
      if (saved === 'en' || saved === 'hi') {
        return saved;
      }
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spa-display-language', lang);
    }
  };

  const t = (key: string): string => {
    const entry = translations[key];
    if (!entry) {
      return key; // Fallback to key index
    }
    return entry[language] || entry['en'];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

import { SpaService, ServiceAddon, ReviewItem } from '../types';

const luxurySpaBanner = '/src/assets/images/luxury_spa_banner_1781193061094.jpg';
const bodyMassageSession = '/src/assets/images/body_massage_session_1781193082753.jpg';
const steamSaunaCabin = '/src/assets/images/steam_sauna_cabin_1781193098003.jpg';
const hotStoneAroma = '/src/assets/images/hot_stone_aroma_1781193112355.jpg';

export const SPA_SERVICES: SpaService[] = [
  {
    id: 'full-body',
    name: 'Royal Full Body Massage',
    duration: 60,
    basePrice: 1999,
    description: 'A luxurious signature holistic session incorporating medium pressure strokes, therapeutic balms, and natural pressure point triggers to melt away full-body fatigue.',
    benefits: ['Relieves tension', 'Enhances blood circulation', 'Reduces physical fatigue', 'Unblocks natural energy pathways'],
    iconName: 'Sparkles',
    category: 'massage',
    popular: true,
    imageUrl: bodyMassageSession,
    demandStatus: 'Top Rated'
  },
  {
    id: 'aroma-therapy',
    name: 'Uplifting Aroma Therapy',
    duration: 75,
    basePrice: 2499,
    description: 'Indulge your senses with customized aromatherapy oils (lavender, lemongrass, sandalwood) diffused into the air and massaged gently into the skin to calm neural systems.',
    benefits: ['Deep sensory peace', 'Alleviates insomnia & stress', 'Fights mental fog', 'Moisturizes skin with rich organic lipids'],
    iconName: 'Flower',
    category: 'therapy',
    imageUrl: hotStoneAroma
  },
  {
    id: 'deep-tissue',
    name: 'Targeted Deep Tissue Massage',
    duration: 60,
    basePrice: 2299,
    description: 'Intense trigger-point pressure designed to penetrate deep muscle tissue fibres, breaking down dense knots, chronic stiffness, and post-workout lactic acid buildup.',
    benefits: ['Breaks down dense knots', 'Enhances joint flexibility', 'Speeds athletic muscle recovery', 'Targets chronic posture pain'],
    iconName: 'Activity',
    category: 'massage',
    popular: true,
    imageUrl: bodyMassageSession,
    demandStatus: 'Specialist'
  },
  {
    id: 'steam-shower',
    name: 'Herbal Steam & Detox Shower',
    duration: 30,
    basePrice: 899,
    description: 'Immerse yourself in hot moisture infused with eucalyptus and mint vapor, clearing respiratory cavities, followed by a refreshing high-pressure warm rain shower.',
    benefits: ['Opens blocked skin pores', 'Expels deep sweat toxins', 'Supports respiratory relief', 'Refreshes mind & body instantly'],
    iconName: 'Wind',
    category: 'steam',
    imageUrl: steamSaunaCabin
  },
  {
    id: 'premium-package-royal',
    name: 'Russian Elite Premium Aerocity Package',
    duration: 120,
    basePrice: 4499,
    description: 'The ultimate royal ritual at the famous Russian Spa in Aerocity. Combines the targeted Deep Tissue Massage, premium Aroma Therapy, specialized herbal full-body scrub, and private Eucalyptus Steam Session.',
    benefits: ['Complete premium full-body detoxification', 'Ultimate neural relaxation', 'Complimentary detox premium tea serving', 'Full private modern steam room usage'],
    iconName: 'Crown',
    category: 'package',
    popular: true,
    imageUrl: luxurySpaBanner,
    demandStatus: 'Top Rated'
  }
];

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: 'hot-stone',
    name: 'Volcanic Hot Stones addition',
    price: 499,
    duration: 15,
    description: 'Smooth, heated basalt stones placed strategically along your spine and palm meridians to draw out deep muscle cold.'
  },
  {
    id: 'facial-gold',
    name: '24K Gold Refining Scrub',
    price: 799,
    duration: 20,
    description: 'A micro-exfoliator made with natural elements and 24K gold serum to restore high-contrast facial brightness.'
  },
  {
    id: 'foot-reflex',
    name: 'Acupressure Foot Spa Treatment',
    price: 399,
    duration: 15,
    description: 'A short dedicated pressure session focused entirely on foot reflex mapping for overall organ stimulation.'
  }
];

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Devendra Yadav',
    rating: 5,
    comment: 'Exceptional full body massage experience! The Therapist was quiet, professional, and targeted all my lower back pain. The hot herbal steam afterwards made it perfect. Highly recommend the Mahipalpur branch.',
    serviceUsed: 'Royal Full Body Massage',
    date: 'Yesterday'
  },
  {
    id: 'rev-2',
    author: 'Nisha Sharma',
    rating: 5,
    comment: 'The Aroma Therapy with lavender oil helped me sleep like a baby. Extremely clean state-of-the-art steam rooms and a very peaceful, cozy ambiance. Light/dark settings on their web portal were so clean too!',
    serviceUsed: 'Uplifting Aroma Therapy',
    date: '3 days ago'
  },
  {
    id: 'rev-3',
    author: 'Vikram Grover',
    rating: 5,
    comment: 'Hands down the best Deep Tissue Therapy in Mahipalpur Delhi region. Perfect choice for post-gym soreness. Extremely courteous check-in desk, and the booking tool calculated the prices flawlessly.',
    serviceUsed: 'Targeted Deep Tissue Massage',
    date: '1 week ago'
  }
];

export const AVAILABLE_SLOTS = [
  '09:00 AM - 10:30 AM',
  '10:30 AM - 12:00 PM',
  '12:00 PM - 01:30 PM',
  '01:30 PM - 03:00 PM',
  '03:00 PM - 04:30 PM',
  '04:30 PM - 06:00 PM',
  '06:00 PM - 07:30 PM',
  '07:30 PM - 09:00 PM'
];

import heroGymVideo from '../../images/gemini_generated_video_b8efc083.mp4';
import officialSaicusLogo from '../../images/saicus-logo.png';
import reviewVideo01 from '../../images/saicus-review-01.mp4';
import reviewVideo02 from '../../images/saicus-review-02.mp4';
import reviewVideo03 from '../../images/saicus-review-03.mp4';
import gmapsFloorStrengthImg from '../../images/saicus-vip-chowk-01.jpg';
import gmapsCafeLoungeImg from '../../images/saicus-vip-chowk-02.jpg';
import gmapsCardioTreadmillsImg from '../../images/saicus-vip-chowk-03.jpg';
import gmapsReceptionCounterImg from '../../images/saicus-vip-chowk-04.jpg';
import gmapsSkiErgFunctionalImg from '../../images/saicus-vip-chowk-05.jpg';
import gmapsSpinStudioImg from '../../images/saicus-vip-chowk-06.jpg';
import gmapsConsultationOfficeImg from '../../images/saicus-vip-chowk-07.jpg';
import gmapsSculptureFloorImg from '../../images/saicus-vip-chowk-08.jpg';
import gmapsLockerSuiteImg from '../../images/saicus-vip-chowk-09.jpg';
import gmapsRecreationLoungeImg from '../../images/saicus-vip-chowk-10.jpg';
import snGroupAerobicsImg from '../../images/saicus-shankar-nagar-01.jpg';
import snFreeWeightsImg from '../../images/saicus-shankar-nagar-02.jpg';
import snStudioSessionImg from '../../images/saicus-shankar-nagar-03.jpg';
import snBuildingExteriorImg from '../../images/saicus-shankar-nagar-04.jpg';
import snBacklitStageClassImg from '../../images/saicus-shankar-nagar-05.jpg';

/*
 * Original branch photography and hero video fetched from Saicus Fitness
 * Google Maps listings (VIP Chowk & Shankar Nagar, Raipur) and stored in /images.
 */

export interface FacilityZone {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  areaSqFt: string;
  capacity: string;
  image: string;
  alt: string;
  description: string;
  equipment: string[];
}

export interface TrainingSession {
  id: string;
  time: string;
  duration: string;
  title: string;
  category: 'Strength' | 'Conditioning' | 'Mobility';
  coach: string;
  intensity: string;
  spotsLeft: number;
}

export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  quarterlyPrice: number;
  annualPrice: number;
  recommended?: boolean;
  features: string[];
}

export interface TrainerProfile {
  id: string;
  initials: string;
  name: string;
  role: string;
  specialty: 'Strength' | 'Conditioning' | 'Mobility';
  bio: string;
  experience: string;
  certifications: string;
  shift: string;
}

export interface ProgressEntry {
  id: string;
  date: string;
  weightKg: number;
  squatKg: number;
  benchKg: number;
  deadliftKg: number;
  note: string;
}

export interface GymChallenge {
  id: string;
  title: string;
  category: 'Consistency' | 'Strength' | 'Endurance';
  duration: string;
  targetCount: number;
  unitLabel: string;
  description: string;
  reward: string;
}

export interface FloorTimingSlot {
  id: string;
  window: string;
  label: string;
  bestFor: string;
  coachesOnFloor: number;
  crowdLevel: 'Light' | 'Moderate' | 'Peak';
}

export type BranchId = 'VIP Chowk' | 'Shankar Nagar';

export interface BranchProfile {
  id: string;
  branchTag: BranchId;
  name: string;
  floorLabel: string;
  areaSize: string;
  address: string;
  phoneNumbers: string[];
  plusOrCode: string;
  mapsUrl: string;
  latitude: number;
  longitude: number;
  mapQuery: string;
  mapFallbackQuery: string;
  parkingNote: string;
  rating: number;
  reviewCount: number;
  hoursSummary: string;
  dailyHours: {days: string; hours: string}[];
  ratingBreakdown: {stars: number; count: number; percent: number}[];
  amenities: string[];
  landmarks: NearbyLandmark[];
}

export interface GalleryItem {
  id: string;
  branch: BranchId;
  src: string;
  alt: string;
  title: string;
  caption: string;
  zone: 'Strength Floor' | 'Cardio Deck' | 'Turf Track' | 'Recovery & Coaching';
  dimensions: string;
}

export interface MemberReview {
  id: string;
  branch: BranchId;
  author: string;
  role: string;
  tenure: string;
  topic: 'Equipment' | 'Coaching' | 'Cleanliness' | 'Timing';
  rating: number;
  date: string;
  comment: string;
}

export interface NearbyLandmark {
  name: string;
  distance: string;
  note: string;
}

export const BRANCH_INFO = {
  name: 'Saicus Fitness',
  brandTitle: 'Saicus House of Wellness',
  established: '2017',
  founder: 'Lalitesh Choudhary',
  website: 'https://www.saicusfitness.com',
  instagramUrl: 'https://www.instagram.com/saicusfitness/',
  facebookUrl: 'https://www.facebook.com/saicusfitness/',
  branch: 'VIP Chowk Branch',
  floor: 'Floor 7 · Lalganga Currency Tower',
  rating: 4.9,
  reviewCount: 385,
  addressLine1: '7th Floor, Lalganga Currency Tower',
  addressLine2: 'VIP Chowk, opp. Babylon Tower, Raipur, Chhattisgarh 492001',
  fullAddress:
    '7th Floor, Currency Tower, VIP Chowk, opp. Babylon tower, Raipur, Chhattisgarh 492001',
  plusCode: '6MQH+8J Raipur, Chhattisgarh',
  phoneDisplay: '+91 70002 74845',
  whatsappNumber: '917000274845',
  hoursSummary: 'Open · Closes 11 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=6MQH%2B8J+Raipur+Chhattisgarh',
  dailyHours: [
    {days: 'Monday – Saturday', hours: '5:30 AM – 11:00 PM'},
    {days: 'Sunday', hours: '7:00 AM – 11:00 PM'},
    {days: 'Public Holidays', hours: '7:00 AM – 9:00 PM'},
  ],
};

export const BRANCH_LOCATIONS: BranchProfile[] = [
  {
    id: 'vip-chowk',
    branchTag: 'VIP Chowk',
    name: 'VIP Chowk Branch',
    floorLabel: '7th Floor · Lalganga Currency Tower',
    areaSize: '~20,000 sq. ft.',
    address:
      '7th Floor, Currency Tower, VIP Chowk, opp. Babylon tower, Raipur, Chhattisgarh 492001',
    phoneNumbers: ['+91 70002 74845'],
    plusOrCode: 'Plus Code: 6MQH+8J Raipur, Chhattisgarh',
    mapsUrl:
      'https://www.google.com/maps/place/Saicus+Fitness+(+VIP+Chowk+Branch+)/@21.2383468,81.6790309,17z',
    latitude: 21.2383468,
    longitude: 81.6790309,
    mapQuery: 'Saicus Fitness VIP Chowk Lalganga Currency Tower Raipur',
    mapFallbackQuery: 'Lalganga Currency Tower VIP Chowk Raipur',
    parkingNote: 'Opposite Babylon Tower · Basement & tower parking available',
    rating: 4.9,
    reviewCount: 385,
    hoursSummary: 'Open · Closes 11 PM',
    dailyHours: [
      {days: 'Monday – Saturday', hours: '5:30 AM – 11:00 PM'},
      {days: 'Sunday', hours: '7:00 AM – 11:00 PM'},
      {days: 'Public Holidays', hours: '7:00 AM – 9:00 PM'},
    ],
    ratingBreakdown: [
      {stars: 5, count: 356, percent: 92},
      {stars: 4, count: 24, percent: 6},
      {stars: 3, count: 3, percent: 1},
      {stars: 2, count: 1, percent: 0.5},
      {stars: 1, count: 1, percent: 0.5},
    ],
    amenities: [
      'Imported Heavy Strength Machines & 6 Olympic Power Racks',
      'Skyline Cardio Deck & 20m Indoor Sprint Turf',
      'Dedicated Posing Room & Concept2 Ergometers',
      'Digital Smart-Lockers, Showers, Towels & Member Wi-Fi',
    ],
    landmarks: [
      {
        name: 'Babylon Tower',
        distance: 'Directly Opposite · 1 min walk',
        note: 'Cross VIP Chowk junction to Currency Tower main lobby',
      },
      {
        name: 'VIP Chowk Junction',
        distance: '100 m · Main Circle',
        note: 'Direct access from VIP Road & GE Road corridor',
      },
      {
        name: 'Magneto The Mall',
        distance: '4 min drive · 1.6 km',
        note: 'Towards Labhandih / GE Road side',
      },
      {
        name: 'Telibandha Talab (Marine Drive)',
        distance: '6 min drive · 2.4 km',
        note: 'Fast morning & evening commute route',
      },
    ],
  },
  {
    id: 'shankar-nagar',
    branchTag: 'Shankar Nagar',
    name: 'Shankar Nagar Branch',
    floorLabel: '2nd Floor · KOAS Celesta',
    areaSize: '~12,000 sq. ft.',
    address:
      '2nd Floor KOAS Celesta, Kachna Pahuch Marg, near Arogya Hospital, Shankar Nagar, Raipur, Chhattisgarh 492004',
    phoneNumbers: ['+91 98260 32901', '+91 70003 13680', '+91 96172 41561'],
    plusOrCode: 'Plus Code: 7M46+5W Raipur, Chhattisgarh',
    mapsUrl:
      'https://www.google.com/maps/place/Saicus+Fitness+(+Shankar+Nagar+Branch+)/@21.255417,81.662253,17z',
    latitude: 21.255417,
    longitude: 81.662253,
    mapQuery: 'Saicus Fitness KOAS Celesta Shankar Nagar Raipur',
    mapFallbackQuery: 'KOAS Celesta Kachna Pahuch Marg Shankar Nagar Raipur',
    parkingNote: 'Near Arogya Hospital · Dedicated on-site building parking',
    rating: 4.4,
    reviewCount: 322,
    hoursSummary: 'Mon–Sat 5 AM – 11 PM · Sun 8 AM – 2 PM',
    dailyHours: [
      {days: 'Monday – Saturday', hours: '5:00 AM – 11:00 PM'},
      {days: 'Sunday', hours: '8:00 AM – 2:00 PM'},
      {days: 'Public Holidays', hours: '7:00 AM – 2:00 PM'},
    ],
    ratingBreakdown: [
      {stars: 5, count: 218, percent: 68},
      {stars: 4, count: 55, percent: 17},
      {stars: 3, count: 24, percent: 7.5},
      {stars: 2, count: 11, percent: 3.5},
      {stars: 1, count: 14, percent: 4},
    ],
    amenities: [
      'Cardio Zone, Strength Hall & Dedicated CrossFit Bay',
      'Backlit Studio Stage for Group Fitness, Zumba & Aerobics',
      'Yoga, Pilates & Indoor Spinning / Cycling Classes',
      'Nutrition Counseling, Juice / Protein Bar & Oxygen Ventilation',
    ],
    landmarks: [
      {
        name: 'Arogya Hospital',
        distance: 'Adjacent Landmark · 1 min walk',
        note: 'Right along Kachna Pahuch Marg leading to KOAS Celesta',
      },
      {
        name: 'Kachna Pahuch Marg',
        distance: 'Direct Frontage',
        note: 'Main access corridor connecting Shankar Nagar & Khamhardih',
      },
      {
        name: 'Shankar Nagar Chowk',
        distance: '5 min drive · 1.8 km',
        note: 'Easy approach from central Shankar Nagar residential blocks',
      },
      {
        name: 'Avanti Vihar & Khamhardih',
        distance: '5 min drive · 2.0 km',
        note: 'Quick early-morning commute for East Raipur members',
      },
    ],
  },
];

export const HERO_VIDEO = heroGymVideo;

export const SAICUS_LOGO = officialSaicusLogo;

export const HERO_IMAGE = {
  src: gmapsFloorStrengthImg,
  alt: 'Saicus Fitness 7th-floor strength floor inside Lalganga Currency Tower featuring red Hammer Strength plate-loaded machines, dumbbell racks, and mirrored walls',
};

export const COACHING_IMAGE = {
  src: gmapsConsultationOfficeImg,
  alt: 'Member consultation and programming lounge overlooking the Floor 7 training floor at Saicus Fitness VIP Chowk',
};

export const FACILITY_ZONES: FacilityZone[] = [
  {
    id: 'strength-hall',
    index: '01',
    title: 'Olympic Strength & Plate-Loaded Hall',
    subtitle: 'Calibrated Iron · Hammer Strength',
    areaSqFt: '3,800 sq ft',
    capacity: '28 Lifters',
    image: gmapsFloorStrengthImg,
    alt: 'Red Hammer Strength plate-loaded equipment, 25 kg plates, free-weight benches, and dumbbell racks on Floor 7',
    description:
      'Built on 30mm high-density acoustic rubber flooring with six full competition power cages, calibrated steel bumper plates, and an uninterrupted 2.5–60 kg dumbbell line.',
    equipment: [
      '6 competition half & full power racks with deadlift platforms',
      'Calibrated urethane plates & competition IPF-spec power bars',
      'Plate-loaded belt squat, pendulum squat, and chest-supported T-bar',
      'Dual functional cable towers with knurled aluminum attachments',
    ],
  },
  {
    id: 'cardio-deck',
    index: '02',
    title: 'Panoramic Skyline Cardio Deck',
    subtitle: 'VIP Chowk Horizon · Arched Windows',
    areaSqFt: '2,200 sq ft',
    capacity: '22 Athletes',
    image: gmapsCardioTreadmillsImg,
    alt: 'Row of commercial treadmills positioned along the 7th-floor arched windows beside the red walkway strip and strength machines',
    description:
      'Positioned along the glass curtain wall overlooking VIP Chowk and Babylon Tower so steady-state Zone 2 sessions and HIIT intervals never feel boxed in.',
    equipment: [
      '10 commercial incline treadmills with shock-absorbing decks',
      'Concept2 RowErgs & SkiErgs for anaerobic interval blocks',
      'Commercial step-mills and dual-action air assault bikes',
      'Dedicated heart-rate & pacing console telemetry',
    ],
  },
  {
    id: 'turf-track',
    index: '03',
    title: '20m Sprint Turf & Functional Rig',
    subtitle: 'SkiErg, Airdyne & Conditioning',
    areaSqFt: '2,100 sq ft',
    capacity: '16 Athletes',
    image: gmapsSkiErgFunctionalImg,
    alt: 'Functional conditioning corner featuring Concept2 SkiErg, Schwinn Airdyne bike, and Life Fitness rower by the arched windows',
    description:
      'A shock-backed 20-meter indoor turf lane engineered for prowler sled drives, farmer carries, medicine ball throws, and small-group metabolic conditioning.',
    equipment: [
      '20m dual-lane marked sprint turf with weighted prowler sleds',
      'Competition cast-iron kettlebells (4 kg to 40 kg pairs)',
      'Heavy wall balls, plyometric timber boxes & battle ropes',
      'Overhead monkey-bar functional rig for carries & pull-ups',
    ],
  },
  {
    id: 'recovery-suite',
    index: '04',
    title: 'Mobility Studio & Locker Recovery Suite',
    subtitle: 'Smart Lockers · Rainfall Showers · Stretching',
    areaSqFt: '1,700 sq ft',
    capacity: '14 Guests',
    image: gmapsLockerSuiteImg,
    alt: 'Floor 7 changing room and locker suite with numbered red-and-white lockers, benches, water station, and full-length mirror',
    description:
      'Finish every Floor 7 workout with guided thoracic mobility work, clean cotton towels from reception, smart-locked storage, and heated rainfall showers.',
    equipment: [
      'Separate men’s & women’s digital smart-locker changing rooms',
      'Sanitized rainfall shower stalls with complimentary workout towels',
      'Dedicated stretching studio with stall bars & percussion tools',
      'InBody body-composition station for monthly metric check-ins',
    ],
  },
];

export const TRAINING_SESSIONS: TrainingSession[] = [
  {
    id: 'sess-01',
    time: '06:30 AM',
    duration: '60 min',
    title: 'Barbell Foundations & Squat Mechanics',
    category: 'Strength',
    coach: 'Rohan Deshmukh',
    intensity: 'Moderate–High',
    spotsLeft: 4,
  },
  {
    id: 'sess-02',
    time: '07:45 AM',
    duration: '45 min',
    title: 'VIP Chowk Turf Sled & Erg Engine',
    category: 'Conditioning',
    coach: 'Meera Nair',
    intensity: 'High Output',
    spotsLeft: 3,
  },
  {
    id: 'sess-03',
    time: '12:30 PM',
    duration: '45 min',
    title: 'Midday Spine Decompression & Mobility',
    category: 'Mobility',
    coach: 'Ananya Verma',
    intensity: 'Low Impact',
    spotsLeft: 7,
  },
  {
    id: 'sess-04',
    time: '06:15 PM',
    duration: '60 min',
    title: 'Upper / Lower Hypertrophy Block',
    category: 'Strength',
    coach: 'Vikramjit Gill',
    intensity: 'Progressive',
    spotsLeft: 2,
  },
  {
    id: 'sess-05',
    time: '07:45 PM',
    duration: '50 min',
    title: 'Kettlebell & 20m Turf Conditioning',
    category: 'Conditioning',
    coach: 'Meera Nair',
    intensity: 'High Output',
    spotsLeft: 5,
  },
  {
    id: 'sess-06',
    time: '09:15 PM',
    duration: '45 min',
    title: 'Late-Evening Posterior Chain & Stretch',
    category: 'Mobility',
    coach: 'Ananya Verma',
    intensity: 'Restorative',
    spotsLeft: 6,
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'tier-open-floor',
    name: 'Open Floor Access',
    tagline:
      'Full access to all Floor 7 lifting racks, skyline cardio deck, and sprint turf until 11:00 PM.',
    monthlyPrice: 2800,
    quarterlyPrice: 7400,
    annualPrice: 24500,
    features: [
      'Unlimited access 5:30 AM – 11:00 PM (Mon–Sat) & 7:00 AM – 11:00 PM (Sun)',
      '6 Olympic power racks, calibrated plates & full dumbbell rack',
      'Digital smart-lockers, rainfall showers & clean workout towels',
      '1 baseline InBody composition scan upon joining',
    ],
  },
  {
    id: 'tier-performance-plus',
    name: 'Performance Coaching Plus',
    tagline:
      'Open gym access paired with unlimited small-group strength, turf conditioning, and monthly InBody check-ins.',
    monthlyPrice: 4400,
    quarterlyPrice: 11800,
    annualPrice: 38900,
    recommended: true,
    features: [
      'Everything in Open Floor Access across all 4 Floor 7 zones',
      'Unlimited coached small-group Strength, Conditioning & Mobility blocks',
      'Monthly InBody body-fat & skeletal muscle diagnostic review',
      '2 complimentary guest day passes per month for friends',
    ],
  },
  {
    id: 'tier-personal-1on1',
    name: '1-on-1 Personal Coaching',
    tagline:
      'Dedicated Floor 7 coach designing your weekly lifting split, bar-path review, and macro targets.',
    monthlyPrice: 9800,
    quarterlyPrice: 26500,
    annualPrice: 89000,
    features: [
      '16 private 1-on-1 coaching sessions per month on Floor 7',
      'Custom 12-week barbell, fat-loss, or athletic conditioning block',
      'Bi-weekly InBody scan + practical Indian macro meal guide',
      'Priority rack & turf reservation during evening peak hours',
    ],
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'tr-rohan',
    initials: 'RD',
    name: 'Rohan Deshmukh',
    role: 'Head Strength Coach',
    specialty: 'Strength',
    bio: 'Focuses on competition squat, bench, and deadlift technique, progressive overload programming, and safe barbell mechanics for lifters at every experience level.',
    experience: '9 years coaching · Former State Powerlifter',
    certifications: 'CSCS · IPF Level 1 Coach',
    shift: '5:30 AM – 1:30 PM',
  },
  {
    id: 'tr-meera',
    initials: 'MN',
    name: 'Meera Nair',
    role: 'Conditioning & Turf Lead',
    specialty: 'Conditioning',
    bio: 'Leads high-output 20m prowler sled blocks, Concept2 ergometer intervals, and kettlebell conditioning for busy Raipur professionals aiming to boost VO2 max.',
    experience: '7 years coaching · Track & Hybrid Athlete',
    certifications: 'ACE-CPT · CrossFit L2 · Kettlebell Sport',
    shift: '6:30 AM – 10:30 AM · 5:30 PM – 9:30 PM',
  },
  {
    id: 'tr-vikram',
    initials: 'VG',
    name: 'Vikramjit Gill',
    role: 'Hypertrophy & Physique Coach',
    specialty: 'Strength',
    bio: 'Designs structured upper/lower and push-pull-legs hypertrophy blocks paired with sustainable Indian protein-forward nutrition guidance.',
    experience: '8 years coaching · 140+ client transformations',
    certifications: 'NASM-CPT · Precision Nutrition L1',
    shift: '2:00 PM – 11:00 PM',
  },
  {
    id: 'tr-ananya',
    initials: 'AV',
    name: 'Ananya Verma',
    role: 'Mobility & Recovery Specialist',
    specialty: 'Mobility',
    bio: 'Works with desk-bound executives and heavy lifters on thoracic extension, hip capsule mobility, and shoulder stability to keep joints resilient.',
    experience: '6 years coaching · Exercise Rehab Focus',
    certifications: 'FRCms · RYT-500 · Pre/Post-Natal Cert',
    shift: '11:00 AM – 3:00 PM · 6:30 PM – 10:30 PM',
  },
];

export const INITIAL_PROGRESS_LOGS: ProgressEntry[] = [
  {
    id: 'prog-1',
    date: '2026-09-10',
    weightKg: 78.2,
    squatKg: 85,
    benchKg: 57.5,
    deadliftKg: 110,
    note: 'Baseline Floor 7 assessment with Coach Rohan',
  },
  {
    id: 'prog-2',
    date: '2026-10-08',
    weightKg: 76.9,
    squatKg: 95,
    benchKg: 62.5,
    deadliftKg: 120,
    note: '4-week linear progression block complete',
  },
  {
    id: 'prog-3',
    date: '2026-11-05',
    weightKg: 75.6,
    squatKg: 100,
    benchKg: 65,
    deadliftKg: 127.5,
    note: 'Hit 100 kg back squat cleanly for 3 reps',
  },
  {
    id: 'prog-4',
    date: '2026-12-01',
    weightKg: 74.8,
    squatKg: 105,
    benchKg: 67.5,
    deadliftKg: 132.5,
    note: 'InBody showed +1.4 kg lean muscle mass since Sept',
  },
];

export const BRANCH_CHALLENGES: GymChallenge[] = [
  {
    id: 'ch-consistency',
    title: '20 Sessions in 30 Days',
    category: 'Consistency',
    duration: 'Monthly Branch Goal',
    targetCount: 20,
    unitLabel: 'sessions',
    description:
      'Check in at the 7th-floor VIP Chowk reception desk 20 times in a calendar month across any strength, turf, or cardio window.',
    reward: 'Free InBody Scan + 2 Guest Passes',
  },
  {
    id: 'ch-turf-sled',
    title: '2,000m Prowler Sled Club',
    category: 'Endurance',
    duration: '4-Week Turf Challenge',
    targetCount: 20,
    unitLabel: '×100m blocks',
    description:
      'Accumulate 20 heavy 100-meter prowler sled blocks on our 20m indoor turf lane before the end of the month.',
    reward: 'Saicus Turf Finisher Tee',
  },
  {
    id: 'ch-barbell-club',
    title: '10-Week Barbell PR Streak',
    category: 'Strength',
    duration: '10-Week Block',
    targetCount: 10,
    unitLabel: 'weeks',
    description:
      'Log at least one progressive top-set rep or load increase per week on Squat, Bench Press, or Deadlift on the Strength Hall racks.',
    reward: '1 Complimentary 1-on-1 Form Audit',
  },
  {
    id: 'ch-row-engine',
    title: '30,000m Concept2 Row Engine',
    category: 'Endurance',
    duration: 'Monthly Cardio Target',
    targetCount: 15,
    unitLabel: '×2km rows',
    description:
      'Complete fifteen 2,000-meter ergometer rows on the Skyline Cardio Deck facing VIP Chowk.',
    reward: 'Protein Shake Voucher Pack (×5)',
  },
];

export const FLOOR_TIMING_SLOTS: FloorTimingSlot[] = [
  {
    id: 'slot-early',
    window: '5:30 AM – 7:30 AM',
    label: 'Early Bird Strength Window',
    bestFor:
      'Uninterrupted squat rack access & sunrise views over VIP Chowk before office traffic.',
    coachesOnFloor: 2,
    crowdLevel: 'Light',
  },
  {
    id: 'slot-morning',
    window: '7:30 AM – 10:30 AM',
    label: 'Morning Executive Rush',
    bestFor:
      'High-energy small-group turf sessions & guided pre-work workouts.',
    coachesOnFloor: 3,
    crowdLevel: 'Moderate',
  },
  {
    id: 'slot-midday',
    window: '11:00 AM – 4:30 PM',
    label: 'Quiet Midday Lifting Window',
    bestFor:
      'Zero wait on all 6 power racks, calm solo lifting, and midday spine mobility.',
    coachesOnFloor: 2,
    crowdLevel: 'Light',
  },
  {
    id: 'slot-evening-peak',
    window: '5:30 PM – 8:30 PM',
    label: 'Prime Evening Floor Atmosphere',
    bestFor:
      'Lively community atmosphere, coached hypertrophy & turf classes with full floor staff.',
    coachesOnFloor: 4,
    crowdLevel: 'Peak',
  },
  {
    id: 'slot-late-night',
    window: '8:30 PM – 11:00 PM',
    label: 'Late-Night VIP Chowk Iron',
    bestFor:
      'Focused post-work lifters winding down under city lights until 11:00 PM closing.',
    coachesOnFloor: 2,
    crowdLevel: 'Moderate',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    branch: 'VIP Chowk',
    src: gmapsFloorStrengthImg,
    alt: 'Main weight floor at Saicus Fitness VIP Chowk with red Hammer Strength machine, dumbbell racks, and benches',
    title: 'Hammer Strength & Free-Weight Floor',
    caption:
      'Plate-loaded Hammer Strength stations, heavy dumbbell rows, and rubber lifting flooring on Floor 7.',
    zone: 'Strength Floor',
    dimensions: 'VIP Chowk · Plate-Loaded',
  },
  {
    id: 'gal-2',
    branch: 'VIP Chowk',
    src: gmapsCardioTreadmillsImg,
    alt: 'Row of commercial treadmills alongside arched 7th-floor windows and red walkway strip at Saicus Fitness',
    title: 'Arched-Window Cardio Line',
    caption:
      'Commercial treadmills lined beside the 7th-floor arched windows with direct access to strength machines.',
    zone: 'Cardio Deck',
    dimensions: 'VIP Chowk · 7th Floor',
  },
  {
    id: 'gal-3',
    branch: 'VIP Chowk',
    src: gmapsSkiErgFunctionalImg,
    alt: 'Concept2 SkiErg, Schwinn Airdyne bike, and Life Fitness rower in the functional conditioning bay',
    title: 'SkiErg, Airdyne & Row Conditioning Bay',
    caption:
      'Concept2 SkiErg, Schwinn Airdyne assault bikes, and Life Fitness rowers set beneath natural arched windows.',
    zone: 'Turf Track',
    dimensions: 'VIP Chowk · Ergometers',
  },
  {
    id: 'gal-4',
    branch: 'VIP Chowk',
    src: gmapsSpinStudioImg,
    alt: 'Dedicated indoor spin cycling studio with Schwinn bikes and brick accent wall at Saicus Fitness',
    title: 'Indoor Schwinn Cycling Studio',
    caption:
      'Dedicated spin studio equipped with Schwinn indoor cycling bikes for high-output cardio blocks.',
    zone: 'Cardio Deck',
    dimensions: 'VIP Chowk · Spin Studio',
  },
  {
    id: 'gal-5',
    branch: 'VIP Chowk',
    src: gmapsReceptionCounterImg,
    alt: 'Saicus Fitness illuminated reception counter and SAICUS logo wall on the 7th floor of Currency Tower',
    title: 'Floor 7 Reception & Check-In Desk',
    caption:
      'Illuminated reception desk on the 7th floor of Lalganga Currency Tower for trial check-ins and towel issue.',
    zone: 'Recovery & Coaching',
    dimensions: 'VIP Chowk · Entry Desk',
  },
  {
    id: 'gal-6',
    branch: 'VIP Chowk',
    src: gmapsLockerSuiteImg,
    alt: 'Locker room and changing area with numbered red-and-white lockers, benches, water cooler, and mirror',
    title: 'Locker & Changing Suite',
    caption:
      'Numbered member lockers, changing benches, chilled water station, and full-length vanity mirror.',
    zone: 'Recovery & Coaching',
    dimensions: 'VIP Chowk · Lockers',
  },
  {
    id: 'gal-7',
    branch: 'VIP Chowk',
    src: gmapsConsultationOfficeImg,
    alt: 'Glass-walled member consultation and coaching desk overlooking the Floor 7 gym floor',
    title: 'Coaching & Assessment Desk',
    caption:
      'Private glass-enclosed desk for membership onboarding, InBody reviews, and 1-on-1 program planning.',
    zone: 'Recovery & Coaching',
    dimensions: 'VIP Chowk · Onboarding',
  },
  {
    id: 'gal-8',
    branch: 'VIP Chowk',
    src: gmapsSculptureFloorImg,
    alt: 'Bronze bodybuilding sculpture standing on the main strength floor beside plate-loaded machines',
    title: 'Strength Hall Centerpiece & Machines',
    caption:
      'Main strength-floor aisle connecting plate-loaded machines, cable rigs, and glass-enclosed cardio bays.',
    zone: 'Strength Floor',
    dimensions: 'VIP Chowk · Main Aisle',
  },
  {
    id: 'gal-9',
    branch: 'VIP Chowk',
    src: gmapsCafeLoungeImg,
    alt: 'Saicus Fitness lounge and cafe seating area with tables, chairs, and glass partition into the gym floor',
    title: 'Post-Workout Cafe & Lounge',
    caption:
      'Relaxed seating lounge right outside the glass workout floor for pre-workout fuel and post-session recovery.',
    zone: 'Recovery & Coaching',
    dimensions: 'VIP Chowk · Member Lounge',
  },
  {
    id: 'gal-10',
    branch: 'VIP Chowk',
    src: gmapsRecreationLoungeImg,
    alt: 'Recreation seating room with carrom board, tables, and arched 7th-floor windows at Saicus Fitness',
    title: '7th-Floor Member Recreation Room',
    caption:
      'Daylit member lounge with carrom table and arched Currency Tower windows for community downtime.',
    zone: 'Recovery & Coaching',
    dimensions: 'VIP Chowk · Community Lounge',
  },
  {
    id: 'gal-11',
    branch: 'Shankar Nagar',
    src: snFreeWeightsImg,
    alt: 'Free-weight barbell and dumbbell training floor beneath ONE MORE REP banner at Saicus Fitness Shankar Nagar',
    title: 'Shankar Nagar Free-Weight & Dumbbell Floor',
    caption:
      'Dedicated dumbbell racks, adjustable benches, and barbell training bays on the 2nd floor of KOAS Celesta.',
    zone: 'Strength Floor',
    dimensions: 'Shankar Nagar · 2nd Floor',
  },
  {
    id: 'gal-12',
    branch: 'Shankar Nagar',
    src: snBacklitStageClassImg,
    alt: 'Group training class jumping on polished wood studio floor in front of backlit SAICUS stage at Shankar Nagar',
    title: 'Backlit SAICUS Group Studio Stage',
    caption:
      'High-energy group conditioning and dance-fitness stage with full-width wood flooring and mirrors.',
    zone: 'Turf Track',
    dimensions: 'Shankar Nagar · Studio Stage',
  },
  {
    id: 'gal-13',
    branch: 'Shankar Nagar',
    src: snGroupAerobicsImg,
    alt: 'Aerobics and group class session inside the mirrored studio at Saicus Fitness Shankar Nagar',
    title: 'Aerobics, Dance & Mobility Studio',
    caption:
      'Mirrored group hall dedicated to aerobics, mobility drills, meditation, and evening batch workouts.',
    zone: 'Recovery & Coaching',
    dimensions: 'Shankar Nagar · Group Hall',
  },
  {
    id: 'gal-14',
    branch: 'Shankar Nagar',
    src: snStudioSessionImg,
    alt: 'Guided group footwork and conditioning class on wood studio flooring at Shankar Nagar branch',
    title: 'Footwork & Cardio Conditioning Class',
    caption:
      'Coached group rhythm and metabolic conditioning sessions open from 5:00 AM Monday through Saturday.',
    zone: 'Cardio Deck',
    dimensions: 'Shankar Nagar · Group Batch',
  },
  {
    id: 'gal-15',
    branch: 'Shankar Nagar',
    src: snBuildingExteriorImg,
    alt: 'Exterior facade of KOAS Celesta building showing Saicus Fitness signage at Shankar Nagar, Raipur',
    title: 'KOAS Celesta · Shankar Nagar Entrance',
    caption:
      '2nd Floor KOAS Celesta on Kachna Pahuch Marg near Arogya Hospital, Shankar Nagar, Raipur 492004.',
    zone: 'Recovery & Coaching',
    dimensions: 'Shankar Nagar · Exterior',
  },
];

export const RATING_BREAKDOWN = BRANCH_LOCATIONS[0].ratingBreakdown;

export const INITIAL_REVIEWS: MemberReview[] = [
  {
    id: 'rev-1',
    branch: 'VIP Chowk',
    author: 'Siddharth Agarwal',
    role: 'Member · Telibandha, Raipur',
    tenure: '14 months on Floor 7',
    topic: 'Equipment',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'Six proper power racks and calibrated plates make a massive difference compared to crowded gyms in Raipur. Even at 7 PM I never wait more than a few minutes for a squat rack.',
  },
  {
    id: 'rev-2',
    branch: 'VIP Chowk',
    author: 'Priyanka Tiwari',
    role: 'Member · Shankar Nagar',
    tenure: '9 months on Floor 7',
    topic: 'Cleanliness',
    rating: 5,
    date: '1 month ago',
    comment:
      'The locker rooms, digital smart-lockers, and shower stalls on the 7th floor are spotless. Having fresh towels at reception makes training before my 9 AM office commute effortless.',
  },
  {
    id: 'rev-3',
    branch: 'VIP Chowk',
    author: 'Harshvardhan Sahu',
    role: 'Member · VIP Road, Raipur',
    tenure: '11 months on Floor 7',
    topic: 'Timing',
    rating: 5,
    date: '3 weeks ago',
    comment:
      'Staying open until 11 PM every single day—including Sundays—is the reason I never miss a session. The skyline cardio deck overlooking VIP Chowk at night is unbeatable.',
  },
  {
    id: 'rev-4',
    branch: 'VIP Chowk',
    author: 'Neha Chouhan',
    role: 'Member · Civil Lines, Raipur',
    tenure: '6 months on Floor 7',
    topic: 'Coaching',
    rating: 5,
    date: '5 days ago',
    comment:
      'Coach Rohan and Meera fixed my deadlift bracing in week one and built a turf conditioning block that dropped my 5K pace significantly without beating up my knees.',
  },
  {
    id: 'rev-5',
    branch: 'Shankar Nagar',
    author: 'Raghavendra Joshi',
    role: 'Member · Shankar Nagar, Raipur',
    tenure: '18 months at KOAS Celesta',
    topic: 'Equipment',
    rating: 5,
    date: '1 week ago',
    comment:
      'Spacious 2nd-floor layout at KOAS Celesta with plenty of dumbbells, red selectorized stations, and dedicated group studio classes.',
  },
  {
    id: 'rev-6',
    branch: 'Shankar Nagar',
    author: 'Shruti Pandey',
    role: 'Member · Kachna Road, Raipur',
    tenure: '10 months at KOAS Celesta',
    topic: 'Coaching',
    rating: 4,
    date: '3 weeks ago',
    comment:
      'Morning aerobics and functional conditioning batches in the wood-floored studio keep energy super high; evening strength hours can get busy around 7 PM.',
  },
  {
    id: 'rev-7',
    branch: 'Shankar Nagar',
    author: 'Ankur Deshpande',
    role: 'Member · Khamhardih, Raipur',
    tenure: '12 months at KOAS Celesta',
    topic: 'Timing',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'Opening right at 5:00 AM Monday through Saturday works great before early shifts, plus Sunday morning sessions from 8 AM to 2 PM cover weekend cardio.',
  },
  {
    id: 'rev-8',
    branch: 'Shankar Nagar',
    author: 'Meenakshi Verma',
    role: 'Member · Avanti Vihar, Raipur',
    tenure: '7 months at KOAS Celesta',
    topic: 'Cleanliness',
    rating: 4,
    date: '1 month ago',
    comment:
      'Easy landmark access near Arogya Hospital, clean wooden studio floor for group sessions, and helpful floor staff during peak morning hours.',
  },
];

export interface ReviewVideoItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  src: string;
}

export const REVIEW_VIDEOS: ReviewVideoItem[] = [
  {
    id: 'rvid-1',
    index: '01',
    title: 'Member Transformation & Experience',
    subtitle: 'Success Story · Saicus Fitness Raipur',
    src: reviewVideo01,
  },
  {
    id: 'rvid-2',
    index: '02',
    title: 'Coaching & Floor Atmosphere',
    subtitle: 'Success Story · Saicus Fitness Raipur',
    src: reviewVideo02,
  },
  {
    id: 'rvid-3',
    index: '03',
    title: 'Member Results & Community',
    subtitle: 'Success Story · Saicus Fitness Raipur',
    src: reviewVideo03,
  },
];

export const NEARBY_LANDMARKS: NearbyLandmark[] =
  BRANCH_LOCATIONS[0].landmarks;

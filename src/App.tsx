import {useEffect, useState} from 'react';
import {
  Bookmark,
  Calculator,
  Clock,
  Compass,
  CreditCard,
  Dumbbell,
  HelpCircle,
  Home,
  Images,
  LucideIcon,
  MapPin,
  Navigation,
  Phone,
  Share2,
  Smartphone,
  Star,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import {ALL_PAGES, Header, PageId} from './components/Header';
import {SaicusLogo} from './components/SaicusLogo';
import {
  MembershipsPage,
  ProgramsPage,
} from './components/ProgramsAndMemberships';
import {TrainersPage, TimingsPage} from './components/TrainersAndTimings';
import {
  ChallengesPage,
  ProgressPage,
} from './components/ProgressAndChallenges';
import {GalleryPage} from './components/GalleryPage';
import {BmiCalculatorPage} from './components/BmiCalculatorPage';
import {FaqPage} from './components/FaqSection';
import {
  LocationPage,
  ReviewsPage,
  TrialPassRecord,
} from './components/ReviewsAndLocation';
import {BranchUtilityModals} from './components/BranchUtilityModals';
import {FloatingQuickActions} from './components/FloatingQuickActions';
import {HomeHighlightsSection} from './components/HomeHighlightsSection';
import {applyPageSeo} from './utils/seo';
import {
  BRANCH_INFO,
  BRANCH_LOCATIONS,
  HERO_IMAGE,
  HERO_VIDEO,
  INITIAL_REVIEWS,
  MEMBERSHIP_TIERS,
  MemberReview,
} from './data/saicusData';

const STORAGE_KEYS = {
  saved: 'saicus_vip_chowk_saved',
  reserved: 'saicus_vip_chowk_reserved_sessions',
  reviews: 'saicus_vip_chowk_custom_reviews',
  trialPass: 'saicus_vip_chowk_trial_pass',
};

const VALID_PAGES: PageId[] = ALL_PAGES.map((p) => p.id);

const HERO_MARQUEE_ITEMS = [
  'SAICUS FITNESS · RAIPUR',
  'VIP CHOWK · 7TH FLOOR, CURRENCY TOWER',
  'SHANKAR NAGAR · 2ND FLOOR, KOAS CELESTA',
  'OPEN DAILY · 5:30 AM – 11:00 PM',
  'CALIBRATED OLYMPIC RACKS',
  '20M SPRINT TURF & PANORAMIC CARDIO',
  'FREE 1-DAY TRIAL PASS',
  'HELPLINE · +91 70002 74845',
];

const PAGE_ICONS: Record<PageId, LucideIcon> = {
  home: Home,
  programs: Dumbbell,
  plans: CreditCard,
  trainers: Users,
  progress: TrendingUp,
  challenges: Trophy,
  timings: Clock,
  reviews: Star,
  gallery: Images,
  bmi: Calculator,
  faq: HelpCircle,
  location: MapPin,
};

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);

  const [isBranchSaved, setIsBranchSaved] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.saved) === 'true';
    } catch {
      return false;
    }
  });

  const [reservedSessionIds, setReservedSessionIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reserved);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [customReviews, setCustomReviews] = useState<MemberReview[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reviews);
      return raw ? (JSON.parse(raw) as MemberReview[]) : [];
    } catch {
      return [];
    }
  });

  const [trialPass, setTrialPass] = useState<TrialPassRecord | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.trialPass);
      return raw ? (JSON.parse(raw) as TrialPassRecord) : null;
    } catch {
      return null;
    }
  });

  const [selectedPlanName, setSelectedPlanName] = useState<string>(
    MEMBERSHIP_TIERS[1].name,
  );
  const [selectedCoachName, setSelectedCoachName] = useState<string>('');
  const [activeModal, setActiveModal] = useState<'phone' | 'share' | null>(
    null,
  );
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const syncPageFromHash = () => {
      const rawHash = window.location.hash.replace('#', '');
      if (!rawHash) {
        setActivePage('home');
        return;
      }
      const hash = rawHash as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', syncPageFromHash);
    window.addEventListener('popstate', syncPageFromHash);
    return () => {
      window.removeEventListener('hashchange', syncPageFromHash);
      window.removeEventListener('popstate', syncPageFromHash);
    };
  }, []);

  useEffect(() => {
    applyPageSeo(activePage);
  }, [activePage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, String(isBranchSaved));
    } catch {
      // Ignore storage quota errors
    }
  }, [isBranchSaved]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.reserved,
        JSON.stringify(reservedSessionIds),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [reservedSessionIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [customReviews]);

  useEffect(() => {
    try {
      if (trialPass) {
        localStorage.setItem(STORAGE_KEYS.trialPass, JSON.stringify(trialPass));
      } else {
        localStorage.removeItem(STORAGE_KEYS.trialPass);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [trialPass]);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleToggleReserveSession = (sessionId: string) => {
    setReservedSessionIds((prev) =>
      prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId],
    );
  };

  const handleSelectPlanForTrial = (planName: string) => {
    setSelectedPlanName(planName);
    navigateTo('location');
  };

  const handleBookWithCoach = (coachName: string) => {
    setSelectedCoachName(coachName);
    navigateTo('location');
  };

  const allReviews = [...customReviews, ...INITIAL_REVIEWS];

  return (
    <div className="min-h-screen bg-[#E8E8EC] text-zinc-950 flex flex-col">
      {gmpQuotaExceeded && (
        <div className="bg-zinc-900 text-zinc-100 border-b border-red-600 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-red-400 hover:text-red-300"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1">
        {activePage === 'home' && (
          <div>
            {/* Full-Bleed Edge-to-Edge Athletic Video Hero */}
            <section
              className="relative bg-zinc-950 min-h-[calc(100svh-124px)] flex items-center overflow-hidden"
              style={{minHeight: 'max(580px, calc(100svh - 124px))'}}
              aria-labelledby="hero-heading"
            >
              <video
                src={HERO_VIDEO}
                poster={HERO_IMAGE.src}
                autoPlay
                loop
                muted
                playsInline
                aria-label={HERO_IMAGE.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/72 to-zinc-950/35"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-zinc-950/88 via-transparent to-zinc-950/25"
              />

              <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-10 sm:pb-14">
                <div className="max-w-3xl">
                  <p className="text-xs font-mono text-red-400 font-semibold tracking-wider mb-2.5">
                    SAICUS FITNESS · VIP CHOWK &amp; SHANKAR NAGAR · RAIPUR
                  </p>

                  <h1
                    id="hero-heading"
                    className="font-display font-bold tracking-tight text-white text-balance leading-[0.95]"
                    style={{fontSize: 'clamp(3rem, 6.2vw, 5.25rem)'}}
                  >
                    Strength &amp; Conditioning Across{' '}
                    <span className="text-red-500">Raipur</span>
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-200 leading-relaxed mt-4 max-w-xl">
                    Calibrated Olympic racks, panoramic cardio decks, group
                    studios, and 20-meter sprint turf at Currency Tower (VIP
                    Chowk) &amp; KOAS Celesta (Shankar Nagar).
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => navigateTo('location')}
                      className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-lg rounded-lg"
                    >
                      Book Free 1-Day Trial
                    </button>

                    <a
                      href={BRANCH_INFO.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-white/15 backdrop-blur-xs hover:bg-white/25 transition-colors duration-150 whitespace-nowrap shrink-0 rounded-lg"
                    >
                      <Navigation className="w-4 h-4 text-red-400" />
                      <span>Directions</span>
                    </a>
                  </div>

                  {/* Clean Utility Bar */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 mt-6 text-xs font-mono text-zinc-200">
                    <button
                      type="button"
                      onClick={() => setIsBranchSaved((s) => !s)}
                      className={`inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer ${
                        isBranchSaved ? 'text-red-300 font-semibold' : ''
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isBranchSaved ? 'fill-red-500 text-red-500' : 'text-red-400'}`}
                      />
                      <span>{isBranchSaved ? 'Saved Branch' : 'Save'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveModal('phone')}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-red-400" />
                      <span>Send to phone</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveModal('share')}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-red-400" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Infinite Athletic Marquee Strip */}
            <section
              aria-label="Branch highlights marquee"
              className="saicus-marquee bg-zinc-950 text-white border-t border-t-red-600 border-b-2 border-b-red-600 overflow-hidden select-none"
            >
              <div className="saicus-marquee-track py-3.5">
                {[0, 1].map((copyIdx) => (
                  <div
                    key={copyIdx}
                    aria-hidden={copyIdx === 1 || undefined}
                    className="flex items-center shrink-0"
                  >
                    {HERO_MARQUEE_ITEMS.map((item) => (
                      <div
                        key={`${copyIdx}-${item}`}
                        className="flex items-center gap-6 px-6 shrink-0"
                      >
                        <span className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-zinc-100 whitespace-nowrap">
                          {item}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 bg-red-600 rotate-45 shrink-0"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* Compact Content Highlights Across All Gym Pages */}
            <HomeHighlightsSection onNavigate={navigateTo} />
          </div>
        )}

        {activePage === 'programs' && (
          <ProgramsPage
            reservedSessionIds={reservedSessionIds}
            onToggleReserveSession={handleToggleReserveSession}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'plans' && (
          <MembershipsPage
            selectedPlanName={selectedPlanName}
            onSelectPlanForTrial={handleSelectPlanForTrial}
          />
        )}

        {activePage === 'trainers' && (
          <TrainersPage onBookWithCoach={handleBookWithCoach} />
        )}

        {activePage === 'progress' && <ProgressPage />}

        {activePage === 'challenges' && <ChallengesPage />}

        {activePage === 'timings' && <TimingsPage onNavigate={navigateTo} />}

        {activePage === 'reviews' && (
          <ReviewsPage
            reviews={allReviews}
            onAddReview={(rev) => setCustomReviews((prev) => [rev, ...prev])}
          />
        )}

        {activePage === 'gallery' && <GalleryPage />}

        {activePage === 'bmi' && <BmiCalculatorPage onNavigate={navigateTo} />}

        {activePage === 'faq' && <FaqPage />}

        {activePage === 'location' && (
          <LocationPage
            isBranchSaved={isBranchSaved}
            onToggleSaveBranch={() => setIsBranchSaved((s) => !s)}
            onOpenPhoneModal={() => setActiveModal('phone')}
            onOpenShareModal={() => setActiveModal('share')}
            selectedPlanName={selectedPlanName}
            selectedCoachName={selectedCoachName}
            trialPass={trialPass}
            onBookTrialPass={(pass) => setTrialPass(pass)}
            onClearTrialPass={() => setTrialPass(null)}
          />
        )}
      </main>

      <footer className="bg-zinc-800 text-zinc-100 border-t border-zinc-700">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-red-600"
        />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-10 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Section 1: Brand, Both Addresses (10% transparent shadowed boxes), Contact & Socials */}
            <div className="lg:col-span-6 space-y-4">
              <SaicusLogo dark subtitle="VIP Chowk · Shankar Nagar · Raipur" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {BRANCH_LOCATIONS.map((branch) => (
                  <div
                    key={branch.id}
                    className="p-3.5 rounded-xl bg-white/10 border border-white/15 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-400">
                        <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span>{branch.name}</span>
                      </p>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {branch.areaSize}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-zinc-200 leading-relaxed">
                      {branch.address}
                    </p>
                    <p className="text-[11px] font-mono text-zinc-300 pt-0.5 tabular-nums">
                      {branch.phoneNumbers.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>{BRANCH_INFO.hoursSummary}</span>
                </span>
                <a
                  href={`tel:${BRANCH_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>VIP Chowk: {BRANCH_INFO.phoneDisplay}</span>
                </a>
                <a
                  href="tel:+919826032901"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>Shankar Nagar: +91 98260 32901</span>
                </a>
              </div>

              {/* Social Media Icons & Links */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href="https://www.instagram.com/saicusfitness/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saicus Fitness Instagram"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-mono text-zinc-200 hover:bg-red-600 hover:text-white transition-colors shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-3.5 h-3.5">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/saicusfitness/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saicus Fitness Facebook"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-mono text-zinc-200 hover:bg-red-600 hover:text-white transition-colors shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-3.5 h-3.5">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Facebook</span>
                </a>
                <a
                  href={`https://wa.me/${BRANCH_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saicus Fitness WhatsApp"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-mono text-zinc-200 hover:bg-red-600 hover:text-white transition-colors shadow-sm"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-3.5 h-3.5">
                    <path d="M12.03 2C6.51 2 2.04 6.46 2.04 11.98c0 1.76.46 3.48 1.33 4.99L2 22l5.16-1.35a9.95 9.95 0 0 0 4.87 1.26h.01c5.51 0 9.98-4.46 9.98-9.98C22.02 6.46 17.55 2 12.03 2Zm5.81 14.17c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.35.07.12.07.72-.18 1.42Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BRANCH_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saicus Fitness Google Maps"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-mono text-zinc-200 hover:bg-red-600 hover:text-white transition-colors shadow-sm"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={BRANCH_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Saicus Fitness Official Website"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-mono text-zinc-200 hover:bg-red-600 hover:text-white transition-colors shadow-sm"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>saicusfitness.com</span>
                </a>
              </div>
            </div>

            {/* Sections 2 & 3: Training & Plans + Tools & Visit (with Icons & Small Red Lines from Home to Location) */}
            <div className="lg:col-span-6 lg:pl-12 xl:pl-16 lg:border-l lg:border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
              {(
                [
                  {
                    heading: 'Training & Plans',
                    HeaderIcon: Dumbbell,
                    ids: ['home', 'programs', 'plans', 'trainers', 'timings', 'gallery'],
                  },
                  {
                    heading: 'Tools & Visit',
                    HeaderIcon: Compass,
                    ids: ['progress', 'challenges', 'bmi', 'reviews', 'faq', 'location'],
                  },
                ] as {heading: string; HeaderIcon: LucideIcon; ids: PageId[]}[]
              ).map((section) => (
                <div key={section.heading}>
                <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-400 uppercase tracking-wider mb-3">
                  <section.HeaderIcon className="w-3.5 h-3.5" />
                  <span>{section.heading}</span>
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-zinc-200">
                  {section.ids.map((pageId) => {
                    const item = ALL_PAGES.find((p) => p.id === pageId);
                    if (!item) return null;
                    const NavIcon = PAGE_ICONS[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigateTo(item.id)}
                        className={`group flex items-center gap-2 text-left border-b border-red-500/40 pb-1.5 hover:border-red-400 hover:text-white transition-colors cursor-pointer ${
                          activePage === item.id
                            ? 'font-semibold text-white border-red-400'
                            : ''
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-[2px] bg-red-500 group-hover:w-3.5 transition-all shrink-0"
                        />
                        <NavIcon className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              ))}
            </div>
          </div>

          {/* Bottom Copyright Row: @Gym Name & Year */}
          <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 pr-36 sm:pr-44 text-xs font-mono text-zinc-300">
            <p>
              &copy; {new Date().getFullYear()}{' '}
              <span className="text-white font-semibold">@SaicusFitness</span> ·
              All rights reserved.
            </p>
            <p className="text-zinc-300">
              {BRANCH_INFO.brandTitle} · Est. {BRANCH_INFO.established} · VIP
              Chowk &amp; Shankar Nagar, Raipur
            </p>
          </div>
        </div>
      </footer>

      <BranchUtilityModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />

      <FloatingQuickActions
        onNavigate={navigateTo}
        isHomePage={activePage === 'home'}
      />
    </div>
  );
}

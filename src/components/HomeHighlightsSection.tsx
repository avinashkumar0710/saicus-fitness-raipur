import {useMemo, useState} from 'react';
import {
  ArrowRight,
  Calculator,
  CalendarClock,
  Clock,
  Flame,
  Images,
  MapPin,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import {PageId} from './Header';
import {ResilientImage} from './ResilientImage';
import {
  BRANCH_CHALLENGES,
  BRANCH_LOCATIONS,
  GALLERY_ITEMS,
  INITIAL_PROGRESS_LOGS,
  TRAINERS,
  TRAINING_SESSIONS,
} from '../data/saicusData';

interface HomeHighlightsSectionProps {
  onNavigate: (page: PageId) => void;
}

const FEATURED_SESSION_IDS = ['sess-01', 'sess-02', 'sess-04'];
const FEATURED_GALLERY_IDS = ['gal-1', 'gal-2', 'gal-11', 'gal-12'];

export function HomeHighlightsSection({
  onNavigate,
}: HomeHighlightsSectionProps) {
  const [heightDraft, setHeightDraft] = useState('174');
  const [weightDraft, setWeightDraft] = useState('72');

  const featuredSessions = useMemo(
    () =>
      FEATURED_SESSION_IDS.map((id) =>
        TRAINING_SESSIONS.find((s) => s.id === id),
      ).filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [],
  );

  const featuredGallery = useMemo(
    () =>
      FEATURED_GALLERY_IDS.map((id) =>
        GALLERY_ITEMS.find((g) => g.id === id),
      ).filter((g): g is NonNullable<typeof g> => Boolean(g)),
    [],
  );

  const latestProgress =
    INITIAL_PROGRESS_LOGS[INITIAL_PROGRESS_LOGS.length - 1];

  const miniBmi = useMemo(() => {
    const hCm = Math.min(230, Math.max(120, Number(heightDraft) || 174));
    const wKg = Math.min(200, Math.max(35, Number(weightDraft) || 72));
    const heightM = hCm / 100;
    const score = wKg / (heightM * heightM);
    const label =
      score < 18.5
        ? 'Underweight'
        : score < 25
          ? 'Optimal Range'
          : score < 30
            ? 'Overweight'
            : 'High Zone';
    return {
      score: score.toFixed(1),
      label,
      isNormal: score >= 18.5 && score < 25,
    };
  }, [heightDraft, weightDraft]);

  return (
    <div>
      {/* Band 1: Programs & Coaches Preview */}
      <section
        aria-label="Coached programs and trainers preview"
        className="py-12 sm:py-14 bg-[#E8E8EC]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Programs Preview */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                  <CalendarClock className="w-3.5 h-3.5" />
                  <span>Programs · Daily Timetable</span>
                </p>
                <h2 className="font-display text-3xl font-bold text-zinc-950 mt-1">
                  Coached Floor Sessions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-red-600 transition-colors cursor-pointer"
              >
                <span>All 6 Daily Blocks</span>
                <ArrowRight className="w-3.5 h-3.5 text-red-600" />
              </button>
            </div>

            <div className="divide-y divide-zinc-100">
              {featuredSessions.map((session) => (
                <div
                  key={session.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span className="font-mono text-xs font-semibold text-red-600 bg-zinc-100 px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                      {session.time}
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-zinc-950">
                        {session.title}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {session.coach} · {session.duration} · {session.intensity}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-600 shrink-0">
                    {session.spotsLeft} spots open
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Trainers Preview */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5" />
                  <span>Trainers · Floor Specialists</span>
                </p>
                <h2 className="font-display text-3xl font-bold text-zinc-950 mt-1">
                  Coaching Roster
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('trainers')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-red-600 transition-colors cursor-pointer"
              >
                <span>Meet All {TRAINERS.length}</span>
                <ArrowRight className="w-3.5 h-3.5 text-red-600" />
              </button>
            </div>

            <div className="space-y-3">
              {TRAINERS.slice(0, 3).map((trainer) => (
                <div
                  key={trainer.id}
                  className="p-3 rounded-lg bg-[#E8E8EC]/60 border border-zinc-200/80 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-zinc-900 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {trainer.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-950 leading-tight">
                        {trainer.name}
                      </p>
                      <p className="text-xs text-zinc-600 mt-0.5">
                        {trainer.role} · {trainer.specialty}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-500">
                    {trainer.shift.split('·')[0].trim()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Dual-Branch Timings */}
      <section
        aria-label="Dual-branch hours preview"
        className="py-10 sm:py-12 bg-[#DFDFE5] border-t border-zinc-300/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>Branch Hours</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">
                Daily Timings Across Both Raipur Branches
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('timings')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-red-600 transition-colors cursor-pointer"
            >
              <span>Timings &amp; Rush Windows</span>
              <ArrowRight className="w-3.5 h-3.5 text-red-600" />
            </button>
          </div>

          {/* Dual-Branch Operating Hours Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BRANCH_LOCATIONS.map((branch) => (
              <div
                key={branch.id}
                className="bg-white border border-zinc-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-red-600 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      {branch.name}
                    </p>
                    <p className="text-xs font-mono text-zinc-500">
                      {branch.floorLabel}
                    </p>
                  </div>
                </div>
                <p className="text-xs font-mono font-semibold text-zinc-800 tabular-nums">
                  {branch.dailyHours[0]?.hours} · Sun {branch.dailyHours[1]?.hours}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Real Photo Gallery Strip (Both Branches) */}
      <section
        aria-label="Gym gallery preview"
        className="py-12 sm:py-14 bg-[#E8E8EC] border-t border-zinc-300/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                <Images className="w-3.5 h-3.5" />
                <span>Gallery · Real Branch Photos</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 mt-1">
                Inside VIP Chowk &amp; Shankar Nagar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-red-600 transition-colors cursor-pointer"
            >
              <span>View All {GALLERY_ITEMS.length} Photos</span>
              <ArrowRight className="w-3.5 h-3.5 text-red-600" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group text-left bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-xs hover:border-zinc-400 transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] bg-zinc-900 overflow-hidden relative">
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-zinc-950/85 text-white text-[11px] font-mono">
                    {item.branch}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-sm font-semibold text-zinc-950 truncate">
                    {item.title}
                  </p>
                  <p className="text-xs font-mono text-zinc-500 mt-0.5">
                    {item.dimensions}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Band 4: Tools, Progress, Challenges & Mini BMI */}
      <section
        aria-label="Member tools and challenges preview"
        className="py-12 sm:py-14 bg-[#DFDFE5] border-t border-zinc-300/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Challenges */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5" />
                <span>Challenges</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-zinc-950 mt-1">
                Active Branch Benchmarks
              </h3>
              <div className="mt-4 space-y-2.5">
                {BRANCH_CHALLENGES.slice(0, 2).map((ch) => (
                  <div
                    key={ch.id}
                    className="p-3 rounded-lg bg-[#E8E8EC]/65 border border-zinc-200/80"
                  >
                    <p className="text-xs font-semibold text-zinc-950">
                      {ch.title}
                    </p>
                    <p className="text-[11px] font-mono text-zinc-600 mt-0.5">
                      Goal: {ch.targetCount} {ch.unitLabel} · {ch.reward}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
            >
              <span>Join Monthly Benchmarks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Progress Tracker */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Progress Tracker</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-zinc-950 mt-1">
                Strength &amp; Lift Log
              </h3>
              {latestProgress && (
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-lg bg-[#E8E8EC]/65 border border-zinc-200/80">
                    <p className="text-[11px] font-mono text-zinc-500">Squat</p>
                    <p className="font-display text-xl font-bold text-zinc-950 tabular-nums">
                      {latestProgress.squatKg}kg
                    </p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#E8E8EC]/65 border border-zinc-200/80">
                    <p className="text-[11px] font-mono text-zinc-500">Bench</p>
                    <p className="font-display text-xl font-bold text-zinc-950 tabular-nums">
                      {latestProgress.benchKg}kg
                    </p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#E8E8EC]/65 border border-zinc-200/80">
                    <p className="text-[11px] font-mono text-zinc-500">
                      Deadlift
                    </p>
                    <p className="font-display text-xl font-bold text-zinc-950 tabular-nums">
                      {latestProgress.deadliftKg}kg
                    </p>
                  </div>
                </div>
              )}
              <p className="text-xs text-zinc-600 mt-3 leading-relaxed">
                Track body weight, waist measurements, and shareable gym
                progress milestones.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
            >
              <span>Open Lift &amp; Weight Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick BMI Baseline */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600 uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5" />
                <span>BMI Check</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-zinc-950 mt-1">
                Quick Baseline Score
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <label className="text-[11px] font-mono text-zinc-600">
                  Height (cm)
                  <input
                    type="number"
                    min={120}
                    max={230}
                    value={heightDraft}
                    onChange={(e) => setHeightDraft(e.target.value)}
                    className="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-zinc-300 bg-white text-sm font-mono text-zinc-950"
                  />
                </label>
                <label className="text-[11px] font-mono text-zinc-600">
                  Weight (kg)
                  <input
                    type="number"
                    min={35}
                    max={200}
                    value={weightDraft}
                    onChange={(e) => setWeightDraft(e.target.value)}
                    className="mt-1 w-full px-2.5 py-1.5 rounded-lg border border-zinc-300 bg-white text-sm font-mono text-zinc-950"
                  />
                </label>
              </div>
              <div className="mt-3 p-3 rounded-lg bg-[#E8E8EC]/65 border border-zinc-200/80 flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-zinc-950 tabular-nums">
                  {miniBmi.score}
                </span>
                <span
                  className={`text-xs font-mono font-semibold ${
                    miniBmi.isNormal ? 'text-zinc-800' : 'text-red-600'
                  }`}
                >
                  {miniBmi.label}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('bmi')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
            >
              <span>Open Full BMI &amp; Target Tool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Band 5: Dual-Branch Visit Callout */}
      <section
        aria-label="Free trial CTA"
        className="py-12 sm:py-14 bg-[#E8E8EC] border-t border-zinc-300/70"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          {/* Visit & Trial Pass CTA Strip */}
          <div className="bg-zinc-900 text-white rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-zinc-800 shadow-sm">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-400 uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5" />
                <span>Free 1-Day Gym Pass</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                Book Your Floor Tour at VIP Chowk or Shankar Nagar
              </h2>
              <p className="text-xs font-mono text-zinc-300 mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>Currency Tower, VIP Chowk</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>KOAS Celesta, Shankar Nagar</span>
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('location')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Free Trial Pass</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

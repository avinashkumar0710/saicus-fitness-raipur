import {useState} from 'react';
import {ArrowRight, Clock, Users} from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  COACHING_IMAGE,
  FLOOR_TIMING_SLOTS,
  TRAINERS,
  TrainerProfile,
} from '../data/saicusData';
import {ResilientImage} from './ResilientImage';
import {PageId} from './Header';

type SpecialtyFilter = 'All' | 'Strength' | 'Conditioning' | 'Mobility';
type CrowdFilter = 'All' | 'Light' | 'Moderate' | 'Peak';

interface TrainersPageProps {
  onBookWithCoach: (coachName: string) => void;
}

export function TrainersPage({onBookWithCoach}: TrainersPageProps) {
  const [filter, setFilter] = useState<SpecialtyFilter>('All');

  const filteredTrainers: TrainerProfile[] =
    filter === 'All'
      ? TRAINERS
      : TRAINERS.filter((t) => t.specialty === filter);

  return (
    <section className="py-12 sm:py-16" aria-labelledby="trainers-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12 rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-white">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8 bg-white">
            <div>
              <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
                Floor 7 Coaching Roster
              </p>
              <h1
                id="trainers-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
              >
                Certified Strength, Conditioning &amp; Mobility Coaches
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3 max-w-2xl">
                Every shift at Lalganga Currency Tower is staffed by
                credentialed coaches overseeing squat mechanics, turf pacing,
                and post-work barbell progression until 11:00 PM.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 self-start">
              {(['All', 'Strength', 'Conditioning', 'Mobility'] as const).map(
                (spec) => {
                  const active = filter === spec;
                  return (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => setFilter(spec)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                      }`}
                    >
                      {spec}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px]">
            <ResilientImage
              src={COACHING_IMAGE.src}
              alt={COACHING_IMAGE.alt}
              fallbackTitle="Saicus Floor 7 Coaching"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-xs font-mono text-red-400 font-semibold">
                1-on-1 &amp; Small-Group Coaching
              </p>
              <p className="text-sm mt-1">
                Hands-on deadlift and squat diagnostics on Floor 7 platforms.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTrainers.map((coach) => (
              <article
                key={coach.id}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xs flex flex-col justify-between gap-6 hover:bg-zinc-50 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-zinc-950 text-white font-display text-xl font-bold flex items-center justify-center shrink-0">
                        {coach.initials}
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-zinc-950">
                          {coach.name}
                        </h2>
                        <p className="text-xs font-mono font-semibold mt-0.5 text-red-600">
                          {coach.role}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-zinc-500 whitespace-nowrap">
                      {coach.specialty}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed mt-4">
                    {coach.bio}
                  </p>

                  <div className="mt-5 pt-4 bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-1.5 text-xs text-zinc-600">
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-500">Experience</span>
                      <span className="font-medium text-zinc-950">
                        {coach.experience}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-500">Credentials</span>
                      <span className="font-mono text-zinc-950 text-right">
                        {coach.certifications}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-500">Floor 7 Shift</span>
                      <span className="font-mono text-zinc-950 text-right tabular-nums">
                        {coach.shift}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookWithCoach(coach.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold bg-zinc-900 text-white hover:bg-red-600 transition-colors cursor-pointer"
                >
                  <span>
                    Book Intro Session with {coach.name.split(' ')[0]}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}

interface TimingsPageProps {
  onNavigate: (page: PageId) => void;
}

export function TimingsPage({onNavigate}: TimingsPageProps) {
  const [crowdFilter, setCrowdFilter] = useState<CrowdFilter>('All');

  const visibleSlots =
    crowdFilter === 'All'
      ? FLOOR_TIMING_SLOTS
      : FLOOR_TIMING_SLOTS.filter((slot) => slot.crowdLevel === crowdFilter);

  return (
    <section className="py-12 sm:py-16" aria-labelledby="timings-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Operating Hours &amp; Floor Flow
            </p>
            <h1
              id="timings-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Operating Hours · Both Raipur Branches
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
              Compare opening hours across our VIP Chowk (7th Floor, Currency Tower) and Shankar Nagar (2nd Floor, KOAS Celesta) gyms, plus typical floor traffic windows.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer shadow-xs"
          >
            <span>Reserve a Trial Slot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Official Operating Schedule for Both Branches */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {BRANCH_LOCATIONS.map((branch, idx) => (
            <div
              key={branch.id}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xs flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-red-600">
                    <Clock className="w-3.5 h-3.5" />
                    Branch 0{idx + 1} · {branch.floorLabel}
                  </span>
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-900">
                    {branch.hoursSummary}
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold text-zinc-950">
                  {branch.name}
                </h2>
                <p className="text-xs font-mono text-zinc-500 mt-1">
                  {branch.address}
                </p>
              </div>

              <div className="divide-y divide-zinc-200 border-t border-zinc-200">
                {branch.dailyHours.map((row) => (
                  <div
                    key={row.days}
                    className="py-3 flex items-center justify-between gap-4 text-sm tabular-nums"
                  >
                    <span className="font-medium text-zinc-700">{row.days}</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-zinc-950">
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Crowd & Coaching Windows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl font-bold text-zinc-950">
            Typical Hourly Floor Occupancy
          </h2>
          <div
            role="group"
            aria-label="Filter timings by crowd level"
            className="flex flex-wrap items-center gap-1.5 self-start"
          >
            {(['All', 'Light', 'Moderate', 'Peak'] as const).map((lvl) => {
              const active = crowdFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setCrowdFilter(lvl)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          {visibleSlots.map((slot) => (
            <div
              key={slot.id}
              className="p-5 sm:p-6 bg-white border border-zinc-200 rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-zinc-50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-red-600 tabular-nums">
                    {slot.window}
                  </span>
                  <span className="text-xs text-zinc-400">·</span>
                  <span className="font-display text-2xl font-bold text-zinc-950">
                    {slot.label}
                  </span>
                </div>
                <p className="text-sm text-zinc-600">{slot.bestFor}</p>
              </div>

              <div className="flex flex-wrap items-center gap-5 shrink-0 text-xs font-mono tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-zinc-600">
                  <Users className="w-3.5 h-3.5 text-red-600" />
                  {slot.coachesOnFloor} coaches active
                </span>
                <span
                  className={`px-2.5 py-1 rounded-md font-semibold ${
                    slot.crowdLevel === 'Light'
                      ? 'bg-zinc-100 text-zinc-700'
                      : slot.crowdLevel === 'Moderate'
                        ? 'bg-zinc-200 text-zinc-900'
                        : 'bg-red-50 text-red-700'
                  }`}
                >
                  {slot.crowdLevel} Traffic
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

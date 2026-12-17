import {useState} from 'react';
import {ArrowRight, Check, Clock} from 'lucide-react';
import {
  COACHING_IMAGE,
  MEMBERSHIP_TIERS,
  TRAINING_SESSIONS,
  TrainingSession,
} from '../data/saicusData';
import {ResilientImage} from './ResilientImage';
import {PageId} from './Header';

type SessionFilter = 'All' | 'Strength' | 'Conditioning' | 'Mobility';
type BillingCycle = 'monthly' | 'quarterly' | 'annual';

const SESSION_FILTERS: SessionFilter[] = [
  'All',
  'Strength',
  'Conditioning',
  'Mobility',
];

interface ProgramsPageProps {
  reservedSessionIds: string[];
  onToggleReserveSession: (sessionId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ProgramsPage({
  reservedSessionIds,
  onToggleReserveSession,
  onNavigate,
}: ProgramsPageProps) {
  const [filter, setFilter] = useState<SessionFilter>('All');

  const filteredSessions: TrainingSession[] =
    filter === 'All'
      ? TRAINING_SESSIONS
      : TRAINING_SESSIONS.filter((s) => s.category === filter);

  return (
    <section className="py-12 sm:py-16" aria-labelledby="programs-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12 rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-white">
          <div className="lg:col-span-5 relative min-h-[280px]">
            <ResilientImage
              src={COACHING_IMAGE.src}
              alt={COACHING_IMAGE.alt}
              fallbackTitle="Personal & Floor Coaching"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/25 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xs font-mono text-red-400 font-semibold">
                Certified Floor Supervision
              </p>
              <p className="text-sm text-white mt-1">
                Coaches active on the 7th floor from 5:30 AM opening to 11:00 PM
                close.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8 bg-white">
            <div>
              <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
                Coaching &amp; Daily Floor Sessions
              </p>
              <h1
                id="programs-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
              >
                Structured Sessions From 6:30 AM Until Late Evening
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3 max-w-2xl">
                Whether you lift before office hours or train after 9:00 PM at
                VIP Chowk, every coached block caps group size for direct
                barbell and movement feedback.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-zinc-200">
              <div>
                <p className="font-display text-3xl font-bold text-red-600 tabular-nums">
                  17.5 hrs
                </p>
                <p className="text-xs font-mono text-zinc-500 mt-0.5">
                  Daily coached window (Mon–Sat)
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-zinc-950 tabular-nums">
                  12 Max
                </p>
                <p className="text-xs font-mono text-zinc-500 mt-0.5">
                  Athletes per small-group block
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-zinc-950 tabular-nums">
                  InBody
                </p>
                <p className="text-xs font-mono text-zinc-500 mt-0.5">
                  Monthly composition checkpoints
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl font-bold text-zinc-950">
            Today&apos;s Coached Timetable
          </h2>
          <div
            role="group"
            aria-label="Filter training sessions by focus"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SESSION_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timetable Ledger */}
        <div className="space-y-3 mb-10">
          {filteredSessions.map((session) => {
            const isReserved = reservedSessionIds.includes(session.id);
            return (
              <article
                key={session.id}
                className="p-5 sm:p-6 bg-white border border-zinc-200 rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-zinc-50"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                  <div className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-900 tabular-nums w-40 shrink-0">
                    <Clock className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{session.time}</span>
                    <span className="text-zinc-400">·</span>
                    <span className="text-xs text-zinc-500">
                      {session.duration}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-zinc-950">
                      {session.title}
                    </h3>
                    <p className="text-xs font-mono text-zinc-600 mt-1">
                      <span className="font-semibold text-red-600">
                        {session.category}
                      </span>{' '}
                      · Coach {session.coach} · {session.intensity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                  <span className="text-xs font-mono text-zinc-500 tabular-nums">
                    {isReserved
                      ? 'Trial spot held'
                      : `${session.spotsLeft} spots open`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleReserveSession(session.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isReserved
                        ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {isReserved ? 'Reserved ✓' : 'Hold Spot'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Cross-page CTA strip */}
        <div className="bg-zinc-950 text-white p-6 sm:p-8 rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-bold">
              Unsure which training focus fits your body composition?
            </p>
            <p className="text-sm text-zinc-300 mt-1">
              Use our BMI Calculator to check your healthy weight range and get
              a tailored Floor 7 track recommendation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('bmi')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <span>Open BMI Calculator</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

interface MembershipsPageProps {
  selectedPlanName: string;
  onSelectPlanForTrial: (planName: string) => void;
}

export function MembershipsPage({
  selectedPlanName,
  onSelectPlanForTrial,
}: MembershipsPageProps) {
  const [billing, setBilling] = useState<BillingCycle>('quarterly');

  const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="py-12 sm:py-16" aria-labelledby="memberships-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Transparent Branch Memberships
            </p>
            <h1
              id="memberships-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Choose Your Access Plan at VIP Chowk
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
              Every plan includes 7th-floor Lalganga Currency Tower access until
              11:00 PM, digital lockers, rainfall showers, and a baseline InBody
              scan.
            </p>
          </div>

          {/* Billing Cycle Switch */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1.5 self-start"
          >
            {(
              [
                {id: 'monthly', label: 'Monthly'},
                {id: 'quarterly', label: 'Quarterly'},
                {id: 'annual', label: 'Annual (Best Value)'},
              ] as const
            ).map((option) => {
              const active = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBilling(option.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MEMBERSHIP_TIERS.map((tier) => {
            const price =
              billing === 'monthly'
                ? tier.monthlyPrice
                : billing === 'quarterly'
                  ? tier.quarterlyPrice
                  : tier.annualPrice;
            const periodLabel =
              billing === 'monthly'
                ? '/ month'
                : billing === 'quarterly'
                  ? '/ 3 months'
                  : '/ 12 months';
            const isSelected = selectedPlanName === tier.name;
            const isInverted = Boolean(tier.recommended);
            const columnSurface = isInverted
              ? 'bg-zinc-950 text-white border border-zinc-800'
              : 'bg-white border border-zinc-200 text-zinc-950';
            const btnStyle = isInverted
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-zinc-900 text-white hover:bg-red-600';

            return (
              <div
                key={tier.id}
                className={`p-7 sm:p-9 rounded-2xl flex flex-col justify-between gap-8 ${columnSurface}`}
              >
                <div>
                  <p
                    className={`text-xs font-mono font-semibold ${
                      isInverted ? 'text-red-400' : 'text-zinc-500'
                    }`}
                  >
                    {tier.recommended
                      ? 'Most Popular at Floor 7'
                      : 'VIP Chowk Branch'}
                  </p>
                  <h2 className="font-display text-3xl font-bold mt-2">
                    {tier.name}
                  </h2>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      isInverted ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mt-6 pb-4 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold tabular-nums">
                      {formatINR(price)}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isInverted ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      {periodLabel}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          isInverted ? 'text-zinc-200' : 'text-zinc-700'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isInverted ? 'text-red-400' : 'text-red-600'
                          }`}
                          strokeWidth={2.25}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlanForTrial(tier.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : btnStyle
                  }`}
                >
                  <span>
                    {isSelected
                      ? 'Selected · Book Free Trial'
                      : `Start Trial for ${tier.name}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

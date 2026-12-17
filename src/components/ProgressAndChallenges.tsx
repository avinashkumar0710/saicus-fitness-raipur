import {useEffect, useState, FormEvent} from 'react';
import {Check, Plus, RotateCcw, Share2, Trash2, Trophy} from 'lucide-react';
import {
  BRANCH_CHALLENGES,
  GymChallenge,
  INITIAL_PROGRESS_LOGS,
  ProgressEntry,
} from '../data/saicusData';
import {ProgressShareModal} from './ProgressShareModal';

const PROGRESS_STORAGE_KEY = 'saicus_progress_logs_v1';
const CHALLENGES_STORAGE_KEY = 'saicus_challenge_progress_v1';

type ChartMetric = 'total' | 'weight';

export function ProgressPage() {
  const [logs, setLogs] = useState<ProgressEntry[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ProgressEntry[]) : INITIAL_PROGRESS_LOGS;
    } catch {
      return INITIAL_PROGRESS_LOGS;
    }
  });

  const [metric, setMetric] = useState<ChartMetric>('total');
  const [dateInput, setDateInput] = useState('2026-12-08');
  const [weightInput, setWeightInput] = useState('74.5');
  const [squatInput, setSquatInput] = useState('107.5');
  const [benchInput, setBenchInput] = useState('70');
  const [deadliftInput, setDeadliftInput] = useState('135');
  const [noteInput, setNoteInput] = useState('');
  const [formError, setFormError] = useState('');
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // Ignore storage quota errors
    }
  }, [logs]);

  const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));
  const baseline = sortedLogs[0];
  const latest = sortedLogs[sortedLogs.length - 1];

  const latestTotal = latest
    ? latest.squatKg + latest.benchKg + latest.deadliftKg
    : 0;
  const baselineTotal = baseline
    ? baseline.squatKg + baseline.benchKg + baseline.deadliftKg
    : 0;
  const totalDelta = latestTotal - baselineTotal;
  const weightDelta = latest && baseline ? latest.weightKg - baseline.weightKg : 0;

  const handleAddEntry = (e: FormEvent) => {
    e.preventDefault();
    const weight = Number(weightInput);
    const squat = Number(squatInput);
    const bench = Number(benchInput);
    const deadlift = Number(deadliftInput);

    if (
      !dateInput ||
      !Number.isFinite(weight) ||
      weight < 30 ||
      weight > 250 ||
      !Number.isFinite(squat) ||
      squat < 0 ||
      !Number.isFinite(bench) ||
      bench < 0 ||
      !Number.isFinite(deadlift) ||
      deadlift < 0
    ) {
      setFormError('Enter valid positive numbers for weight and barbell lifts.');
      return;
    }

    setFormError('');
    setLogs((prev) => [
      ...prev,
      {
        id: `prog-${Date.now()}`,
        date: dateInput,
        weightKg: Number(weight.toFixed(1)),
        squatKg: Number(squat.toFixed(1)),
        benchKg: Number(bench.toFixed(1)),
        deadliftKg: Number(deadlift.toFixed(1)),
        note: noteInput.trim() || 'Floor 7 training checkpoint',
      },
    ]);
    setNoteInput('');
  };

  const handleDeleteEntry = (id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDemo = () => {
    setLogs(INITIAL_PROGRESS_LOGS);
  };

  const chartValues = sortedLogs.map((entry) =>
    metric === 'total'
      ? entry.squatKg + entry.benchKg + entry.deadliftKg
      : entry.weightKg,
  );
  const minVal = chartValues.length ? Math.min(...chartValues) : 0;
  const maxVal = chartValues.length ? Math.max(...chartValues) : 100;
  const padMin = Math.floor(minVal - Math.max(2, (maxVal - minVal) * 0.2));
  const padMax = Math.ceil(maxVal + Math.max(2, (maxVal - minVal) * 0.2));
  const span = Math.max(1, padMax - padMin);

  const svgWidth = 640;
  const svgHeight = 200;
  const padX = 36;
  const padY = 20;

  const points = sortedLogs.map((entry, idx) => {
    const val =
      metric === 'total'
        ? entry.squatKg + entry.benchKg + entry.deadliftKg
        : entry.weightKg;
    const x =
      sortedLogs.length === 1
        ? svgWidth / 2
        : padX + (idx / (sortedLogs.length - 1)) * (svgWidth - padX * 2);
    const y =
      svgHeight - padY - ((val - padMin) / span) * (svgHeight - padY * 2);
    return {x, y, val, date: entry.date};
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <section className="py-12 sm:py-16" aria-labelledby="progress-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Member Training Log
            </p>
            <h1
              id="progress-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Track Strength &amp; Body Weight Progression
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
              Log your Floor 7 Squat, Bench, Deadlift, and body weight checkpoints to monitor progression across your training block.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start">
            <button
              type="button"
              disabled={sortedLogs.length === 0}
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Strength Card</span>
            </button>

            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Sample Logs</span>
            </button>
          </div>
        </div>

        {/* 4-Column Summary Deltas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-6 rounded-2xl border border-zinc-200 shadow-xs bg-white">
            <p className="text-xs font-mono text-zinc-500 font-semibold">
              Current Big-3 Total
            </p>
            <p className="font-display text-4xl font-bold text-zinc-950 mt-1 tabular-nums">
              {latestTotal.toFixed(1)} kg
            </p>
            <p className="text-xs font-mono text-red-600 font-semibold mt-1 tabular-nums">
              {totalDelta >= 0 ? `+${totalDelta.toFixed(1)}` : totalDelta.toFixed(1)} kg vs. baseline
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-200 shadow-xs bg-white">
            <p className="text-xs font-mono text-zinc-500 font-semibold">
              Latest Body Weight
            </p>
            <p className="font-display text-4xl font-bold text-zinc-950 mt-1 tabular-nums">
              {latest ? `${latest.weightKg.toFixed(1)} kg` : '—'}
            </p>
            <p className="text-xs font-mono text-zinc-600 mt-1 tabular-nums">
              {weightDelta > 0
                ? `+${weightDelta.toFixed(1)}`
                : weightDelta.toFixed(1)}{' '}
              kg since {baseline?.date ?? 'start'}
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-200 shadow-xs bg-white">
            <p className="text-xs font-mono text-zinc-500 font-semibold">
              Best Deadlift
            </p>
            <p className="font-display text-4xl font-bold text-zinc-950 mt-1 tabular-nums">
              {sortedLogs.length
                ? `${Math.max(...sortedLogs.map((l) => l.deadliftKg)).toFixed(1)} kg`
                : '—'}
            </p>
            <p className="text-xs font-mono text-zinc-600 mt-1">
              Peak recorded lift
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-200 shadow-xs bg-white">
            <p className="text-xs font-mono text-zinc-500 font-semibold">
              Checkpoints Logged
            </p>
            <p className="font-display text-4xl font-bold text-zinc-950 mt-1 tabular-nums">
              {sortedLogs.length}
            </p>
            <p className="text-xs font-mono text-zinc-600 mt-1">
              Saved locally in browser
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          {/* Trend Chart */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl shadow-xs p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-zinc-950">
                  Progression Curve
                </h2>
                <p className="text-xs font-mono text-zinc-500">
                  {metric === 'total'
                    ? 'Combined Squat + Bench + Deadlift (kg)'
                    : 'Recorded Body Weight (kg)'}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMetric('total')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    metric === 'total'
                      ? 'bg-zinc-900 text-white shadow-xs'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Barbell Total
                </button>
                <button
                  type="button"
                  onClick={() => setMetric('weight')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    metric === 'weight'
                      ? 'bg-zinc-900 text-white shadow-xs'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Body Weight
                </button>
              </div>
            </div>

            {sortedLogs.length === 0 ? (
              <div className="h-52 flex items-center justify-center text-sm text-zinc-500 bg-zinc-50 rounded-xl">
                Add a checkpoint on the right to view your progression curve.
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  className="w-full h-52"
                  role="img"
                  aria-label="Training progression line chart"
                >
                  {[0, 0.5, 1].map((frac) => {
                    const yPos = padY + frac * (svgHeight - padY * 2);
                    const labelVal = (padMax - frac * span).toFixed(0);
                    return (
                      <g key={frac}>
                        <line
                          x1={padX}
                          y1={yPos}
                          x2={svgWidth - padX}
                          y2={yPos}
                          stroke="#e4e4e7"
                          strokeWidth="1"
                        />
                        <text
                          x={padX - 8}
                          y={yPos + 4}
                          textAnchor="end"
                          fontSize="10"
                          fill="#71717a"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {labelVal}
                        </text>
                      </g>
                    );
                  })}

                  {points.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="2.5"
                      points={polylinePoints}
                    />
                  )}

                  {points.map((pt, i) => (
                    <g key={i}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4.5"
                        fill="#09090b"
                        stroke="#dc2626"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill="#09090b"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pt.val}
                      </text>
                      <text
                        x={pt.x}
                        y={svgHeight - 4}
                        textAnchor="middle"
                        fontSize="9.5"
                        fill="#71717a"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pt.date.slice(5)}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            )}
          </div>

          {/* Log New Checkpoint Form */}
          <form
            onSubmit={handleAddEntry}
            noValidate
            className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl shadow-xs p-6 sm:p-7 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-zinc-950">
              Log New Checkpoint
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="prog-date"
                  className="block text-xs font-medium text-zinc-700 mb-1"
                >
                  Date
                </label>
                <input
                  id="prog-date"
                  type="date"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 tabular-nums focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="prog-weight"
                  className="block text-xs font-medium text-zinc-700 mb-1"
                >
                  Weight (kg)
                </label>
                <input
                  id="prog-weight"
                  type="number"
                  step="0.1"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 tabular-nums focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="prog-squat"
                  className="block text-xs font-medium text-zinc-700 mb-1"
                >
                  Squat (kg)
                </label>
                <input
                  id="prog-squat"
                  type="number"
                  step="2.5"
                  value={squatInput}
                  onChange={(e) => setSquatInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 tabular-nums focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="prog-bench"
                  className="block text-xs font-medium text-zinc-700 mb-1"
                >
                  Bench (kg)
                </label>
                <input
                  id="prog-bench"
                  type="number"
                  step="2.5"
                  value={benchInput}
                  onChange={(e) => setBenchInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 tabular-nums focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="prog-deadlift"
                  className="block text-xs font-medium text-zinc-700 mb-1"
                >
                  Deadlift (kg)
                </label>
                <input
                  id="prog-deadlift"
                  type="number"
                  step="2.5"
                  value={deadliftInput}
                  onChange={(e) => setDeadliftInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 tabular-nums focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="prog-note"
                className="block text-xs font-medium text-zinc-700 mb-1"
              >
                Session Note
              </label>
              <input
                id="prog-note"
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="e.g. Smooth 5x5 reps on Rack 3"
                className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
              />
            </div>

            {formError && (
              <p className="text-xs text-red-600" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Save Progress Entry</span>
            </button>
          </form>
        </div>

        {/* Recorded Checkpoints Table */}
        <div className="bg-white border border-zinc-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200">
            <h2 className="font-display text-2xl font-bold text-zinc-950">
              Checkpoint History
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-100 text-xs font-mono text-zinc-500">
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Weight</th>
                  <th className="py-3 px-4 font-medium">Squat</th>
                  <th className="py-3 px-4 font-medium">Bench</th>
                  <th className="py-3 px-4 font-medium">Deadlift</th>
                  <th className="py-3 px-4 font-medium">Total</th>
                  <th className="py-3 px-4 font-medium">Note</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[...sortedLogs].reverse().map((row) => {
                  const total = row.squatKg + row.benchKg + row.deadliftKg;
                  return (
                    <tr key={row.id} className="odd:bg-white even:bg-zinc-50/70 hover:bg-zinc-50 transition-colors">
                      <td className="py-3 px-4 font-mono text-xs text-zinc-700 tabular-nums whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-zinc-900">
                        {row.weightKg.toFixed(1)} kg
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-zinc-700">
                        {row.squatKg} kg
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-zinc-700">
                        {row.benchKg} kg
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-zinc-700">
                        {row.deadliftKg} kg
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold tabular-nums text-red-600">
                        {total.toFixed(1)} kg
                      </td>
                      <td className="py-3 px-4 text-xs text-zinc-600 max-w-xs truncate">
                        {row.note}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteEntry(row.id)}
                          aria-label={`Delete checkpoint ${row.date}`}
                          className="p-1.5 text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ProgressShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        sortedLogs={sortedLogs}
      />
    </section>
  );
}

type ChallengeFilter = 'All' | 'Consistency' | 'Strength' | 'Endurance';

interface ChallengeProgressMap {
  [challengeId: string]: {
    joined: boolean;
    count: number;
  };
}

export function ChallengesPage() {
  const [filter, setFilter] = useState<ChallengeFilter>('All');
  const [progressMap, setProgressMap] = useState<ChallengeProgressMap>(() => {
    try {
      const raw = localStorage.getItem(CHALLENGES_STORAGE_KEY);
      return raw
        ? (JSON.parse(raw) as ChallengeProgressMap)
        : {
            'ch-consistency': {joined: true, count: 8},
            'ch-turf-sled': {joined: false, count: 0},
            'ch-barbell-club': {joined: false, count: 0},
            'ch-row-engine': {joined: false, count: 0},
          };
    } catch {
      return {
        'ch-consistency': {joined: true, count: 8},
      };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHALLENGES_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [progressMap]);

  const visibleChallenges: GymChallenge[] =
    filter === 'All'
      ? BRANCH_CHALLENGES
      : BRANCH_CHALLENGES.filter((c) => c.category === filter);

  const toggleJoin = (id: string) => {
    setProgressMap((prev) => {
      const curr = prev[id] ?? {joined: false, count: 0};
      return {
        ...prev,
        [id]: {
          ...curr,
          joined: !curr.joined,
        },
      };
    });
  };

  const adjustProgress = (id: string, delta: number, max: number) => {
    setProgressMap((prev) => {
      const curr = prev[id] ?? {joined: true, count: 0};
      const nextCount = Math.max(0, Math.min(max, curr.count + delta));
      return {
        ...prev,
        [id]: {
          joined: true,
          count: nextCount,
        },
      };
    });
  };

  return (
    <section className="py-12 sm:py-16" aria-labelledby="challenges-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              VIP Chowk Branch Challenges
            </p>
            <h1
              id="challenges-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Monthly Floor 7 Benchmarks &amp; Streaks
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
              Join active branch challenges, log completed sessions or meters, and unlock InBody scans and guest passes at the 7th-floor desk.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter challenges"
            className="flex flex-wrap items-center gap-1.5 self-start"
          >
            {(['All', 'Consistency', 'Strength', 'Endurance'] as const).map(
              (cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950'
                    }`}
                  >
                    {cat}
                  </button>
                );
              },
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleChallenges.map((ch) => {
            const state = progressMap[ch.id] ?? {joined: false, count: 0};
            const percent = Math.round((state.count / ch.targetCount) * 100);
            const isComplete = state.count >= ch.targetCount;
            const barColor = isComplete ? 'bg-zinc-900' : 'bg-red-600';

            return (
              <article
                key={ch.id}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xs flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500">
                    <span className="font-semibold text-red-600">
                      {ch.category} · {ch.duration}
                    </span>
                    <span className="tabular-nums text-zinc-950 font-semibold">
                      {state.count} / {ch.targetCount} {ch.unitLabel}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl font-bold text-zinc-950 mt-2">
                    {ch.title}
                  </h2>
                  <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                    {ch.description}
                  </p>

                  <div className="mt-5">
                    <div className="h-3 w-full rounded-sm bg-zinc-100 overflow-hidden">
                      <div
                        className={`h-full rounded-xs transition-all duration-200 ${barColor}`}
                        style={{width: `${percent}%`}}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mt-2 tabular-nums">
                      <span>{percent}% complete</span>
                      <span className="inline-flex items-center gap-1 text-zinc-700 font-semibold">
                        <Trophy className="w-3.5 h-3.5 text-red-600" />
                        {ch.reward}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleJoin(ch.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      state.joined
                        ? 'bg-zinc-100 text-zinc-900 border border-zinc-300 hover:bg-zinc-200'
                        : 'bg-zinc-900 text-white hover:bg-red-600'
                    }`}
                  >
                    {state.joined ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-red-600" />
                        Joined Challenge
                      </span>
                    ) : (
                      'Join Challenge'
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={state.count <= 0}
                      onClick={() => adjustProgress(ch.id, -1, ch.targetCount)}
                      className="px-3 py-2 rounded-lg text-xs font-mono font-medium bg-zinc-100 text-zinc-700 hover:bg-zinc-200 disabled:opacity-40 cursor-pointer"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      disabled={isComplete}
                      onClick={() => adjustProgress(ch.id, 1, ch.targetCount)}
                      className="px-3.5 py-2 rounded-lg text-xs font-mono font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
                    >
                      {isComplete ? 'Completed' : '+1 Log'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import {useEffect, useState} from 'react';
import {ArrowRight, RotateCcw} from 'lucide-react';
import {PageId} from './Header';

type UnitSystem = 'metric' | 'imperial';
type NumericBmiField =
  | 'heightCm'
  | 'weightKg'
  | 'heightFt'
  | 'heightIn'
  | 'weightLbs';

const FIELD_BOUNDS: Record<NumericBmiField, {min: number; max: number}> = {
  heightCm: {min: 100, max: 240},
  weightKg: {min: 30, max: 250},
  heightFt: {min: 3, max: 7},
  heightIn: {min: 0, max: 11},
  weightLbs: {min: 66, max: 480},
};

type BmiDrafts = Record<NumericBmiField, string>;

function toDrafts(s: BmiState): BmiDrafts {
  return {
    heightCm: String(s.heightCm),
    weightKg: String(s.weightKg),
    heightFt: String(s.heightFt),
    heightIn: String(s.heightIn),
    weightLbs: String(s.weightLbs),
  };
}

interface BmiCalculatorPageProps {
  onNavigate: (page: PageId) => void;
}

interface BmiState {
  unit: UnitSystem;
  heightCm: number;
  weightKg: number;
  heightFt: number;
  heightIn: number;
  weightLbs: number;
}

const STORAGE_KEY = 'saicus_bmi_state_v1';

const DEFAULT_BMI_STATE: BmiState = {
  unit: 'metric',
  heightCm: 174,
  weightKg: 72,
  heightFt: 5,
  heightIn: 9,
  weightLbs: 159,
};

interface BmiClassification {
  label: string;
  rangeText: string;
  summary: string;
  programTitle: string;
  programDetail: string;
  statusClass: string;
}

function classifyBmi(bmi: number): BmiClassification {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      rangeText: 'Below 18.5',
      summary:
        'Lower body mass relative to height. Focus on progressive compound strength work and a structured daily caloric surplus.',
      programTitle: 'Hypertrophy Upper/Lower Split & Barbell Foundations',
      programDetail:
        'Pair 3–4 weekly compound barbell sessions with monthly InBody muscle-mass tracking on Floor 7.',
      statusClass: 'text-zinc-800 bg-zinc-100',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Normal Weight',
      rangeText: '18.5 – 24.9',
      summary:
        'Balanced weight-to-height ratio. Ideal foundation for athletic performance, lean strength gains, and cardiovascular conditioning.',
      programTitle: 'Performance Coaching Plus (Strength + Turf)',
      programDetail:
        'Combine Olympic rack strength work with 20m sled conditioning and an InBody body-fat baseline check.',
      statusClass: 'text-white bg-zinc-900',
    };
  }
  if (bmi < 30) {
    return {
      label: 'Overweight',
      rangeText: '25.0 – 29.9',
      summary:
        'Elevated mass relative to height. Note that high-muscle lifters can also register here—verify lean mass vs. body fat with an InBody scan.',
      programTitle: 'VIP Chowk Metabolic Conditioning & Strength Block',
      programDetail:
        'Mix coached sled/kettlebell circuits with 3 weekly strength blocks and steady skyline cardio incline work.',
      statusClass: 'text-red-800 bg-red-100',
    };
  }
  return {
    label: 'Obesity Range',
    rangeText: '30.0 and above',
    summary:
      'High metabolic load on joints and recovery. Joint-friendly ergometer conditioning paired with guided strength mechanics builds momentum safely.',
    programTitle: '1-on-1 Personal Coaching + Mobility Assessment',
    programDetail:
      'Start with Concept2 rowing, low-impact incline walking, and private coach-guided squat and hinge progressions.',
    statusClass: 'text-white bg-red-600',
  };
}

export function BmiCalculatorPage({onNavigate}: BmiCalculatorPageProps) {
  const [state, setState] = useState<BmiState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BmiState) : DEFAULT_BMI_STATE;
    } catch {
      return DEFAULT_BMI_STATE;
    }
  });
  const [drafts, setDrafts] = useState<BmiDrafts>(() => toDrafts(state));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const handleNumericChange = (field: NumericBmiField, raw: string) => {
    setDrafts((prev) => ({...prev, [field]: raw}));
    if (raw.trim() === '') return;
    const parsed = Number(raw);
    const {min, max} = FIELD_BOUNDS[field];
    if (Number.isFinite(parsed) && parsed >= min && parsed <= max) {
      setState((prev) => ({...prev, [field]: parsed}));
    }
  };

  const handleNumericBlur = (field: NumericBmiField) => {
    const raw = drafts[field];
    const parsed = Number(raw);
    if (raw.trim() === '' || !Number.isFinite(parsed)) {
      setDrafts((prev) => ({...prev, [field]: String(state[field])}));
      return;
    }
    const {min, max} = FIELD_BOUNDS[field];
    const clamped = Math.max(min, Math.min(max, parsed));
    setState((prev) => ({...prev, [field]: clamped}));
    setDrafts((prev) => ({...prev, [field]: String(clamped)}));
  };

  const handleSliderChange = (field: NumericBmiField, raw: string) => {
    const val = Number(raw);
    setState((prev) => ({...prev, [field]: val}));
    setDrafts((prev) => ({...prev, [field]: String(val)}));
  };

  const effectiveHeightMeters =
    state.unit === 'metric'
      ? Math.max(1.0, Math.min(2.4, state.heightCm / 100))
      : Math.max(
          1.0,
          Math.min(2.4, (state.heightFt * 12 + state.heightIn) * 0.0254),
        );

  const effectiveWeightKg =
    state.unit === 'metric'
      ? Math.max(25, Math.min(250, state.weightKg))
      : Math.max(25, Math.min(250, state.weightLbs * 0.45359237));

  const bmi = effectiveWeightKg / (effectiveHeightMeters * effectiveHeightMeters);
  const roundedBmi = Number.isFinite(bmi) ? Number(bmi.toFixed(1)) : 22.0;
  const classification = classifyBmi(roundedBmi);

  const healthyMinKg = 18.5 * effectiveHeightMeters * effectiveHeightMeters;
  const healthyMaxKg = 24.9 * effectiveHeightMeters * effectiveHeightMeters;
  const healthyMinLbs = healthyMinKg * 2.20462;
  const healthyMaxLbs = healthyMaxKg * 2.20462;

  const clampedForScale = Math.max(14, Math.min(40, roundedBmi));
  const markerPercent = ((clampedForScale - 14) / (40 - 14)) * 100;

  const handleUnitChange = (nextUnit: UnitSystem) => {
    if (nextUnit === state.unit) return;
    if (nextUnit === 'imperial') {
      const totalInches = Math.round(state.heightCm / 2.54);
      const ft = Math.max(
        FIELD_BOUNDS.heightFt.min,
        Math.min(FIELD_BOUNDS.heightFt.max, Math.floor(totalInches / 12)),
      );
      const inches = totalInches % 12;
      const lbs = Math.max(
        FIELD_BOUNDS.weightLbs.min,
        Math.min(FIELD_BOUNDS.weightLbs.max, Math.round(state.weightKg * 2.20462)),
      );
      const nextState: BmiState = {
        ...state,
        unit: 'imperial',
        heightFt: ft,
        heightIn: inches,
        weightLbs: lbs,
      };
      setState(nextState);
      setDrafts(toDrafts(nextState));
    } else {
      const cm = Math.max(
        FIELD_BOUNDS.heightCm.min,
        Math.min(
          FIELD_BOUNDS.heightCm.max,
          Math.round((state.heightFt * 12 + state.heightIn) * 2.54),
        ),
      );
      const kg = Math.max(
        FIELD_BOUNDS.weightKg.min,
        Math.min(FIELD_BOUNDS.weightKg.max, Math.round(state.weightLbs * 0.45359237)),
      );
      const nextState: BmiState = {
        ...state,
        unit: 'metric',
        heightCm: cm,
        weightKg: kg,
      };
      setState(nextState);
      setDrafts(toDrafts(nextState));
    }
  };

  const handleReset = () => {
    setState(DEFAULT_BMI_STATE);
    setDrafts(toDrafts(DEFAULT_BMI_STATE));
  };

  return (
    <section className="py-12 sm:py-16" aria-labelledby="bmi-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Body Composition Screening
            </p>
            <h1
              id="bmi-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              BMI Calculator &amp; Training Baseline
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mt-3">
              Calculate your Body Mass Index in metric or imperial units, inspect your healthy weight target for your height, and match it with a recommended Floor 7 training block.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start">
            <div
              role="group"
              aria-label="Unit system"
              className="inline-flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => handleUnitChange('metric')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.unit === 'metric'
                    ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                Metric (cm / kg)
              </button>
              <button
                type="button"
                onClick={() => handleUnitChange('imperial')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.unit === 'imperial'
                    ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                Imperial (ft-in / lbs)
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset BMI calculator"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Input Controls Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xs flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {state.unit === 'metric' ? (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="bmi-height-cm"
                        className="text-sm font-medium text-zinc-900"
                      >
                        Height (cm)
                      </label>
                      <span className="font-mono text-sm font-semibold text-red-600 tabular-nums">
                        {state.heightCm} cm
                      </span>
                    </div>
                    <input
                      id="bmi-height-cm"
                      type="number"
                      min={FIELD_BOUNDS.heightCm.min}
                      max={FIELD_BOUNDS.heightCm.max}
                      value={drafts.heightCm}
                      onChange={(e) => handleNumericChange('heightCm', e.target.value)}
                      onBlur={() => handleNumericBlur('heightCm')}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums mb-2.5"
                    />
                    <input
                      type="range"
                      aria-label="Adjust height in centimeters"
                      min={FIELD_BOUNDS.heightCm.min}
                      max={FIELD_BOUNDS.heightCm.max}
                      value={state.heightCm}
                      onChange={(e) => handleSliderChange('heightCm', e.target.value)}
                      className="w-full accent-red-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="bmi-weight-kg"
                        className="text-sm font-medium text-zinc-900"
                      >
                        Weight (kg)
                      </label>
                      <span className="font-mono text-sm font-semibold text-red-600 tabular-nums">
                        {state.weightKg} kg
                      </span>
                    </div>
                    <input
                      id="bmi-weight-kg"
                      type="number"
                      min={FIELD_BOUNDS.weightKg.min}
                      max={FIELD_BOUNDS.weightKg.max}
                      value={drafts.weightKg}
                      onChange={(e) => handleNumericChange('weightKg', e.target.value)}
                      onBlur={() => handleNumericBlur('weightKg')}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums mb-2.5"
                    />
                    <input
                      type="range"
                      aria-label="Adjust weight in kilograms"
                      min={FIELD_BOUNDS.weightKg.min}
                      max={FIELD_BOUNDS.weightKg.max}
                      value={state.weightKg}
                      onChange={(e) => handleSliderChange('weightKg', e.target.value)}
                      className="w-full accent-red-600 cursor-pointer"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-zinc-900">
                        Height (ft &amp; in)
                      </span>
                      <span className="font-mono text-sm font-semibold text-red-600 tabular-nums">
                        {state.heightFt} ft {state.heightIn} in
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="bmi-height-ft"
                          className="block text-xs text-zinc-500 mb-1"
                        >
                          Feet
                        </label>
                        <input
                          id="bmi-height-ft"
                          type="number"
                          min={FIELD_BOUNDS.heightFt.min}
                          max={FIELD_BOUNDS.heightFt.max}
                          value={drafts.heightFt}
                          onChange={(e) => handleNumericChange('heightFt', e.target.value)}
                          onBlur={() => handleNumericBlur('heightFt')}
                          className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="bmi-height-in"
                          className="block text-xs text-zinc-500 mb-1"
                        >
                          Inches
                        </label>
                        <input
                          id="bmi-height-in"
                          type="number"
                          min={FIELD_BOUNDS.heightIn.min}
                          max={FIELD_BOUNDS.heightIn.max}
                          value={drafts.heightIn}
                          onChange={(e) => handleNumericChange('heightIn', e.target.value)}
                          onBlur={() => handleNumericBlur('heightIn')}
                          className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="bmi-weight-lbs"
                        className="text-sm font-medium text-zinc-900"
                      >
                        Weight (lbs)
                      </label>
                      <span className="font-mono text-sm font-semibold text-red-600 tabular-nums">
                        {state.weightLbs} lbs
                      </span>
                    </div>
                    <input
                      id="bmi-weight-lbs"
                      type="number"
                      min={FIELD_BOUNDS.weightLbs.min}
                      max={FIELD_BOUNDS.weightLbs.max}
                      value={drafts.weightLbs}
                      onChange={(e) => handleNumericChange('weightLbs', e.target.value)}
                      onBlur={() => handleNumericBlur('weightLbs')}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums mb-2.5"
                    />
                    <input
                      type="range"
                      aria-label="Adjust weight in pounds"
                      min={FIELD_BOUNDS.weightLbs.min}
                      max={FIELD_BOUNDS.weightLbs.max}
                      value={state.weightLbs}
                      onChange={(e) => handleSliderChange('weightLbs', e.target.value)}
                      className="w-full accent-red-600 cursor-pointer"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
              <p className="text-xs font-mono text-zinc-500">
                Reference Categories (WHO / Adult)
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-zinc-700 tabular-nums">
                <div className="flex justify-between">
                  <span>Underweight</span>
                  <span className="font-mono text-zinc-500">&lt; 18.5</span>
                </div>
                <div className="flex justify-between">
                  <span>Normal Weight</span>
                  <span className="font-mono text-zinc-500">18.5–24.9</span>
                </div>
                <div className="flex justify-between">
                  <span>Overweight</span>
                  <span className="font-mono text-zinc-500">25.0–29.9</span>
                </div>
                <div className="flex justify-between">
                  <span>Obesity Range</span>
                  <span className="font-mono text-zinc-500">30.0+</span>
                </div>
              </div>
              <p className="text-xs text-zinc-500 pt-1">
                Indian clinical guidelines also flag 23.0+ for metabolic screening when muscle mass is low.
              </p>
            </div>
          </div>

          {/* Live Results & Coaching Recommendation Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xs flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
                <div>
                  <p className="text-xs font-mono text-zinc-500">
                    Your Calculated BMI
                  </p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="font-display text-6xl sm:text-7xl font-bold text-zinc-950 tabular-nums leading-none">
                      {roundedBmi.toFixed(1)}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      kg/m²
                    </span>
                  </div>
                </div>

                <div
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${classification.statusClass}`}
                >
                  {classification.label} · {classification.rangeText}
                </div>
              </div>

              {/* Visual BMI Spectrum Bar */}
              <div className="mt-4">
                <div className="relative h-3.5 rounded-sm overflow-hidden flex bg-zinc-100">
                  <div
                    className="h-full bg-zinc-300"
                    style={{width: '17.31%'}}
                    title="Underweight (< 18.5)"
                  />
                  <div
                    className="h-full bg-zinc-800"
                    style={{width: '25.00%'}}
                    title="Normal (18.5 - 24.9)"
                  />
                  <div
                    className="h-full bg-red-400"
                    style={{width: '19.23%'}}
                    title="Overweight (25.0 - 29.9)"
                  />
                  <div
                    className="h-full bg-red-600"
                    style={{width: '38.46%'}}
                    title="Obesity (30.0+)"
                  />
                </div>
                <div className="relative h-5 mt-1">
                  <div
                    className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
                    style={{left: `${markerPercent}%`}}
                  >
                    <div className="w-0.5 h-2.5 bg-zinc-950" />
                    <span className="font-mono text-[11px] font-semibold text-zinc-950 tabular-nums">
                      {roundedBmi.toFixed(1)}
                    </span>
                  </div>
                </div>
                <div className="relative h-4 mt-1 text-[11px] font-mono text-zinc-500 tabular-nums">
                  <span className="absolute left-0">14</span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{left: '17.31%'}}
                  >
                    18.5
                  </span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{left: '42.31%'}}
                  >
                    25
                  </span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{left: '61.54%'}}
                  >
                    30
                  </span>
                  <span className="absolute right-0">40</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                  <p className="text-xs font-mono text-red-600 font-semibold">
                    Healthy Weight for Your Height
                  </p>
                  <p className="font-display text-3xl font-bold text-zinc-950 mt-1 tabular-nums">
                    {state.unit === 'metric'
                      ? `${healthyMinKg.toFixed(1)} – ${healthyMaxKg.toFixed(1)} kg`
                      : `${healthyMinLbs.toFixed(0)} – ${healthyMaxLbs.toFixed(0)} lbs`}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                  <p className="text-xs font-mono text-red-600 font-semibold">
                    Floor 7 Next Step
                  </p>
                  <p className="text-sm font-semibold text-zinc-950 mt-1">
                    InBody Body-Fat &amp; Muscle Scan
                  </p>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    Included with your complimentary trial visit
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {classification.summary}
                </p>
                <div className="mt-4 p-5 rounded-xl bg-zinc-950 text-white">
                  <p className="text-xs font-mono text-red-400 font-semibold">
                    Recommended VIP Chowk Track
                  </p>
                  <p className="font-display text-2xl font-bold mt-1">
                    {classification.programTitle}
                  </p>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    {classification.programDetail}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <span>Book Free InBody &amp; Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg text-sm font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Daily Timetable
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

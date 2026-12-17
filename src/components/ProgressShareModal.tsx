import {useEffect, useState} from 'react';
import {Check, Copy, Download, Share2, X} from 'lucide-react';
import {BRANCH_INFO, ProgressEntry} from '../data/saicusData';

interface ProgressShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  sortedLogs: ProgressEntry[];
}

type CardTheme = 'light' | 'dark';

function formatDelta(val: number, unit = 'kg'): string {
  const rounded = Number(val.toFixed(1));
  const prefix = rounded > 0 ? '+' : '';
  return `${prefix}${rounded} ${unit}`;
}

function renderSummaryCanvas(
  logs: ProgressEntry[],
  athleteName: string,
  theme: CardTheme,
  includeWeight: boolean,
): HTMLCanvasElement {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const baseline = logs[0];
  const latest = logs[logs.length - 1];
  const latestTotal = latest.squatKg + latest.benchKg + latest.deadliftKg;
  const baselineTotal =
    baseline.squatKg + baseline.benchKg + baseline.deadliftKg;
  const totalDelta = latestTotal - baselineTotal;
  const squatDelta = latest.squatKg - baseline.squatKg;
  const benchDelta = latest.benchKg - baseline.benchKg;
  const deadliftDelta = latest.deadliftKg - baseline.deadliftKg;
  const weightDelta = latest.weightKg - baseline.weightKg;

  const isDark = theme === 'dark';
  const bg = isDark ? '#09090B' : '#FAFAFA';
  const surface = isDark ? '#18181B' : '#FFFFFF';
  const fg = isDark ? '#FAFAFA' : '#09090B';
  const muted = isDark ? '#A1A1AA' : '#52525B';
  const crimson = '#DC2626';

  // Clean borderless canvas background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Header band (single athletic crimson accent)
  ctx.fillStyle = crimson;
  ctx.fillRect(0, 0, size, 14);

  ctx.fillStyle = crimson;
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText('SAICUS FITNESS · VIP CHOWK BRANCH', 80, 114);

  ctx.fillStyle = muted;
  ctx.textAlign = 'right';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(
    logs.length > 1 ? `${baseline.date}  →  ${latest.date}` : latest.date,
    size - 80,
    114,
  );
  ctx.textAlign = 'left';

  // Athlete / Title
  ctx.fillStyle = fg;
  ctx.font = '700 58px "Barlow Condensed", sans-serif';
  const headline = athleteName.trim()
    ? `${athleteName.trim().toUpperCase()} — STRENGTH SUMMARY`
    : 'FLOOR 7 STRENGTH PROGRESSION';
  ctx.fillText(headline.slice(0, 36), 80, 192);

  // Primary KPI: Current Big-3 Total
  ctx.fillStyle = muted;
  ctx.font = '500 24px "JetBrains Mono", monospace';
  ctx.fillText('BIG-3 BARBELL TOTAL', 80, 276);

  ctx.fillStyle = fg;
  ctx.font = '700 132px "Barlow Condensed", sans-serif';
  ctx.fillText(`${latestTotal.toFixed(1)} KG`, 80, 398);

  // Delta callout box
  ctx.fillStyle = crimson;
  ctx.fillRect(628, 278, 372, 122);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('TOTAL GAINED', 656, 318);
  ctx.font = '700 56px "Barlow Condensed", sans-serif';
  ctx.fillText(formatDelta(totalDelta, 'KG'), 656, 380);

  // Mini Trend Sparkline Card (borderless tonal surface)
  const chartX = 80;
  const chartY = 446;
  const chartW = size - 160;
  const chartH = 196;
  ctx.fillStyle = surface;
  ctx.fillRect(chartX, chartY, chartW, chartH);

  const totals = logs.map((l) => l.squatKg + l.benchKg + l.deadliftKg);
  const minT = Math.min(...totals);
  const maxT = Math.max(...totals);
  const padMin = minT - Math.max(5, (maxT - minT) * 0.25);
  const padMax = maxT + Math.max(5, (maxT - minT) * 0.25);
  const span = Math.max(1, padMax - padMin);

  const innerPadX = 48;
  const innerPadY = 40;
  const plotW = chartW - innerPadX * 2;
  const plotH = chartH - innerPadY * 2;

  const pts = totals.map((val, idx) => {
    const px =
      totals.length === 1
        ? chartX + chartW / 2
        : chartX + innerPadX + (idx / (totals.length - 1)) * plotW;
    const py =
      chartY + chartH - innerPadY - ((val - padMin) / span) * plotH;
    return {px, py, val};
  });

  if (pts.length > 1) {
    ctx.strokeStyle = crimson;
    ctx.lineWidth = 5;
    ctx.beginPath();
    pts.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    });
    ctx.stroke();
  }

  pts.forEach((p) => {
    ctx.fillStyle = isDark ? '#FAFAFA' : '#09090B';
    ctx.beginPath();
    ctx.arc(p.px, p.py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = crimson;
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // 3 or 4 Column Lift Breakdown Tiles (gap-separated, borderless)
  const cols = includeWeight
    ? [
        {label: 'SQUAT', value: `${latest.squatKg} kg`, delta: squatDelta},
        {label: 'BENCH', value: `${latest.benchKg} kg`, delta: benchDelta},
        {
          label: 'DEADLIFT',
          value: `${latest.deadliftKg} kg`,
          delta: deadliftDelta,
        },
        {
          label: 'BODY WEIGHT',
          value: `${latest.weightKg.toFixed(1)} kg`,
          delta: weightDelta,
        },
      ]
    : [
        {label: 'SQUAT', value: `${latest.squatKg} kg`, delta: squatDelta},
        {label: 'BENCH', value: `${latest.benchKg} kg`, delta: benchDelta},
        {
          label: 'DEADLIFT',
          value: `${latest.deadliftKg} kg`,
          delta: deadliftDelta,
        },
      ];

  const gridY = 674;
  const gridH = 216;
  const tileGap = 16;
  const colW = (size - 160 - tileGap * (cols.length - 1)) / cols.length;

  cols.forEach((col, i) => {
    const cx = 80 + i * (colW + tileGap);
    ctx.fillStyle = surface;
    ctx.fillRect(cx, gridY, colW, gridH);

    ctx.fillStyle = muted;
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(col.label, cx + 22, gridY + 48);

    ctx.fillStyle = fg;
    ctx.font = '700 52px "Barlow Condensed", sans-serif';
    ctx.fillText(col.value, cx + 22, gridY + 122);

    ctx.fillStyle = crimson;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText(formatDelta(col.delta, 'kg'), cx + 22, gridY + 174);
  });

  // Footer
  ctx.fillStyle = muted;
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(
    '7th Floor, Lalganga Currency Tower · Raipur',
    96,
    size - 82,
  );
  ctx.textAlign = 'right';
  ctx.fillStyle = fg;
  ctx.fillText(`${logs.length} Checkpoints Logged`, size - 96, size - 82);
  ctx.textAlign = 'left';

  return canvas;
}

export function ProgressShareModal({
  isOpen,
  onClose,
  sortedLogs,
}: ProgressShareModalProps) {
  const [athleteName, setAthleteName] = useState('');
  const [theme, setTheme] = useState<CardTheme>('light');
  const [includeWeight, setIncludeWeight] = useState(true);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || sortedLogs.length === 0) return null;

  const baseline = sortedLogs[0];
  const latest = sortedLogs[sortedLogs.length - 1];
  const latestTotal = latest.squatKg + latest.benchKg + latest.deadliftKg;
  const baselineTotal =
    baseline.squatKg + baseline.benchKg + baseline.deadliftKg;
  const totalDelta = latestTotal - baselineTotal;
  const squatDelta = latest.squatKg - baseline.squatKg;
  const benchDelta = latest.benchKg - baseline.benchKg;
  const deadliftDelta = latest.deadliftKg - baseline.deadliftKg;
  const weightDelta = latest.weightKg - baseline.weightKg;

  const captionLines = [
    athleteName.trim()
      ? `${athleteName.trim()} · Floor 7 Strength Progress at ${BRANCH_INFO.name} (${BRANCH_INFO.branch})`
      : `Floor 7 Strength Progress at ${BRANCH_INFO.name} (${BRANCH_INFO.branch})`,
    `Big-3 Total: ${latestTotal.toFixed(1)} kg (${formatDelta(totalDelta)})`,
    `Squat: ${latest.squatKg} kg (${formatDelta(squatDelta)}) · Bench: ${latest.benchKg} kg (${formatDelta(benchDelta)}) · Deadlift: ${latest.deadliftKg} kg (${formatDelta(deadliftDelta)})`,
    ...(includeWeight
      ? [
          `Body Weight: ${latest.weightKg.toFixed(1)} kg (${formatDelta(weightDelta)})`,
        ]
      : []),
    `Tracked ${sortedLogs.length} checkpoints (${baseline.date} to ${latest.date}) at Lalganga Currency Tower, Raipur`,
    '#SaicusFitness #VIPChowkRaipur #StrengthProgress',
  ];
  const shareText = captionLines.join('\n');

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Fallback visual confirmation if clipboard permissions are blocked
    }
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2200);
  };

  const handleDownloadPng = () => {
    const canvas = renderSummaryCanvas(
      sortedLogs,
      athleteName,
      theme,
      includeWeight,
    );
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `saicus-strength-summary-${latest.date}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShareFeedback('PNG summary card downloaded.');
    setTimeout(() => setShareFeedback(null), 2600);
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || !navigator.share) {
      await handleCopyCaption();
      setShareFeedback(
        'Native share unavailable in this browser—summary text copied to clipboard.',
      );
      setTimeout(() => setShareFeedback(null), 3000);
      return;
    }

    try {
      const canvas = renderSummaryCanvas(
        sortedLogs,
        athleteName,
        theme,
        includeWeight,
      );
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png'),
      );
      if (blob && typeof File !== 'undefined') {
        const file = new File(
          [blob],
          `saicus-strength-summary-${latest.date}.png`,
          {type: 'image/png'},
        );
        if (navigator.canShare && navigator.canShare({files: [file]})) {
          await navigator.share({
            title: 'My Saicus Fitness Strength Summary',
            text: shareText,
            files: [file],
          });
          return;
        }
      }
      await navigator.share({
        title: 'My Saicus Fitness Strength Summary',
        text: shareText,
      });
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        await handleCopyCaption();
        setShareFeedback('Caption copied to clipboard for posting.');
        setTimeout(() => setShareFeedback(null), 2600);
      }
    }
  };

  const totals = sortedLogs.map((l) => l.squatKg + l.benchKg + l.deadliftKg);
  const minT = Math.min(...totals);
  const maxT = Math.max(...totals);
  const padMin = minT - Math.max(2, (maxT - minT) * 0.2);
  const padMax = maxT + Math.max(2, (maxT - minT) * 0.2);
  const span = Math.max(1, padMax - padMin);
  const sparkPts = totals.map((val, idx) => {
    const x =
      totals.length === 1 ? 160 : 12 + (idx / (totals.length - 1)) * 296;
    const y = 52 - ((val - padMin) / span) * 40;
    return {x, y};
  });

  const isDarkPreview = theme === 'dark';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-share-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl text-zinc-950 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-red-600" />
        <div className="px-6 py-4 flex items-center justify-between gap-4 bg-white border-b border-zinc-200">
          <div>
            <p className="text-xs font-mono text-red-600 font-semibold">
              Shareable Progress Card
            </p>
            <h2
              id="progress-share-title"
              className="font-display text-2xl sm:text-3xl font-bold text-zinc-950"
            >
              Generate Your Strength Gains Card
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-zinc-100 text-zinc-800 hover:bg-zinc-900 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Generated Card Live Preview */}
          <div className="lg:col-span-7 p-6 bg-zinc-100 flex items-center justify-center">
            <div
              className={`w-full max-w-[440px] rounded-2xl overflow-hidden shadow-xl p-6 transition-colors ${
                isDarkPreview
                  ? 'bg-zinc-950 text-white'
                  : 'bg-[#FAFAFA] text-zinc-950 border border-zinc-200'
              }`}
            >
              <div className="h-1.5 w-full bg-red-600 -mt-6 mb-5 -mx-6 px-6 box-content" />

              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-red-600 font-semibold">
                  SAICUS FITNESS · VIP CHOWK
                </span>
                <span
                  className={`tabular-nums ${
                    isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {sortedLogs.length > 1
                    ? `${baseline.date.slice(5)} → ${latest.date.slice(5)}`
                    : latest.date}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-2">
                {athleteName.trim()
                  ? `${athleteName.trim()} — Strength Summary`
                  : 'Floor 7 Strength Progression'}
              </h3>

              <div className="mt-4 pt-2 flex items-end justify-between gap-4">
                <div>
                  <p
                    className={`text-[11px] font-mono ${
                      isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Big-3 Barbell Total
                  </p>
                  <p className="font-display text-5xl font-bold tabular-nums leading-none mt-1">
                    {latestTotal.toFixed(1)} kg
                  </p>
                </div>

                <div className="bg-red-600 text-white px-3.5 py-2 rounded-xl shrink-0">
                  <p className="text-[10px] font-mono opacity-90">Total Gain</p>
                  <p className="font-display text-2xl font-bold tabular-nums leading-none mt-0.5">
                    {formatDelta(totalDelta)}
                  </p>
                </div>
              </div>

              {/* Sparkline */}
              <div
                className={`mt-4 p-2.5 rounded-xl ${
                  isDarkPreview ? 'bg-zinc-900' : 'bg-white shadow-xs'
                }`}
              >
                <svg
                  viewBox="0 0 320 64"
                  className="w-full h-14"
                  aria-label="Strength total trend"
                >
                  {sparkPts.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="2.5"
                      points={sparkPts.map((p) => `${p.x},${p.y}`).join(' ')}
                    />
                  )}
                  {sparkPts.map((p, i) => (
                    <circle
                      key={i}
                      cx={p.x}
                      cy={p.y}
                      r="3.5"
                      fill={isDarkPreview ? '#FAFAFA' : '#09090B'}
                      stroke="#dc2626"
                      strokeWidth="1.5"
                    />
                  ))}
                </svg>
              </div>

              {/* Lift Breakdown Grid */}
              <div
                className={`grid gap-2 mt-4 ${
                  includeWeight ? 'grid-cols-4' : 'grid-cols-3'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl ${
                    isDarkPreview ? 'bg-zinc-900' : 'bg-white shadow-xs'
                  }`}
                >
                  <p
                    className={`text-[10px] font-mono ${
                      isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Squat
                  </p>
                  <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                    {latest.squatKg} kg
                  </p>
                  <p className="text-[10px] font-mono text-red-500 font-semibold tabular-nums">
                    {formatDelta(squatDelta)}
                  </p>
                </div>

                <div
                  className={`p-2.5 rounded-xl ${
                    isDarkPreview ? 'bg-zinc-900' : 'bg-white shadow-xs'
                  }`}
                >
                  <p
                    className={`text-[10px] font-mono ${
                      isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Bench
                  </p>
                  <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                    {latest.benchKg} kg
                  </p>
                  <p className="text-[10px] font-mono text-red-500 font-semibold tabular-nums">
                    {formatDelta(benchDelta)}
                  </p>
                </div>

                <div
                  className={`p-2.5 rounded-xl ${
                    isDarkPreview ? 'bg-zinc-900' : 'bg-white shadow-xs'
                  }`}
                >
                  <p
                    className={`text-[10px] font-mono ${
                      isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Deadlift
                  </p>
                  <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                    {latest.deadliftKg} kg
                  </p>
                  <p className="text-[10px] font-mono text-red-500 font-semibold tabular-nums">
                    {formatDelta(deadliftDelta)}
                  </p>
                </div>

                {includeWeight && (
                  <div
                    className={`p-2.5 rounded-xl ${
                      isDarkPreview ? 'bg-zinc-900' : 'bg-white shadow-xs'
                    }`}
                  >
                    <p
                      className={`text-[10px] font-mono ${
                        isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      Weight
                    </p>
                    <p className="font-display text-xl font-bold tabular-nums mt-0.5">
                      {latest.weightKg.toFixed(1)}
                    </p>
                    <p className="text-[10px] font-mono text-red-500 font-semibold tabular-nums">
                      {formatDelta(weightDelta)}
                    </p>
                  </div>
                )}
              </div>

              <div
                className={`mt-4 pt-2 flex items-center justify-between text-[10px] font-mono ${
                  isDarkPreview ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                <span>Floor 7 · Currency Tower, Raipur</span>
                <span className="tabular-nums">
                  {sortedLogs.length} checkpoints
                </span>
              </div>
            </div>
          </div>

          {/* Customization & Platform Sharing Controls */}
          <div className="lg:col-span-5 p-6 space-y-5 bg-white border-t lg:border-t-0 lg:border-l border-zinc-200">
              <div>
                <label
                  htmlFor="share-athlete-name"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  Your Name or Social Handle (Optional)
                </label>
                <input
                  id="share-athlete-name"
                  type="text"
                  value={athleteName}
                  onChange={(e) => setAthleteName(e.target.value)}
                  placeholder="e.g. Aarav Verma or @aarav_lifts"
                  className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-700 mb-1.5">
                    Card Finish
                  </p>
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100">
                    <button
                      type="button"
                      onClick={() => setTheme('light')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        theme === 'light'
                          ? 'bg-zinc-900 text-white shadow-xs'
                          : 'text-zinc-700 hover:bg-white'
                      }`}
                    >
                      Paper Light
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        theme === 'dark'
                          ? 'bg-zinc-900 text-white shadow-xs'
                          : 'text-zinc-700 hover:bg-white'
                      }`}
                    >
                      Pitch Ink
                    </button>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-zinc-700 cursor-pointer pt-5">
                  <input
                    type="checkbox"
                    checked={includeWeight}
                    onChange={(e) => setIncludeWeight(e.target.checked)}
                    className="accent-red-600 w-4 h-4 cursor-pointer"
                  />
                  <span>Show body weight</span>
                </label>
              </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download 1080×1080 PNG Card</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleNativeShare()}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyCaption()}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-900 hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  {copiedCaption ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-red-600" />
                      <span>Copied Caption</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Caption</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {shareFeedback && (
              <p
                className="text-xs font-mono text-zinc-900 bg-zinc-100 border border-zinc-200 rounded-lg px-3 py-2"
                role="status"
              >
                {shareFeedback}
              </p>
            )}

            <div className="pt-2">
              <p className="text-xs font-mono text-zinc-500 mb-2.5">
                Post Directly to Social Platforms
              </p>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-900 hover:bg-red-600 hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-900 hover:bg-red-600 hover:text-white transition-colors"
                >
                  X / Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-100 text-zinc-900 hover:bg-red-600 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

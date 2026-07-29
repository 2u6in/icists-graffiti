import { SCALE_META, SESSIONS } from './data';

// Chart geometry, matching the 246x104 viewBox used by the trend card.
const X_START = 34;
const X_END = 230;
const Y_TOP = 22;
const Y_BOTTOM = 72;

/**
 * One scale's scores across every round, oldest first, projected onto the
 * trend chart. The Y scale spans the scores plus the peer average, so the
 * average line always sits inside the plot.
 */
export function computeTrend(metricIndex, selIndex) {
  const meta = SCALE_META[metricIndex];
  const rounds = [...SESSIONS].reverse(); // SESSIONS is newest-first
  const series = rounds.map((s) => s.scores[metricIndex]);

  const pool = [...series, meta.avg];
  const lo = Math.min(...pool);
  const hi = Math.max(...pool);
  const span = hi - lo || 1;
  const y = (v) => +(Y_BOTTOM - ((v - lo) / span) * (Y_BOTTOM - Y_TOP)).toFixed(1);

  const n = series.length;
  const xs = series.map((_, i) => (n > 1 ? X_START + (i * (X_END - X_START)) / (n - 1) : (X_START + X_END) / 2));

  // selIndex counts from the newest round; the chart counts from the oldest.
  const selX = n - 1 - selIndex;
  const isFirst = selX === 0;
  const prev = isFirst ? null : series[selX - 1];
  const diff = isFirst ? 0 : series[selX] - prev;
  const pctChange = prev ? Math.round((Math.abs(diff) / prev) * 100) : 0;

  const deltaText = isFirst
    ? '첫 검사 · 비교 기준'
    : diff === 0
      ? '직전 회차와 동일'
      : diff < 0
        ? `직전 대비 ${pctChange}% 감소 · 개선`
        : `직전 대비 ${pctChange}% 증가`;

  return {
    meta,
    labels: rounds.map((s) => s.round),
    series,
    xs,
    ys: series.map(y),
    avgY: y(meta.avg),
    selX,
    isFirst,
    diff,
    deltaText,
  };
}

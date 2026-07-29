import Pressable from './Pressable';
import { C, CARD_SHADOW, EASE, STATUS_COLOR, fadeUp } from '../tokens';
import { SCALE_META } from '../data';
import { computeTrend } from '../trend';

export default function TrendChart({ metric, sel, status, onPickMetric }) {
  const t = computeTrend(metric, sel);
  const color = STATUS_COLOR[status];
  const deltaColor = t.isFirst ? C.faint : t.diff <= 0 ? C.greenBright : C.amberText;

  return (
    <section style={{ background: C.surface, borderRadius: 20, padding: '16px 18px 14px', marginTop: 12, boxShadow: CARD_SHADOW, ...fadeUp(160) }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ font: "700 13.5px 'Pretendard'", color: C.ink }}>{t.meta.name} 변화율</span>
        <span style={{ font: "700 12.5px 'Pretendard'", color: deltaColor }}>{t.deltaText}</span>
      </div>

      <svg width="100%" height="104" viewBox="0 0 246 104" style={{ marginTop: 10 }}>
        <line x1="30" y1={t.avgY} x2="240" y2={t.avgY} stroke="rgba(20,16,10,.18)" strokeWidth="1" strokeDasharray="3 4" />
        <text x="0" y={t.avgY + 4} fontFamily="Pretendard" fontSize="10" fontWeight="600" fill={C.faintest}>평균</text>
        <polyline
          points={t.xs.map((x, i) => `${x},${t.ys[i]}`).join(' ')}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {t.series.map((v, i) => (
          <g key={t.labels[i]}>
            {/* The selected round reads larger than the rest. */}
            <circle cx={t.xs[i]} cy={t.ys[i]} r={t.selX === i ? 5.5 : 3.5} fill={color} stroke="#fff" strokeWidth="2" />
            <text x={t.xs[i]} y={t.ys[i] - 11} textAnchor="middle" fontFamily="Pretendard" fontSize="10.5" fontWeight="700" fill={C.ink}>
              {v}
            </text>
            <text x={t.xs[i]} y="100" textAnchor="middle" fontFamily="Pretendard" fontSize="9.5" fontWeight="600" fill={C.faint}>
              {t.labels[i]}
            </text>
          </g>
        ))}
      </svg>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 12 }}>
        {SCALE_META.map((m, i) => (
          <Pressable
            key={m.key}
            as="button"
            type="button"
            aria-pressed={metric === i}
            onClick={() => onPickMetric(i)}
            style={{
              textAlign: 'center',
              padding: '9px 4px',
              borderRadius: 10,
              cursor: 'pointer',
              font: "700 11px 'Pretendard'",
              whiteSpace: 'nowrap',
              background: metric === i ? C.green : C.chipIdle,
              color: metric === i ? '#fff' : C.mutedLight,
              transition: `transform 160ms ${EASE},background 150ms ease`,
              border: 'none',
            }}
            activeStyle={{ transform: 'scale(.94)' }}
          >
            {m.name}
          </Pressable>
        ))}
      </div>
    </section>
  );
}

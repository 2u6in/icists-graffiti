import { C, CARD_SHADOW, fadeUp } from '../tokens';
import { SCALE_META, radarPoints } from '../data';

// Axis label anchors, positioned outside the outer ring in viewBox units.
const LABEL_POS = [
  { x: 100, y: 13 },
  { x: 190, y: 74 },
  { x: 156, y: 182 },
  { x: 44, y: 182 },
  { x: 16, y: 74 },
];

export default function RadarChart({ scores }) {
  const mine = radarPoints(SCALE_META.map((m, i) => scores[i] / m.max));
  const peer = radarPoints(SCALE_META.map((m) => m.avg / m.max));

  return (
    <section style={{ background: C.surface, borderRadius: 22, padding: '14px 12px 10px', marginTop: 11, boxShadow: CARD_SHADOW, ...fadeUp(40) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center', font: "600 11px 'Pretendard'", color: C.inkSoft }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: C.green }} />나
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: C.peer }} />또래 평균
        </span>
      </div>

      <svg width="100%" height="212" viewBox="0 0 200 200" role="img" aria-label="5개 척도 레이더 차트">
        <polygon points="100,20 176,75 147,165 53,165 24,75" fill="none" stroke="rgba(20,16,10,.1)" strokeWidth="1" />
        <polygon points="100,60 138,88 124,133 76,133 62,88" fill="none" stroke="rgba(20,16,10,.08)" strokeWidth="1" />
        <polygon points={peer} fill="rgba(207,199,186,.5)" stroke={C.peerStroke} strokeWidth="1.5" />
        <polygon points={mine} fill="rgba(18,63,48,.16)" stroke={C.green} strokeWidth="2" />
        {SCALE_META.map((m, i) => (
          <text
            key={m.key}
            x={LABEL_POS[i].x}
            y={LABEL_POS[i].y}
            textAnchor="middle"
            fontFamily="Pretendard"
            fontSize="10"
            fontWeight="700"
            fill={C.ink}
          >
            {m.name}
          </text>
        ))}
      </svg>

      <div style={{ textAlign: 'center', font: "600 11.5px 'Pretendard'", color: C.mutedLight, marginTop: -4 }}>
        안쪽일수록 양호
      </div>
    </section>
  );
}

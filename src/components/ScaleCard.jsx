import { C, DIVIDER_TOP, STATUS_COLOR, STATUS_RING } from '../tokens';
import { STATUS_LINE, scoreLabel } from '../data';

/** One of the five scales: score, position against the peer average, meaning. */
export default function ScaleCard({ meta, score, status, pct }) {
  return (
    <article style={{ background: C.surface, borderRadius: 16, padding: '14px 16px', boxShadow: STATUS_RING[status] }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ font: "700 13px 'Pretendard'", color: C.ink }}>
          {meta.name} <span style={{ fontWeight: 500, color: C.faint, fontSize: 11 }}>{meta.code}</span>
        </span>
        <span style={{ font: "700 13px 'Pretendard'", color: STATUS_COLOR[status] }}>
          {scoreLabel(meta.key, score)} · {status}
        </span>
      </div>

      {/* 양호 / 주의 / 경고 bands, with my score and the peer average marked on it. */}
      <div
        style={{
          position: 'relative',
          height: 8,
          borderRadius: 4,
          background: 'linear-gradient(90deg,#1E9D68 0 33%,#DDA53A 33% 66%,#DE6A4A 66% 100%)',
          margin: '14px 0 4px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -4,
            left: `${((score / meta.max) * 100).toFixed(1)}%`,
            width: 5,
            height: 16,
            borderRadius: 3,
            background: C.ink,
            transform: 'translateX(-2px)',
            boxShadow: '0 0 0 2px #fff',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -2,
            left: `${((meta.avg / meta.max) * 100).toFixed(1)}%`,
            width: 2,
            height: 12,
            background: 'rgba(20,16,10,.4)',
          }}
        />
      </div>

      <div style={{ font: "600 10px 'Pretendard'", color: C.faint }}>
        또래 평균 {meta.avg} · {pct}
      </div>

      <p
        style={{
          font: "500 11.5px/1.65 'Pretendard'",
          color: C.muted,
          margin: '9px 0 0',
          paddingTop: 9,
          boxShadow: DIVIDER_TOP,
          textWrap: 'pretty',
        }}
      >
        {meta.base} {STATUS_LINE[status]}
      </p>
    </article>
  );
}

import Pressable from '../components/Pressable';
import RadarChart from '../components/RadarChart';
import TrendChart from '../components/TrendChart';
import ScaleCard from '../components/ScaleCard';
import { C, CARD_SHADOW, DIVIDER_TOP, EASE, fadeUp } from '../tokens';
import { SCALE_META, SESSIONS } from '../data';

/**
 * Report for one round, read top to bottom: radar → five scales → overall
 * status → trend → findings → recommended activities → current state.
 */
export default function ResultsTab({ sel, metric, showNew, onPickSession, onPickMetric }) {
  const session = SESSIONS[sel];

  return (
    <div>
      <header style={fadeUp(0)}>
        <h1 style={{ font: "700 22px 'Pretendard'", color: C.ink, margin: 0 }}>결과 리포트</h1>
        <div style={{ display: 'flex', gap: 7, margin: '12px 0 4px' }}>
          {SESSIONS.map((s, i) => {
            const on = sel === i;
            return (
              <Pressable
                key={s.round}
                as="button"
                type="button"
                aria-pressed={on}
                onClick={() => onPickSession(i)}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  padding: '9px 4px',
                  borderRadius: 12,
                  cursor: 'pointer',
                  background: on ? C.green : C.surface,
                  color: on ? '#fff' : C.muted,
                  transition: `transform 160ms ${EASE},background 150ms ease`,
                  boxShadow: on ? '0 6px 16px -8px rgba(18,63,48,.7)' : CARD_SHADOW,
                  border: 'none',
                }}
                activeStyle={{ transform: 'scale(.96)' }}
              >
                <div style={{ font: "700 12px 'Pretendard'" }}>{s.round}</div>
                <div style={{ font: "500 10px 'Pretendard'", opacity: 0.75, marginTop: 1 }}>{s.date}</div>
              </Pressable>
            );
          })}
        </div>
      </header>

      {showNew && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, background: C.greenTint, borderRadius: 14, padding: '11px 14px', marginTop: 11 }}>
          <span style={{ background: C.green, color: '#fff', borderRadius: 6, padding: '3px 7px', font: "700 10px 'Pretendard'" }}>NEW</span>
          <span style={{ font: "600 12px 'Pretendard'", color: C.greenInk }}>새 검사 결과가 도착했습니다</span>
        </div>
      )}

      <RadarChart scores={session.scores} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 12, ...fadeUp(80) }}>
        {SCALE_META.map((m, i) => (
          <ScaleCard key={m.key} meta={m} score={session.scores[i]} status={session.status[i]} pct={session.pct[i]} />
        ))}
      </div>

      <section style={{ background: C.night, borderRadius: 20, padding: '18px 20px', marginTop: 12, ...fadeUp(120) }}>
        <div style={{ font: "600 11.5px 'Pretendard'", color: '#8FB8A6' }}>종합 상태</div>
        <div style={{ font: "700 16px 'Pretendard'", color: '#fff', marginTop: 5 }}>{session.head}</div>
        <p style={{ font: "500 12px/1.7 'Pretendard'", color: 'rgba(255,255,255,.72)', margin: '8px 0 0', textWrap: 'pretty' }}>
          {session.body}
        </p>
      </section>

      <TrendChart metric={metric} sel={sel} status={session.status[metric]} onPickMetric={onPickMetric} />

      <ReportCard dot={C.red} title="참고할 질환 소견" delay={200}>
        <p style={{ font: "500 12.5px/1.75 'Pretendard'", color: C.inkSoft, margin: '9px 0 0', textWrap: 'pretty' }}>{session.risk}</p>
        <div style={{ font: "500 10.5px 'Pretendard'", color: C.faintest, marginTop: 10, paddingTop: 9, boxShadow: DIVIDER_TOP }}>
          의학적 진단이 아니며, 선별검사 결과에 근거한 참고 정보입니다.
        </div>
      </ReportCard>

      <ReportCard dot={C.greenBright} title="권장 활동" delay={200}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {session.activities.map((text, i) => (
            <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: '50%',
                  background: C.greenTint,
                  color: C.greenDeep,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  font: "700 9.5px 'Pretendard'",
                  flex: 'none',
                  marginTop: 1,
                }}
              >
                {i + 1}
              </span>
              <span style={{ font: "500 12.5px/1.6 'Pretendard'", color: C.inkSoft, textWrap: 'pretty' }}>{text}</span>
            </div>
          ))}
        </div>
      </ReportCard>

      <ReportCard dot={C.green} title="현재 정신 상태" delay={200} style={{ marginBottom: 6 }}>
        <p style={{ font: "500 12.5px/1.8 'Pretendard'", color: C.inkSoft, margin: '9px 0 0', textWrap: 'pretty' }}>{session.mind}</p>
      </ReportCard>
    </div>
  );
}

function ReportCard({ dot, title, delay, style, children }) {
  return (
    <section style={{ background: C.surface, borderRadius: 20, padding: '17px 19px', marginTop: 12, boxShadow: CARD_SHADOW, ...fadeUp(delay), ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: dot }} />
        <span style={{ font: "700 13.5px 'Pretendard'", color: C.ink }}>{title}</span>
      </div>
      {children}
    </section>
  );
}

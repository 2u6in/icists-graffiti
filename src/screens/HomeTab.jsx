import Pressable from '../components/Pressable';
import { C, CARD_SHADOW, DIVIDER, EASE, fadeUp } from '../tokens';
import { SCALE_META, SESSIONS, scoreLabel } from '../data';

const latest = SESSIONS[0];

export default function HomeTab({ onOpenSession }) {
  const warnings = latest.status
    .map((s, i) => (s === '양호' ? null : SCALE_META[i].name))
    .filter(Boolean);

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, ...fadeUp(0) }}>
        <div style={{ font: "700 20px 'Pretendard'", color: C.ink }}>안녕하세요, 지호님</div>
        <div style={avatar(38, 14)}>지</div>
      </header>

      {/* Latest-result summary */}
      <section style={{ background: C.surface, borderRadius: 24, padding: '20px 22px 18px', boxShadow: CARD_SHADOW, ...fadeUp(40) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'nowrap' }}>
          <span style={{ font: "800 30px/1 'Pretendard'", color: C.ink, letterSpacing: '-.01em' }}>
            {warnings.length ? '주의' : '양호'}
          </span>
          <span style={{ font: "800 20px/1 'Pretendard'", color: C.amberText, fontVariantNumeric: 'tabular-nums' }}>
            {warnings.length || 5}
          </span>
          <span style={{ font: "600 12.5px 'Pretendard'", color: C.faint }}>항목</span>
          {warnings.length > 0 && (
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                background: C.amberTint,
                color: C.amberDeep,
                padding: '5px 10px',
                borderRadius: 16,
                font: "700 10.5px 'Pretendard'",
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.amber }} />
              {warnings.join('·')}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 6, marginTop: 16, boxShadow: 'inset 0 1px 0 rgba(20,16,10,.07)' }}>
          {SCALE_META.map((m, i) => {
            const warn = latest.status[i] !== '양호';
            return (
              <div key={m.key} style={{ flex: 1, textAlign: 'center', paddingTop: 15 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: warn ? C.amber : C.greenBright, margin: '0 auto 6px' }} />
                <div style={{ font: "700 14px 'Pretendard'", color: warn ? C.amberText : C.ink, fontVariantNumeric: 'tabular-nums' }}>
                  {/* Burnout reads as a band; the rest show the bare score. */}
                  {m.key === 'burnout' ? scoreLabel(m.key, latest.scores[i]) : latest.scores[i]}
                </div>
                <div style={{ font: "500 10px 'Pretendard'", color: warn ? C.amberText : C.faint, marginTop: 1 }}>{m.name}</div>
              </div>
            );
          })}
        </div>
      </section>

      <StressTrendCard />

      <div style={{ display: 'flex', gap: 11, marginTop: 11, ...fadeUp(120) }}>
        <div style={statCard}>
          <div style={{ font: "400 11px 'Pretendard'", color: C.mutedLight }}>다음 검사까지</div>
          <div style={{ font: "700 21px 'Pretendard'", color: C.ink, marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>D-52</div>
        </div>
        <div style={statCard}>
          <div style={{ font: "400 11px 'Pretendard'", color: C.mutedLight }}>구독</div>
          <div style={{ font: "700 21px 'Pretendard'", color: C.ink, marginTop: 3 }}>분기 플랜</div>
          <div style={{ font: "600 10.5px 'Pretendard'", color: C.greenBright, marginTop: 1 }}>이용 중</div>
        </div>
      </div>

      <h2 style={{ font: "700 14px 'Pretendard'", color: C.ink, margin: '18px 4px 9px', ...fadeUp(160) }}>지난 검사</h2>
      <div style={{ background: C.surface, borderRadius: 18, overflow: 'hidden', boxShadow: CARD_SHADOW, ...fadeUp(160) }}>
        {SESSIONS.map((s, i) => {
          const warnCount = s.status.filter((x) => x !== '양호').length;
          return (
            <Pressable
              key={s.round}
              onClick={() => onOpenSession(i)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '13px 16px',
                boxShadow: DIVIDER,
                cursor: 'pointer',
                transition: `background 150ms ease,transform 160ms ${EASE}`,
              }}
              hoverStyle={{ background: C.surfaceHover }}
              activeStyle={{ transform: 'scale(.985)' }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: warnCount ? C.amberTint : C.greenTint,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  font: "700 15px 'Pretendard'",
                  color: warnCount ? C.amberDeep : C.green,
                }}
              >
                풀
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ font: "700 13.5px 'Pretendard'", color: C.ink }}>{s.round} 검사</div>
                <div style={{ font: "500 11px 'Pretendard'", color: C.faint }}>
                  {warnCount ? `주의 항목 ${warnCount}` : '전 항목 양호'}
                </div>
              </div>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: warnCount ? C.amber : C.greenBright }} />
              <span style={{ font: "400 16px 'Pretendard'", color: C.chevron }}>›</span>
            </Pressable>
          );
        })}
      </div>
    </div>
  );
}

/* Four-point sparkline; the fourth point is the projected next round. */
function StressTrendCard() {
  return (
    <section style={{ background: C.surface, borderRadius: 20, padding: '15px 18px', marginTop: 11, boxShadow: CARD_SHADOW, ...fadeUp(80) }}>
      <div style={{ font: "700 13px 'Pretendard'", color: C.ink }}>스트레스(PSS) 추이</div>
      <svg width="100%" height="80" viewBox="0 0 246 80" preserveAspectRatio="none" style={{ marginTop: 8 }}>
        <line x1="34" y1="46" x2="246" y2="46" stroke="rgba(20,16,10,.16)" strokeWidth="1" strokeDasharray="3 4" />
        <text x="0" y="50" fontFamily="Pretendard" fontSize="10" fontWeight="600" fill={C.faintest}>평균</text>
        <polygon points="10,56 88,52 164,40 236,26 236,80 10,80" fill="rgba(221,165,58,.12)" />
        <polyline points="10,56 88,52 164,40 236,26" fill="none" stroke={C.amber} strokeWidth="2.5" />
        <circle cx="10" cy="56" r="3.5" fill={C.amber} />
        <circle cx="88" cy="52" r="3.5" fill={C.amber} />
        <circle cx="164" cy="40" r="3.5" fill={C.amber} />
        <circle cx="236" cy="26" r="4.5" fill={C.amber} stroke="#fff" strokeWidth="2" />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', font: "600 10px 'Pretendard'", color: C.faint, marginTop: 2 }}>
        <span>1회차</span><span>2회차</span><span>3회차</span><span>4회차</span>
      </div>
    </section>
  );
}

const statCard = {
  flex: 1,
  background: C.surface,
  borderRadius: 18,
  padding: 14,
  boxShadow: CARD_SHADOW,
};

const avatar = (size, fontSize) => ({
  width: size,
  height: size,
  borderRadius: '50%',
  background: C.greenTint,
  color: C.green,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  font: `700 ${fontSize}px 'Pretendard'`,
});

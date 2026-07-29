import Pressable from '../components/Pressable';
import StatusBar from '../components/StatusBar';
import { C, CARD_SHADOW, DIVIDER, EASE } from '../tokens';

const STEPS = [
  { label: '키트 접수 완료', state: 'done', note: '방금' },
  { label: '샘플 분석 중', state: 'active', note: '진행 중' },
  { label: '결과지 생성', state: 'todo', note: '대기' },
];

export default function AnalyzingFlow({ onBackground }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        background: C.bg,
        animation: `sheetIn 260ms ${EASE} both`,
      }}
    >
      <StatusBar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 26px' }}>
        <div style={{ width: 76, height: 76, animation: 'spin 900ms linear infinite' }}>
          <svg width="76" height="76" viewBox="0 0 76 76">
            <circle cx="38" cy="38" r="30" fill="none" stroke="rgba(20,16,10,.1)" strokeWidth="7" />
            <circle
              cx="38"
              cy="38"
              r="30"
              fill="none"
              stroke={C.green}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="52 137"
              transform="rotate(-90 38 38)"
            />
          </svg>
        </div>

        <div style={{ font: "800 24px 'Pretendard'", color: C.ink, marginTop: 26 }}>검사 중입니다</div>
        <div style={{ font: "500 13px/1.6 'Pretendard'", color: C.muted, textAlign: 'center', marginTop: 8, textWrap: 'pretty' }}>
          혈액 샘플 분석이 진행되고 있습니다.
          <br />
          결과가 준비되면 알림을 보내드립니다.
        </div>

        <div style={{ width: '100%', background: C.surface, borderRadius: 18, padding: '6px 4px', marginTop: 26, boxShadow: CARD_SHADOW }}>
          {STEPS.map((step, i) => (
            <div
              key={step.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                padding: '11px 16px',
                boxShadow: i < STEPS.length - 1 ? DIVIDER : 'none',
              }}
            >
              <StepDot state={step.state} />
              <span
                style={{
                  flex: 1,
                  font: `${step.state === 'active' ? 700 : 600} 12.5px 'Pretendard'`,
                  color: step.state === 'todo' ? C.disabled : C.ink,
                }}
              >
                {step.label}
              </span>
              <span
                style={{
                  font: `${step.state === 'active' ? 600 : 500} 11px 'Pretendard'`,
                  color: step.state === 'active' ? C.green : step.state === 'todo' ? C.disabled : C.faint,
                }}
              >
                {step.note}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 'none', padding: '0 22px 30px' }}>
        <Pressable
          as="button"
          type="button"
          onClick={onBackground}
          style={{
            borderRadius: 16,
            padding: 15,
            textAlign: 'center',
            font: "700 14px 'Pretendard'",
            color: C.inkSoft,
            cursor: 'pointer',
            boxShadow: '0 0 0 1px rgba(20,16,10,.13)',
            transition: `transform 160ms ${EASE},background 150ms ease`,
            background: 'transparent',
            border: 'none',
            width: '100%',
          }}
          hoverStyle={{ background: C.surface }}
          activeStyle={{ transform: 'scale(.97)' }}
        >
          백그라운드로 돌리기
        </Pressable>
      </div>
    </div>
  );
}

function StepDot({ state }) {
  if (state === 'done') {
    return (
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: '50%',
          background: C.greenBright,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          font: "700 10px 'Pretendard'",
        }}
      >
        ✓
      </span>
    );
  }
  return (
    <span
      style={{
        width: 18,
        height: 18,
        borderRadius: '50%',
        boxShadow: `inset 0 0 0 2.5px ${state === 'active' ? C.green : C.hairline}`,
        ...(state === 'active' ? { animation: 'breathe 1.6s ease-in-out infinite' } : null),
      }}
    />
  );
}

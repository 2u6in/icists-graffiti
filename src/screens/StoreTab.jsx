import Pressable from '../components/Pressable';
import { C, CARD_SHADOW, EASE, RADIO_OFF, RADIO_ON, SELECTED_SHADOW, fadeUp } from '../tokens';
import { PLANS } from '../data';

const PLAN_ROWS = [
  { key: 'single', title: '1회 검사', note: '단건 구매 · 배송 포함', price: '89,000원' },
  { key: 'quarter', title: '분기 구독', note: '3개월마다 자동 배송 · 추이 비교', price: '69,000원', unit: '회당', badge: '추천' },
  { key: 'half', title: '반기 구독', note: '6개월마다 자동 배송', price: '79,000원', unit: '회당' },
];

const INCLUDED = [
  '자가 채혈 키트 · 회송 봉투',
  '앱 QR 등록 · 진행 상태 알림',
  '5개 척도 결과지 · 또래 평균 비교',
  '회차별 추이 그래프',
];

export default function StoreTab({ plan, onPickPlan }) {
  return (
    <div>
      <header style={{ marginBottom: 14, ...fadeUp(0) }}>
        <h1 style={{ font: "700 22px 'Pretendard'", color: C.ink, margin: 0 }}>키트 구매</h1>
        <div style={{ font: "500 12.5px 'Pretendard'", color: C.mutedLight, marginTop: 3 }}>
          집에서 채혈하고 보내면 끝나는 풀배터리 검사
        </div>
      </header>

      <section style={{ background: C.surface, borderRadius: 24, overflow: 'hidden', boxShadow: CARD_SHADOW, ...fadeUp(40) }}>
        <div
          style={{
            height: 150,
            background: C.placeholder,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 7,
          }}
        >
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(20,16,10,.09)' }} />
          <div style={{ font: "600 11px 'Pretendard'", color: '#8A8276' }}>키트 제품 이미지</div>
        </div>
        <div style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ font: "700 16px 'Pretendard'", color: C.ink }}>풀배터리 검사 키트</div>
            <div style={{ font: "600 11px 'Pretendard'", color: C.greenBright }}>재고 있음</div>
          </div>
          <p style={{ font: "500 12px/1.6 'Pretendard'", color: C.muted, margin: '6px 0 0', textWrap: 'pretty' }}>
            우울·불안·스트레스·수면·번아웃 5개 척도를 한 번에 측정하는 자가 채혈 키트
          </p>
        </div>
      </section>

      <h2 style={{ font: "700 13.5px 'Pretendard'", color: C.ink, margin: '20px 4px 9px', ...fadeUp(80) }}>플랜 선택</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, ...fadeUp(80) }}>
        {PLAN_ROWS.map((p) => {
          const selected = plan === p.key;
          return (
            <Pressable
              key={p.key}
              as="button"
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPickPlan(p.key)}
              style={{
                background: C.surface,
                borderRadius: 18,
                padding: '15px 17px',
                display: 'flex',
                alignItems: 'center',
                gap: 13,
                cursor: 'pointer',
                transition: `transform 160ms ${EASE},box-shadow 150ms ease`,
                boxShadow: selected ? SELECTED_SHADOW : CARD_SHADOW,
                border: 'none',
                font: 'inherit',
                textAlign: 'left',
                width: '100%',
              }}
              activeStyle={{ transform: 'scale(.985)' }}
            >
              <span style={{ width: 19, height: 19, borderRadius: '50%', flex: 'none', boxShadow: selected ? RADIO_ON : RADIO_OFF }} />
              <span style={{ flex: 1 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ font: "700 13.5px 'Pretendard'", color: C.ink }}>{p.title}</span>
                  {p.badge && (
                    <span style={{ background: C.greenTint, color: C.greenDeep, borderRadius: 5, padding: '2px 6px', font: "700 9.5px 'Pretendard'" }}>
                      {p.badge}
                    </span>
                  )}
                </span>
                <span style={{ display: 'block', font: "500 11px 'Pretendard'", color: C.faint, marginTop: 1 }}>{p.note}</span>
              </span>
              <span style={{ textAlign: 'right' }}>
                <span style={{ display: 'block', font: "800 15px 'Pretendard'", color: C.ink, fontVariantNumeric: 'tabular-nums' }}>{p.price}</span>
                {p.unit && <span style={{ display: 'block', font: "500 10px 'Pretendard'", color: C.faint }}>{p.unit}</span>}
              </span>
            </Pressable>
          );
        })}
      </div>

      <section style={{ background: C.surface, borderRadius: 18, padding: '16px 18px', marginTop: 11, boxShadow: CARD_SHADOW, ...fadeUp(120) }}>
        <h3 style={{ font: "700 13px 'Pretendard'", color: C.ink, margin: '0 0 11px' }}>구성품</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {INCLUDED.map((text) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: C.greenTint,
                  color: C.greenDeep,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  font: "700 9px 'Pretendard'",
                }}
              >
                ✓
              </span>
              <span style={{ font: "500 12.5px 'Pretendard'", color: C.inkSoft }}>{text}</span>
            </div>
          ))}
        </div>
      </section>

      <Pressable
        as="button"
        type="button"
        style={{
          background: C.green,
          borderRadius: 18,
          padding: 17,
          textAlign: 'center',
          marginTop: 14,
          cursor: 'pointer',
          color: '#fff',
          font: "700 14.5px 'Pretendard'",
          transition: `transform 160ms ${EASE},background 150ms ease`,
          boxShadow: '0 8px 20px -10px rgba(18,63,48,.6)',
          border: 'none',
          width: '100%',
          ...fadeUp(160),
        }}
        hoverStyle={{ background: C.greenHover }}
        activeStyle={{ transform: 'scale(.97)' }}
      >
        {PLANS[plan].cta}
      </Pressable>
    </div>
  );
}

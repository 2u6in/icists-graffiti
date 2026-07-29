import Pressable from '../components/Pressable';
import { C, CARD_SHADOW, DIVIDER, fadeUp } from '../tokens';

const MENU = [
  { label: '구독 관리' },
  { label: '배송지 관리' },
  { label: '결과 알림 설정', value: '켜짐' },
  { label: '검사 이력 내보내기' },
];

export default function MeTab() {
  return (
    <div>
      <header style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '4px 0 18px', ...fadeUp(0) }}>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: '50%',
            background: C.greenTint,
            color: C.green,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            font: "700 20px 'Pretendard'",
          }}
        >
          지
        </div>
        <div>
          <div style={{ font: "700 18px 'Pretendard'", color: C.ink }}>김지호</div>
          <div style={{ font: "500 12px 'Pretendard'", color: C.mutedLight, marginTop: 2 }}>34세 · 분기 플랜 이용 중</div>
        </div>
      </header>

      <section style={{ background: C.surface, borderRadius: 20, padding: '17px 19px', boxShadow: CARD_SHADOW, ...fadeUp(40) }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ font: "700 13.5px 'Pretendard'", color: C.ink }}>분기 구독</span>
          <span style={{ font: "700 11.5px 'Pretendard'", color: C.greenBright }}>이용 중</span>
        </div>
        <div style={{ display: 'flex', gap: 22, marginTop: 14 }}>
          <div>
            <div style={{ font: "400 11px 'Pretendard'", color: C.faint }}>다음 검사</div>
            <div style={{ font: "700 14px 'Pretendard'", color: C.ink, marginTop: 2 }}>D-52</div>
          </div>
          <div>
            <div style={{ font: "400 11px 'Pretendard'", color: C.faint }}>회당 금액</div>
            <div style={{ font: "700 14px 'Pretendard'", color: C.ink, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>69,000원</div>
          </div>
        </div>
      </section>

      <nav style={{ background: C.surface, borderRadius: 20, overflow: 'hidden', marginTop: 11, boxShadow: CARD_SHADOW, ...fadeUp(80) }}>
        {MENU.map((item, i) => (
          <Pressable
            key={item.label}
            as="button"
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              padding: '14px 18px',
              boxShadow: i < MENU.length - 1 ? DIVIDER : 'none',
              cursor: 'pointer',
              transition: 'background 150ms ease',
              background: C.surface,
              border: 'none',
              font: 'inherit',
            }}
            hoverStyle={{ background: C.surfaceHover }}
          >
            <span style={{ flex: 1, font: "600 13px 'Pretendard'", color: C.ink, textAlign: 'left' }}>{item.label}</span>
            {item.value && <span style={{ font: "600 12px 'Pretendard'", color: C.greenBright, marginRight: 8 }}>{item.value}</span>}
            <span style={{ font: "400 16px 'Pretendard'", color: C.chevron }}>›</span>
          </Pressable>
        ))}
      </nav>

      <Pressable
        as="button"
        type="button"
        style={{
          font: "600 12px 'Pretendard'",
          color: C.faintest,
          textAlign: 'center',
          margin: '22px auto 0',
          display: 'block',
          cursor: 'pointer',
          background: 'none',
          border: 'none',
        }}
      >
        로그아웃
      </Pressable>
    </div>
  );
}

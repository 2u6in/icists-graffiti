import Pressable from '../components/Pressable';
import StatusBar from '../components/StatusBar';
import { C, EASE } from '../tokens';

const CORNER = 44;
const corner = (v, h) => ({
  position: 'absolute',
  [v]: 0,
  [h]: 0,
  width: CORNER,
  height: CORNER,
  [`border${v === 'top' ? 'Top' : 'Bottom'}`]: `3px solid ${C.mint}`,
  [`border${h === 'left' ? 'Left' : 'Right'}`]: `3px solid ${C.mint}`,
  borderRadius:
    v === 'top'
      ? h === 'left' ? '26px 0 0 0' : '0 26px 0 0'
      : h === 'left' ? '0 0 0 26px' : '0 0 26px 0',
});

export default function ScanFlow({ onClose, onRecognized }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        background: C.scanBg,
        animation: `sheetIn 260ms ${EASE} both`,
      }}
    >
      <StatusBar dark />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 20px 0', flex: 'none' }}>
        <Pressable
          as="button"
          type="button"
          onClick={onClose}
          aria-label="닫기"
          style={{
            font: "400 22px 'Pretendard'",
            color: '#fff',
            cursor: 'pointer',
            lineHeight: 1,
            transition: `transform 160ms ${EASE}`,
            background: 'none',
            border: 'none',
            padding: 0,
          }}
          activeStyle={{ transform: 'scale(.9)' }}
        >
          ✕
        </Pressable>
        <span style={{ font: "700 15px 'Pretendard'", color: '#fff' }}>키트 QR 등록</span>
        <span style={{ font: "600 12px 'Pretendard'", color: 'rgba(255,255,255,.5)' }}>도움말</span>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 30px' }}>
        <div style={{ position: 'relative', width: 224, height: 224, borderRadius: 26, background: 'rgba(255,255,255,.05)', overflow: 'hidden' }}>
          <div style={corner('top', 'left')} />
          <div style={corner('top', 'right')} />
          <div style={corner('bottom', 'left')} />
          <div style={corner('bottom', 'right')} />
          <div
            style={{
              position: 'absolute',
              left: '8%',
              right: '8%',
              top: 0,
              height: 2,
              background: `linear-gradient(90deg,transparent,${C.mint},transparent)`,
              animation: 'scanline 2.6s cubic-bezier(.77,0,.175,1) infinite',
            }}
          />
        </div>

        <div style={{ font: "600 13.5px/1.6 'Pretendard'", color: 'rgba(255,255,255,.72)', textAlign: 'center', marginTop: 26, textWrap: 'pretty' }}>
          키트에 동봉된 QR 코드를
          <br />
          사각형 안에 맞춰주세요
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 14, font: "600 11.5px 'Pretendard'", color: C.mint }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.mint, animation: 'breathe 1.6s ease-in-out infinite' }} />
          코드 인식 대기 중
        </div>
      </div>

      <div style={{ flex: 'none', padding: '0 22px 30px' }}>
        <Pressable
          as="button"
          type="button"
          onClick={onRecognized}
          style={{
            background: C.mint,
            color: C.mintInk,
            borderRadius: 16,
            padding: 16,
            textAlign: 'center',
            font: "700 14.5px 'Pretendard'",
            cursor: 'pointer',
            transition: `transform 160ms ${EASE},background 150ms ease`,
            boxShadow: '0 10px 24px -12px rgba(56,192,141,.8)',
            border: 'none',
            width: '100%',
          }}
          hoverStyle={{ background: C.mintHover }}
          activeStyle={{ transform: 'scale(.97)' }}
        >
          QR 코드 인식됨 · 검사 접수
        </Pressable>
        <div style={{ font: "500 11px 'Pretendard'", color: 'rgba(255,255,255,.4)', textAlign: 'center', marginTop: 12 }}>
          MVP 데모 — 버튼으로 인식 성공을 시뮬레이션합니다
        </div>
      </div>
    </div>
  );
}

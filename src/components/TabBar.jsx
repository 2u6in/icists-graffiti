import Pressable from './Pressable';
import { C, EASE } from '../tokens';

const ACTIVE = C.green;
const IDLE = C.disabled;

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <path d="M3.5 10.5 12 3.5l8.5 7" />
    <path d="M5.8 9.6V20h12.4V9.6" />
  </svg>
);

const StoreIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <path d="M5.2 8h13.6l-1.1 12H6.3L5.2 8Z" />
    <path d="M9.2 8V6.4a2.8 2.8 0 0 1 5.6 0V8" />
  </svg>
);

const ResultsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <path d="M4.5 19.5h15" />
    <path d="M7.5 19.5v-7" />
    <path d="M12 19.5V5" />
    <path d="M16.5 19.5v-4.5" />
  </svg>
);

const MeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <circle cx="12" cy="8.4" r="3.6" />
    <path d="M5.4 20c0-3.5 3-5.4 6.6-5.4S18.6 16.5 18.6 20" />
  </svg>
);

const ScanIcon = () => (
  <svg width="27" height="27" viewBox="0 0 24 24" {...stroke} stroke="#fff">
    <path d="M3.5 8.5V4.5a1 1 0 0 1 1-1h4" />
    <path d="M20.5 8.5V4.5a1 1 0 0 0-1-1h-4" />
    <path d="M3.5 15.5v4a1 1 0 0 0 1 1h4" />
    <path d="M20.5 15.5v4a1 1 0 0 1-1 1h-4" />
    <path d="M3.5 12h17" />
  </svg>
);

const TABS = [
  { key: 'home', label: '홈', Icon: HomeIcon },
  { key: 'store', label: '구매', Icon: StoreIcon },
  { key: 'results', label: '결과', Icon: ResultsIcon },
  { key: 'me', label: '내정보', Icon: MeIcon },
];

function TabItem({ tab, current, onSelect }) {
  const { key, label, Icon } = tab;
  return (
    <Pressable
      as="button"
      type="button"
      aria-current={current === key ? 'page' : undefined}
      onClick={() => onSelect(key)}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
        color: current === key ? ACTIVE : IDLE,
        transition: `color 150ms ease,transform 160ms ${EASE}`,
        background: 'none',
        border: 'none',
        padding: 0,
        font: 'inherit',
      }}
      activeStyle={{ transform: 'scale(.94)' }}
    >
      <Icon />
      <span style={{ font: "700 9.5px 'Pretendard'" }}>{label}</span>
    </Pressable>
  );
}

export default function TabBar({ tab, onSelect, onScan }) {
  return (
    <nav
      style={{
        position: 'relative',
        flex: 'none',
        background: C.surface,
        padding: '10px 4px 22px',
        display: 'flex',
        alignItems: 'flex-start',
        boxShadow: '0 -1px 0 rgba(20,16,10,.06),0 -10px 26px -14px rgba(20,16,10,.16)',
      }}
    >
      <TabItem tab={TABS[0]} current={tab} onSelect={onSelect} />
      <TabItem tab={TABS[1]} current={tab} onSelect={onSelect} />
      {/* Reserved slot for the raised register button. */}
      <div style={{ flex: 1 }} />
      <TabItem tab={TABS[2]} current={tab} onSelect={onSelect} />
      <TabItem tab={TABS[3]} current={tab} onSelect={onSelect} />

      <Pressable
        as="button"
        type="button"
        onClick={onScan}
        aria-label="키트 QR 등록"
        style={{
          position: 'absolute',
          left: '50%',
          top: -25,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          cursor: 'pointer',
          background: 'none',
          border: 'none',
          padding: 0,
          font: 'inherit',
        }}
      >
        <ScanDisc />
        <span style={{ font: "700 9.5px 'Pretendard'", color: C.green }}>등록</span>
      </Pressable>
    </nav>
  );
}

/* Split out so the press scale applies to the disc, not the label. */
function ScanDisc() {
  return (
    <Pressable
      style={{
        width: 58,
        height: 58,
        borderRadius: '50%',
        background: C.green,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 0 5px #fff,0 10px 22px -8px rgba(18,63,48,.65)',
        transition: `transform 160ms ${EASE},background 150ms ease`,
      }}
      hoverStyle={{ background: C.greenHover }}
      activeStyle={{ transform: 'scale(.94)' }}
    >
      <ScanIcon />
    </Pressable>
  );
}

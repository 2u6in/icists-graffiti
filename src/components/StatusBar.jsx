export default function StatusBar({ dark = false }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 24px 4px',
        fontSize: 13,
        fontWeight: 700,
        flex: 'none',
        color: dark ? '#fff' : '#16130F',
      }}
    >
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 10.5, fontWeight: 600 }}>
        <span>5G</span>
        <span>100%</span>
      </span>
    </div>
  );
}

// Design tokens lifted from the "혈액검사앱 v2" design doc.

export const EASE = 'cubic-bezier(.23,1,.32,1)';

export const C = {
  ink: '#16130F',
  inkSoft: '#4A443B',
  muted: '#6E675C',
  mutedLight: '#7A7266',
  faint: '#9A9186',
  faintest: '#A79E90',
  disabled: '#B3AA9D',
  chevron: '#C4BCAF',
  hairline: '#DDD7CB',

  canvas: '#E9E5DC',
  bg: '#F3F0E9',
  surface: '#fff',
  surfaceHover: '#FAF8F3',
  placeholder: '#EAE5DA',
  chipIdle: '#F1EDE5',

  green: '#123F30',
  greenHover: '#0E3325',
  greenBright: '#1E9D68',
  greenDeep: '#1E7A52',
  greenTint: '#EAF4EF',
  greenInk: '#1E5E45',
  mint: '#38C08D',
  mintHover: '#2FAE7E',
  mintInk: '#06231A',
  night: '#13231C',
  scanBg: '#0C1512',

  amber: '#DDA53A',
  amberText: '#C7901F',
  amberDeep: '#B5822A',
  amberTint: '#FBF0DD',

  red: '#DE6A4A',
  redDeep: '#C4482B',

  peer: '#CFC7BA',
  peerStroke: '#B9B0A2',
};

// Card boundaries are layered translucent shadows, never 1px solid borders.
export const CARD_SHADOW = '0 1px 2px rgba(20,16,10,.05),0 0 0 1px rgba(20,16,10,.045)';
export const DIVIDER = 'inset 0 -1px 0 rgba(20,16,10,.06)';
export const DIVIDER_TOP = 'inset 0 1px 0 rgba(20,16,10,.06)';

export const SELECTED_SHADOW = 'inset 0 0 0 1.5px rgba(18,63,48,.85),0 1px 2px rgba(20,16,10,.05)';
export const RADIO_ON = 'inset 0 0 0 5.5px #123F30,inset 0 0 0 9.5px #fff,inset 0 0 0 11px rgba(18,63,48,.85)';
export const RADIO_OFF = 'inset 0 0 0 1.6px rgba(20,16,10,.18)';

export const STATUS_COLOR = { 양호: C.greenBright, 주의: C.amberText, 경고: C.redDeep };

export const STATUS_RING = {
  양호: CARD_SHADOW,
  주의: '0 1px 2px rgba(20,16,10,.05),0 0 0 1.5px rgba(221,165,58,.5)',
  경고: '0 1px 2px rgba(20,16,10,.05),0 0 0 1.5px rgba(196,72,43,.45)',
};

/** Card entrance: 320ms ease-out, staggered 40ms per card on tab change. */
export const fadeUp = (delayMs = 0) => ({
  animation: `fadeUp 320ms ${EASE} both`,
  animationDelay: `${delayMs}ms`,
});

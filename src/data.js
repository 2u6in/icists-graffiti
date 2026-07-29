// Radar axis angles, clockwise from top: 우울 · 불안 · 스트레스 · 수면 · 번아웃.
export const AXES = [-90, -18, 54, 126, 198];

export const SCALE_META = [
  { key: 'depression', name: '우울', code: 'PHQ-9', max: 27, avg: 6.5,
    base: '지난 2주간의 기분 저하와 흥미 감소 정도를 봅니다.' },
  { key: 'anxiety', name: '불안', code: 'GAD-7', max: 21, avg: 6.2,
    base: '걱정을 멈추기 어렵거나 긴장이 지속되는 정도를 봅니다.' },
  { key: 'stress', name: '스트레스', code: 'PSS', max: 40, avg: 18.5,
    base: '최근 한 달간 상황을 통제하기 어렵다고 느낀 정도를 봅니다.' },
  { key: 'sleep', name: '수면', code: 'ISI', max: 28, avg: 8.1,
    base: '잠들기·수면 유지·기상 만족도를 합친 불면 지수입니다.' },
  { key: 'burnout', name: '번아웃', code: 'MBI', max: 60, avg: 33,
    base: '정서적 소진과 성취감 저하 수준을 봅니다.' },
];

export const STATUS_LINE = {
  양호: '또래 평균보다 낮아 일상에 지장을 주지 않는 범위입니다.',
  주의: '또래 평균을 웃돌아 당분간 관찰이 필요한 범위입니다.',
  경고: '기준을 크게 넘어섰습니다. 전문가 상담을 권합니다.',
};

// Newest session first — index 0 is what the results tab opens on.
export const SESSIONS = [
  {
    round: '3회차', date: '07.03',
    scores: [4, 5, 21, 7, 28],
    status: ['양호', '양호', '주의', '양호', '양호'],
    pct: ['상위 22%', '상위 34%', '하위 38%', '상위 41%', '상위 28%'],
    head: '5개 중 4개 항목 양호',
    body: '스트레스만 또래 평균을 웃돌고, 직전 회차보다 4점 올랐습니다. 우울·불안·수면·번아웃은 모두 안정 범위를 유지했습니다.',
    risk: '스트레스 관련 적응 반응이 참고 대상입니다. 우울·불안 지표는 선별 기준에 해당하지 않으며, 번아웃 신호도 뚜렷하지 않습니다.',
    activities: [
      '주 3회 30분 이상 유산소 운동으로 각성 수준을 낮추세요.',
      '취침 1시간 전 화면 사용을 줄이고 기상 시간을 고정하세요.',
      '주 1회는 업무와 완전히 분리된 활동 시간을 확보하세요.',
    ],
    mind: '전반적으로 안정적이지만 상황에 대한 통제감이 낮아진 상태입니다. 수면과 정서 지표가 유지되고 있어 회복 여력은 충분하며, 스트레스 요인만 관리하면 다음 회차에서 개선될 가능성이 높습니다.',
  },
  {
    round: '2회차', date: '04.02',
    scores: [6, 5, 17, 8, 30],
    status: ['양호', '양호', '양호', '양호', '양호'],
    pct: ['상위 38%', '상위 34%', '상위 55%', '상위 48%', '상위 45%'],
    head: '5개 항목 모두 양호',
    body: '직전 회차 대비 우울과 불안이 함께 내려갔고, 스트레스도 또래 평균 아래로 들어왔습니다.',
    risk: '현재 참고할 질환 소견은 없습니다. 모든 척도가 선별 기준 이하입니다.',
    activities: [
      '현재의 수면·활동 패턴을 그대로 유지하세요.',
      '주 2회 이상 신체 활동을 이어가세요.',
      '분기 검사 주기를 유지해 변화를 추적하세요.',
    ],
    mind: '정서와 수면이 모두 안정 구간에 있습니다. 스트레스 체감도 또래 평균 이하로 여유가 있는 상태이며, 지금 패턴을 유지하는 것이 가장 좋은 선택입니다.',
  },
  {
    round: '1회차', date: '01.08',
    scores: [7, 8, 15, 10, 36],
    status: ['양호', '주의', '양호', '주의', '주의'],
    pct: ['상위 45%', '하위 42%', '상위 66%', '하위 44%', '하위 38%'],
    head: '불안·수면·번아웃 주의',
    body: '첫 검사로 이후 회차의 비교 기준이 되는 회차입니다. 불안·수면·번아웃 세 항목이 또래 평균을 넘었습니다.',
    risk: '범불안 성향과 직무 소진, 불면 경향이 참고 대상입니다. 우울 지표는 선별 기준 이하입니다.',
    activities: [
      '호흡·이완 훈련을 하루 10분 실시하세요.',
      '업무 종료 시간을 정해 경계를 만드세요.',
      '취침·기상 시간을 2주간 고정해보세요.',
    ],
    mind: '긴장이 높고 회복 시간이 부족한 상태입니다. 수면 효율도 낮아 소진이 누적될 수 있으므로, 휴식 구조를 먼저 만드는 것이 우선입니다.',
  },
];

export const PLANS = {
  single: { cta: '89,000원 · 1회 검사 결제' },
  quarter: { cta: '분기 구독 시작 · 회당 69,000원' },
  half: { cta: '반기 구독 시작 · 회당 79,000원' },
};

/** Burnout reads as a band rather than a raw score. */
export function scoreLabel(scaleKey, score) {
  if (scaleKey !== 'burnout') return `${score}점`;
  return score < 30 ? '낮음' : score < 45 ? '보통' : '높음';
}

/** Radar polygon points for 5 fractions of max, drawn in a 200x200 viewBox. */
export function radarPoints(fractions) {
  return fractions
    .map((f, i) => {
      const a = (AXES[i] * Math.PI) / 180;
      const r = 80 * Math.max(0.08, Math.min(1, f));
      return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(' ');
}

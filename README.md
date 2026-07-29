# methylog — 풀배터리 검사 구독 앱

Claude Design 프로젝트 `혈액 검사 앱 UI 디자인`의 `혈액검사앱 v2.dc.html`을 React + Vite로 구현한 프로토타입입니다.

## 실행

```bash
npm install
npm run dev
```

데스크톱에서는 322px 폰 목업 안에, 420px 이하 화면에서는 뷰포트 전체에 렌더링됩니다.

## 화면

바텀바 5칸: 홈 · 구매 · (중앙 QR 등록) · 결과 · 내정보.

| 화면 | 파일 | 내용 |
| --- | --- | --- |
| 홈 | `src/screens/HomeTab.jsx` | 최신 회차 요약, 스트레스(PSS) 추이, 다음 검사 D-day, 지난 검사 목록 |
| 구매 | `src/screens/StoreTab.jsx` | 키트 소개, 1회 / 분기 / 반기 플랜 선택, 구성품 |
| 결과 | `src/screens/ResultsTab.jsx` | 회차 선택형 리포트 |
| 내정보 | `src/screens/MeTab.jsx` | 구독 상태, 설정 메뉴 |
| QR 등록 | `src/screens/ScanFlow.jsx` | 중앙 버튼으로 진입하는 스캐너 (데모 버튼으로 인식 시뮬레이션) |
| 검사 중 | `src/screens/AnalyzingFlow.jsx` | 분석 진행 단계. 10초 후 자동으로 결과 탭 + NEW 배지 |

결과 리포트는 위에서 아래로 레이더 차트 → 5개 척도 → 종합 상태 → 변화율 그래프 → 참고할 질환 소견 → 권장 활동 → 현재 정신 상태 순으로 읽힙니다.

## 데이터

`src/data.js`에 목업 데이터가 모여 있습니다.

- `SCALE_META` — 우울(PHQ-9) · 불안(GAD-7) · 스트레스(PSS) · 수면(ISI) · 번아웃(MBI). 각 척도의 만점과 또래 평균.
- `SESSIONS` — 최신 회차가 index 0. 점수 / 상태 / 백분위 / 소견 텍스트.

차트 계산은 두 곳에 있습니다.

- `radarPoints()` (`src/data.js`) — 5축 레이더 폴리곤. 반지름은 만점 대비 비율의 8%~100%로 클램프.
- `computeTrend()` (`src/trend.js`) — 회차별 추이. Y축 범위에 또래 평균을 포함시켜 평균선이 항상 플롯 안에 들어옵니다.

## 모션 규칙

디자인 문서의 규칙을 그대로 따릅니다.

- 카드 경계는 1px 실선 대신 반투명 레이어드 섀도 (`CARD_SHADOW`).
- 진입 이징은 `cubic-bezier(.23,1,.32,1)` 고정. ease-in은 쓰지 않습니다.
- 누를 수 있는 요소는 전부 `scale(.97)` 전후의 프레스 피드백 (160ms). `src/components/Pressable.jsx`가 이 로직을 전담합니다.
- 탭 전환 시 카드가 40ms 간격으로 스태거 진입 (`fadeUp()`). 애니메이트하는 속성은 transform과 opacity뿐입니다.
- `prefers-reduced-motion`을 존중합니다.

## 참고

검사 결과 문구는 UI 프로토타입용 목업이며 의학적 진단이 아닙니다.

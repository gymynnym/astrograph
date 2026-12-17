# 획득 경로 그래프

[🇺🇸 English](graph.md) / [🇰🇷 한국어](graph.ko-KR.md)

그래프는 목표 아이템을 얻기까지의 재료, 설비, 결과물을 순서대로 연결해 시각화한다.

## 배치와 조작

`buildPlan`(`src/features/astroneer/plan.ts`)이 목표 아이템과 선택한 획득 방법에 따른 의존 트리를 계산하고, `buildGraph`(`src/features/astroneer/plan-graph.ts`)가 이를 React Flow 노드와 연결선으로 변환한다. `useResourceLayout`이 ELK(`src/lib/graph-layout.ts`)로 노드를 자동 배치하고 화면 크기에 맞춰 그래프를 정렬한다.

- **배치 방향**: 가로 화면에서는 가로(`RIGHT`), 세로 화면에서는 세로(`DOWN`) 배치를 기본으로 적용한다. 상단 전환 버튼으로 방향을 수동 전환할 수 있다.
- **탐색**: 포인터 조작이나 확대/축소/전체 보기 버튼(`src/features/astroneer/graph-controls.tsx`)으로 화면을 이동한다. 노드를 클릭하거나 탭하면 해당 항목을 선택하고 직전 재료를 강조하며, 노드를 더블 클릭하면 해당 아이템을 새 목표 항목으로 전환한다.

## 획득 정보와 경로 전환

하단 패널(`src/features/astroneer/acquisition-details.tsx`)은 선택한 아이템의 획득 방법, 회당 투입 재료 수량, 생산량(2개 이상일 때), 이벤트/임무 참고 사항을 표시한다. 대체 레시피나 획득 방법이 여러 개면 선택 메뉴에서 방식을 전환해 상위 그래프를 즉시 다시 계산한다.

자원 노드를 선택하면 팝오버(`src/features/astroneer/resource-card.tsx`)가 열리며 채집 가능한 행성, 지형 설명, 대기 자원의 PPU 농도를 표시한다.

## 자원 외형 미리보기

일치하는 자산이 번들에 포함되어 있으면 자원 팝오버에 외형 미리보기를 표시한다(`src/features/astroneer/resource-models.ts`).

- **3D STL 모델**: `src/features/astroneer/data/models/<item-id>.stl`에 저장한다(정지 대체 이미지는 같은 경로의 `<item-id>.webp`). Three.js가 WebGL2로 상호작용 모델을 렌더링하며 드래그 회전, 스크롤/핀치 확대 축소, 터치용 회전 및 시점 초기화 버튼을 지원한다. WebGL2를 사용할 수 없거나 컨텍스트가 유실되면 2D 캔버스 소프트웨어 렌더러(`src/features/astroneer/resource-model-software.ts`) 또는 정지 이미지로 전환한다.
- **게임 내 이미지**: `src/features/astroneer/data/resource-appearances/<item-id>.webp`에 저장한다.

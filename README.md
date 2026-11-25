# Astrograph

Vite, React, TypeScript 기반의 워크플로 편집기 스타터입니다. TanStack Router의 파일 기반 라우팅과 TanStack Form, Tailwind CSS 4 기반 shadcn/ui, React Flow, ELK, Oxlint, Oxfmt를 사용합니다.

## 실행

Node.js 22.12 이상이 필요합니다.

```sh
npm ci
npm run dev
```

`/`에서 기존 단계에 연결할 새 단계를 추가할 수 있습니다. 추가할 때와 **자동 정렬**을 누를 때 ELK가 웹 워커에서 노드를 배치합니다. 캔버스에서 노드를 드래그하거나 확대·축소할 수 있습니다. 예제 데이터는 새로고침하면 초기화됩니다.

## 개발

| 명령              | 동작                                  |
| ----------------- | ------------------------------------- |
| `npm run check`   | Oxlint 린트 및 Oxfmt 포맷 검사        |
| `npm run lint`    | Oxlint 린트                           |
| `npm run format`  | Oxfmt 포맷 적용 및 import 정렬        |
| `npm run build`   | 프로덕션 번들 생성 및 TypeScript 검사 |
| `npm run preview` | 빌드 결과 로컬 미리보기               |

라우트는 `src/routes/`에 추가합니다. `src/routeTree.gen.ts`는 Vite 플러그인이 자동으로 생성합니다. shadcn/ui 컴포넌트는 `npx shadcn@latest add <component>`로 추가합니다.

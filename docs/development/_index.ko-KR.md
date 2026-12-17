# 개발

[🇺🇸 English](_index.md) / [🇰🇷 한국어](_index.ko-KR.md)

기능 동작은 [기능 문서](../ARCHITECTURE.ko-KR.md#기능)에서 설명하고, 이 디렉터리에서는 로컬 환경 준비, 검사 명령, 저장소 자동화를 설명한다. 명령은 별도 안내가 없으면 저장소 루트에서 실행한다.

- [Steam 업데이트 모니터링](steam-updates.ko-KR.md)

## 환경 준비

Node.js와 pnpm 버전은 [mise.toml](../../mise.toml)에, Steam 업데이트 스크립트용 Go와 GitHub CLI 도구는 [mise.development.toml](../../mise.development.toml)에 고정한다.

```sh
mise install
pnpm install --frozen-lockfile
```

Steam 업데이트 스크립트 작업용 도구까지 로컬에 설치하려면 다음 명령을 실행한다.

```sh
mise -E development install
```

## 명령

프로젝트 스크립트는 [package.json](../../package.json)에서 관리한다. 린트와 포맷은 Oxlint([.oxlintrc.json](../../.oxlintrc.json))와 Oxfmt([.oxfmtrc.json](../../.oxfmtrc.json))를 사용한다.

| 명령           | 동작                                   |
| -------------- | -------------------------------------- |
| `pnpm dev`     | Vite 개발 서버 실행                    |
| `pnpm check`   | 린트 및 포맷 검사                      |
| `pnpm lint`    | Oxlint 검사                            |
| `pnpm format`  | Oxfmt 포맷 적용 및 import 정렬         |
| `pnpm build`   | 정적 출력 빌드 및 TypeScript 타입 검사 |
| `pnpm preview` | Wrangler로 `dist/client` 로컬 미리보기 |

## 주요 작업

- **라우트 추가**: `src/routes/` 아래에 파일 기반 라우트를 추가한다. TanStack Router가 `src/routeTree.gen.ts`를 자동 생성한다.
- **UI 컴포넌트 추가**: 공용 shadcn/ui 컴포넌트는 `pnpm dlx shadcn@latest add <component>`로 추가한다.
- **자원 외형 추가**: STL 모델은 `src/features/astroneer/data/models/<item-id>.stl`(선택적 정지 이미지는 `<item-id>.webp`), 게임 내 자원 이미지는 `src/features/astroneer/data/resource-appearances/<item-id>.webp`에 저장한다.

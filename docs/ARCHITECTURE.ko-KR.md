# Astrograph 아키텍처

[🇺🇸 English](ARCHITECTURE.md) / [🇰🇷 한국어](ARCHITECTURE.ko-KR.md)

Astrograph는 React, TypeScript, TanStack Start, React Flow, ELK, Tailwind CSS, Three.js로 구현한 Astroneer 아이템 획득 경로 탐색 웹 앱이다.

## 폴더 구조

- `src/`: 애플리케이션 소스 코드
  - `routes/`: TanStack Router 파일 기반 라우트(`/`와 `/$locale/items/$itemId`)
  - `features/astroneer/`: 카탈로그 조회, 획득 계획 계산, React Flow 그래프, 3D/이미지 미리보기, 현지화
  - `components/ui/`: 공용 shadcn/ui 컴포넌트
  - `lib/`: 공용 ELK 그래프 배치와 브라우저 환경설정 유틸리티
  - `assets/brand/`: Apple Icon Composer 원본 번들(`astrograph.icon`)
  - `assets/fonts/`: 번들에 포함한 Sarasa UI 글꼴 서브셋
- `public/`: 정적 자산, 파비콘, `404.html`, `robots.txt`, 글꼴 라이선스
- `.github/`: 주기적 Steam 업데이트 확인 워크플로와 Go 스크립트
- `docs/`: 프로젝트 문서
  - `deploy/`: Cloudflare 배포 안내
  - `features/`: 기능별 문서
  - `development/`: 개발 환경, 검사, 자동화 문서

## 기능

| 한글 기능명   | 영문 기능명                                                | 설명                                                                                               |
| ------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 그래프        | [Graph](features/graph.ko-KR.md)                           | React Flow와 ELK로 재료, 설비, 결과물을 배치하고 획득 경로 전환과 자원 미리보기를 제공한다.        |
| 검색과 라우팅 | [Search and Routing](features/search-and-routing.ko-KR.md) | 다국어 아이템 검색, 언어별 사전 렌더링 주소, 사이트맵 생성을 담당한다.                             |
| 카탈로그      | [Catalog](features/catalog.ko-KR.md)                       | CraftGenie API에서 실시간 카탈로그를 조회하고 내장 스냅샷과 Astroneer Wiki 보강 데이터를 결합한다. |
| 디자인        | [Design](features/design.ko-KR.md)                         | Tailwind CSS 테마, 언어 감지, 지역별 Sarasa UI 한자 글꼴 구성을 정의한다.                          |

## 개발

환경 준비, 검사 명령, 자동화 흐름은 [개발 문서](development/_index.ko-KR.md)에서 설명하고, 정적 호스팅 절차는 [Cloudflare 배포 안내](deploy/cloudflare.ko-KR.md)에서 설명한다. 도구와 의존성 버전은 [mise.toml](../mise.toml), [mise.development.toml](../mise.development.toml), [package.json](../package.json)에서 관리한다.

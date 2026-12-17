# 검색과 언어별 라우팅

[🇺🇸 English](search-and-routing.md) / [🇰🇷 한국어](search-and-routing.ko-KR.md)

Astrograph는 다국어 클라이언트 검색과 언어별 사전 렌더링 아이템 주소를 함께 제공한다.

## 다국어 검색

입력란이나 대화상자 바깥에서 `S` 키를 누르거나 상단 검색 버튼을 선택하면 검색 대화상자(`src/features/astroneer/item-search.tsx`)가 열린다.

- 영어 이름, `ja`/`ko`/`zh-CN` 현지화 이름, `src/features/astroneer/localization.ts`에 정의한 검색 별칭을 함께 대조한다.
- 현재 언어의 `Intl.Collator` 기준으로 목록을 정렬하며, 비영어 화면에서는 영어 원명을 보조 표기로 함께 표시한다.
- `↑`/`↓`, `Enter`, `Esc` 키로 결과를 탐색하고 선택한다.

## 언어별 아이템 페이지와 시작 경로

`vite.config.ts`는 번들 카탈로그의 모든 아이템에 대해 지원 언어별 정적 HTML(`/en/items/<item-id>`, `/ja/items/<item-id>`, `/ko/items/<item-id>`, `/zh-CN/items/<item-id>`)을 사전 렌더링하고 `/sitemap.xml`을 생성한다.

- **메타데이터**: `itemHead`(`src/features/astroneer/item-pages.ts`)가 언어별 제목, 획득 요약 설명, canonical 링크, `hreflang` 대체 링크를 생성한다.
- **별칭 ID**: `src/features/astroneer/catalog.ts`의 `itemAliases`에 등록한 별칭은 표준 아이템 ID로 정규화하며 `/sitemap.xml`에서는 제외한다.
- **시작 경로**: `/`와 `/?item=<item-id>`는 동일한 정적 시작 페이지(`src/routes/index.tsx`)를 응답한다. 수화 이후 브라우저가 저장되었거나 감지된 언어와 `item` 쿼리(기본값 `steel`)를 적용하며 요청 주소는 유지한다.
- **실시간 API 전용 아이템**: 번들에 없고 실시간 카탈로그에만 존재하는 아이템을 선택하면 사전 렌더링 경로 대신 `/?item=<item-id>`로 이동해 표시한다.

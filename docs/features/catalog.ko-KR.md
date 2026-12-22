# 카탈로그와 데이터 출처

[🇺🇸 English](catalog.md) / [🇰🇷 한국어](catalog.ko-KR.md)

Astrograph는 CraftGenie API의 실시간 카탈로그에 내장 스냅샷과 Astroneer Wiki 보강 데이터를 결합해 사용한다.

## 실시간 조회와 내장 대체 데이터

화면이 마운트되면 `Atlas`(`src/features/astroneer/atlas.tsx`)가 CraftGenie REST API(`src/features/astroneer/live-catalog.ts`)에서 아이템과 레시피 목록을 8초 제한 시간으로 조회하고 진행 중인 요청을 캐시한다.

- 실시간 응답이 도착하기 전이거나 API에 연결할 수 없거나 응답 형식이 유효하지 않으면 내장 스냅샷(`src/features/astroneer/data/catalog.json`)인 `bundledCatalog`로 화면을 구성한다.
- 실시간 조회에 실패하면 하단에 저장된 카탈로그를 사용 중임을 알리는 상태를 표시한다.

## 보강 데이터

`indexCatalog`(`src/features/astroneer/catalog.ts`)가 CraftGenie 데이터에 로컬 보강 파일을 병합한다.

- **위키 아이템, 레시피, 주석**(`src/features/astroneer/data/wiki-catalog.ts`): Astroneer Wiki 기준의 채집, 거래, 임무, 이벤트 레시피와 안내를 보강한다.
- **획득 위치와 직접 획득 방식**(`src/features/astroneer/acquisition.ts`): 행성, 지형, 대기 자원 PPU 농도와 비제작 획득 방식(채집, 발견, 거래, 임무 보상, 시작 장비, 잔해 파쇄, 기간 한정 이벤트, 앵커 전개)을 정의한다.
- **아이콘과 현지화 이름**(`src/features/astroneer/data/icons.json`, `src/features/astroneer/data/names.json`): 아이템 ID별 Astroneer Wiki 아이콘 URL과 `ko`/`ja`/`zh-CN` 이름을 매핑한다.

우측 하단 출처 메뉴(`src/features/astroneer/sources-menu.tsx`)에서는 CraftGenie 출처 표기, Astroneer Wiki(해당 항목이 있으면 개별 위키 문서 포함), React Flow, GitHub 링크를 제공한다.

## 현지화 이름 출처

아이템과 행성의 현지화 이름은 다음 자료를 대조했다.

- **일본어**: [PLAYISM 패치 노트](https://playism.com/game/astroneer/), [일본어 위키 연구 카탈로그](https://wikiwiki.jp/astrneer2/%E7%A0%94%E7%A9%B6)
- **한국어**: [나무위키 자원 및 모듈 목록](https://namu.moe/w/ASTRONEER/%EC%A0%95%EB%B3%B4)
- **중국어 간체**: [Astroneer Wiki 게임 문자열](https://astroneer.wiki.gg/zh/wiki/Astroneer_Wiki:%E5%BE%85%E6%95%B4%E7%90%86%E7%BF%BB%E8%AF%91%E6%96%87%E6%9C%AC), [Astroneer Wiki 용어집](https://astroneer.fandom.com/zh/wiki/Astroneer_Wiki:%E6%A0%87%E5%87%86%E8%AF%91%E5%90%8D%E5%88%97%E8%A1%A8)

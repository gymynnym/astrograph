# Astrograph

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="preview-dark.png">
  <img src="preview-light.png" alt="데스크톱에서 가로로 펼친 강철 제작 경로와 모바일에서 세로로 펼친 알루미늄 제작 경로">
</picture>

Astroneer 아이템의 획득 경로를 그래프로 탐색하는 웹 앱입니다.

## 실행

mise를 사용한다면 먼저 `mise install`을 실행합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`S` 키 또는 검색 버튼으로 아이템을 찾습니다. 그래프는 재료, 설비, 결과물을 순서대로 연결합니다. 자원 노드를 클릭하거나 탭하면 획득 방법과 채집 가능한 행성, 지형, 대기 자원의 PPU를 볼 수 있습니다. 재료 수량과 획득 경로 전환은 하단에 표시됩니다. 검색은 영어, 일본어, 한국어, 중국어 간체 이름을 함께 찾습니다.

자원 노드를 클릭하면 획득 정보가 열립니다. 외형을 추가하려면 `src/features/astroneer/data/models/<item-id>.stl`에 STL을 넣거나 `src/features/astroneer/data/resource-appearances/<item-id>.webp`에 이미지를 넣으면 됩니다. 등록한 STL은 드래그로 회전할 수 있습니다.

아이템마다 언어별 고유 주소가 있습니다. 예를 들어 `/ko/items/steel`은 강철의 재료와 설비를 표시합니다.

## 배포

`pnpm build`는 번들 카탈로그를 사용해 언어별 아이템 HTML과 사이트맵을 `dist/client`에 생성합니다. Cloudflare Workers Static Assets에서는 `pnpm exec wrangler deploy --config wrangler.jsonc`로 배포합니다. Cloudflare Pages에서는 빌드 명령을 `pnpm build`, 출력 디렉터리를 `dist/client`로 설정합니다. 로컬 미리보기는 `pnpm preview`로 실행합니다.

`/`와 `/?item=steel`는 같은 정적 시작 페이지를 받습니다. 브라우저에서 언어와 쿼리를 적용하며 주소는 그대로 유지합니다. 카탈로그에 아이템을 추가하면 다음 빌드에서 언어별 HTML과 `/sitemap.xml`이 갱신됩니다.

## 데이터 출처

앱은 [CraftGenie REST API](https://craftgenie.io/developers)에서 Astroneer 카탈로그를 읽습니다. 연결할 수 없으면 번들에 포함한 카탈로그를 사용합니다. 일부 채집·교환 경로는 [Astroneer Wiki](https://astroneer.wiki.gg/wiki/Resources)를 참고했습니다.

아이템과 행성의 현지화 이름은 [PLAYISM 일본어 패치 노트](https://playism.com/game/astroneer/), [일본어 위키의 연구 카탈로그](https://wikiwiki.jp/astrneer2/%E7%A0%94%E7%A9%B6), [나무위키의 한국어 자원·모듈 목록](https://namu.moe/w/ASTRONEER/%EC%A0%95%EB%B3%B4), 중국어 Astroneer Wiki의 [게임 문자열](https://astroneer.wiki.gg/zh/wiki/Astroneer_Wiki:%E5%BE%85%E6%95%B4%E7%90%86%E7%BF%BB%E8%AF%91%E6%96%87%E6%9C%AC)과 [용어집](https://astroneer.fandom.com/zh/wiki/Astroneer_Wiki:%E6%A0%87%E5%87%86%E8%AF%91%E5%90%8D%E5%88%97%E8%A1%A8)을 대조했습니다.

Astroneer © System Era Softworks. 아이템·레시피 데이터는 Astroneer Wiki 기여자의 자료를 [CraftGenie](https://craftgenie.io/attributions#credits-astroneer)가 정리한 것입니다. 카탈로그를 그래프에 맞게 가공했습니다. 데이터는 [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)을 따릅니다. 게임 아이콘은 Astroneer Wiki의 이미지 URL을 참조합니다.

## 개발

기술 스택과 버전은 [ARCHITECTURE.md](ARCHITECTURE.md)에 정리했습니다. Steam 업데이트 스크립트를 로컬에서 다룰 때는 `mise -E development install`을 실행합니다.

| 명령           | 동작                       |
| -------------- | -------------------------- |
| `pnpm check`   | 린트 및 포맷 검사          |
| `pnpm lint`    | 린트 검사                  |
| `pnpm format`  | 포맷 적용 및 import 정렬   |
| `pnpm build`   | 프로덕션 빌드 및 타입 검사 |
| `pnpm preview` | 빌드 결과 로컬 미리보기    |

라우트는 `src/routes/`에 추가합니다. `src/routeTree.gen.ts`는 자동 생성됩니다. 공용 UI 컴포넌트는 `pnpm dlx shadcn@latest add <component>`로 추가합니다.

## 글꼴 라이선스

글꼴은 SIL Open Font License 1.1을 따릅니다. [라이선스 원문](public/licenses/sarasa-ui.txt)

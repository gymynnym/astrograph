# Cloudflare 배포

[🇺🇸 English](cloudflare.md) / [🇰🇷 한국어](cloudflare.ko-KR.md)

`pnpm build`는 언어별 아이템 HTML, `/sitemap.xml`, 정적 클라이언트 자산을 `dist/client`에 사전 렌더링([vite.config.ts](../../vite.config.ts) 기준)한 뒤 임시 서버 사전 렌더링 번들을 정리한다.

## 로컬 미리보기

프로덕션 번들을 빌드하고 Wrangler로 정적 출력물을 로컬에서 미리 확인한다.

```sh
pnpm build
pnpm preview
```

`pnpm preview`는 `wrangler dev --local --config wrangler.toml`로 `dist/client`를 서빙하며, 존재하지 않는 경로에는 `public/404.html`을 반환한다([wrangler.toml](../../wrangler.toml)의 `not_found_handling = "404-page"`).

## Cloudflare Workers Static Assets

Wrangler로 빌드된 정적 자산을 바로 배포한다.

```sh
pnpm build
pnpm exec wrangler deploy --config wrangler.toml
```

## Cloudflare Pages

프로젝트 빌드 설정을 다음과 같이 지정한다.

- **빌드 명령**: `pnpm build`
- **출력 디렉터리**: `dist/client`

## 라우팅과 카탈로그 갱신

`/`와 `/?item=steel`은 같은 정적 시작 페이지를 응답하며, 브라우저는 요청 주소를 유지한 채 언어 설정과 쿼리 매개변수를 적용한다. 번들 카탈로그에 아이템을 추가하거나 수정하면 다음 `pnpm build`에서 언어별 HTML과 `/sitemap.xml`이 함께 갱신된다.

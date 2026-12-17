# Cloudflare Deployment

[🇺🇸 English](cloudflare.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](cloudflare.ko-KR.md)

`pnpm build` prerenders localized item HTML pages, `/sitemap.xml`, and static client assets into `dist/client` (configured in [vite.config.ts](../../vite.config.ts)), then removes the temporary server prerender bundle.

## Local Preview

Build the production bundle and preview the static output with Wrangler:

```sh
pnpm build
pnpm preview
```

`pnpm preview` runs `wrangler dev --local --config wrangler.toml` against `dist/client`, using `public/404.html` for missing routes (`not_found_handling = "404-page"` in [wrangler.toml](../../wrangler.toml)).

## Cloudflare Workers Static Assets

Deploy the built static assets directly with Wrangler:

```sh
pnpm build
pnpm exec wrangler deploy --config wrangler.toml
```

## Cloudflare Pages

Configure the project with:

- **Build command**: `pnpm build`
- **Build output directory**: `dist/client`

## Routing and Catalog Updates

`/` and `/?item=steel` serve the same static entry page; the browser applies the language preference and query parameter while keeping the requested URL. When you add or update an item in the bundled catalog, the next `pnpm build` refreshes the prerendered localized HTML pages and `/sitemap.xml`.

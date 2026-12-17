# Search and Localized Routing

[🇺🇸 English](search-and-routing.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](search-and-routing.ko-KR.md)

Astrograph pairs multilingual client-side search with prerendered per-locale item URLs.

## Multilingual Search

Press `S` (when focus is not inside a text input or dialog) or select the header search button to open the search dialog (`src/features/astroneer/item-search.tsx`).

- Matches every item against its English name, localized names in `ja`, `ko`, and `zh-CN`, and additional search aliases defined in `src/features/astroneer/localization.ts`.
- Sorts items with `Intl.Collator` for the active locale and shows the English name as a secondary label when viewing a non-English locale.
- Supports keyboard navigation with `↑`/`↓`, `Enter`, and `Esc`.

## Localized Item Pages and Entry Route

`vite.config.ts` prerenders static HTML pages for every item in the bundled catalog across all supported locales (`/en/items/<item-id>`, `/ja/items/<item-id>`, `/ko/items/<item-id>`, `/zh-CN/items/<item-id>`) and generates `/sitemap.xml`.

- **Metadata**: `itemHead` (`src/features/astroneer/item-pages.ts`) generates localized titles, acquisition summary descriptions, canonical links, and `hreflang` alternates for each item page.
- **Aliases**: Alias IDs registered in `itemAliases` (`src/features/astroneer/catalog.ts`) normalize to their canonical item ID and are excluded from `/sitemap.xml`.
- **Entry route**: `/` and `/?item=<item-id>` serve the same static entry page (`src/routes/index.tsx`). After hydration, the browser applies the saved or detected language and `item` query parameter (defaulting to `steel`) while preserving the requested URL.
- **Unknown items from live API**: Selecting an item present only in the live catalog navigates to `/?item=<item-id>` so it renders without requiring a prerendered route.

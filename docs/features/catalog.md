# Catalog and Data Sources

[🇺🇸 English](catalog.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](catalog.ko-KR.md)

Astrograph combines live catalog data from the CraftGenie API with a bundled snapshot and Astroneer Wiki supplements.

## Live Fetch and Bundled Fallback

On mount, `Atlas` (`src/features/astroneer/atlas.tsx`) requests paginated item and recipe lists from the CraftGenie REST API (`src/features/astroneer/live-catalog.ts`) with an 8-second timeout and caches the in-flight promise.

- Before the live request finishes—or if the API is unreachable or returns an invalid payload—the app renders from `bundledCatalog` (`src/features/astroneer/data/catalog.json`).
- When the live request fails, the footer displays a saved-catalog status indicator.

## Supplementary Data

`indexCatalog` (`src/features/astroneer/catalog.ts`) merges the CraftGenie dataset with local supplementary files:

- **Wiki items, recipes, and notes** (`src/features/astroneer/data/wiki-catalog.ts`): Adds or annotates gathering, trade, mission, and event recipes from the Astroneer Wiki.
- **Locations and direct sources** (`src/features/astroneer/acquisition.ts`): Maps planets, terrain layers, atmospheric PPU values, and non-crafting acquisition methods (gather, find, trade, mission reward, starting equipment, shred debris, limited-time event, deploy anchor).
- **Icons and localized names** (`src/features/astroneer/data/icons.json`, `src/features/astroneer/data/names.json`): Maps item IDs to Astroneer Wiki icon URLs and `ko`/`ja`/`zh-CN` item names.

The bottom-right sources menu (`src/features/astroneer/sources-menu.tsx`) links to CraftGenie attributions, Astroneer Wiki (including the selected item's wiki page when applicable), React Flow, and GitHub.

## Localized Name References

Localized item and planet names were cross-checked against:

- **Japanese**: [PLAYISM patch notes](https://playism.com/game/astroneer/), [Japanese wiki research catalog](https://wikiwiki.jp/astrneer2/%E7%A0%94%E7%A9%B6)
- **Korean**: [NamuWiki resource and module lists](https://namu.moe/w/ASTRONEER/%EC%A0%95%EB%B3%B4)
- **Simplified Chinese**: [Astroneer Wiki game strings](https://astroneer.wiki.gg/zh/wiki/Astroneer_Wiki:%E5%BE%85%E6%95%B4%E7%90%86%E7%BF%BB%E8%AF%91%E6%96%87%E6%9C%AC), [Astroneer Wiki glossary](https://astroneer.fandom.com/zh/wiki/Astroneer_Wiki:%E6%A0%87%E5%87%86%E8%AF%91%E5%90%8D%E5%88%97%E8%A1%A8)

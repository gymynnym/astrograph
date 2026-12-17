# Astrograph Architecture

[🇺🇸 English](ARCHITECTURE.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](ARCHITECTURE.ko-KR.md)

Astrograph is a static-first web app for exploring Astroneer item acquisition graphs, built with React, TypeScript, TanStack Start, React Flow, ELK, Tailwind CSS, and Three.js.

## Directory Structure

- `src/`: Application source code
  - `routes/`: File-based TanStack Router routes (`/` and `/$locale/items/$itemId`)
  - `features/astroneer/`: Catalog loading, acquisition planning, React Flow graph, 3D/image previews, and localization
  - `components/ui/`: Shared shadcn/ui components
  - `lib/`: Shared ELK graph layout and browser preference helpers
  - `assets/brand/`: Apple Icon Composer source bundle (`astrograph.icon`)
  - `assets/fonts/`: Bundled Sarasa UI font subsets
- `public/`: Static assets, favicons, `404.html`, `robots.txt`, and the font license
- `.github/`: Scheduled Steam update workflow and Go checker script
- `docs/`: Project documentation
  - `deploy/`: Cloudflare deployment guide
  - `features/`: Feature documentation
  - `development/`: Development setup, checks, and automation documentation

## Features

| Feature                                              | Description                                                                                                                |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [Graph](features/graph.md)                           | Arranges ingredients, crafting stations, and outputs with React Flow and ELK, with method switching and resource previews. |
| [Search and Routing](features/search-and-routing.md) | Provides multilingual item search, prerendered per-locale URLs, and sitemap generation.                                    |
| [Catalog](features/catalog.md)                       | Loads live CraftGenie catalog data with a bundled snapshot fallback and Astroneer Wiki supplements.                        |
| [Design](features/design.md)                         | Defines Tailwind CSS theming, language detection, and regional Sarasa UI CJK typography.                                   |

## Development

See the [development documentation](development/_index.md) for environment setup, checks, and automation, and the [Cloudflare deployment guide](deploy/cloudflare.md) for static hosting. Tool and dependency versions are managed in [mise.toml](../mise.toml), [mise.development.toml](../mise.development.toml), and [package.json](../package.json).

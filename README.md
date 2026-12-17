# Astrograph

[🇺🇸 English](README.md) / [🇨🇳 &#x7B80;&#x4F53;&#x4E2D;&#x6587;](docs/README.zh-CN.md) / [🇯🇵 &#x65E5;&#x672C;&#x8A9E;](docs/README.ja-JP.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](docs/README.ko-KR.md)

## Contents

- [Overview](#overview)
- [Build and run](#build-and-run)
- [Data sources](#data-sources)
- [Contributing](#contributing)
- [License](#license)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="preview-dark.png">
  <img src="preview-light.png" alt="Steel crafting graph arranged horizontally on desktop and aluminum crafting graph arranged vertically on mobile">
</picture>

## Overview

Astrograph is a web app for exploring how to obtain items in Astroneer, built with **React, TanStack Start, React Flow, and ELK**.

## Build and run

If you use [mise](https://mise.jdx.dev/getting-started.html), install the configured Node.js and pnpm versions first:

```sh
mise install
```

Install dependencies and start the development server from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Data sources

- **Catalog**: [CraftGenie REST API](https://craftgenie.io/developers) (with bundled fallback)
- **Gathering, trade, and icons**: [Astroneer Wiki](https://astroneer.wiki.gg/wiki/Resources)

Localized name references are listed in the [catalog documentation](docs/features/catalog.md).

## Contributing

See the [contributing guide](CONTRIBUTING.md) and [architecture overview](docs/ARCHITECTURE.md) for development setup, checks, and pull requests.

## License

- **Game data**: [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) ([CraftGenie](https://craftgenie.io/attributions#credits-astroneer), Astroneer © System Era Softworks)
- **Fonts**: [SIL Open Font License 1.1](public/licenses/sarasa-ui.txt)

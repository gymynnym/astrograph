# Contributing

[🇺🇸 English](CONTRIBUTING.md) / [🇨🇳 &#x7B80;&#x4F53;&#x4E2D;&#x6587;](docs/CONTRIBUTING.zh-CN.md) / [🇯🇵 &#x65E5;&#x672C;&#x8A9E;](docs/CONTRIBUTING.ja-JP.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](docs/CONTRIBUTING.ko-KR.md)

1. [Install the development tools](README.md#build-and-run) and create a working branch from `master`.
2. When changing behavior, update the corresponding [feature documentation](docs/ARCHITECTURE.md). Keep UI messages in `src/features/astroneer/localization.ts` and localized item names in `src/features/astroneer/data/names.json`.
3. See the [development documentation](docs/development/_index.md) for adding routes, shared UI components, resource previews, or working on the Steam update script.

## Pre-submission checks

Run lint, formatting, production build, and type checks from the repository root:

```sh
pnpm check
pnpm build
```

Apply formatting fixes with `pnpm format`, then review the diff.

When editing Markdown documents that have localized counterparts, keep all localized versions in sync. In Chinese, Japanese, and Korean, when a character immediately follows a link, place bold markers inside the link—such as `[**Acquisition graph**](docs/features/graph.md)`—so emphasis renders properly, and match the number of opening and closing backticks.

## Pull requests

Open a pull request targeting `master` and describe the purpose of the change and how you verified it.

# Development

[🇺🇸 English](_index.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](_index.ko-KR.md)

Feature behavior is covered in the [feature documentation](../ARCHITECTURE.md#features), while this directory covers local setup, checks, and repository automation. Run all commands from the repository root unless noted otherwise.

- [Steam Update Monitor](steam-updates.md)

## Environment Setup

Node.js and pnpm versions are pinned in [mise.toml](../../mise.toml), and optional Go and GitHub CLI tools for the Steam update script are pinned in [mise.development.toml](../../mise.development.toml).

```sh
mise install
pnpm install --frozen-lockfile
```

To also install tools for working on the Steam update script locally:

```sh
mise -E development install
```

## Commands

Project scripts are managed in [package.json](../../package.json). Linting and formatting use Oxlint ([.oxlintrc.json](../../.oxlintrc.json)) and Oxfmt ([.oxfmtrc.json](../../.oxfmtrc.json)).

| Command        | Action                                             |
| -------------- | -------------------------------------------------- |
| `pnpm dev`     | Start the Vite development server                  |
| `pnpm check`   | Run lint and formatting checks                     |
| `pnpm lint`    | Run Oxlint                                         |
| `pnpm format`  | Apply Oxfmt formatting and sort imports            |
| `pnpm build`   | Build static output and run TypeScript type checks |
| `pnpm preview` | Preview `dist/client` locally with Wrangler        |

## Common Tasks

- **Routes**: Add file-based routes under `src/routes/`. TanStack Router generates `src/routeTree.gen.ts` automatically.
- **UI components**: Add shared shadcn/ui components with `pnpm dlx shadcn@latest add <component>`.
- **Resource previews**: Save STL models as `src/features/astroneer/data/models/<item-id>.stl` (with an optional fallback image at `<item-id>.webp`) or in-game resource images as `src/features/astroneer/data/resource-appearances/<item-id>.webp`.

# Agent Guidelines

## Required Reading

Before making any changes, read the following documents to understand the repository conventions, architecture, and affected behavior:

- [README.md](README.md)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)
- The relevant feature documents under `docs/features/` for every area you plan to modify

When reading Markdown documentation, prioritize the localized file matching the developer's conversation language (for example, `*.ko-KR.md` when conversing in Korean). If no localized file exists for that language, read the English default (`*.md`) first (English-first).

## Language Policy

- **Source code and comments**: Write all code, identifiers, configuration files, and comments in **English**.
- **Documentation under `docs/`**: Write default documentation under `docs/` (`*.md`) in **English**, and maintain Korean translations as `*.ko-KR.md` alongside them. Keep English and Korean versions in sync when changing behavior. Top-level localized files (`docs/README.*.md`, `docs/CONTRIBUTING.*.md`) follow their respective locales.
- **UI localization**: Keep user-facing messages in `src/features/astroneer/localization.ts` and localized item names in `src/features/astroneer/data/names.json`, maintaining parity across `en`, `ja`, `ko`, and `zh-CN`.

## Code Style and Comments

- Make intent self-evident through clear naming and control flow.
- Keep responsibilities separated: give each function one clear job, co-locate code that changes for the same reason, and split code that changes independently.
- Avoid comments whenever possible. Reserve comments strictly for constraints or design decisions that cannot be expressed directly in code, and write them concisely in English.

## Documentation and Verification

- Whenever you change the content or meaning of a Markdown document that has localized counterparts (`README.md` / `docs/README.*.md`, `CONTRIBUTING.md` / `docs/CONTRIBUTING.*.md`, or `docs/**/*.md` / `docs/**/*.ko-KR.md`), update **all** localized counterparts together.
- When changing behavior, update the corresponding feature documents under `docs/features/` in both English (`*.md`) and Korean (`*.ko-KR.md`).
- Verify changed behavior along affected paths (and reproduce the original failure condition when fixing a bug), then run the repository checks before finishing:

```sh
pnpm check
pnpm build
```

- Use `pnpm format` to apply formatting fixes.

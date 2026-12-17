# Design and Localization

[🇺🇸 English](design.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](design.ko-KR.md)

The interface uses Tailwind CSS and shadcn/ui components under `src/components/ui/` with support for light/dark themes, four languages, and region-specific CJK fonts.

## Theme and Motion

- `ThemeToggle` (`src/features/astroneer/theme-toggle.tsx`) defaults to the operating system's `prefers-color-scheme` and toggles `data-theme` (`light` or `dark`) on the root document.
- Theme and language preferences persist in browser storage through `src/lib/preferences.ts`.
- Transitions and automatic popover viewport panning respect `prefers-reduced-motion`.

## Language Selection

Astrograph supports `en`, `ja`, `ko`, and `zh-CN` (`src/features/astroneer/localization.ts`).

- On `/`, `usePreferredLocale` (`src/features/astroneer/locale-preference.ts`) reads the saved language preference first and falls back to `navigator.languages`, then `en`.
- On `/<locale>/items/<item-id>`, changing the language from `LanguageMenu` (`src/features/astroneer/language-menu.tsx`) updates the URL locale and saves the preference.

## Regional CJK Typography

`src/assets/fonts/sarasa-ui.css` bundles Regular and SemiBold WOFF2 subsets of [Sarasa UI](https://github.com/be5invis/Sarasa-Gothic) for Latin, Korean (`Sarasa UI K`), Japanese (`Sarasa UI J`), and Simplified Chinese (`Sarasa UI SC`) so shared CJK ideographs render with the glyph forms matching the active `<html lang="...">` attribute. The font license is included at [public/licenses/sarasa-ui.txt](../../public/licenses/sarasa-ui.txt).

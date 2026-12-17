# 디자인과 현지화

[🇺🇸 English](design.md) / [🇰🇷 한국어](design.ko-KR.md)

화면은 Tailwind CSS와 `src/components/ui/` 아래 shadcn/ui 컴포넌트로 구성하며 라이트/다크 테마, 4개 언어, 지역별 한자 글꼴을 지원한다.

## 테마와 모션

- `ThemeToggle`(`src/features/astroneer/theme-toggle.tsx`)은 운영체제의 `prefers-color-scheme`을 기본값으로 따르며 루트 문서의 `data-theme`(`light` 또는 `dark`)을 전환한다.
- 테마와 언어 설정은 `src/lib/preferences.ts`를 통해 브라우저 저장소에 보관한다.
- 전환 애니메이션과 팝오버 표시 시 자동 화면 이동은 `prefers-reduced-motion` 설정을 따른다.

## 언어 선택

Astrograph는 `en`, `ja`, `ko`, `zh-CN`을 지원한다(`src/features/astroneer/localization.ts`).

- `/`에서는 `usePreferredLocale`(`src/features/astroneer/locale-preference.ts`)이 저장된 언어 설정을 우선 읽고, 없으면 `navigator.languages`와 기본값 `en` 순으로 결정한다.
- `/<locale>/items/<item-id>`에서 `LanguageMenu`(`src/features/astroneer/language-menu.tsx`)로 언어를 전환하면 URL의 언어 경로를 갱신하고 설정을 저장한다.

## 지역별 한자 글꼴

`src/assets/fonts/sarasa-ui.css`는 [Sarasa UI](https://github.com/be5invis/Sarasa-Gothic)의 Regular와 SemiBold WOFF2 서브셋을 라틴, 한국어(`Sarasa UI K`), 일본어(`Sarasa UI J`), 중국어 간체(`Sarasa UI SC`)별로 번들에 포함한다. `<html lang="...">` 속성에 맞춰 한자를 지역별 자형으로 렌더링하며, 글꼴 라이선스는 [public/licenses/sarasa-ui.txt](../../public/licenses/sarasa-ui.txt)에 포함한다.

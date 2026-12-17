# Astrograph

[🇺🇸 English](../README.md) / [🇨🇳 简体中文](README.zh-CN.md) / [🇯🇵 日本語](README.ja-JP.md) / [🇰🇷 한국어](README.ko-KR.md)

## 목차

- [개요](#개요)
- [빌드 및 실행](#빌드-및-실행)
- [데이터 출처](#데이터-출처)
- [코드 기여](#코드-기여)
- [라이선스](#라이선스)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../preview-dark.png">
  <img src="../preview-light.png" alt="데스크톱에서 가로로 펼친 강철 제작 경로와 모바일에서 세로로 펼친 알루미늄 제작 경로">
</picture>

## 개요

Astrograph는 **React, TanStack Start, React Flow, ELK**로 구현한 Astroneer 아이템 획득 경로 탐색 웹 앱입니다.

## 빌드 및 실행

[mise](https://mise.jdx.dev/getting-started.html)를 사용한다면 먼저 설정된 Node.js와 pnpm 버전을 설치합니다.

```sh
mise install
```

저장소 루트에서 의존성을 설치하고 개발 서버를 실행합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 데이터 출처

- **카탈로그**: [CraftGenie REST API](https://craftgenie.io/developers)(내장 카탈로그 대체 포함)
- **채집, 거래, 아이콘**: [Astroneer Wiki](https://astroneer.wiki.gg/wiki/Resources)

현지화 이름 참고 자료는 [카탈로그 문서](features/catalog.ko-KR.md)에 정리했습니다.

## 코드 기여

개발 환경 구성, 검사 명령, PR 절차는 [코드 기여 가이드](CONTRIBUTING.ko-KR.md)와 [아키텍처 문서](ARCHITECTURE.ko-KR.md)를 참고하세요.

## 라이선스

- **게임 데이터**: [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) ([CraftGenie](https://craftgenie.io/attributions#credits-astroneer), Astroneer © System Era Softworks)
- **글꼴**: [SIL Open Font License 1.1](../public/licenses/sarasa-ui.txt)

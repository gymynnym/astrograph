# 코드 기여

[🇺🇸 English](../CONTRIBUTING.md) / [🇨🇳 简体中文](CONTRIBUTING.zh-CN.md) / [🇯🇵 日本語](CONTRIBUTING.ja-JP.md) / [🇰🇷 한국어](CONTRIBUTING.ko-KR.md)

1. [개발 도구를 설치](README.ko-KR.md#빌드-및-실행)하고 `master`에서 작업 브랜치를 생성합니다.
2. 동작을 변경하면 관련 [기능 문서](ARCHITECTURE.ko-KR.md)를 함께 수정합니다. 화면 문구는 `src/features/astroneer/localization.ts`에서, 현지화 아이템 이름은 `src/features/astroneer/data/names.json`에서 관리합니다.
3. 라우트 추가, 공용 UI 컴포넌트 설치, 자원 외형 추가, Steam 업데이트 스크립트 작업은 [개발 문서](development/_index.ko-KR.md)를 참고하세요.

## 제출 전 검사

저장소 루트에서 린트, 코드 형식, 프로덕션 빌드, 타입 검사를 실행합니다.

```sh
pnpm check
pnpm build
```

코드 형식 오류는 `pnpm format`으로 수정한 뒤 변경 내용을 확인합니다.

번역본이 있는 Markdown 문서를 수정할 때는 모든 언어 버전을 함께 일치시킵니다. 중국어, 일본어, 한국어에서 링크 뒤에 글자가 바로 이어지면 `[**획득 경로 그래프**](features/graph.ko-KR.md)를`처럼 링크 안에서 강조하고, 여는 백틱과 닫는 백틱의 개수를 맞춥니다.

## PR 제출

`master` 브랜치를 대상으로 PR을 열고 변경 목적과 검증 방법을 설명합니다.

# Steam 업데이트 모니터링

[🇺🇸 English](steam-updates.md) / [🇰🇷 한국어](steam-updates.ko-KR.md)

[Astroneer Steam 업데이트 워크플로](../../.github/workflows/astroneer-steam-updates.yml)는 정기 일정과 수동 실행으로 Astroneer의 공개 Steam 패치 공지를 확인하고 GitHub 이슈를 생성한다.

## 동작 방식

Go 스크립트([.github/scripts/astroneer-steam-updates.go](../../.github/scripts/astroneer-steam-updates.go))는 다음 순서로 실행한다.

1. Steam 파트너 이벤트 피드에서 조회 기간 안에 게시된 Astroneer 공개 패치 공지를 조회한다.
2. `gh api`로 `github-actions[bot]`이 최근에 생성한 이슈 목록을 확인해 이미 등록된 Steam 공지 URL은 건너뛴다.
3. 새로 감지한 업데이트 URL마다 `gh issue create`로 GitHub 이슈를 생성한다.

## 로컬 실행

[mise.development.toml](../../mise.development.toml)에 정의된 Go와 GitHub CLI를 설치한다.

```sh
mise -E development install
```

저장소를 대상으로 직접 실행해야 한다면 `GITHUB_REPOSITORY`와 `GH_TOKEN`을 설정한 뒤 실행한다.

```sh
go run .github/scripts/astroneer-steam-updates.go
```

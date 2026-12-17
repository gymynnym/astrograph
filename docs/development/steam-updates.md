# Steam Update Monitor

[🇺🇸 English](steam-updates.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](steam-updates.ko-KR.md)

The [Astroneer Steam updates workflow](../../.github/workflows/astroneer-steam-updates.yml) runs on a schedule (and via manual dispatch) to detect new public Steam patch announcements for Astroneer and open GitHub issues.

## How It Works

The Go script ([.github/scripts/astroneer-steam-updates.go](../../.github/scripts/astroneer-steam-updates.go)) performs these steps:

1. Queries Steam's partner events feed for Astroneer public patch events published within the lookback window.
2. Checks recent issues created by `github-actions[bot]` via `gh api` to skip Steam announcement URLs that already have an issue.
3. Opens a GitHub issue with `gh issue create` for each newly detected update URL.

## Local Development

Install Go and GitHub CLI from [mise.development.toml](../../mise.development.toml):

```sh
mise -E development install
```

Run the script locally with `GITHUB_REPOSITORY` and `GH_TOKEN` configured if you need to test against a repository:

```sh
go run .github/scripts/astroneer-steam-updates.go
```

# Astrograph

[🇺🇸 English](../README.md) / [🇨🇳 简体中文](README.zh-CN.md) / [🇯🇵 日本語](README.ja-JP.md) / [🇰🇷 한국어](README.ko-KR.md)

## 目次

- [概要](#概要)
- [ビルドと実行](#ビルドと実行)
- [データの出典](#データの出典)
- [コントリビュート](#コントリビュート)
- [ライセンス](#ライセンス)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../preview-dark.png">
  <img src="../preview-light.png" alt="デスクトップで横に表示した鋼鉄の作成経路と、モバイルで縦に表示したアルミニウムの作成経路">
</picture>

## 概要

Astrograph は **React、TanStack Start、React Flow、ELK** で実装した、Astroneer のアイテム入手経路を探索するウェブアプリです。

## ビルドと実行

[mise](https://mise.jdx.dev/getting-started.html) を使う場合は、先に設定済みの Node.js と pnpm をインストールします。

```sh
mise install
```

リポジトリのルートで依存関係をインストールし、開発サーバーを起動します。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## データの出典

- **カタログ**: [CraftGenie REST API](https://craftgenie.io/developers)（同梱フォールバック付き）
- **採取、取引、アイコン**: [Astroneer Wiki](https://astroneer.wiki.gg/wiki/Resources)

各言語表記の参照先は[カタログドキュメント](features/catalog.md)に記載しています。

## コントリビュート

開発環境の設定、検証コマンド、プルリクエストの手順は[貢献ガイド](CONTRIBUTING.ja-JP.md)と[アーキテクチャ概要](ARCHITECTURE.md)を参照してください。

## ライセンス

- **ゲームデータ**: [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)（[CraftGenie](https://craftgenie.io/attributions#credits-astroneer)、Astroneer © System Era Softworks）
- **フォント**: [SIL Open Font License 1.1](../public/licenses/sarasa-ui.txt)

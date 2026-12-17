# コードの貢献

[🇺🇸 English](../CONTRIBUTING.md) / [🇨🇳 简体中文](CONTRIBUTING.zh-CN.md) / [🇯🇵 日本語](CONTRIBUTING.ja-JP.md) / [🇰🇷 한국어](CONTRIBUTING.ko-KR.md)

1. [開発ツールをインストール](README.ja-JP.md#ビルドと実行)し、`master` から作業ブランチを作成します。
2. 動作を変更する場合は、関連する[機能ドキュメント](ARCHITECTURE.md)もあわせて更新します。画面文言は `src/features/astroneer/localization.ts`、各言語のアイテム名は `src/features/astroneer/data/names.json` で管理します。
3. ルート追加、共通 UI コンポーネントの追加、資源外観の追加、Steam 更新スクリプトの作業手順は[開発ドキュメント](development/_index.md)を参照してください。

## 提出前の検証

リポジトリのルートで、リント、フォーマット、本番ビルド、型チェックを実行します。

```sh
pnpm check
pnpm build
```

フォーマットエラーは `pnpm format` で修正したあと、差分を確認します。

翻訳版のある Markdown ドキュメントを更新する場合は、すべての言語版を同期してください。中国語、日本語、韓国語でリンクの直後に文字が続く場合は、`[**入手経路グラフ**](features/graph.md)を`のようにリンクの内側で強調し、開始側と終了側のバッククォート数を揃えます。

## プルリクエストの提出

`master` ブランチ宛てにプルリクエストを作成し、変更の目的と検証方法を記載してください。

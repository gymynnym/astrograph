# 贡献代码

[🇺🇸 English](../CONTRIBUTING.md) / [🇨🇳 简体中文](CONTRIBUTING.zh-CN.md) / [🇯🇵 日本語](CONTRIBUTING.ja-JP.md) / [🇰🇷 한국어](CONTRIBUTING.ko-KR.md)

1. [安装开发工具](README.zh-CN.md#构建与运行)，并从 `master` 创建工作分支。
2. 修改行为时，请同步更新对应的[功能文档](ARCHITECTURE.md)。界面文案在 `src/features/astroneer/localization.ts` 中维护，本地化物品名称在 `src/features/astroneer/data/names.json` 中维护。
3. 添加路由、安装共用 UI 组件、添加资源外观预览或修改 Steam 更新脚本的方法请参阅[开发文档](development/_index.md)。

## 提交前检查

在仓库根目录运行代码规范、格式、生产构建与类型检查：

```sh
pnpm check
pnpm build
```

如果存在格式问题，请运行 `pnpm format` 修复后再检查变更内容。

修改包含多语言版本的 Markdown 文档时，请同步更新所有语言版本。在中文、日语、韩语中，如果链接后面紧接文字，请像 `[**获取路线图谱**](features/graph.md)中` 这样将加粗标记写在链接内部，并保持开闭反引号数量一致。

## 提交拉取请求

请以 `master` 分支为目标发起拉取请求，并说明变更目的与验证方式。

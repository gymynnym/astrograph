# Astrograph

[🇺🇸 English](../README.md) / [🇨🇳 简体中文](README.zh-CN.md) / [🇯🇵 日本語](README.ja-JP.md) / [🇰🇷 한국어](README.ko-KR.md)

## 目录

- [概览](#概览)
- [构建与运行](#构建与运行)
- [数据来源](#数据来源)
- [贡献代码](#贡献代码)
- [许可证](#许可证)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../preview-dark.png">
  <img src="../preview-light.png" alt="桌面端横向排列的钢铁制造路线与移动端纵向排列的铝制造路线">
</picture>

## 概览

Astrograph 是一款使用 **React、TanStack Start、React Flow 和 ELK** 构建的 Astroneer 物品获取路线探索网页应用。

## 构建与运行

如果使用 [mise](https://mise.jdx.dev/getting-started.html)，请先安装配置好的 Node.js 与 pnpm 版本：

```sh
mise install
```

在仓库根目录安装依赖并启动开发服务器：

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 数据来源

- **目录数据**：[CraftGenie REST API](https://craftgenie.io/developers)（支持内置回退）
- **采集、交易与图标**：[Astroneer Wiki](https://astroneer.wiki.gg/wiki/Resources)

本地化名称核对资料请参阅[目录文档](features/catalog.md)。

## 贡献代码

开发环境配置、检查命令与拉取请求流程请参阅[贡献指南](CONTRIBUTING.zh-CN.md)与[架构概览](ARCHITECTURE.md)。

## 许可证

- **游戏数据**：[CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)（[CraftGenie](https://craftgenie.io/attributions#credits-astroneer)，Astroneer © System Era Softworks）
- **字体**：[SIL Open Font License 1.1](../public/licenses/sarasa-ui.txt)

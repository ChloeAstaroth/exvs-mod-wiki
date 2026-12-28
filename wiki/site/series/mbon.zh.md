---
title: MBON
lang: zh
category: series
order: 2
---

# MBON —— Maxi Boost ON（PS4, CUSA15006）

MBON 是 PS4 作品，工作区沿用 VS2 的工作流：**Data init → 解包 → 在工作区编辑 → 把改动过的包重新打包到 mod 目录**。MBON 的格式发现全部来自 descatal 的 [BoostStudio](https://github.com/descatal/BoostStudio)（重实现，而非拷贝）。

## 基本概念

| 概念 | 说明 |
| --- | --- |
| 游戏目录 | dump 出来的游戏根目录（`CUSA15006`）或其 `archives` 目录。只读，且从不列目录：每个归档都按哈希打开（`archives/XX/HASH.bin`） |
| 工作区 | 你自己的文件夹，按路由目录存放已解包的包（如 `012list/character_list`）以及所有编辑 |
| Mod 输出目录 | 结构与游戏根目录一致；重打包结果落在 `archives/XX/HASH.bin`，默认 `<workspace>/_out` |

要让改过的包生效：把 mod 输出里的 `archives` 覆盖回游戏根目录，或者让模拟器 / 文件重定向工具指向它。

## 与 VS2 的差异

- MBON 使用与 VS2 代码路径**隔离**的工作区，见 [ADR 0010](/archive/adr/0010-mbon-gvs-isolated-workspaces)。
- 编辑器分组与 EXVS2 Workspace 页签一一对应，完整对照表见 [MBON / GVS 工作流](/series/mbon-gvs/README)。
- 每个包都有变更基线（大小、修改时间、清单摘要），在解包时与每次重打包后记录，**Repack changes** 据此判断哪些包被改过。

## 继续阅读

- [MBON / GVS (PS4) 工作流](/series/mbon-gvs/README) —— 官方参考文档
- [GVS](/series/gvs) —— 同代 PS4 工作区

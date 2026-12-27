---
title: FB
lang: zh
category: series
order: 4
---

# FB —— FULL BOOST（PS3）

FB 是 PS3 世代。本库中 FB 的知识来自 descatal 的 [BoostStudio](https://github.com/descatal/BoostStudio)——其 README 明确写道：**目前优先处理《Full Boost》的文件格式**。

## BoostStudio 如何记录 FB

- .NET 8 应用，提供 Console 与 Web 两种构建（有 nightly 工件）。
- 二进制格式用 [Kaitai Struct](https://kaitai.io/) 的 `.ksy` 规格书写，再由 `scripts/Kaitai/kscgenerate.cs` 生成 C# 模型。
- 因此这些 `.ksy` 是目前公开可查的最精确的 FB 格式参考。

## FB 二进制格式规格（位于 BoostStudio）

| 规格文件 | 描述内容 |
| --- | --- |
| [Fhm.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/FhmFormat/Fhm.ksy) | FHM 归档容器 |
| [Psarc.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/PsarcFormat/Psarc.ksy) | PSARC 归档 |
| [NudBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/NudFormat/NudBinaryFormat.ksy) | NUD 模型 |
| [HitboxBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/HitboxFormat/HitboxBinaryFormat.ksy) | 判定框定义 |
| [ProjectileBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/ProjectileFormat/ProjectileBinaryFormat.ksy) | 弹丸定义 |
| [StatsBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/StatsFormat/StatsBinaryFormat.ksy) | 机体数值表 |
| [AmmoBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/AmmoFormat/AmmoBinaryFormat.ksy) | 弹药 / 武装表 |
| [TblBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/TblFormat/TblBinaryFormat.ksy) | 通用表 |
| [ListInfoFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/ListInfoFormat/ListInfoFormat.ksy) | 列表元信息 |
| [VbnBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/VbnFormat/VbnBinaryFormat.ksy) | VBN 数据 |
| [AssetFilesBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/AssetFilesFormat/AssetFilesBinaryFormat.ksy) | 资源文件清单 |

上表的简短说明是根据目录与文件名整理出来的阅读辅助，字段级真相以各个 `.ksy` 为准。

## 本库对 FB 的覆盖现状

本 wiki 目前**还没有 FB 专题研究文章**，FB 这一行目前由 BoostStudio 及其 `.ksy` 规格支撑。如果你正在做 FB，这一节正需要你——见[参与贡献](/contributing)。

## 继续阅读

- [GitHub 上的 BoostStudio](https://github.com/descatal/BoostStudio) —— 源码、issue 与构建
- [系列总览与对照](/series/) —— FB 与 MBON、GVS、VS2 的差别
- [文件格式](/library/#cat-formats) —— 源自 VS2 侧的 SSBH / FHM2D / Havok 笔记

---
title: 系列总览与对照
lang: zh
category: series
order: 0
---

# 系列总览与对照

本库覆盖四个世代：**VS2（含 XB、OB）、MBON、GVS、FB**。它们的改模流程相同，区别在平台、归档布局以及工具支持程度。

| 系列 | 平台 | 归档入口 | 关键格式 | 工具支持 | 从这里进 |
| --- | --- | --- | --- | --- | --- |
| [VS2](/series/vs2)（含 XB / OB） | 街机 / 家用移植 | 机体包内的 `0.bscex` / `1.cscex` / `2.dscex` | MSC、SSBH（`nusktb` / `nuanmb` / `numatb`）、param 表、FHM2D | exvs-mod-project 主战场（参考镜像 `vsac27_Release.exe`，OB v27） | [VS2](/series/vs2) |
| [MBON](/series/mbon) | PS4 `CUSA15006` | `archives/XX/HASH.bin`，按哈希打开 | VS2 / OB 体系；格式发现来自 BoostStudio | exvs-mod-project 隔离工作区：Single FHM、Repack changes | [MBON](/series/mbon) |
| [GVS](/series/gvs) | PS4 `CUSA08379` | `archives/XX/HASH.bin`，按哈希打开 | 同一体系；GVS 支持建立在 VS2 / OB 研究之上 | GVS 工作区，Pack / Character / Sound / Stage / Mission / MSC / Param 页签齐全 | [GVS](/series/gvs) |
| [FB](/series/fb) | PS3 | PSARC 与 FB 容器 | FHM、NUD、hitbox、projectile、stats、ammo、tbl 等 | [descatal/BoostStudio](https://github.com/descatal/BoostStudio)（.NET 8 + Kaitai `.ksy` 规格） | [FB](/series/fb) |

## 各代之间的关系

- **XB、OB 与 VS2 是同一套架构。** 同一套 0c / 1c / 2c MSC 分层、同一个 SSBH 容器家族、同一套 param 布局，所以本库统一写成 **VS2**，不重复开页。OB 是主要参考镜像，XB 是更早的修订；晚于 OB 且仍在运营的版本不在范围内。
- **MBON 与 GVS** 是复用 OB 工作流的 PS4 作品，格式发现有两个来源：MBON 来自 descatal 的 BoostStudio，GVS 由 kjjkjjzyayufqza 在 VS2 / OB 研究基础上完成。详见 [MBON / GVS 工作流](/series/mbon-gvs/README)。
- **FB** 是上一世代（PS3），容器自成一套；BoostStudio 目前优先支持 FB 格式，因此那一行以它为实现参考。

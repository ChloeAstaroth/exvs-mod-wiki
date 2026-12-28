---
title: VS2（含 XB / OB）
lang: zh
category: series
order: 1
---

# VS2 —— Extreme Vs. 2（含 XB / OB）

**VS2** 是本库的主战场。XB（*Xtreme Boost*）与 OB（*Over Boost*）是同一套架构的不同修订，因此知识统一放在这一页，不再分家。上游项目使用的参考镜像是 `vsac27_Release.exe`（OB v27）。

## 架构速览

- **机体包**：一个 FHM2D 归档，装着该机体的脚本分层、param 表与 SSBH 资源。
- **MSC 分层**：`0.bscex` / `1.cscex` / `2.dscex`，即 **0c / 1c / 2c**；2c 是表现层，也是改模最常动的一层。
- **SSBH 家族**：`nusktb` 骨架、`nuanmb` 动作、`numatb` 材质、`nutexb` 贴图、`numdlb` / `numshb` 模型。
- **参数表**：机体包内的 raw param，以及被 MSC 消费的 `speedparam`、`characterparam`。
- **原生 syscall**：`sys_47`、`sys_4B`、`sys_4E`、`sys_4F`、`sys_53`、`sys_54`、`sys_55` 等，是脚本调用引擎能力的入口。

## 一条典型链路

1. 用 exvs-mod-project 解包机体（或舞台）归档：见 [exvs2-json CLI](/tools/exvs2-json-cli) 与 [fhm2d-extract CLI](/tools/fhm2d-extract-cli)。
2. 在 MSC 工作区里编辑：`mscdec` 反编译 → 改类 C 源 → `msclang` 重编译。动手前先读 [MSC 二进制格式规格](/msc/msc-binary-format-spec) 和 [MSC 模组开发操作手册](/msc/msc-research/msc-modder-operating-manual)。
3. 调用新 syscall 前查 [Syscall 处理器表](/msc/exvs-msc-syscall-handler-table)；要动的每个 hash 先在[被证伪登记](/msc/msc-research/msc-falsified-negatives-registry)里 grep 一遍。
4. 回包并进游戏验证：静态阅读只有 E1，实机跑通才是 E3。见[证据分级与实机审计协议](/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol)。

## 知识分布

| 主题 | 关键文章 |
| --- | --- |
| 格式 | [MSC 二进制格式规格](/msc/msc-binary-format-spec) · [MSC VM 原生语义](/msc/exvs2-msc-vm-native-semantics) · [FHM2D 名称映射](/formats/fhm2d-name-mapping) · [FHM2D 重建踩坑](/formats/example/exvs2-structure-rebuild-pitfalls) |
| Syscall | [处理器表](/msc/exvs-msc-syscall-handler-table) · [`sys_47`](/msc/exvs-msc-syscall-47-notes) · [`sys_4B`](/msc/exvs-msc-syscall-4b-notes) · [`sys_4E`](/msc/exvs-msc-syscall-4e-notes) · [`sys_4F` 原生处理器](/msc/exvs-msc-syscall-4f-native-handler) |
| 改模手册 | [2c 函数职责图](/msc/msc-research/2c-function-role-map-for-modders) · [2c 源码证明走查](/msc/msc-research/2c-source-proof-walkthrough-for-modders) · [移动 / BD 改模工作簿](/msc/msc-research/movement-bd-modding-workbook) |
| 参数 | [Param 字段分析](/params/param_field_analysis) · [Speedparam 语义账本](/params/speedparam-semantic-ledger) · [Param 表 ID 与文件绑定证明](/params/param-table-id-file-binding-proof) |
| 模型与动作 | [FBX ↔ nusktb 往返](/models/fbx-blender-51-nusktb-skeleton-roundtrip) · [nuanmb 导入布局](/models/nuanmb-exvs2-import-in-game-layout) · [PBR 贴图校准](/models/exvs2-custom-model-pbr-map-calibration) |
| 战斗 | [判定框](/combat/hitbox-research/README) · [弹丸](/combat/projectile-class-research/README) · [援护](/combat/striker-research/exvs2-striker-system) · [CmdAction](/combat/cmdaction-research/README) |

::: warning 范围提醒
本页所有内容仅针对 **OB 及更早**的修订，不要用于任何仍在运营的后续版本。
:::

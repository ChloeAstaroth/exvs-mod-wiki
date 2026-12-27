---
title: 阅读路线
lang: zh
category: start
order: 2
---

# 阅读路线

按目标挑一行开始。每篇导入的文档底部都有标签，可以顺着标签跳到同主题的其他文章。

| 目标 | 先读 | 然后 |
| --- | --- | --- |
| 改数值、解锁、调列表 | [exvs2-json CLI](/tools/exvs2-json-cli)、[Param 字段分析](/params/param_field_analysis) | [Param 实机验证清单](/params/param-in-game-verification-checklist)、标签 `#param` |
| 改武器、动作或系统行为（MSC） | [MSC 二进制格式规格](/msc/msc-binary-format-spec)、[MSC 模组开发操作手册](/msc/msc-research/msc-modder-operating-manual) | [Syscall 处理器表](/msc/exvs-msc-syscall-handler-table)、`msc-research/` 里的函数地图 |
| 模型、外观、贴图、动作 | [FHM2D 名称映射](/formats/fhm2d-name-mapping)、[FBX ↔ nusktb 往返](/models/fbx-blender-51-nusktb-skeleton-roundtrip) | [nuanmb 实机导入布局](/models/nuanmb-exvs2-import-in-game-layout)、[PBR 贴图校准](/models/exvs2-custom-model-pbr-map-calibration) |
| 关卡与任务 | [OB Triad 任务架构](/missions/mission-research/exvs2-ob-triad-mission-architecture)、[任务节点编辑器](/missions/mission-node-editor) | [舞台 FHM2D 重打包清单](/formats/checklist/repack-stage-fhm2d-checklist) |
| 跨机体移植 | 标签 [`#porting`](/tags/?tag=porting) | [跨机体 MSC 研究总览](/msc/msc-research/cross-unit-msc-research-overview) |
| MBON / GVS 差异 | [MBON](/series/mbon)、[GVS](/series/gvs) | [MBON / GVS 工作流](/series/mbon-gvs/README) |
| 战斗数据：判定框、弹丸、援护、cmdaction | [判定框研究](/combat/hitbox-research/README)、[弹丸类研究](/combat/projectile-class-research/README)、[援护系统](/combat/striker-research/exvs2-striker-system) | [CmdAction 研究](/combat/cmdaction-research/README) |
| 研究者与贡献者 | [MSC 研究入口](/msc/msc-research/README) | [证据分级与实机审计协议](/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol) |

## 动手前的三条规矩

1. **先给证据分级。** 读 `X.c` 或表格只算 E1；行为结论必须是 E3 实机验证。见[证据分级与实机审计协议](/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol)。
2. **先查被证伪登记。** 要动某个 hash、`func_N` 或 `globalN` 之前，先在[被证伪做法总登记](/msc/msc-research/msc-falsified-negatives-registry)里 grep 一遍，命中就说明这条路已经实机失败过。
3. **小步改、小步打包、小步测。** 一次只动一件事，崩了才知道是哪一步的锅。

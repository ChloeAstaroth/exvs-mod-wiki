---
title: 什么是 EXVS MOD
lang: zh
category: start
order: 1
---

# 什么是 EXVS MOD

EXVS MOD 指修改《机动战士高达 EXTREME VS.》系列游戏的数据，让机体、武器、动作、数值、外观、关卡按自己的想法改变。和大多数街机 / 主机游戏一样，EXVS 的数据放在一组带哈希名的归档容器里。改模的流程永远是：**解包 → 编辑里面的文件 → 重新打包 → 放回游戏目录（或让游戏指向 mod 输出目录）**。

## 能改什么

| 层次 | 内容 | 本库分类 |
| --- | --- | --- |
| 数据表 | param / speedparam / characterparam、list 表、cost | [参数表](/params/param_field_analysis) |
| 模型与材质 | FHM2D 归档、nusktb 骨架、numatb 材质、nutexb 贴图、nuanmb 动作 | [文件格式](/library/#cat-formats) · [模型与动画](/library/#cat-models) |
| 脚本 | MSC 字节码（`0.bscex` / `1.cscex` / `2.dscex`）决定武器、动作与系统行为 | [MSC 脚本](/library/#cat-msc) |
| 战斗数据 | 判定框、弹丸、援护、cmdaction | [战斗数据](/library/#cat-combat) |
| 关卡 | stage / mission 表与资源包 | [关卡与舞台](/library/#cat-missions) |

## 需要准备什么

- 一份自有的游戏 dump。本库不提供，也不托管游戏本体、密钥或提取出来的原始资源。
- 编辑器与命令行工具：[exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project)，带 `mscdec` / `msclang`、`exvs2-json`、`fhm2d-extract` 等工具。
- Blender，用于模型 / 动作的 FBX 往返；可选 IDA 或 Ghidra 做原生层验证。
- 耐心与备份：改之前先备份，先在训练场 / 离线验证，确认没问题再谈联机。

## 本库覆盖哪些作品

FB、MBON、GVS、VS2。其中 **XB、OB 与 VS2 是同一套架构**（同一套 0c/1c/2c 脚本分层与 SSBH 容器），所以本库统一写进 [VS2](/series/vs2)，不再单开页面；各代平台、格式与工具的差异见 [系列总览与对照](/series/)。

::: warning 范围声明
本库**只覆盖 Over Boost 及更早的修订**（FB / MBON / GVS / VS2 及 XB / OB）。晚于 OB、仍在运营的版本不在覆盖范围内，本库不提供、也不接受针对它的地址、偏移或修改方法。这与上游 exvs-mod-project 的 `ACCEPTABLE_USE.md` 一致。
:::

## 非官方声明

本库是爱好者资料，与万代南梦宫、日升无关。文档内容来自 [exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project) 的 docs（CC BY-NC-SA 4.0）以及 [descatal/BoostStudio](https://github.com/descatal/BoostStudio) 等社区成果，转载引用请保留署名。

## 接下来

- 按目标挑路线：[阅读路线](/start/reading-path)
- 查名词：[术语表](/start/glossary)
- 逛全部文档：[知识库总览](/library/)

---
title: GVS
lang: zh
category: series
order: 3
---

# GVS —— Gundam Versus（PS4, CUSA08379）

GVS 是另一个 PS4 工作区。它的支持由 kjjkjjzyayufqza 在本库的 VS2 / OB 研究基础上独立完成；MBON 的格式发现仍归功于 descatal 的 BoostStudio。

## 工作区模型

与 MBON 相同的三件套：只读的**游戏目录**（`GundamV` 或其 `archives`）、存放已解包包的**工作区**、镜像游戏根目录的 **mod 输出目录**。归档一律按哈希寻址（`archives/XX/HASH.bin`），从不列目录。

## 编辑器

GVS 基本覆盖全部 EXVS2 Workspace 页签（过时的 param 编辑器除外）。每个编辑器都用归档哈希来指代数据；若归档还不在工作区里，会提示从游戏目录提取。保存写入包目录，**Repack changes** 再写出 mod 归档。

| 分组 | 页签 |
| --- | --- |
| Pack | Structure · Effect（机体的 `006effect`） · Motion（`002chara` 里的 `nuanmb`） · Camera（通用镜头表） |
| Character | ID 表（`800etcetera/characteridtable`） · Cost · Striker（`041cpm/foroutgamearmsparam_striker`） · List（`012list/character_list`，13 个 release-schedule 版本） · Series / Navi |
| Sound | Path（`800etcetera/raw_path_id`） · Slot · BGM · HUD · Bank（`nus3bank` / `nus3audio`） |
| Stage | 机体卡片图标 · 舞台图标 · Stages（`012list/stage_list`） |
| Mission | Triad 表、rank / emblem 表、`outmission` 简报（VS2 BSFO 布局） |
| MSC / Param | 机体包上的 EXVS2 MSC 工作区（`0.bscex`、`1.cscex`、`2.dscex`）；EXVS2 类型化 param 编辑器 |

## 继续阅读

- [MBON / GVS (PS4) 工作流](/series/mbon-gvs/README) —— 逐编辑器对照表
- [GVS numatb 第二步迁移变更](/models/gvs-numatb-step2-migration-changes)
- [GVS 地图参数迁移笔记](/missions/gvs-map-parameter-migration-notes)
- [MBON](/series/mbon) —— 同代 PS4 工作区

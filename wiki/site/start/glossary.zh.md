---
title: 术语表
lang: zh
category: start
order: 3
---

# 术语表

这里解释几乎每篇文档都会出现的名词。有专文的术语直接点链接。

## 作品与版本

| 术语 | 含义 |
| --- | --- |
| EXVS | 《机动战士高达 EXTREME VS.》，万代南梦宫的街机 / 主机对战系列 |
| FB | *Full Boost*（PS3），上一世代；descatal 的 BoostStudio 以它的格式为优先 |
| MBON | *Maxi Boost ON*（PS4，`CUSA15006`） |
| GVS | *Gundam Versus*（PS4，`CUSA08379`） |
| VS2 | *Extreme Vs. 2*，本库把这一套街机 / 移植架构合并写作 VS2 |
| XB / OB | *Xtreme Boost* / *Over Boost*，VS2 架构的早期与主要修订，与 VS2 合并记录 |
| IB | *Infinite Boost*，晚于 OB 的在线运营版本，本库不覆盖 |

## 归档与格式

| 术语 | 含义 |
| --- | --- |
| FHM2D | EXVS2 家族使用的哈希名归档容器，内含文件表与子文件 |
| SSBH | 万代南梦宫容器家族（`numdlb`、`numshb`、`nusktb`、`nuanmb`、`numatb`、`nutexb`） |
| nusktb | 骨架定义（骨骼、层级） |
| nuanmb | 动作 / 动画片段 |
| numatb | 材质定义（贴图、参数） |
| nutexb | 贴图容器 |
| numdlb / numshb | 模型与网格数据 |
| NUD | FB 世代的模型格式（BoostStudio 的 `NudBinaryFormat`） |
| PSARC | PS3 作品（如 FB）使用的归档格式 |
| Havok HKT | 碰撞数据（凸包、命中体），用于舞台与机体 |
| EFXBN | 特效二进制容器 |

## 脚本（MSC）

| 术语 | 含义 |
| --- | --- |
| MSC | 游戏用来运行机体与系统逻辑的字节码语言；工具：`mscdec`、`msclang`、`pymsc` |
| 0c / 1c / 2c | `0.bscex` / `1.cscex` / `2.dscex` 三层 MSC 脚本 |
| syscall / `sys_XX` | 暴露给 MSC 脚本的原生函数，例如 `sys_47`、`sys_4F`、`sys_4B` |
| `func_N` | 反编译出的 `X.c` 中第 N 个函数；编号只是位置，跨版本并不稳定 |
| action registry | 把动作 id / hash 映射到处理函数的表 |
| E1 / E3 | 证据等级：E1 为静态阅读，E3 为实机验证。见[证据分级协议](/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol) |
| hash | 用来命名归档、表、参数与字段的 CRC-32 类标识 |

## 数据与战斗

| 术语 | 含义 |
| --- | --- |
| param | 机体参数表；raw param 数值位于机体包内 |
| speedparam | 移动 / 推进参数表，由 MSC 消费 |
| characterparam | 角色级参数，如 cost、耐久 |
| cmdaction | 指令动作系统，逐步描述一个指令做了什么 |
| automata | 按机体划分的武器 / 状态机类，驱动射击与形态切换 |
| hitbox | 判定框：决定攻击是否命中的碰撞体 |
| projectile | 弹丸定义（速度、弹道、hit group、寿命） |
| striker | 玩家召唤的援护机体 |
| unit id | 可操作机体的数字 / 哈希标识，用于列表与表格 |

---
title: "多安扎古格斗动作命名对照"
lang: "zh"
category: "models"
tags: ["nuanmb", "unit", "input"]
series: ["vs2"]
order: 0
source: "神采飞扬的研究记录 / zaku2j_lookup"
---
# 多安扎古格斗动作命名对照

机体为 `001gundam_007zaku2j_001`，动作包为 `0x2F9524C8`。本页记录当前查到的资源名称与招式对应关系，供后续修改和移植时查阅。

> 范围：只讨论已停止官方营运的旧版本与离线回读，详见首页免责声明。

## 常见缩写

| 缩写 | 含义 | 对应招式 |
|---|---|---|
| `kak` | 日语「格闘」的罗马字缩写 | 格斗 |
| `kakn` | N 格 | 普通格斗 |
| `kakf` | 前格 | 飞踢 |
| `kaky` | 日语「横」的罗马字缩写 | 横格，勾拳接踢飞 |
| `kakb` | 后格 | 上勾拳 |
| `kakbd` | BD 格 | 冲撞 |
| `tkk` | 日语「特殊格闘」的缩写 | 特殊格斗 |
| `tks` | 日语「特殊射撃」的缩写 | 特殊射击 |
| `main` | 主射 | 主射击 |
| `sub` | 副射 | 副射击 |
| `subatk` | 副射攻击 | 本机的霸体突击 |
| `exatk` | EX Attack | 觉醒技「多安正拳突」 |

## 动作名与招式

下列名称均省略公共前缀 `001hito_001gundam_007zaku2j_001_` 和文件扩展名 `.nuanmb`。

| 动作名 | 对应动作 |
|---|---|
| `kakn10a_sht_air_fr` | N 格起手、接近 |
| `kakn11a_sht_air_fr` | N 格第 1 段，斜劈手刀 |
| `kakn21a_sht_air_fr` | N 格第 2 段，肘击 |
| `kakn31a_sht_air_fr` | N 格第 3 段，拳击 |
| `50kakn50a_sht_air_fr` | 含左直拳动作，具体调用条件待核对 |
| `50kakn51a_sht_air_fr` | 含左直拳动作，具体调用条件待核对 |
| `kakf10a_sht_air_fr` | 前格起手 |
| `kakf11a_sht_air_fr` | 飞踢 |
| `kaky10a_sht_air_fr` | 横格起手 |
| `kaky11a_sht_air_fr` | 勾拳 |
| `kaky21a_sht_air_fr` | 踢飞 |
| `kakb10a_sht_air_fr` | 后格起手 |
| `kakb11a_sht_air_fr` | 上勾拳 |
| `kakbd10a_sht_air_fr` | BD 格起手 |
| `kakbd11a_sht_air_fr` | 冲撞 |
| `50subatk11a_sht_air_fr` | 副射霸体突击 |
| `tkk11a_sht_air_lf`、`tkk11a_sht_air_rt` | 空中左右特格移动 |
| `tkk11a_sht_gnd_lf`、`tkk11a_sht_gnd_rt` | 地面左右特格移动 |
| `exatk10a_sht_air_fr`、`exatk11a_sht_air_fr`、`exatk12a_sht_air_fr` | 觉醒技的分段动作 |

## 后缀和数字

`air` 表示空中，`gnd` 表示地面，`fr` 表示前，`bk` 表示后，`lf` 表示左，`rt` 表示右。`bgn`、`loop`、`end` 分别表示开始、循环和结束。

`10a` 通常表示起手或追击，`11a`、`21a`、`31a` 通常依次表示攻击段数。这是根据动作包命名归纳的规律，不能直接代替脚本调用验证。`sht` 的确切含义尚未确认。

## 核对依据

- 本地动作资源目录：`E:\Gundam Extreme Vs 2 Over Boost\NEW\003motion\001hito_001gundam_007zaku2j_001`
- [VS2 Wiki 的多安扎古招式表](https://w.atwiki.jp/exvs2ob/pages/282.html)

招式名称依据 Wiki 与资源命名对应。`50kakn50a` 和 `50kakn51a` 的左直拳动作经过骨骼数据检查，但两者的具体触发条件尚未验证。

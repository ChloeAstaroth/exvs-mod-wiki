---
title: Series overview
lang: en
category: series
order: 0
---

# Series overview

Four generations are covered here: **VS2 (incl. XB and OB), MBON, GVS and FB**. They share the same modding loop but differ in platform, archive layout and how much tooling exists.

| Series | Platform | Archive entry | Key formats | Tooling | Start with |
| --- | --- | --- | --- | --- | --- |
| [VS2](/en/series/vs2) (incl. XB / OB) | Arcade / home port | `0.bscex` / `1.cscex` / `2.dscex` inside the unit package | MSC, SSBH (`nusktb` / `nuanmb` / `numatb`), param tables, FHM2D | exvs-mod-project main target (reference image `vsac27_Release.exe`, OB v27) | [VS2](/en/series/vs2) |
| [MBON](/en/series/mbon) | PS4 `CUSA15006` | `archives/XX/HASH.bin`, opened by hash | VS2 / OB family, MBON format findings from BoostStudio | Isolated workspace in exvs-mod-project: Single FHM, Repack changes | [MBON](/en/series/mbon) |
| [GVS](/en/series/gvs) | PS4 `CUSA08379` | `archives/XX/HASH.bin`, opened by hash | Same family; GVS support built on VS2 / OB research | GVS workspace with Pack / Character / Sound / Stage / Mission / MSC / Param tabs | [GVS](/en/series/gvs) |
| [FB](/en/series/fb) | PS3 | PSARC and FB containers | FHM, NUD, hitbox, projectile, stats, ammo, tbl … | [descatal/BoostStudio](https://github.com/descatal/BoostStudio) (.NET 8 + Kaitai `.ksy` specs) | [FB](/en/series/fb) |

## How the generations relate

- **XB, OB and VS2 are one architecture.** They share the 0c/1c/2c MSC layering, the SSBH container family and the param layout, so this wiki writes them as **VS2** instead of duplicating pages. OB is the primary reference image; XB is an earlier revision. Anything later than OB that is still operated live is out of scope.
- **MBON and GVS** are PS4 titles that reuse the OB workflow. Their format findings come from two sources: MBON from descatal's BoostStudio, GVS from kjjkjjzyayufqza's own work on top of the VS2 / OB research. See the [MBON / GVS workflow](/en/series/mbon-gvs/README).
- **FB** is the previous (PS3) generation with its own containers. BoostStudio currently prioritises FB formats, so it is the reference implementation for that row.

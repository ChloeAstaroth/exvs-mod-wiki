---
title: GVS
lang: en
category: series
order: 3
---

# GVS — Gundam Versus (PS4, CUSA08379)

GVS is the other PS4 workspace. Support is kjjkjjzyayufqza's own result, built on the VS2 / OB research in this library; MBON format findings still credit descatal's BoostStudio.

## Workspace model

Same three pieces as MBON: a read-only **game folder** (`GundamV` or its `archives`), a **workspace** holding extracted packages, and a **mod output folder** mirroring the game root. Archives are always addressed by hash (`archives/XX/HASH.bin`), never listed.

## Editors

GVS exposes nearly every EXVS2 Workspace tab (the outdated param editors excepted). Each editor names its data by archive hash and offers to extract the archive from the game folder if it is not in the workspace yet. Saving writes into the package folder; **Repack changes** writes the mod archive.

| Group | Tabs |
| --- | --- |
| Pack | Structure · Effect (`006effect` of the unit) · Motion (`nuanmb` in `002chara`) · Camera (common camera tables) |
| Character | ID table (`800etcetera/characteridtable`) · Cost · Striker (`041cpm/foroutgamearmsparam_striker`) · List (`012list/character_list`, 13 release-schedule versions) · Series / Navi |
| Sound | Path (`800etcetera/raw_path_id`) · Slot · BGM · HUD · Bank (`nus3bank` / `nus3audio`) |
| Stage | Card icons · Stage icons · Stages (`012list/stage_list`) |
| Mission | Triad tables, rank / emblem tables, `outmission` briefings (VS2 BSFO layout) |
| MSC / Param | EXVS2 MSC workspace on the unit pack (`0.bscex`, `1.cscex`, `2.dscex`); EXVS2 typed param editor |

## Read next

- [MBON / GVS (PS4) workflow](/en/series/mbon-gvs/README) — full editor-by-editor mapping
- [GVS numatb step-2 migration changes](/en/models/gvs-numatb-step2-migration-changes)
- [GVS map parameter migration notes](/en/missions/gvs-map-parameter-migration-notes)
- [MBON](/en/series/mbon) — the sibling PS4 workspace

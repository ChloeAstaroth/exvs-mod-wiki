---
title: MBON
lang: en
category: series
order: 2
---

# MBON — Maxi Boost ON (PS4, CUSA15006)

MBON is the PS4 title whose workspace follows the VS2 workflow: **Data init → unpack → edit in a workspace → repack changed packages into a mod folder**. Every MBON format finding comes from descatal's [BoostStudio](https://github.com/descatal/BoostStudio) (reimplemented, not copied).

## How it works

| Concept | What it is |
| --- | --- |
| Game folder | The dumped game root (`CUSA15006`) or its `archives` folder. Read-only, never listed: every archive is opened by hash (`archives/XX/HASH.bin`) |
| Workspace | Your working folder holding extracted packages in route folders (e.g. `012list/character_list`) and every edit |
| Mod output folder | Mirrors the game root; repacks land at `archives/XX/HASH.bin`, default `<workspace>/_out` |

To play an edited archive, copy the mod output's `archives` folder over the game root, or point an emulator / file-redirect tool at it.

## Differences from VS2

- MBON lives in an **isolated workspace** from the VS2 code path — see [ADR 0010](/en/archive/adr/0010-mbon-gvs-isolated-workspaces).
- Editors are grouped the same way as the EXVS2 Workspace tabs; the full VS2 ↔ MBON mapping table lives in the [MBON / GVS workflow](/en/series/mbon-gvs/README).
- Every package keeps a change baseline (size, mtime, manifest digest) taken at extract and after each repack, so **Repack changes** knows what you touched.

## Read next

- [MBON / GVS (PS4) workflow](/en/series/mbon-gvs/README) — the canonical reference
- Tag [`#fhm2d`](/en/tags/?tag=fhm2d) and [`#tool`](/en/tags/?tag=tool) docs in the library
- [GVS](/en/series/gvs) — the sibling PS4 workspace

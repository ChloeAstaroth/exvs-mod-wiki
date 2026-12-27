---
title: Glossary
lang: en
category: start
order: 3
---

# Glossary

Quick definitions for the terms that show up on almost every page. Where a term has a dedicated article, follow the link.

## Games and revisions

| Term | Meaning |
| --- | --- |
| EXVS | *Mobile Suit Gundam Extreme Vs.*, the arcade / console fighting series by Bandai Namco |
| FB | *Full Boost* (PS3) — the previous generation, prioritised by descatal's BoostStudio |
| MBON | *Maxi Boost ON* (PS4, `CUSA15006`) |
| GVS | *Gundam Versus* (PS4, `CUSA08379`) |
| VS2 | *Extreme Vs. 2* — the arcade / home-port architecture this library writes as one family |
| XB / OB | *Xtreme Boost* / *Over Boost* — earlier and main revisions of the VS2 architecture. Documented together with VS2 |
| IB | *Infinite Boost* — later live-service revision. Out of scope for this wiki |

## Archives and formats

| Term | Meaning |
| --- | --- |
| FHM2D | Hash-named archive container used by the EXVS2 family; holds a file table plus sub-files |
| SSBH | Bandai Namco container family (`numdlb`, `numshb`, `nusktb`, `nuanmb`, `numatb`, `nutexb`) |
| nusktb | Skeleton definition (bones, hierarchy) |
| nuanmb | Motion / animation clip |
| numatb | Material definition (textures, parameters) |
| nutexb | Texture container |
| numdlb / numshb | Model and mesh data |
| NUD | Model format of the FB generation (BoostStudio `NudBinaryFormat`) |
| PSARC | Archive format used on PS3 titles such as FB |
| Havok HKT | Collision data (convex hulls, hit volumes) used by stages and units |
| EFXBN | Effect binary container |

## Scripting (MSC)

| Term | Meaning |
| --- | --- |
| MSC | The bytecode language the game runs unit and system logic in. Tools: `mscdec`, `msclang`, `pymsc` |
| 0c / 1c / 2c | The three MSC layers in `0.bscex` / `1.cscex` / `2.dscex` |
| syscall / `sys_XX` | Native functions exposed to MSC scripts, e.g. `sys_47`, `sys_4F`, `sys_4B` |
| `func_N` | Nth function in a decompiled `X.c`; names are positional, not stable across revisions |
| action registry | The table mapping action ids / hashes to handler functions |
| E1 / E3 | Evidence grades: E1 = static reading, E3 = verified in game. See the [evidence protocol](/en/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol) |
| hash | CRC-32 style identifier used to name archives, tables, params and fields |

## Data and combat

| Term | Meaning |
| --- | --- |
| param | Per-unit parameter table; raw param values live inside the unit package |
| speedparam | Movement / boost parameter table, consumed by MSC |
| characterparam | Character-level parameters such as cost and durability |
| cmdaction | Command-action system describing what a command does step by step |
| automata | Per-unit weapon / state machine class driving firing and form changes |
| hitbox | Collision volumes that decide whether an attack connects |
| projectile | Bullet definition (speed, trajectory, hit group, lifetime) |
| striker | Assist unit summoned by a player |
| unit id | Numeric / hashed identity of a playable unit used in lists and tables |

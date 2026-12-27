---
title: Reading paths
lang: en
category: start
order: 2
---

# Reading paths

Pick the row that matches your goal. Every imported article shows its tags at the bottom, so you can hop to the same topic from there.

| Goal | Read first | Then |
| --- | --- | --- |
| Edit numbers, unlock things, tweak lists | [exvs2-json CLI](/en/tools/exvs2-json-cli), [Param field analysis](/en/params/param_field_analysis) | [Param in-game verification checklist](/en/params/param-in-game-verification-checklist), tag `#param` |
| Change weapons, actions or system behaviour (MSC) | [MSC binary format spec](/en/msc/msc-binary-format-spec), [MSC modder operating manual](/en/msc/msc-research/msc-modder-operating-manual) | [Syscall handler table](/en/msc/exvs-msc-syscall-handler-table), function maps in `msc-research/` |
| Models, looks, textures, motion | [FHM2D name mapping](/en/formats/fhm2d-name-mapping), [FBX ↔ nusktb round trip](/en/models/fbx-blender-51-nusktb-skeleton-roundtrip) | [nuanmb in-game import layout](/en/models/nuanmb-exvs2-import-in-game-layout), [PBR map calibration](/en/models/exvs2-custom-model-pbr-map-calibration) |
| Stages and missions | [OB triad mission architecture](/en/missions/mission-research/exvs2-ob-triad-mission-architecture), [Mission node editor](/en/missions/mission-node-editor) | [Repack stage FHM2D checklist](/en/formats/checklist/repack-stage-fhm2d-checklist) |
| Port content between units | tag [`#porting`](/en/tags/?tag=porting) | [Cross-unit MSC research overview](/en/msc/msc-research/cross-unit-msc-research-overview) |
| MBON / GVS specifics | [MBON](/en/series/mbon), [GVS](/en/series/gvs) | [MBON / GVS workflow](/en/series/mbon-gvs/README) |
| Combat data: hitboxes, projectiles, strikers, cmdaction | [Hitbox research](/en/combat/hitbox-research/README), [Projectile class research](/en/combat/projectile-class-research/README), [Striker system](/en/combat/striker-research/exvs2-striker-system) | [CmdAction research](/en/combat/cmdaction-research/README) |
| Research and contributing | [MSC research entry](/en/msc/msc-research/README) | [Evidence grades and in-game audit protocol](/en/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol) |

## Three rules before you touch anything

1. **Grade your evidence.** Reading `X.c` or a table only gives you E1. Behaviour claims need E3: in-game verification. See the [evidence protocol](/en/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol).
2. **Search the falsified registry first.** Before proposing a fix that touches a hash, `func_N` or `globalN`, grep it in the [falsified negatives registry](/en/msc/msc-research/msc-falsified-negatives-registry). If it hits, the approach already failed in game.
3. **Change one thing, repack, test.** Small batches make bisecting a crash trivial instead of miserable.

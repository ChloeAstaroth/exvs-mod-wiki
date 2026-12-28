---
title: VS2
lang: en
category: series
order: 1
---

# VS2 — Extreme Vs. 2

**VS2** is the main target of this library, and the umbrella name used here for the whole architecture: every revision that shares the 0c/1c/2c layering, the SSBH container family and the param layout is documented on this page. The reference image used by the upstream project is `vsac27_Release.exe` (VS2 v27).

## Architecture at a glance

- **Unit package** — an FHM2D archive containing the unit's script layers, param tables and SSBH assets.
- **MSC layers** — `0.bscex` / `1.cscex` / `2.dscex`, referred to as **0c / 1c / 2c**. 2c is the depiction / presentation layer that modders touch most.
- **SSBH family** — `nusktb` skeletons, `nuanmb` motion, `numatb` materials, `nutexb` textures, `numdlb` / `numshb` models.
- **Param tables** — raw param inside the unit package, plus `speedparam` and `characterparam` consumed by MSC.
- **Native syscalls** — `sys_47`, `sys_4B`, `sys_4E`, `sys_4F`, `sys_53`, `sys_54`, `sys_55` … give scripts access to engine features.

## Typical loop

1. Unpack the unit (or stage) archive with exvs-mod-project — see [exvs2-json CLI](/en/tools/exvs2-json-cli) and [fhm2d-extract CLI](/en/tools/fhm2d-extract-cli).
2. Edit in the MSC workspace: decompile with `mscdec`, change the C-like source, recompile with `msclang`. Read the [MSC binary format spec](/en/msc/msc-binary-format-spec) and the [modder operating manual](/en/msc/msc-research/msc-modder-operating-manual) first.
3. Check the [syscall handler table](/en/msc/exvs-msc-syscall-handler-table) before calling anything new, and grep the [falsified registry](/en/msc/msc-research/msc-falsified-negatives-registry) for every hash you touch.
4. Repack and verify in game — static reading is only E1, an in-game run is E3. See the [evidence protocol](/en/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol).

## Where the knowledge lives

| Topic | Key articles |
| --- | --- |
| Formats | [MSC binary format spec](/en/msc/msc-binary-format-spec) · [MSC VM native semantics](/en/msc/exvs2-msc-vm-native-semantics) · [FHM2D name mapping](/en/formats/fhm2d-name-mapping) · [FHM2D rebuild pitfalls](/en/formats/example/exvs2-structure-rebuild-pitfalls) |
| Syscalls | [Handler table](/en/msc/exvs-msc-syscall-handler-table) · [`sys_47`](/en/msc/exvs-msc-syscall-47-notes) · [`sys_4B`](/en/msc/exvs-msc-syscall-4b-notes) · [`sys_4E`](/en/msc/exvs-msc-syscall-4e-notes) · [`sys_4F` native handler](/en/msc/exvs-msc-syscall-4f-native-handler) |
| Modder guides | [2c role map](/en/msc/msc-research/2c-function-role-map-for-modders) · [2c source proof walkthrough](/en/msc/msc-research/2c-source-proof-walkthrough-for-modders) · [Movement / boost workbook](/en/msc/msc-research/movement-bd-modding-workbook) |
| Params | [Param field analysis](/en/params/param_field_analysis) · [Speedparam semantic ledger](/en/params/speedparam-semantic-ledger) · [Param table binding proof](/en/params/param-table-id-file-binding-proof) |
| Models & motion | [FBX ↔ nusktb round trip](/en/models/fbx-blender-51-nusktb-skeleton-roundtrip) · [nuanmb import layout](/en/models/nuanmb-exvs2-import-in-game-layout) · [PBR map calibration](/en/models/exvs2-custom-model-pbr-map-calibration) |
| Combat | [Hitboxes](/en/combat/hitbox-research/README) · [Projectiles](/en/combat/projectile-class-research/README) · [Strikers](/en/combat/striker-research/exvs2-striker-system) · [CmdAction](/en/combat/cmdaction-research/README) |

::: warning Scope reminder
Everything on this page targets **VS2 and earlier**. Do not apply it to any later revision that is still operated as a live service.
:::

---
title: 神采飞扬的研究记录
lang: en
category: site
sidebar: false
pageClass: wide
aside: false
---

# 神采飞扬的研究记录

This is not a tutorial and not a copy-paste recipe. It is a **working notebook organised by problem**: given a symptom, decide which layer to inspect, then decide what counts as proof that a change actually took effect. The notes come from repeated experiments on unit packages of the VS2 architecture. Machine IDs, key values and frame numbers change between revisions, so treat this as a way to locate things, not as a formula.

> Scope: research on older revisions that are no longer officially operated, plus offline read-back verification. Live arcade / online revisions are outside this wiki's scope; see the disclaimer shown when you enter the site.

## Four rules that keep holding up

1. **Record the six-tuple before touching anything.** Unit ID, form, input, action key, owning package, leaf index inside that package. Miss one and the chain from an on-screen symptom back to a loose file breaks. The same number can mean a slot, an action key, a leaf index or a function address, so always ask which layer it was read from.
2. **Decide between table-driven and script-driven dispatch.** Some units route actions through a parameter table, others through registered script entry points. Check the header layout and row width, then follow the input key through `0.c` / `2.c`. Guess wrong and every later edit lands in an unrelated branch.
3. **Offline read-back and in-game behaviour are different evidence.** Read-back proves *which bytes were installed*; feel, aim direction and results screens can only be confirmed in-game. Label every conclusion accordingly — calling something "fixed" after a read-back alone is the easiest way to fool yourself.
4. **Back up, change one variable, read back.** Keep the loose files, whole package and newly added paths from before each round. That makes bisecting a regression possible and lets you tell which MOD overwrote what when merging.

## A layer map for deciding where to look

- **Scripts** (`040msc`): input gating, state machines, frame events, cancel windows, equipment visibility. `0.c` / `1.c` / `2.c` map onto the compiled layers; after rebuilding, check the function entry table, jump targets and callback pointers passed as arguments.
- **Params** (`041cpm`): unit and movement values, ammunition, projectiles, attack volumes, hit effects — and on some units the action table. **Identify a table by its field signature, never by its filename**: same-named files can have entirely different layouts across revisions, and the first field key is only a first-pass filter.
- **Motion** (`003motion`): body and part animations, action groups, part bindings. One action often drives body, gun, shield and wings at once; when swapping only the body, keep the receiver's paths and internal clip names.
- **Models** (`002chara`): skeleton, meshes, materials, equipment mapping, weapon icons, nozzle tables. A movable part and a pure effect anchor are different things — the former needs a correct parent bone and vertex influence, the latter only position, orientation and a key the script can query.
- **Presentation** (`006effect`, `090sound`): effect projects, unit sound banks, pilot voice events.
- **UI / lists** (`009gui`, `012list`): unit portraits, pilot cut-ins, selection lists, resource indices and the BGM table.

The eight-hex-digit value in a package name locates the resource; a content hash compares two copies. Action keys select animations, leaf indices fetch subfiles, and function addresses are valid only inside their own script's address space.

## Recurring problem types and how I approach them

**Weapon chains.** Start by asking whether the move comes from a table or a script, then list everything the enter / update / exit callbacks touch: action groups, equipment, projectiles, hit volumes, sounds, ammo slots. When porting a whole move, a donor and a receiver using the same key for different resources is the classic trap — allocate a new key for the imported item and reconnect references. For derivatives, walk every exit (neutral, directional, follow-up) and block self-re-entry while the action runs.

**Ammo and hits.** Changing an ammo slot means checking the slot used by the action, the ammo key registered at form init, the remaining-ammo test, the slot decremented on firing and the HUD icon index. Miss one and you get "fires but the gauge never moves" or the reverse. Multi-projectile moves should decrement only once, at the designed main event; copy a hit record if another action shares its key and needs different behaviour. When hit volumes vanish or muzzles drift, inspect the currently equipped model, anchor key, local coordinates and orientation — a static model preview will not reveal animation-induced drift.

**Forms and transformations.** Permanent enhancements must cover the whole form cycle: sortie and re-sortie through the full entry path, plus exits on firing, enhancement expiry and finisher end. For reversible transformations, walk entry → cruise → form-specific weapons → exit, syncing weapon state, loadout, ammo display, jets, sounds and skirt drives; every entry/exit route needs its own restoration.

**Motion porting and recovery.** For cross-skeleton work, map bone names, parents and rest poses, convert donor joint world transforms into local transforms relative to the target parent, use normalised quaternions and align the sign of adjacent keyframes. When merging segments, put the bone channels on one timeline and start the clip once from the script. For recovery, compare the last frame of the move with the first frame of the target idle bone by bone, and fill unwritten channels from the rest pose. Re-map later indices after deleting a leaf.

**Models and anchors.** Before adding a bone, select the complete part on the mesh (separate small bits, alternate materials, mirrored pieces) and put the pivot on the real hinge. If vertices are stored relative to an old parent bone, transform through model space into the new parent's local space. Then run a **single-axis test**: move just one part and check that small armour follows while neighbouring parts stay put. That separates "bone exists", "mesh is bound" and "the track really runs in-game".

**Effects, camera and display assets.** Derive nozzle centres and axes from geometry, then express them in the parent bone's local space; list on/off moments per action instead of scaling everything globally. Camera rows, selection grid cells, pilot portraits, voice cues and default BGM each live in their own table, and the list plus the resource index must be updated together.

**Packing and read-back.** Whole-package overwrite and an automatically generated diff are not equivalent: physical compression order and logical leaf order can differ, and a misaligned sub-patch can be packaged yet still crash. When adding or deleting leaves, update the resource tree, directory child counts, totals, terminators and later indices together. To decide whether the base release contains a package, compare names and contents against a clean baseline — a missing folder in an export proves nothing. Before distributing, run import → select → apply → read-back in a clean environment.

## My acceptance checklist

Pick what applies: ground / air, before and after a form change, ammo / empty, hit / whiff, follow-up / no follow-up, natural recovery / hit-cancelled recovery, costume variants and different maps. Leave a three-line record per round: what changed, what read-back showed, what the game showed.

## Still open

- A results screen showing all-zero player scores has been reproduced with a normal kill in the same mode; victory pose and background display fine. **No field can yet be claimed as a verified fix** — next steps are the scoring record and which player is being read.
- The trigger path for a stage-specific voice cue remains unverified: the loose tables exclude it from the general pool and no conditional record references it directly. Test that stage and a different stage separately.
- Porting across revisions still relies on comparing resource trees pair by pair; there is no reusable automatic rule for preserving receiver-only structures and dependencies.

## Read next

- [MSC binary format spec](/en/msc/msc-binary-format-spec) · [MSC VM native semantics](/en/msc/exvs2-msc-vm-native-semantics) · [Syscall handler table](/en/msc/exvs-msc-syscall-handler-table)
- [Param field analysis](/en/params/param_field_analysis) · [Param table ID / file binding proof](/en/params/param-table-id-file-binding-proof)
- [FBX ↔ nusktb round trip](/en/models/fbx-blender-51-nusktb-skeleton-roundtrip) · [nuanmb import layout](/en/models/nuanmb-exvs2-import-in-game-layout)
- [FHM2D name mapping](/en/formats/fhm2d-name-mapping) · [FHM2D rebuild pitfalls](/en/formats/example/exvs2-structure-rebuild-pitfalls)
- [Hitbox research](/en/combat/hitbox-research/README) · [Projectile classes](/en/combat/projectile-class-research/README) · [Evidence grade & in-game audit protocol](/en/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol)

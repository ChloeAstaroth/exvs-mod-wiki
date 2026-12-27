---
title: What is EXVS modding?
lang: en
category: start
order: 1
---

# What is EXVS modding?

EXVS modding means editing the data of *Mobile Suit Gundam Extreme Vs.* games so that units, weapons, actions, numbers, looks and stages behave the way you want. Like most arcade / console titles, EXVS stores its data in hash-named archives. The loop is always: **unpack → edit the files inside → repack → put the archive back (or point the game at a mod output folder)**.

## What can be edited

| Layer | What lives there | Category in this wiki |
| --- | --- | --- |
| Data tables | param / speedparam / characterparam, list tables, cost | [Param tables](/en/params/param_field_analysis) |
| Models & materials | FHM2D archives, nusktb skeletons, numatb materials, nutexb textures, nuanmb motion | [File formats](/en/library/#cat-formats) · [Models & animation](/en/library/#cat-models) |
| Scripts | MSC bytecode (`0.bscex` / `1.cscex` / `2.dscex`) drives weapons, actions and system behaviour | [MSC scripting](/en/library/#cat-msc) |
| Combat data | Hitboxes, projectiles, strikers, cmdaction | [Combat data](/en/library/#cat-combat) |
| Stages | stage / mission tables and packages | [Stages & missions](/en/library/#cat-missions) |

## What you need

- Your own game dump. This wiki never hosts the game, keys, or extracted original assets.
- The editor and CLI tools: [exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project) — a Rust + React desktop editor that ships `mscdec` / `msclang`, `exvs2-json` and `fhm2d-extract`.
- Blender for FBX model / motion round trips; optionally IDA or Ghidra for native-layer verification.
- Patience and backups: back up before editing, and verify in training mode before touching online play.

## Which games are covered

FB, MBON, GVS and VS2. **XB, OB and VS2 share one architecture** (the same 0c/1c/2c script layering and SSBH container family), so they are documented together under [VS2](/en/series/vs2). Platform, format and tooling differences between generations are compared in [Series overview](/en/series/).

::: warning Scope
This library covers **Over Boost and earlier revisions only** (FB / MBON / GVS / VS2, including XB and OB). Any revision later than OB that is still operated as a live service is out of scope: we do not publish or accept its offsets, addresses or modification methods. This matches the upstream `ACCEPTABLE_USE.md` of exvs-mod-project.
:::

## Unofficial fan resource

This wiki is unofficial and not affiliated with Bandai Namco or Sunrise. Content is imported from [exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project) docs (CC BY-NC-SA 4.0) and community work such as [descatal/BoostStudio](https://github.com/descatal/BoostStudio). Keep attribution when you reuse it.

## Next

- Pick a goal: [Reading paths](/en/start/reading-path)
- Look up a term: [Glossary](/en/start/glossary)
- Browse everything: [Library index](/en/library/)

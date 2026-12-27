---
title: FB
lang: en
category: series
order: 4
---

# FB — FULL BOOST (PS3)

FB is the PS3 generation. In this library, FB knowledge comes from descatal's [BoostStudio](https://github.com/descatal/BoostStudio), whose README states that **file formats from Full Boost are prioritised**.

## How BoostStudio documents FB

- A .NET 8 application with Console and Web builds (nightly artifacts).
- Binary formats are written down as [Kaitai Struct](https://kaitai.io/) `.ksy` specifications, then turned into C# models by `scripts/Kaitai/kscgenerate.cs`.
- That makes the `.ksy` files the most precise public FB format reference we have.

## FB binary format specs (in BoostStudio)

| Spec (`.ksy`) | What it describes |
| --- | --- |
| [Fhm.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/FhmFormat/Fhm.ksy) | FHM archive container |
| [Psarc.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/PsarcFormat/Psarc.ksy) | PSARC archive |
| [NudBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/NudFormat/NudBinaryFormat.ksy) | NUD model |
| [HitboxBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/HitboxFormat/HitboxBinaryFormat.ksy) | Hitbox definitions |
| [ProjectileBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/ProjectileFormat/ProjectileBinaryFormat.ksy) | Projectile definitions |
| [StatsBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/StatsFormat/StatsBinaryFormat.ksy) | Unit stat tables |
| [AmmoBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/AmmoFormat/AmmoBinaryFormat.ksy) | Ammo / weapon tables |
| [TblBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/TblFormat/TblBinaryFormat.ksy) | Generic tables |
| [ListInfoFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/ListInfoFormat/ListInfoFormat.ksy) | List metadata |
| [VbnBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/VbnFormat/VbnBinaryFormat.ksy) | VBN data |
| [AssetFilesBinaryFormat.ksy](https://github.com/descatal/BoostStudio/blob/main/src/Core/Domain/BinaryFormats/AssetFilesFormat/AssetFilesBinaryFormat.ksy) | Asset file list |

The short descriptions above are a reading aid assembled from folder and file names — field-level truth lives in each `.ksy`.

## Status in this library

This wiki currently has **no dedicated FB research articles**; the FB row is served by BoostStudio and its specs. If you work on FB, you are exactly the contributor this section needs — see [Contributing](/en/contributing) and open a page under `wiki/site/series/` or a new category.

## Read next

- [BoostStudio on GitHub](https://github.com/descatal/BoostStudio) — sources, issues and builds
- [Series overview](/en/series/) — how FB compares with MBON, GVS and VS2
- [File formats](/en/library/#cat-formats) — SSBH / FHM2D / Havok notes that originate on the VS2 side

---
title: Tools & downloads
lang: en
category: site
order: 10
---

# Tools & downloads

## Upstream tools (get them from the official releases)

| Tool | What it is | Where to get it |
| --- | --- | --- |
| [exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project) | Research editor for EXVS2 OB and earlier: MSC decompile / recompile, binary formats, models, motion, pack / repack. Ships `mscdec`, `msclang`, `exvs2-json`, `fhm2d-extract` | [GitHub Releases](https://github.com/kjjkjjzyayufqza/exvs-mod-project/releases) |
| [BoostStudio](https://github.com/descatal/BoostStudio) | descatal's EXVS modding toolbox (.NET 8), prioritising FB formats | [Console build](https://nightly.link/descatal/BoostStudio/workflows/cicd/main/BoostStudio.Console-win-x64.zip) · [Web build](https://nightly.link/descatal/BoostStudio/workflows/cicd/main/BoostStudio.Web-win-x64.zip) |
| [Blender](https://www.blender.org/) | Model / motion FBX round trips | blender.org |

Tool usage notes live in the [Tooling](/en/library/#cat-tools) category — start with [exvs2-json CLI](/en/tools/exvs2-json-cli) and [fhm2d-extract CLI](/en/tools/fhm2d-extract-cli).

## Hosted on this wiki

- **Offline docs bundle** — each release attaches the built static site as `exvs-mod-wiki-dist.zip` to the [GitHub Releases](https://github.com/exvs2mod/exvs-mod-wiki/releases) page. Unzip and serve it with any static server (some features such as search need HTTP, not `file://`).
- **Community mods showcase** — empty for now. Register yours with a pull request that adds one row below.

### Community mods

| Name | Series | Author | Notes | Link | License |
| --- | --- | --- | --- | --- | --- |
| _Your mod could be here_ | | | | | |

To register: publish your mod as a GitHub Release (or a stable page) and open a PR editing this table. Include what it changes, which series it targets, and its license.

## What this wiki does not host

Game executables and keys, original extracted assets (model / audio / text dumps), and bundles that redistribute copyrighted game content. Only documentation, tool links and community-made content belong here.

## Build this site locally

```bash
npm install
npm run dev      # local preview with hot reload
npm run build    # static output in dist/
```

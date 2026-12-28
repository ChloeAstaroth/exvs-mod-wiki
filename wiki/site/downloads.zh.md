---
title: 工具与资源下载
lang: zh
category: site
order: 10
---

# 工具与资源下载

## 上游工具（只建议从官方发布渠道获取）

| 工具 | 是什么 | 获取方式 |
| --- | --- | --- |
| [exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project) | EXVS2 OB 及更早版本的研究用编辑器：MSC 反编译 / 重编译、二进制格式、模型、动作、打包 / 重打包。内置 `mscdec`、`msclang`、`exvs2-json`、`fhm2d-extract` | [GitHub Releases](https://github.com/kjjkjjzyayufqza/exvs-mod-project/releases) |
| [BoostStudio](https://github.com/descatal/BoostStudio) | descatal 的 EXVS 系列改模工具箱（.NET 8），优先支持 FB 格式 | [Console 构建](https://nightly.link/descatal/BoostStudio/workflows/cicd/main/BoostStudio.Console-win-x64.zip) · [Web 构建](https://nightly.link/descatal/BoostStudio/workflows/cicd/main/BoostStudio.Web-win-x64.zip) |
| [Blender](https://www.blender.org/) | 模型 / 动作的 FBX 往返 | blender.org |

工具用法见[工具链](/library/#cat-tools)分类——先从 [exvs2-json CLI](/tools/exvs2-json-cli) 和 [fhm2d-extract CLI](/tools/fhm2d-extract-cli) 看起。

## 本站提供

- **离线文档包**：每次发布会在 [GitHub Releases](https://github.com/exvs2mod/exvs-mod-wiki/releases) 附上构建好的静态站压缩包 `exvs-mod-wiki-dist.zip`。解压后用任意静态服务器托管即可离线浏览（搜索等功能需要 HTTP 环境，直接 `file://` 打开会受限）。
- **社区 MOD 展示区**：目前为空，欢迎提 PR 登记第一条。

### 社区 MOD 登记表

| 名称 | 适配系列 | 作者 | 说明 | 链接 | 许可 |
| --- | --- | --- | --- | --- | --- |
| _等你来填第一行_ | | | | | |

登记方式：把你的 mod 发布为 GitHub Release（或一个稳定页面），然后提 PR 编辑这张表。请写清楚改了什么、适配哪个系列、采用什么许可。

## 本站不托管什么

游戏本体与密钥、从游戏提取的原始资源（模型 / 音频 / 文本 dump）、以及再分发版权素材的整合包。这里只放文档、工具链接与社区自制内容。

## 自己构建本站

```bash
npm install
npm run dev      # 本地预览（热重载）
npm run build    # 生成静态站到 dist/
```

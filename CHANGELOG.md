# Changelog

## 0.2.6 — 2026-12-28（已部署）

- **新增双语投稿入口** `wiki/site/submit.zh.md` / `submit.md`（`/submit`、`/en/submit`）：站内表单（类型、系列、标题、署名、概要、下载/资料链接、许可与两项确认），本地校验后生成预填 GitHub Issue 链接并支持一键复制投稿正文；纯前端，无后端或从访客收集的数据。
- 新增 `.github/ISSUE_TEMPLATE/submission.yml`（自动打 `submission` / `needs-review` 标签）、`config.yml` 投稿入口、`.vitepress/theme/components/SubmissionForm.vue`；新增 `wiki/public/submissions.json` 作为「已收录投稿」列表数据源，审核通过的条目加一行即会在网页显示，并在 `CONTRIBUTING.md` 写明维护者审核步骤。
- 导航、侧栏「站点」分组、首页按钮与联系页加入投稿入口；`new-page.yml` 的 VS2 选项移除 XB/OB 字样，仅保留 `VS2`。
- 已 `npm run build` 验证（252 页、无死链），部署 ESA Pages 生产版本 `1798452971998567873`；线上实测 `/submit`、`/en/submit`、`/submissions.json` 与首页均 200，表单与「已收录投稿」区块渲染正常；改动已同步至 GitHub 仓库。

## 0.2.5 — 2026-12-27（已部署）

- **「模型与动画」侧栏新增首条**：`wiki/pages/models/zaku2j-melee-motion-naming.md`（中文）与 `.en.md`（英文），标题「多安扎古格斗动作命名对照」/「Zaku II Julio Melee Motion Naming Reference」，设置 `order: 0` 排在该分组第一位（分组条目 11 → 12）。
- 内容来自 `C:\Users\25796\Documents\ChatGPT\EXVS\TLS\zaku2j_lookup\格斗动作命名对照.md`：机体 `001gundam_007zaku2j_001`、动作包 `0x2F9524C8` 的缩写表、动作名与招式对照、后缀/数字规律与核对依据；按站点约定将展示文案中的 `EXVS2 OB` 归一为 `VS2`（原文链接保留），并补范围提示。
- 已构建并部署 ESA Pages，生产版本 `1798377575925956020`；正式域名 `https://exvs2mod.online/models/zaku2j-melee-motion-naming` 与英文页均 200，侧栏首位与新页面表格核对通过。

## 0.2.4 — 2026-12-26（已部署）

- **下载页**：EXVS2modtools 行补上真实仓库链接 `https://github.com/ChloeAstaroth/EXVS2MODTOOLS`，「获取方式」指向其 Releases，移除「链接待补充」（中英文）。
- **新增双语联系页** `wiki/site/contact.zh.md` / `.md`（`/contact`、`/en/contact`）：只列用户 GitHub 主页、EXVS2MODTOOLS 仓库与 Issues，说明可联系的事项（纠错、工具问题、版权/移除请求）；导航与侧栏「站点」分组新增入口。
- 免责声明第七节的「联系」改为指向 `/contact` 的可点击链接并加样式；右上角 GitHub 图标改为 `https://github.com/ChloeAstaroth`；`site.config.json` 新增 `contact.github`，`repo.owner` 改为 `ChloeAstaroth`（wiki 仓库尚未创建，页脚「编辑此页」链接待推送后生效）。
- 已构建并部署 ESA Pages，生产版本 `1798291870865696055`，预览 token 至 22:31；线上实测首页、联系页、下载页均 200，链接与文案正确。
- **域名绑定进展**：`ListSites` 查到站点 `exvs2mod.online` 仍为 `pending`（CNAME 接入，`VerifyCode=verify_3ef47faaf6d29db75f20265ff64a4bb7`，`CnameZone=a1.initnn.com`）；`domain add` 返回 `ActiveSiteNotExist`，子账号调用云解析 API 返回 `Forbidden.RAM`，公共 DNS 查域名为 NXDOMAIN。需用户先在注册商处添加 `_esaauth` TXT 并确认域名 NS 生效。

## 0.2.3 — 2026-12-26（已部署）

- 将 0.2.1 / 0.2.2 的本地改动一并发布到 ESA Pages 生产环境：知识库「神采飞扬的研究记录」按钮、双语研究记录页、修复后的免责声明弹窗。
- 生产版本 `1798290683253642051`（`deployments list` 已确认为 Active）；预览 token 有效期至当日 22:12。
- 线上实测：首页 200、主题 chunk 含 `#layout-top` 挂载与「我已阅读并同意」文案、无头浏览器 DOM 中出现 `exvs-disclaimer-mask` 与播放器；`/research-notes` 200 且标题正确；两首 mp3 可访问。
- 部署踩坑：`esa-cli` 的 `ApiService` 走 openapi-client 默认 `readTimeout: 3000`，`CreateRoutineWithAssetsCodeVersion` / `GetRoutineCodeVersionInfo` 均超时，导致版本创建后卡在 build undefined。已在本地 npx 缓存副本 `dist/libs/apiService.js` 的 Config 加 `readTimeout: 30000, connectTimeout: 10000`（原文件备份为 `apiService.js.bak`），重新完整 `deploy --assets` 后一次成功。仅影响本机 CLI。

## 0.2.2 — 2026-12-26（本地，未上传；已于 0.2.3 部署）

- **修复免责声明弹窗始终不显示**：VitePress 默认 `Layout` 只渲染具名插槽，没有默认 `<slot />`；原先 `<DisclaimerModal />` 写在 `<Layout>` 的默认子节点里被静默丢弃（0.2.0 线上版本同样未生效）。现改挂 `#layout-top` 插槽，组件内 Teleport 到 body 的行为不变。
- 重新构建并用无头浏览器实测：DOM 中出现 `exvs-disclaimer-mask`、「免责声明」标题与「我已阅读并同意」按钮；音乐播放器、研究记录按钮均正常。
- 采用 `cleanUrls: false`，按钮等无后缀链接由 VitePress 前端路由自动补 `.html`，站内点击不受影响。
- 按要求**暂不部署 ESA Pages**；线上仍是 0.2.0，弹窗修复需后续部署才生效。

## 0.2.1 — 2026-12-26（本地，未上传）

- **知识库总览页新增按钮「神采飞扬的研究记录」**（`LibraryGrid.vue` + `custom.css`）：中英文页分别指向 `/research-notes`、`/en/research-notes`。
- **新增双语研究记录页** `wiki/site/research-notes.zh.md` / `.en.md`：按四条原则、分层地图、问题切入点、验收清单、未定论事项重新组织，串联站内 10 余篇相关文档；内容基于用户提供的本地 md 重写归纳，**不照搬原文**（16 字连续重合约 2%，仅剩技术名词）。
- 已本地构建验证（新页面、按钮与 22 条站内链接全部有效）；按要求**暂不部署 ESA Pages**。

## 0.2.0 — 2026-12-26

- **全站新增免责声明弹窗**（`DisclaimerModal.vue`，挂在 `Layout.vue` 默认插槽、Teleport 到 body，z-index 3000）：首次打开任意页面弹出八节完整免责声明（来源为用户提供的 `deepseek_txt` 文本），锁滚动；必须点「我已阅读并同意」后才能浏览（同意状态存 `localStorage` 键 `exvs-disclaimer-v2026-12-26`）；点「不同意，离开」则保持遮罩并提示必须同意，可点「重新阅读」。移动端全屏显示。
- 重新构建并部署 ESA Pages 生产环境（预览 token 至当日 20:23）。

## 0.1.9 — 2026-12-26

- **导航栏右上角新增音乐播放器**（GitHub 图标右侧，`#nav-bar-content-after` 插槽，`MusicPlayer.vue`）：上一首 / 播放·暂停 / 下一首 / 音量滑条；默认音量 8%（很轻），音量记入 `localStorage`；播完自动切下一首；移动端（<768px）隐藏。
- 曲目两首，放在 `wiki/public/music/`（构建复制到 `dist/music/`）：`departures-instrumental.mp3`（EGOIST — Departures 〜あなたにおくるアイの歌〜 Instrumental）、`tong-poo.mp3`（坂本龍一 — Tong Poo）。
- 重新构建并部署 ESA Pages 生产环境（预览 token 至当日 19:40）。

## 0.1.8 — 2026-12-26

- **下载页**（中 / 英）删除「本站提供」整节（离线文档包、社区 MOD 展示区、社区 MOD 登记表）与「自己构建本站」整节；只保留「上游工具」表与「本站不托管什么」。
- 重新构建并部署 ESA Pages 生产环境（预览 token 至当日 19:30）。

## 0.1.7 — 2026-12-26

- **下载页「上游工具」表**（中 / 英）新增第一行 **EXVS2modtools**（VS2 及更早版本的研究用编辑器：MSC 反编译 / 重编译、二进制格式、模型、动作、打包 / 重打包，内置 `mscdec`、`msclang`、`exvs2-json`、`fhm2d-extract`）；获取方式暂写「GitHub Releases（链接待补充）」，待提供仓库地址后补链接。
- 重新构建并部署 ESA Pages 生产环境（预览 token 至当日 19:22）。

## 0.1.6 — 2026-12-26

- **全站把工具名 `exvs-mod-project` / `EXVS Mod Project` 改为 `EXVS2MODTOOLS`**（246 个源文件、262 处）：手写页（VS2 典型链路、什么是 EXVS MOD、系列总览）、导入文档正文与 `source:` 路径、`LibraryGrid` / `PageFooter` 组件文案、README / NOTICE / LICENSE-DOCS。
- `scripts/import-docs.mjs`：`SRC_PREFIX` 改为 `EXVS2MODTOOLS/docs/`，`TERM_RULES` 新增旧名 → `EXVS2MODTOOLS` 归一化（URL 匹配仍按上游原仓库名），重跑 `npm run import` 不会带回旧名。
- 重新构建并部署 ESA Pages 生产环境（版本 `1798279777574631876`）。

## 0.1.5 — 2026-12-26

- **VS2 系列页**（中 / 英）删除正文末尾「上游项目使用的参考镜像是 `vsac27_Release.exe`（VS2 v27）。」一句（连同线上旧版里的「旧称 XBoost / Over Boost（VS2 v27）」表述）；其余段落不动。
- 重新构建并部署 ESA Pages 生产环境（版本 `1798277598657529674`）。

## 0.1.4 — 2026-12-26

- **参与贡献页**（中 / 英）内容整体清空，只留一行「神采飞扬和每个支持我的人」（英文页为 `神采飞扬 and everyone who supports me`）。
- **致谢与许可页**：删除内容来源表中的 exvs-mod-project 行，改为 `神采飞扬 — 本站的搭建、整理与维护`；删除「源仓库记录的其它上游署名」中的「源仓库」措辞，许可段里去掉 exvs-mod-project / PolyForm Shield 表述，改为「上游程序（BoostStudio、ssbh_lib 等）沿用各自许可；本库不重新分发其代码」。
- 重新构建（248 页 / 1544 文件）并部署 ESA Pages 生产环境（版本 `1798276983146450374`）。

## 0.1.3 — 2026-12-26

- **移除上游作者账号名**（作者要求不在本站出现）：全站源码与构建产物中该账号名出现 0 次。
  - 手写页（致谢、GVS 页、系列总览、什么是 EXVS MOD、下载页）与 `scripts/taxonomy.mjs` 的 GVS 描述改为「项目本身 / 项目方」，删除指向个人主页的链接；`README.md`、`LICENSE-DOCS.md`、`NOTICE`、`CHANGELOG.md`、`site.config.json` 同步清理。
  - `scripts/import-docs.mjs` 新增 `AUTHOR_SCRUB` / `scrubAuthor()`：GitHub / BuyMeCoffee 链接、`com.<handle>.exvsmod` 包名、fork 路径、`C:\Users\<handle>\...` 本地路径、正文与标题中的账号名全部替换；以后重跑 `npm run import` 也不会带回来。
  - 导入页 `source:` 从 GitHub URL 改为仓库相对路径（`exvs-mod-project/docs/…`）；`PageFooter.vue` 对非 URL 的 source 渲染为纯文本（带省略号与 tooltip），不再生成外链。
- **下载页**删除「exvs-mod-project」工具行（保留 BoostStudio / Blender 两行及工具链分类入口）。
- 重新导入并构建（248 页 / 1544 文件），部署 ESA Pages 生产环境（版本 `1798276162906221400`）。

## 0.1.2 — 2026-12-26

- 全站统一以 **VS2** 统称整套架构，去掉 XB / OB 的独立叫法：
  - 手写页（首页、系列总览、VS2 / MBON / GVS 页、入门、术语表、下载、贡献、致谢、阅读路线）与 `scripts/taxonomy.mjs` 的系列/分类描述全部改写；术语表删除 `XB / OB` 行，VS2 行改为「整套架构的统一称呼」。
  - `scripts/import-docs.mjs` 新增术语归一化 `TERM_RULES` / `normalizeTerms()`：只改正文与标题，保护行内代码、代码块、URL、链接目标与 Windows 路径；`Over Boost` / `OverBoost` / `Xtreme Boost` / 独立的 `XB`、`OB` → `VS2`，`OB v27` → `VS2 v27`，`XB / OB` 等并列写法合并为 `VS2`。
  - 两个带 `ob` 的文件改名：`exvs2-ob-triad-mission-architecture` → `exvs2-triad-mission-architecture`、`legacy-1011-vs-ob-v27` → `legacy-1011-v27`（站内链接已同步）。
- 重新导入并构建（248 页），部署到 ESA Pages 生产环境。

## 0.1.1 — 2026-12-26

- 新增 `esa.jsonc`：`assets.directory=./dist`、`notFoundStrategy=404Page`，供 ESA 函数和 Pages（免费版）直接托管。
- `DEPLOY.md` 改版：路线 A 改为 **ESA 函数和 Pages**（免费版 0 元/月、100 Credits、2000 文件 / 25MB 单文件 / 1024MB 包、本地上传 200MB 上限；流量走站点套餐 50GB），列出控制台本地上传 / ESA CLI / GitHub 导入三种入口；OSS 方案降为路线 B。
- `exvs-mod-wiki-dist.zip` 用正斜杠重新打包（1544 文件 / 35.1MB），修复 Windows 压缩产生的反斜杠路径导致 OSS/Pages 解压错位的问题。

## 0.1.0 — 2026-12-26

- 首次发布：VitePress 双语静态 Wiki（zh 默认 / en `/en/`）。
- 导入 `exvs-mod-project` 的 `docs/` 共 **234 篇**研究文档（排除 agent-sessions / superpowers 等内部流程文档），按 12 个分类归位，重写站内链接与附件引用，每页保留 `source:` 原始出处。
- 手写 14 个页面 × 中英：首页、什么是 EXVS MOD、阅读路线、术语表、系列总览、VS2、MBON、GVS、FB、知识库总览、标签页、下载、参与贡献、致谢与许可。
- 标签体系：25 个受控标签（`TAG_VOCAB`）自动打标，跨分类聚合；`/tags/` 支持关键词 + 标签筛选。
- 双语机制：`X.md` + `X.zh.md` / `X.en.md` 同目录配对；缺译页面回退原文并显示「待翻译 + 认领翻译」横幅（当前 zh 105/248、en 157/248）。
- 站点能力：本地搜索（CJK 单字 + 双字分词）、系列卡片、分类卡片、页脚标签/系列/出处/编辑链接、sitemap、404。
- 社区流程：issue 模板（纠错 / 翻译 / 新页或 MOD 登记）、PR 模板、`npm run new` 脚手架、CONTRIBUTING 中英双语页。
- 部署：`build.yml`（CI + release 离线包）与 `deploy-aliyun.yml`（rclone 同步 dist 到 OSS，未配 secrets 自动跳过）；DEPLOY.md 覆盖 OSS+ESA 与 ESA Pages 两条路线、备案、缓存、用量封顶与验收清单。

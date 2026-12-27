# EXVS Mod Wiki

高达 EXVS 系列（**FB / MBON / GVS / VS2**）改模知识库 —— 中英双语、证据优先、社区共建的静态 Wiki。
Gundam Extreme Vs. modding knowledge library, bilingual (zh / en), built with VitePress.

- 线上地址（规划）：<https://exvs2mod.online>
- 上游知识来源：[kjjkjjzyayufqza/exvs-mod-project](https://github.com/kjjkjjzyayufqza/exvs-mod-project)（docs，CC BY-NC-SA 4.0）与 [descatal/BoostStudio](https://github.com/descatal/BoostStudio)
- 覆盖范围：**Over Boost 及更早修订**（FB / MBON / GVS / VS2，含 XB / OB）。XB、OB 与 VS2 同架构，统一写在 VS2 之下。

## 当前内容

| 项目 | 数量 |
| --- | --- |
| 导入的研究文档 | 234 篇（来自 exvs-mod-project `docs/`） |
| 手写双语核心页 | 14 个页面 × 中英 |
| 知识分类 | 12 个（入门 / 系列 / 文件格式 / MSC / 模型与动画 / 参数表 / 战斗数据 / 机体研究 / 关卡舞台 / 工具链 / 逆向笔记 / 研究存档） |
| 标签 | 25 个受控标签，跨分类聚合 |

## 快速开始

```bash
npm install
npm run dev         # 本地预览（先装配 .site/ 再启动 VitePress）
npm run build       # 生成静态站到 dist/
npm run preview     # 预览构建产物
```

其它脚本：

```bash
npm run assemble                                   # 只做 wiki/ -> .site/ 的双语装配
npm run import -- --src "J:/WORK/EXVS/docs"        # 从 exvs-mod-project docs 重新导入（会覆盖 wiki/pages 与 wiki/assets）
npm run new -- --slug=msc/my-topic --category=msc --lang=zh --title="我的主题"
```

## 目录结构

```
wiki/                     ← 唯一需要编辑的内容目录（规范源，git 追踪）
  pages/<category>/…      ← 导入的研究文档（原路径保留，source: 指向原仓库）
  site/<path>.md          ← 手写页面（首页、入门、系列、下载、贡献、致谢…）
  site/<path>.zh.md / .en.md ← 另一语言的译文（与原文同目录）
  assets/<category>/…     ← 文档引用的 CSV / JSON / HTML 附件
  public/…                ← 站点级静态文件（logo.svg 等）
scripts/
  taxonomy.mjs            ← 分类、系列、标签词表（分类/标签只改这里）
  import-docs.mjs         ← 上游 docs 导入器（链接重写、资源打包、frontmatter 生成）
  assemble.mjs            ← wiki/ -> .site/ 装配 + manifest
  new-page.mjs            ← 新页面脚手架
.vitepress/               ← 主题、配置、自定义组件（SeriesGrid / LibraryGrid / TagsExplorer …）
.github/                  ← Actions 与 issue / PR 模板
.site/  dist/             ← 生成物（已 gitignore）
```

### 双语规则（重要）

- 一个页面一种语言：`foo.md` 的 `lang:` 声明它是哪种语言；另一语言写成同目录下的 `foo.zh.md` 或 `foo.en.md`。
- 没有译文的页面照样能访问：站点显示原文，并在顶部挂出「待翻译」横幅，附「认领这篇翻译」链接。
- 译文缺失统计：`npm run assemble` 会打印 `translated pages: zh x/y, en x/y`。

### 标签与分类

- 分类固定 12 个，定义在 `scripts/taxonomy.mjs` 的 `CATEGORIES`。
- 标签是受控词表 `TAG_VOCAB`，自动导入时按文件名 / 标题匹配生成；手写页在 frontmatter 里显式写 `tags: [msc, syscall]`。
- `series:`（vs2 / mbon / gvs / fb）与标签分开记录，用于系列筛选与页脚徽标。

## 参与贡献

见 [CONTRIBUTING.md](CONTRIBUTING.md) 或站点上的 `/contributing` 页面。三种方式：提 Issue、提 PR 改 Markdown、认领翻译。

## 部署

见 [DEPLOY.md](DEPLOY.md)：GitHub 建仓 → Actions 构建 → 阿里云 OSS 静态托管 + ESA 边缘安全加速（含备案与用量封顶说明）；也写了免 OSS 的 ESA Pages 路线。

## 许可

- `wiki/` 下的文档内容：**CC BY-NC-SA 4.0**（见 `LICENSE-DOCS.md`）
- 站点代码（`scripts/`、`.vitepress/`、配置、Actions）：**MIT**（见 `LICENSE`）
- 上游工具与文档归各自作者所有，详见站点 `/credits` 与 `NOTICE`

非官方爱好者项目，与万代南梦宫、日升无关。不托管游戏本体、密钥或提取出的原始资源。

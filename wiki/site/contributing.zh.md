---
title: 参与贡献
lang: zh
category: site
order: 11
---

# 参与贡献

本站全部内容都是 GitHub 仓库里的 Markdown。不跑本地环境也能出力——从轻到重有三种方式。

## 1. 提 Issue

- **纠错 / 错别字** —— 用 *Docs fix* 模板，附上页面链接。
- **求翻译** —— 用 *Translation* 模板，写明页面与目标语言。
- **提新页面或登记 MOD** —— 用 *New page / mod* 模板，附上出处或实机证据。
- **认领翻译或空白主题** —— 在 issue 下留言「我来」，维护者会打上 `claimed` 标签。

## 2. 提 Pull Request

```bash
# 先在 GitHub 上 fork
git clone https://github.com/<你的用户名>/exvs-mod-wiki.git
cd exvs-mod-wiki
npm install
npm run dev      # 本地预览 http://localhost:5173
```

| 位置 | 放什么 |
| --- | --- |
| `wiki/pages/<分类>/…` | 导入的研究文档（一文一页，`source:` 保留原始路径） |
| `wiki/site/<路径>.md` | 手写页面：入门、系列页、下载、政策页 |
| `wiki/assets/<分类>/…` | 页面引用的附件（CSV、JSON、HTML 导出），正文里用 `/assets/…` 链接 |
| `wiki/public/…` | 站点级文件（logo、手写页用图），以 `/` 为根访问 |
| `scripts/`、`.vitepress/` | 站点管线与主题，一般不需要动 |

### Frontmatter 规范

每个页面开头是 YAML frontmatter：

```yaml
---
title: 侧边栏和 <title> 显示的标题
lang: zh            # zh | en —— 本文件的语言
category: msc       # start | series | formats | msc | models | params | combat | units | missions | tools | reverse | archive | site
tags: [msc, syscall]
series: [vs2]       # vs2 | mbon | gvs | fb
source: https://…   # 可选，导入文档的原始出处
---
```

- **标签**取自 `scripts/taxonomy.mjs` 的 `TAG_VOCAB`。从里面选；没有合适的就提 PR 新增。
- **系列**与标签分开：一篇文档可以带 `gvs` 标签，同时 `series: [gvs]`。

### 翻译约定

译文与原文件放在同一目录：原文件 `foo.md` 的中文版叫 `foo.zh.md`，英文版叫 `foo.en.md`（原文件自己的 `lang:` 声明它是哪种语言）。某种语言还没有对应文件时，站点会显示原文并挂出「待翻译」横幅——很适合练手。

翻译时：代码块、hash、标识符一律不动；不要顺手改技术结论；`title` 译成目标语言，`tags` / `series` 保持一致。

### 新增一页

```bash
npm run new -- --slug=msc/my-topic --category=msc --lang=zh --title="我的主题"
```

会在 `wiki/pages/msc/my-topic.md` 生成带 frontmatter 的骨架。写完 `npm run build` 过一遍再提 PR。

### PR 标题与审阅标签

- 标题示例：`docs(msc): 解释 sys_47 窗口时序` / `translate: 2c 职责图译成英文` / `fix: 修正 MBON 页死链`
- 维护者用标签标记任务状态，方便认领：`needs-translation`、`translation`、`needs-verification`、`needs-review`、`new-page`、`typo`、`mod-submission`、`good-first-issue`。
- 推送前跑一次 `npm run build`：站内死链会让构建直接失败，能提前发现改坏的链接。

## 3. 内容准则

1. **范围**：FB / MBON / GVS / VS2（含 XB、OB）。不收录针对晚于 OB、仍在运营版本的内容。
2. **证据**：写清依据——静态阅读算 E1，实机跑通才算 E3。未验证的结论必须标明，见[证据分级与实机审计协议](/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol)。
3. **不放二进制、不放 dump**：禁止提交游戏可执行文件、密钥或提取出的原始资源。
4. **署名**：导入文档保留 `source:` 与 CC BY-NC-SA 4.0 许可；你的原创贡献也以同一许可发布。
5. **一文一主题**，标题写清楚，不必模仿导入文档的命名风格。

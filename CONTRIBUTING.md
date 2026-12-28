# Contributing

Thanks for helping grow the EXVS modding knowledge base. The full bilingual guide lives on the site:

- 中文：<https://exvs2mod.online/contributing>
- English: <https://exvs2mod.online/en/contributing>
- 本地文件：`wiki/site/contributing.zh.md` / `wiki/site/contributing.md`

## TL;DR

1. **Docs fix / translation / new page / mod submission** → open an issue using the templates in `.github/ISSUE_TEMPLATE/`.
2. **Direct edit** → fork, edit Markdown under `wiki/`, then:

   ```bash
   npm install
   npm run dev      # preview
   npm run build    # must pass (dead links fail the build)
   ```

3. **Where files go**
   - `wiki/pages/<category>/…` — imported research docs
   - `wiki/site/<path>.md` — hand-written pages
   - Translation of `foo.md` → `foo.zh.md` or `foo.en.md` in the same folder
4. **Frontmatter**: `title`, `lang` (`zh`|`en`), `category`, optional `tags` (from `TAG_VOCAB` in `scripts/taxonomy.mjs`), `series` (`vs2`|`mbon`|`gvs`|`fb`).
5. **Rules**: scope is OB and earlier only (FB / MBON / GVS / VS2); mark unverified claims as E1; never commit game binaries, keys or dumps; keep attribution for imported docs.

Useful labels: `needs-translation`, `translation`, `claimed`, `needs-verification`, `needs-review`, `new-page`, `typo`, `submission`, `accepted`, `declined`, `mod-submission`, `good-first-issue`.

## Reviewing submissions / 投稿审核（维护者）

Submissions arrive as Issues with the `submission` label (via the form at `/submit`). After checking scope, license, credit and link validity:

- **Knowledge docs / translations / fixes** → add or update Markdown under `wiki/pages/` or `wiki/site/` (with `wiki/site/*.zh.md` / `*.en.md` pairing for bilingual pages).
- **Accepted mods and all accepted entries** → append one object to `wiki/public/submissions.json`; the `/submit` page reads this file at build time and lists accepted entries automatically:

  ```json
  {
    "title": "中文标题",
    "titleEn": "English title (optional)",
    "kind": "MOD 作品 / Mod release",
    "series": "VS2",
    "author": "作者署名",
    "date": "2026-12-28",
    "summary": "一句简介",
    "summaryEn": "One-line summary (optional)",
    "url": "https://github.com/.../releases/...",
    "page": "/models/..."
  }
  ```

  `page` is an optional in-site doc URL; `url` is the external download / source link. Provide at least one.
- Run `npm run build`, deploy to ESA Pages, then label the Issue `accepted` and close it (or `declined` with a reason). Rejected submissions are never added to the site.

By contributing you agree your content is published under CC BY-NC-SA 4.0.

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
5. **Rules**: scope is OB and earlier only (FB / MBON / GVS / VS2 incl. XB, OB); mark unverified claims as E1; never commit game binaries, keys or dumps; keep attribution for imported docs.

Useful labels: `needs-translation`, `translation`, `claimed`, `needs-verification`, `needs-review`, `new-page`, `typo`, `mod-submission`, `good-first-issue`.

By contributing you agree your content is published under CC BY-NC-SA 4.0.

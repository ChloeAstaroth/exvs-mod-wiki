---
title: Contributing
lang: en
category: site
order: 11
---

# Contributing

Everything here is Markdown in a GitHub repository. You do not need to run the site to help — three ways in, from lightest to heaviest.

## 1. Open an issue

- **Fix a mistake / typo** — use the *Docs fix* template, link the page.
- **Ask for a translation** — use the *Translation* template, name the page and language.
- **Suggest a new page or a mod** — use the *New page / mod* template with sources or evidence.
- **Claim a translation or an empty topic** — comment on an issue saying "I'll take this". Maintainers add the `claimed` label.

## 2. Send a pull request

```bash
# fork the repo on GitHub first
git clone https://github.com/<your-name>/exvs-mod-wiki.git
cd exvs-mod-wiki
npm install
npm run dev      # preview at http://localhost:5173
```

| Where | What goes there |
| --- | --- |
| `wiki/pages/<category>/…` | Imported research docs (one per article, original source path kept in `source:`) |
| `wiki/site/<path>.md` | Hand-written pages: start here, series pages, downloads, policy pages |
| `wiki/assets/<category>/…` | Files referenced by a page (CSV, JSON, HTML exports); link them as `/assets/…` |
| `wiki/public/…` | Site-level files (logo, images used by hand-written pages), served from `/` |
| `scripts/`, `.vitepress/` | Site pipeline and theme. Usually no need to touch |

### Frontmatter

Every page starts with YAML frontmatter:

```yaml
---
title: Page title shown in sidebar and <title>
lang: en            # zh | en — language of this file
category: msc       # start | series | formats | msc | models | params | combat | units | missions | tools | reverse | archive | site
tags: [msc, syscall]
series: [vs2]       # vs2 | mbon | gvs | fb
source: https://…   # optional, for imported docs
---
```

- **Tags** come from the controlled vocabulary in `scripts/taxonomy.mjs` (`TAG_VOCAB`). Pick from it; propose a new tag in a PR if nothing fits.
- **Series** is separate from tags: a doc can be tagged `gvs` while also carrying `series: [gvs]`.

### Translations

A translation lives next to the original: for `foo.md`, the Chinese version is `foo.zh.md` and the English version is `foo.en.md` (the base file's own `lang:` says which language it is). When a language has no file, the site shows the original with a "translation pending" banner — an easy thing to pick off.

Rules of thumb: keep code blocks, hashes and identifiers untouched; do not change technical claims while translating; add the same `title` translated, keep `tags` / `series`.

### Adding a new page

```bash
npm run new -- --slug=msc/my-topic --category=msc --lang=en --title="My topic"
```

This scaffolds `wiki/pages/msc/my-topic.md` with frontmatter. Then edit, run `npm run build`, and open a PR.

### PR titles and review labels

- Title: `docs(msc): explain sys_47 window timing` / `translate: port 2c role map to zh` / `fix: broken link in MBON page`
- Maintainers label PRs so tasks can be found: `needs-translation`, `translation`, `needs-verification`, `needs-review`, `new-page`, `typo`, `mod-submission`, `good-first-issue`.
- Run `npm run build` before pushing — the build fails on dead internal links, which catches broken rewrites early.

## 3. Content rules

1. **Scope.** FB / MBON / GVS / VS2 (incl. XB, OB). Nothing targeting revisions later than OB that are still operated live.
2. **Evidence.** Say how you know: static reading is E1, an in-game run is E3. Unverified claims must be marked as such — see the [evidence protocol](/en/msc/msc-research/msc-evidence-grade-and-ingame-audit-protocol).
3. **No binaries, no dumps.** Never commit game executables, keys or extracted original assets.
4. **Attribution.** Imported docs keep their `source:` link and CC BY-NC-SA 4.0 license. Write your own contributions under the same license.
5. **One topic per page**, descriptive title, no need to imitate the imported naming style.

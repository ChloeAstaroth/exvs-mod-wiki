// Assembles the bilingual VitePress source tree from canonical wiki/ content.
//
//   wiki/pages/<category>/<file>.md   ->  /<category>/<file>      (zh)  and /en/<category>/<file> (en)
//   wiki/site/<path>.md               ->  /<path>                 (zh)  and /en/<path>            (en)
//   wiki/assets/**                    ->  /.site/public/assets/**  (served as /assets/**)
//   wiki/public/**                    ->  /.site/public/**         (served as /**)
//
// Translation pairing: for a canonical base file `X.md`,
//   - `X.zh.md` / `X.en.md` next to it is the translation of the other language.
//   - If a language has no file, the base text is served with `translated: false`,
//     and the theme shows a "translation pending" banner on that page.
//
// Outputs: .site/** (VitePress srcDir), .vitepress/generated/manifest.json

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import YAML from 'yaml'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const WIKI = path.join(ROOT, 'wiki')
const SITE = path.join(ROOT, '.site')
const GEN = path.join(ROOT, '.vitepress', 'generated')

function walk(dir, rel = '') {
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name
    if (e.isDirectory()) out.push(...walk(path.join(dir, e.name), r))
    else out.push(r)
  }
  return out
}

export function parseFrontmatter(src) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src)
  if (!m) return { data: {}, body: src }
  let data = {}
  try {
    data = YAML.parse(m[1]) || {}
  } catch (e) {
    console.warn(`[assemble] frontmatter parse error: ${e.message}`)
  }
  return { data, body: src.slice(m[0].length) }
}

const emitFrontmatter = (data) => '---\n' + YAML.stringify(data, { lineWidth: 0 }).trimEnd() + '\n---\n\n'

const urlOf = (urlPath) => {
  let p = '/' + urlPath
  p = p.replace(/\/index$/, '/')
  if (p === '/index') p = '/'
  return p
}

// ------------------------------------------------------------ collect canonical

const canonicalFiles = walk(WIKI).filter((r) => r.endsWith('.md') && !r.startsWith('assets/'))
const groups = new Map() // slug -> { base?, zh?, en? }
for (const rel of canonicalFiles) {
  let slug = rel.replace(/\.md$/, '')
  let langTag = null
  if (slug.endsWith('.zh')) { langTag = 'zh'; slug = slug.slice(0, -3) }
  else if (slug.endsWith('.en')) { langTag = 'en'; slug = slug.slice(0, -3) }
  if (!groups.has(slug)) groups.set(slug, {})
  const g = groups.get(slug)
  const file = 'wiki/' + rel
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8')
  const parsed = parseFrontmatter(src)
  if (langTag) g[langTag] = { file, ...parsed }
  else g.base = { file, ...parsed }
}
// derive base file absence: a lone X.zh.md (no base) is treated as base of lang zh
const pages = []
for (const [slug, g] of [...groups.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const candidates = {}
  for (const lang of ['zh', 'en']) {
    const other = lang === 'zh' ? 'en' : 'zh'
    if (g[lang]) candidates[lang] = { file: g[lang].file, data: g[lang].data, body: g[lang].body, exact: true }
    else if (g.base && ((g.base.data.lang || 'en') === lang)) candidates[lang] = { file: g.base.file, data: g.base.data, body: g.base.body, exact: true }
    else if (g.base) candidates[lang] = { file: g.base.file, data: g.base.data, body: g.base.body, exact: false }
    else candidates[lang] = { file: g[other].file, data: g[other].data, body: g[other].body, exact: false }
  }
  const baseData = (g.base || g.zh || g.en).data
  const isSite = slug.startsWith('site/')
  const urlPath = isSite ? slug.replace(/^site\//, '') : slug.replace(/^pages\//, '')
  if (urlPath.startsWith('assets/')) continue
  const tags = [...new Set([...(baseData.tags || []), ...(candidates.zh.data.tags || []), ...(candidates.en.data.tags || [])])]
  const series = [...new Set([...(baseData.series || []), ...(candidates.en.data.series || []), ...(candidates.zh.data.series || [])])]
  pages.push({
    slug,
    urlPath,
    url: { zh: urlOf(urlPath), en: urlOf('en/' + urlPath) },
    category: baseData.category || (isSite ? 'site' : 'archive'),
    isSite,
    tags,
    series,
    order: typeof baseData.order === 'number' ? baseData.order : 999,
    source: baseData.source,
    candidates,
    baseData,
  })
}

// ------------------------------------------------------------ write .site

fs.rmSync(SITE, { recursive: true, force: true })
fs.mkdirSync(SITE, { recursive: true })

const manifestPages = []
for (const p of pages) {
  const titles = {}
  const translated = {}
  for (const lang of ['zh', 'en']) {
    const c = p.candidates[lang]
    const data = { ...c.data }
    const prefixOut = lang === 'en' ? path.join(SITE, 'en') : SITE
    // urls & paths
    const outFile = path.join(prefixOut, p.urlPath + '.md')
    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    data.lang = lang
    data.translated = c.exact
    data.canonicalSlug = p.slug
    data.editPath = c.file
    if (!data.title) data.title = p.baseData.title || path.basename(p.urlPath)
    delete data.imported
    fs.writeFileSync(outFile, emitFrontmatter(data) + c.body.trimStart(), 'utf8')
    titles[lang] = data.title
    translated[lang] = c.exact
  }
  manifestPages.push({
    slug: p.slug,
    path: p.urlPath,
    category: p.category,
    isSite: p.isSite,
    order: p.order,
    tags: p.tags,
    series: p.series,
    source: p.source || null,
    title: titles,
    translated,
    url: p.url,
    editPath: { zh: p.candidates.zh.file, en: p.candidates.en.file },
  })
}

// assets & public
const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return 0
  let n = 0
  for (const rel of walk(from)) {
    const dest = path.join(to, rel)
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(path.join(from, rel), dest)
    n++
  }
  return n
}
const assetCount = copyDir(path.join(WIKI, 'assets'), path.join(SITE, 'public', 'assets'))
copyDir(path.join(WIKI, 'public'), path.join(SITE, 'public'))

fs.mkdirSync(GEN, { recursive: true })
const manifest = {
  generatedAt: new Date().toISOString(),
  counts: {
    total: manifestPages.length,
    docs: manifestPages.filter((x) => !x.isSite).length,
    curated: manifestPages.filter((x) => x.isSite).length,
    zh: manifestPages.filter((x) => x.translated.zh).length,
    en: manifestPages.filter((x) => x.translated.en).length,
  },
  pages: manifestPages,
}
fs.writeFileSync(path.join(GEN, 'manifest.json'), JSON.stringify(manifest, null, 1))
console.log(`assembled ${manifestPages.length} pages (${manifest.counts.docs} docs + ${manifest.counts.curated} curated), ${assetCount} assets`)
console.log(`translated pages: zh ${manifest.counts.zh}/${manifest.counts.total}, en ${manifest.counts.en}/${manifest.counts.total}`)

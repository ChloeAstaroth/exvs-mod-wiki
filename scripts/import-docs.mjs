// One-way importer: pulls the research docs of EXVS2MODTOOLS
// (docs/, CC BY-NC-SA 4.0) into wiki/pages/<category>/ with generated frontmatter,
// rewritten links and bundled non-markdown assets.
//
//   node scripts/import-docs.mjs [--src <docs dir>] [--dry]
//
// Re-running overwrites imported pages (hand-curated pages in wiki/site/ are never touched).

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { CATEGORY_BY_ID, detectLang, seriesOf, tagsOf } from './taxonomy.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const argOf = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const SRC = argOf('--src', process.env.EXVS_DOCS || 'J:/WORK/EXVS/docs')
const DRY = args.includes('--dry')
const PAGES_OUT = path.join(ROOT, 'wiki', 'pages')
const ASSETS_OUT = path.join(ROOT, 'wiki', 'assets')
// `source:` is a repository-relative path (no remote URL): the upstream author asked
// not to be named on this wiki, so the GitHub owner handle must not be emitted anywhere.
const SRC_PREFIX = 'EXVS2MODTOOLS/docs/'

const EXCLUDE_DIRS = new Set(['agent-sessions', 'superpowers', '.git'])
const EXCLUDE_NAME = /^(AGENTS|CLAUDE|GEMINI|INDEX)\.md$|^agent-index\.md$|^CONTEXT\.md$|^\./

const DIR_CATEGORY = {
  'adr': 'archive',
  'checklist': 'formats',
  'cmdaction-research': 'combat',
  'example': 'formats',
  'governance': 'archive',
  'hitbox-research': 'combat',
  'ida-dumps': 'reverse',
  'mbon-gvs': 'series',
  'mission-research': 'missions',
  'msc-research': 'msc',
  'param-research': 'params',
  'projectile-class-research': 'combat',
  'striker-research': 'combat',
}

// Explicit overrides for root-level docs (basename without .md -> category).
const ROOT_OVERRIDES = {
  'exvs-msc-analysis': 'msc',
  'msc-binary-format-spec': 'msc',
  'msc-system-problems-analysis': 'msc',
  'command_mapping': 'msc',
  'exvs2-msc-vm-native-semantics': 'msc',
  'exvs-native-truth-mapping-workflow': 'msc',
  'exvs-native-truth-verification': 'msc',
  'exvs-msc-input-action-weapon-pipeline': 'msc',
  'characterparam-burst-multiplier-audit': 'params',
  'param-editor-typed-labels-notes': 'params',
  'param-in-game-verification-checklist': 'params',
  'param-table-id-file-binding-proof': 'params',
  'param_field_analysis': 'params',
  'speedparam-msc-consumer-evidence': 'params',
  'speedparam-semantic-ledger': 'params',
  'efxbn-current-analysis-summary': 'formats',
  'fhm2d-name-mapping': 'formats',
  'havok-hkt-xml-conversion-analysis': 'formats',
  'havok_compressed_mesh_decode': 'formats',
  'havok_compressed_mesh_encode': 'formats',
  'havok_hkt_to_obj': 'formats',
  'hkt-collision-format-comparison': 'formats',
  'exvs2-audio-voice-bgm-indexing': 'formats',
  'exvs2-custom-model-pbr-map-calibration': 'models',
  'exvs2-deferred-renderer': 'models',
  'exvs2-runtime-model-culling-hook-targets': 'models',
  'exvs2-runtime-model-culling-ida-notes': 'models',
  'fbx-blender-51-nusktb-skeleton-roundtrip': 'models',
  'havok-xml-import-feature': 'models',
  'model-attachment-and-motion-bundle': 'models',
  'nuanmb-ath-helper-bone-policy': 'models',
  'nuanmb-exvs2-import-in-game-layout': 'models',
  'ssbh-wmmt2-merge-animation-regression': 'models',
  'gvs-numatb-step2-migration-changes': 'models',
  'exvs-unit-weapons-tree': 'units',
  'exvs2-unit-weapons-tree': 'units',
  'exvs2-unit-weapons-tree-auto': 'units',
  'exvs-character-weapon-icon-table': 'units',
  '001gundam-throwshield-hammershot-analysis': 'units',
  'exvs-stage-numatb-simple-color': 'missions',
  'gvs-map-parameter-migration-notes': 'missions',
  'scene-stage-disk-layout': 'missions',
  'mission-node-editor': 'missions',
  'exvs2-json-cli': 'tools',
  'fhm2d-extract-cli': 'tools',
  'scene-editor-user-guide': 'tools',
  'test-editor-watcher-backend': 'tools',
  'windows-release': 'tools',
}

function categoryOf(rel, title, content) {
  const parts = rel.split('/')
  if (parts.length > 1) {
    const c = DIR_CATEGORY[parts[0]]
    if (c) return c
  }
  const base = parts[parts.length - 1].replace(/\.md$/, '')
  if (parts.length === 1 && ROOT_OVERRIDES[base]) return ROOT_OVERRIDES[base]
  if (/^unit-task-automata/.test(base) || /weapon|automata/.test(base)) return 'units'
  if (/^gvs-/.test(base)) return 'series'
  const hay = `${base} ${title || ''} ${content.slice(0, 4000)}`
  const table = [
    ['msc', /\bmsc\b|syscall|sys[0-9a-f]{2}\b|func_\d+/i],
    ['params', /\bparam\b|speedparam|characterparam/i],
    ['combat', /hitbox|projectile|striker|cmdaction|bullet/i],
    ['missions', /mission|\bstage\b|scene/i],
    ['models', /model|fbx|blender|nuanmb|nusktb|numatb|pbr|render|bone/i],
    ['formats', /fhm2d|format|havok|hkt|efxbn|psarc|\bnud\b|vbn|ssbh/i],
    ['tools', /cli|editor|workflow|tool/i],
    ['reverse', /ida|rtti|callgraph|native/i],
  ]
  for (const [cat, re] of table) if (re.test(hay)) return cat
  return 'archive'
}

function walk(dir, rel = '') {
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name
    if (e.isDirectory()) {
      if (EXCLUDE_DIRS.has(e.name)) continue
      out.push(...walk(path.join(dir, e.name), r))
    } else {
      out.push(r)
    }
  }
  return out
}

function isExcluded(rel) {
  const parts = rel.split('/')
  if (parts.some((p) => EXCLUDE_DIRS.has(p))) return true
  if (EXCLUDE_NAME.test(parts[parts.length - 1])) return true
  return false
}

function extractTitle(text, fallback) {
  let fence = false
  for (const line of text.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; continue }
    if (fence) continue
    const m = /^#\s+(.+?)\s*#*\s*$/.exec(line)
    if (m) {
      return m[1].replace(/`/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim().slice(0, 120)
    }
  }
  return fallback
}

// ------------------------------------------------- terminology: one name, VS2
// The wiki calls the whole VS2 architecture "VS2" — earlier revisions are not given a
// separate series name. Only prose is rewritten: inline code, fenced blocks, URLs, link
// targets and Windows paths keep their original spelling, because they are literal
// links / paths that must stay valid.

const DEST_RENAME = {
  'mission-research/exvs2-ob-triad-mission-architecture.md':
    'mission-research/exvs2-triad-mission-architecture.md',
  'msc-research/units/1001001-rx-78-2/legacy-1011-vs-ob-v27.md':
    'msc-research/units/1001001-rx-78-2/legacy-1011-v27.md',
}

const TERM_RULES = [
  [/（含\s*XB\s*[、,/]\s*OB）/g, ''],
  [/\s*\(incl\.?\s*XB\s*[/,]\s*OB\)/gi, ''],
  [/\s*\(including\s+XB\s+and\s+OB\)/gi, ''],
  [/\s*及\s*XB\s*[/、]\s*OB/g, ''],
  [/\bEXVS2\s+(?:Over Boost|OB)\b/g, 'VS2'],
  [/\bXB\s*[,，、/&]\s*OB\s*(?:and|&|与|和|以及|及)\s*VS2\b/g, 'VS2'],
  [/\bXB\s+(?:and|&|与|和)\s+OB\s+(?:and|&|与|和)\s+VS2\b/g, 'VS2'],
  [/\bXB\s*[,，、/&]\s*OB\b/g, 'VS2'],
  [/\bXB\s+(?:and|&|与|和)\s+OB\b/g, 'VS2'],
  [/\bVS2\s*[/、,，]\s*(?:OB|Over Boost)\b/g, 'VS2'],
  [/\b(?:OB|Over Boost)\s*[/、]\s*VS2\b/g, 'VS2'],
  [/\bOverBoost\b/g, 'VS2'],
  [/\bOver Boost\b/g, 'VS2'],
  [/\bXtreme Boost\b/g, 'VS2'],
  [/\bXB\b/g, 'VS2'],
  [/\bOB\b/g, 'VS2'],
  [/\bVS2\s*[（(]\s*\*?VS2\*?\s*[）)]/g, 'VS2'],
  [/\bVS2\s+VS2\b/g, 'VS2'],
]

function normalizeProse(seg) {
  const keep = []
  const stash = (m) => `\u0000${keep.push(m) - 1}\u0000`
  let s = seg
    .replace(/\]\([^)]*\)/g, stash)
    .replace(/https?:\/\/[^\s)>\]]+/g, stash)
    .replace(/[A-Za-z]:[\\/][^\s`)]*/g, stash)
  for (const [re, to] of TERM_RULES) s = s.replace(re, to)
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[Number(i)])
}

function normalizeTerms(line) {
  const parts = line.split(/(`+[^`]*`+)/g)
  return parts.map((p, i) => (i % 2 ? p : normalizeProse(p))).join('')
}

// ------------------------------------------------- author scrub: no handle on this wiki
// The upstream author asked not to be named here. The handle is stripped from prose,
// inline code, URLs and repo paths; the project name "EXVS2MODTOOLS" stays.
// Order matters: longer forms first, bare handle last.

const AUTHOR_SCRUB = [
  // markdown links that point at the handle: keep the label, drop the link
  [/\[([^\]]*)\]\(https?:\/\/(?:github\.com|buymeacoffee\.com)\/kjjkjjzyayufqza[^)]*\)/gi, '$1'],
  [/\[([^\]]*)\]\(https?:\/\/buymeacoffee\.com\/kjjkjj[^)]*\)/gi, '$1'],
  [/\bexvs-mod-project\b/gi, 'EXVS2MODTOOLS'],
  [/\bEXVS Mod Project\b/g, 'EXVS2MODTOOLS'],
  [/https?:\/\/github\.com\/kjjkjjzyayufqza\/exvs-mod-project(?:\/(?:releases|blob\/main\/docs)[^\s)`\]>]*)?/gi, 'EXVS2MODTOOLS'],
  [/https?:\/\/buymeacoffee\.com\/kjjkjj(?:\/[^\s)`\]>]*)?/gi, 'tip link omitted'],
  [/([A-Za-z]:\\Users\\)kjjkjj\b/gi, '$1<user>'],
  [/\bcom\.kjjkjjzyayufqza\.exvsmod\b/gi, 'com.exvsmod.app'],
  [/kjjkjjzyayufqza\/([A-Za-z0-9_.-]+)/gi, '$1'],
  [/kjjkjjzyayufqza(?:'s|’s)/gi, "the upstream project's"],
  [/by \*\*AuthorHandle\*\*\s*kjjkjjzyayufqza/gi, 'by its author (handle omitted)'],
  [/kjjkjjzyayufqza/gi, 'the upstream project'],
]

function scrubAuthor(text) {
  let s = text
  for (const [re, to] of AUTHOR_SCRUB) s = s.replace(re, to)
  return s
}

const yamlStr = (v) => JSON.stringify(v)
const yamlList = (arr) => `[${arr.map((s) => JSON.stringify(s)).join(', ')}]`

// ---------------------------------------------------------------- pass 1: plan

const allFiles = walk(SRC)
const docs = new Map() // rel -> { cat, destRel, title, lang, tags, series }
const assetMap = new Map() // rel -> '/assets/<cat>/<rel>'

for (const rel of allFiles) {
  if (isExcluded(rel)) continue
  const abs = path.join(SRC, rel)
  if (rel.endsWith('.md')) {
    const raw = fs.readFileSync(abs, 'utf8')
    let body = raw
    if (body.startsWith('---\n') || body.startsWith('---\r\n')) {
      const end = body.indexOf('\n---', 3)
      if (end > 0) body = body.slice(body.indexOf('\n', end + 1) + 1)
    }
    const base = path.basename(rel).replace(/\.md$/, '')
    const title = normalizeTerms(extractTitle(body, base.replace(/[-_]/g, ' ')))
    const cat = categoryOf(rel, title, body)
    const lang = detectLang(body)
    const tags = tagsOf(base, title)
    const series = seriesOf(`${rel} ${title}\n${body.slice(0, 6000)}`)
    const destRel = `${cat}/${DEST_RENAME[rel] || rel}`
    docs.set(rel, { rel, abs, cat, destRel, title, lang, tags, series, body })
  } else {
    // asset: category from containing dir or root heuristic
    const parts = rel.split('/')
    let cat = parts.length > 1 ? DIR_CATEGORY[parts[0]] : null
    if (!cat) {
      if (/\.(csv|tsv|json)$/.test(rel)) cat = 'formats'
      else cat = 'archive'
    }
    assetMap.set(rel, `/assets/${cat}/${rel}`)
  }
}

// ------------------------------------------------------- pass 2: rewrite + write

const docsLower = new Map()
for (const [rel, d] of docs) docsLower.set(rel.toLowerCase(), d)

const stats = {}
const missingLinks = new Map()
const escapeVue = (s) => s.replace(/\{\{/g, '&#123;{')

function findDoc(abs) {
  if (docs.has(abs)) return docs.get(abs)
  if (!/\.md$/i.test(abs) && docs.has(`${abs}.md`)) return docs.get(`${abs}.md`)
  const lower = abs.toLowerCase()
  if (docsLower.has(lower)) return docsLower.get(lower)
  if (docsLower.has(`${lower}.md`)) return docsLower.get(`${lower}.md`)
  return null
}

function rewriteSegment(seg, fromRel) {
  // rewrite markdown links in a text segment that is outside code
  return seg.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (whole, bang, label, target) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#') || target.startsWith('/')) return whole
    const hashAt = target.indexOf('#')
    const rawPath = hashAt >= 0 ? target.slice(0, hashAt) : target
    const anchor = hashAt >= 0 ? target.slice(hashAt) : ''
    let decoded = rawPath
    try { decoded = decodeURIComponent(rawPath) } catch {}
    const abs = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), decoded))
    const doc = findDoc(abs)
    if (doc) {
      const url = '/' + doc.destRel.replace(/\.md$/, '')
      return `${bang}[${label}](${url}${anchor})`
    }
    if (assetMap.has(abs)) {
      return `${bang}[${label}](${assetMap.get(abs)}${anchor})`
    }
    // link to an excluded / unavailable target: keep the text, drop the link
    missingLinks.set(abs, (missingLinks.get(abs) || 0) + 1)
    return label || ''
  })
}

function rewriteLine(line, fromRel) {
  return rewriteSegment(line, fromRel)
}

function rewriteBody(md, fromRel) {
  const lines = md.split(/\r?\n/)
  let fence = null
  const out = []
  for (const line of lines) {
    const m = /^(\s*)(`{3,}|~{3,})(.*)$/.exec(line)
    if (m) {
      if (!fence) {
        fence = m[2][0]
        const info = m[3].trim()
        const safe = /^[A-Za-z0-9_+#.-]{0,24}$/.test(info) ? info : 'text'
        out.push(`${m[1]}${m[2]}${safe}`)
      } else {
        fence = null
        out.push(line)
      }
      continue
    }
    if (fence) { out.push(line); continue }
    out.push(escapeVue(normalizeTerms(rewriteLine(line, fromRel))))
  }
  // author scrub runs on the joined body so wrapped sentences still match
  return scrubAuthor(out.join('\n'))
}

if (!DRY) {
  fs.rmSync(PAGES_OUT, { recursive: true, force: true })
  fs.rmSync(ASSETS_OUT, { recursive: true, force: true })
}

for (const d of docs.values()) {
  const body = rewriteBody(d.body, d.rel)
  const fm = [
    '---',
    `title: ${yamlStr(scrubAuthor(d.title))}`,
    `lang: ${yamlStr(d.lang)}`,
    `category: ${yamlStr(d.cat)}`,
    `tags: ${yamlList(d.tags)}`,
    `series: ${yamlList(d.series)}`,
    `source: ${yamlStr(SRC_PREFIX + d.rel.split('/').map(encodeURIComponent).join('/'))}`,
    `imported: true`,
    '---',
    '',
  ].join('\n')
  stats[d.cat] = (stats[d.cat] || 0) + 1
  if (!DRY) {
    const outAbs = path.join(PAGES_OUT, d.destRel)
    fs.mkdirSync(path.dirname(outAbs), { recursive: true })
    fs.writeFileSync(outAbs, fm + body + '\n', 'utf8')
  }
}

if (!DRY) {
  for (const [rel, url] of assetMap) {
    const dest = path.join(ROOT, 'wiki', 'assets', url.replace(/^\/assets\//, ''))
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(path.join(SRC, rel), dest)
  }
  const report = {
    generatedAt: new Date().toISOString(),
    source: SRC,
    docs: docs.size,
    assets: assetMap.size,
    byCategory: stats,
    droppedLinks: Object.fromEntries([...missingLinks.entries()].sort((a, b) => b[1] - a[1])),
  }
  fs.writeFileSync(path.join(ROOT, 'scripts', 'import-report.json'), JSON.stringify(report, null, 2))
}

console.log(`imported ${docs.size} docs, ${assetMap.size} assets`)
console.log(Object.entries(stats).sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${k}: ${v}`).join('\n'))
console.log('unresolved relative links:', missingLinks.size)

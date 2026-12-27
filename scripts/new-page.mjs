#!/usr/bin/env node
// Scaffold a new wiki page with valid frontmatter.
//
//   npm run new -- --slug=msc/my-topic --category=msc --lang=zh --title="我的主题"
//
// --slug   path relative to the output root, without .md
// --lang   zh | en (default zh) — language of the file being created
// --where  pages (default) | site  -> wiki/pages/... or wiki/site/...
// --title  optional title; defaults to the slug

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = /^--([^=]+)=(.*)$/.exec(a)
    return m ? [m[1], m[2]] : [a.replace(/^--/, ''), 'true']
  }),
)

const slug = args.slug
if (!slug) {
  console.error('usage: npm run new -- --slug=<path> [--category=<id>] [--lang=zh|en] [--where=pages|site] [--title=...]')
  process.exit(1)
}
const where = args.where || (args.category === 'site' ? 'site' : 'pages')
const lang = args.lang || 'zh'
const other = lang === 'zh' ? 'en' : 'zh'
const title = args.title || slug.split('/').pop().replace(/[-_]/g, ' ')
const dir = path.join(ROOT, 'wiki', where, slug)
if (fs.existsSync(`${dir}.md`) || fs.existsSync(`${dir}.zh.md`) || fs.existsSync(`${dir}.en.md`)) {
  console.error(`already exists: wiki/${where}/${slug}.md`)
  process.exit(1)
}
const fmLines = ['---', `title: ${JSON.stringify(title)}`, `lang: ${JSON.stringify(lang)}`]
if (args.category) fmLines.push(`category: ${JSON.stringify(args.category)}`)
if (args.tags) fmLines.push(`tags: [${args.tags.split(',').map((s) => JSON.stringify(s.trim())).join(', ')}]`)
if (args.series) fmLines.push(`series: [${args.series.split(',').map((s) => JSON.stringify(s.trim())).join(', ')}]`)
fmLines.push('---', '', `# ${title}`, '', '<!-- 在这里写正文。删除本行。 -->', '')
fs.mkdirSync(path.dirname(dir), { recursive: true })
fs.writeFileSync(`${dir}.md`, fmLines.join('\n'), 'utf8')
console.log(`created wiki/${where}/${slug}.md (lang ${lang})`)
console.log(`translation sibling would be: wiki/${where}/${slug}.${other}.md`)

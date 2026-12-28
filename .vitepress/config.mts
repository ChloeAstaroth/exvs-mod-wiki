import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { CATEGORIES, SERIES } from '../scripts/taxonomy.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const siteConfig = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'))
const GITHUB_URL = siteConfig.contact.github

function loadManifest() {
  const p = path.join(ROOT, '.vitepress', 'generated', 'manifest.json')
  if (!fs.existsSync(p)) return { counts: {}, pages: [] }
  return JSON.parse(fs.readFileSync(p, 'utf8'))
}

function buildSidebar(manifest, lang) {
  const prefix = lang === 'en' ? '/en' : ''
  const t = (zh, en) => (lang === 'en' ? en : zh)
  const docs = manifest.pages.filter((p) => !p.isSite && p.category !== 'start' && p.category !== 'series')
  const byCat = (id) => docs.filter((p) => p.category === id).sort((a, b) => a.order - b.order || a.title[lang].localeCompare(b.title[lang]))

  const startItems = [
    { text: t('什么是 EXVS MOD', 'What is EXVS modding'), link: `${prefix}/start/what-is-exvs-mod` },
    { text: t('阅读路线', 'Reading paths'), link: `${prefix}/start/reading-path` },
    { text: t('系列总览与对照', 'Series overview'), link: `${prefix}/series/` },
    { text: t('术语表', 'Glossary'), link: `${prefix}/start/glossary` },
  ]
  const seriesItems = SERIES.map((s) => ({ text: `${s.id.toUpperCase()} · ${t(s.fullZh, s.fullEn)}`, link: `${prefix}/series/${s.id}` }))

  const cats = CATEGORIES.filter((c) => c.id !== 'start' && c.id !== 'series')
    .map((c) => {
      const items = byCat(c.id).map((p) => ({ text: p.title[lang], link: p.url[lang] }))
      return { text: `${t(c.zh, c.en)} · ${items.length}`, collapsed: items.length > 8, items }
    })
    .filter((g) => g.items.length > 0)

  const tail = [
    {
      text: t('站点', 'Site'),
      items: [
        { text: t('知识库总览', 'Library index'), link: `${prefix}/library/` },
        { text: t('按标签浏览', 'Browse by tag'), link: `${prefix}/tags/` },
        { text: t('工具与资源下载', 'Tools & downloads'), link: `${prefix}/downloads` },
        { text: t('参与贡献', 'Contributing'), link: `${prefix}/contributing` },
        { text: t('投稿 MOD / 资料', 'Submit'), link: `${prefix}/submit` },
        { text: t('致谢与许可', 'Credits & license'), link: `${prefix}/credits` },
        { text: t('联系', 'Contact'), link: `${prefix}/contact` },
      ],
    },
  ]

  return [
    { text: t('开始', 'Start here'), items: startItems },
    { text: t('系列', 'Series'), collapsed: false, items: seriesItems },
    ...cats,
    ...tail,
  ]
}

function navFor(lang) {
  const p = lang === 'en' ? '/en' : ''
  const t = (zh, en) => (lang === 'en' ? en : zh)
  return [
    {
      text: t('开始', 'Start'),
      items: [
        { text: t('什么是 EXVS MOD', 'What is EXVS modding'), link: `${p}/start/what-is-exvs-mod` },
        { text: t('阅读路线', 'Reading paths'), link: `${p}/start/reading-path` },
        { text: t('系列总览与对照', 'Series overview'), link: `${p}/series/` },
        { text: t('术语表', 'Glossary'), link: `${p}/start/glossary` },
      ],
    },
    {
      text: t('系列', 'Series'),
      items: SERIES.map((s) => ({ text: `${s.id.toUpperCase()} · ${t(s.fullZh, s.fullEn)}`, link: `${p}/series/${s.id}` })),
    },
    { text: t('知识库', 'Library'), link: `${p}/library/` },
    { text: t('标签', 'Tags'), link: `${p}/tags/` },
    { text: t('下载', 'Downloads'), link: `${p}/downloads` },
    { text: t('参与贡献', 'Contribute'), link: `${p}/contributing` },
    { text: t('投稿', 'Submit'), link: `${p}/submit` },
    { text: t('联系', 'Contact'), link: `${p}/contact` },
  ]
}

function footerFor(lang) {
  if (lang === 'en') {
    return {
      message: 'Docs under CC BY-NC-SA 4.0 · built by the EXVS modding community',
      copyright: 'Unofficial fan resource, not affiliated with Bandai Namco or Sunrise.',
    }
  }
  return {
    message: '文档内容采用 CC BY-NC-SA 4.0 许可 · 由 EXVS 改模社区共建',
    copyright: '非官方爱好者资料，与万代南梦宫 / 日升无关。',
  }
}

// CJK-aware tokenizer for VitePress local search (single chars + bigrams for Han runs).
const cjkTokenize = (text) => {
  const out = []
  const re = /[\u3400-\u9fff\uf900-\ufaff]+|[A-Za-z0-9_]+/g
  let m
  while ((m = re.exec(text))) {
    const s = m[0]
    if (/[\u3400-\u9fff\uf900-\ufaff]/.test(s)) {
      for (let i = 0; i < s.length; i++) {
        out.push(s[i])
        if (i + 1 < s.length) out.push(s.slice(i, i + 2))
      }
    } else {
      out.push(s.toLowerCase())
    }
  }
  return out
}

export default defineConfig({
  srcDir: path.resolve(ROOT, '.site'),
  outDir: path.resolve(ROOT, 'dist'),
  cacheDir: path.resolve(ROOT, '.vitepress', 'cache'),
  cleanUrls: false,
  title: siteConfig.name,
  description: 'Community knowledge library for Gundam Extreme Vs. modding — FB, MBON, GVS and VS2.',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#2f5fd0' }],
  ],
  sitemap: { hostname: siteConfig.domain },

  markdown: {
    image: { lazyLoading: true },
    container: { tipLabel: '提示', warningLabel: '注意', dangerLabel: '警告', infoLabel: '信息', detailsLabel: '详情' },
    config(md) {
      md.set({ breaks: false })
    },
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: siteConfig.name,
      description: '高达 EXVS 系列（FB / MBON / GVS / VS2）改模知识库：文件格式、MSC 脚本、模型动画、参数表与工具链。中英双语，社区共建。',
      themeConfig: {
        nav: navFor('zh'),
        sidebar: buildSidebar(loadManifest(), 'zh'),
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '目录',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        langMenuLabel: '语言',
        footer: footerFor('zh'),
        notFound: {
          title: '页面不存在',
          quote: '这份资料还没有人写下，或者链接已经失效。',
          linkLabel: '回到首页',
          linkText: '回到首页',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: siteConfig.name,
      description: 'Community knowledge library for Gundam Extreme Vs. modding (FB / MBON / GVS / VS2): file formats, MSC scripting, models, param tables and tooling. Bilingual, community-driven.',
      themeConfig: {
        nav: navFor('en'),
        sidebar: buildSidebar(loadManifest(), 'en'),
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        langMenuLabel: 'Language',
        footer: footerFor('en'),
        notFound: {
          title: 'PAGE NOT FOUND',
          quote: 'This page has not been written yet, or the link is stale.',
          linkLabel: 'Go to home',
          linkText: 'Go to home',
        },
      },
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: siteConfig.name,
    socialLinks: [{ icon: 'github', link: GITHUB_URL }],
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        miniSearch: {
          options: { tokenize: cjkTokenize, processTerm: (t) => t.toLowerCase() },
          searchOptions: { boost: { title: 4, titles: 3, text: 2 }, prefix: true, fuzzy: 0.2 },
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除查询条件',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
          en: {
            translations: {
              button: { buttonText: 'Search docs', buttonAriaLabel: 'Search docs' },
              modal: {
                displayDetails: 'Display detailed list',
                resetButtonTitle: 'Reset search',
                backButtonTitle: 'Close search',
                noResultsText: 'No results found',
                footer: { selectText: 'to select', navigateText: 'to navigate', closeText: 'to close' },
              },
            },
          },
        },
      },
    },
  },

  vite: {
    server: { fs: { strict: false } },
  },
})

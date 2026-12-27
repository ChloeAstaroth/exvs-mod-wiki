import { computed } from 'vue'
import { useData } from 'vitepress'
import manifest from '../generated/manifest.json'
import siteConfig from '../../site.config.json'

export const site = siteConfig
export const repoUrl = `https://github.com/${siteConfig.repo.owner}/${siteConfig.repo.name}`
export const repoBranch = siteConfig.repo.branch

export function useWiki() {
  const { lang } = useData()
  const l = computed(() => (String(lang.value).startsWith('zh') ? 'zh' : 'en'))
  const prefix = computed(() => (l.value === 'en' ? '/en' : ''))
  const docs = manifest.pages.filter((p) => !p.isSite)
  return { l, prefix, docs, manifest, counts: manifest.counts }
}

<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { repoUrl, repoBranch, useWiki } from '../useWiki'
import { CATEGORY_BY_ID, SERIES, TAG_VOCAB } from '../../../scripts/taxonomy.mjs'

const { frontmatter: fm } = useData()
const { l, prefix } = useWiki()

const visible = computed(() => !!fm.value.editPath && (fm.value.category || fm.value.tags?.length || fm.value.series?.length))
const isDoc = computed(() => !!fm.value.category && fm.value.category !== 'site' && fm.value.category !== 'start' && fm.value.category !== 'series')
const category = computed(() => CATEGORY_BY_ID[fm.value.category] || null)
const tagList = computed(() => {
  const out = []
  for (const id of fm.value.tags || []) {
    const t = TAG_VOCAB.find((x) => x.id === id)
    if (t) out.push({ id, label: l.value === 'zh' ? t.zh : t.en })
  }
  return out
})
const seriesList = computed(() => {
  const out = []
  for (const id of fm.value.series || []) {
    const s = SERIES.find((x) => x.id === id)
    if (s) out.push({ id, label: `${s.id.toUpperCase()} · ${l.value === 'zh' ? s.fullZh : s.fullEn}` })
  }
  return out
})
const editUrl = computed(() => `${repoUrl}/edit/${repoBranch}/${fm.value.editPath}`)
const sourceUrl = computed(() => fm.value.source || null)
// `source:` is normally a repository-relative path (the upstream handle is not published
// on this wiki); older pages may still carry a full URL.
const sourceIsUrl = computed(() => /^https?:\/\//i.test(sourceUrl.value || ''))
</script>

<template>
  <div v-if="visible" class="exvs-page-footer">
    <div v-if="tagList.length || seriesList.length || category" class="exvs-chips">
      <a v-if="category" class="exvs-chip exvs-chip-cat" :href="`${prefix}/library/#cat-${category.id}`">
        {{ l === 'zh' ? category.zh : category.en }}
      </a>
      <a v-for="s in seriesList" :key="s.id" class="exvs-chip exvs-chip-series" :href="`${prefix}/series/${s.id}`">
        {{ s.label }}
      </a>
      <a v-for="t in tagList" :key="t.id" class="exvs-chip" :href="`${prefix}/tags/?tag=${t.id}`">
        #{{ t.label }}
      </a>
    </div>
    <div class="exvs-meta">
      <span v-if="isDoc && sourceUrl" class="exvs-meta-item">
        {{ l === 'zh' ? '原始出处：' : 'Original source: ' }}
        <a v-if="sourceIsUrl" :href="sourceUrl" target="_blank" rel="noreferrer">exvs-mod-project/docs</a>
        <code v-else class="exvs-source-path" :title="sourceUrl">{{ sourceUrl }}</code>
        · CC BY-NC-SA 4.0
      </span>
      <span v-else-if="isDoc" class="exvs-meta-item">CC BY-NC-SA 4.0</span>
      <span class="exvs-meta-item">
        <a :href="editUrl" target="_blank" rel="noreferrer">{{ l === 'zh' ? '在 GitHub 上编辑此页' : 'Edit this page on GitHub' }}</a>
      </span>
      <a class="exvs-meta-item" :href="`${prefix}/contributing`">{{ l === 'zh' ? '如何参与贡献' : 'How to contribute' }}</a>
    </div>
  </div>
</template>

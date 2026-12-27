<script setup>
import { computed, onMounted, ref } from 'vue'
import { CATEGORY_BY_ID, TAG_VOCAB } from '../../../scripts/taxonomy.mjs'
import { useWiki } from '../useWiki'

const { l, docs } = useWiki()
const active = ref('')
const q = ref('')

onMounted(() => {
  try {
    const t = new URLSearchParams(window.location.search).get('tag')
    if (t) active.value = t
  } catch {}
})

const tagCounts = computed(() => {
  const m = new Map()
  for (const p of docs) for (const t of p.tags) m.set(t, (m.get(t) || 0) + 1)
  const known = TAG_VOCAB.filter((t) => m.has(t.id)).map((t) => ({ id: t.id, label: l.value === 'zh' ? t.zh : t.en, count: m.get(t.id) }))
  const extra = [...m.keys()].filter((k) => !TAG_VOCAB.some((t) => t.id === k)).map((k) => ({ id: k, label: k, count: m.get(k) }))
  return [...known, ...extra].sort((a, b) => b.count - a.count)
})

const results = computed(() => {
  const kw = q.value.trim().toLowerCase()
  return docs
    .filter((p) => !active.value || p.tags.includes(active.value))
    .filter((p) => {
      if (!kw) return true
      const cat = CATEGORY_BY_ID[p.category]
      const hay = `${p.title[l.value]} ${p.title.zh} ${p.title.en} ${p.tags.join(' ')} ${cat ? cat.zh + ' ' + cat.en : ''}`.toLowerCase()
      return hay.includes(kw)
    })
    .map((p) => ({
      href: p.url[l.value],
      title: p.title[l.value],
      cat: CATEGORY_BY_ID[p.category] ? (l.value === 'zh' ? CATEGORY_BY_ID[p.category].zh : CATEGORY_BY_ID[p.category].en) : p.category,
      tags: p.tags,
    }))
})

const activeLabel = computed(() => {
  const t = tagCounts.value.find((x) => x.id === active.value)
  return t ? t.label : active.value
})
</script>

<template>
  <div class="exvs-tags">
    <div class="exvs-tags-search">
      <input
        v-model="q"
        type="search"
        :placeholder="l === 'zh' ? '在全部文档中按标题 / 标签筛选…' : 'Filter all articles by title or tag…'"
      />
    </div>

    <div class="exvs-chips exvs-tags-bar">
      <button type="button" class="exvs-chip" :class="{ 'is-active': !active }" @click="active = ''">
        {{ l === 'zh' ? '全部' : 'All' }} · {{ docs.length }}
      </button>
      <button
        v-for="t in tagCounts"
        :key="t.id"
        type="button"
        class="exvs-chip"
        :class="{ 'is-active': active === t.id }"
        @click="active = active === t.id ? '' : t.id"
      >
        #{{ t.label }} · {{ t.count }}
      </button>
    </div>

    <p class="exvs-tags-summary">
      <template v-if="active">
        {{ l === 'zh' ? `标签 #${activeLabel} 下共 ${results.length} 篇` : `${results.length} articles tagged #${activeLabel}` }}
      </template>
      <template v-else>
        {{ l === 'zh' ? `共 ${results.length} 篇文档` : `${results.length} articles` }}
      </template>
    </p>

    <ul class="exvs-tags-list">
      <li v-for="r in results" :key="r.href" class="exvs-tags-item">
        <a :href="r.href" class="exvs-tags-title">{{ r.title }}</a>
        <div class="exvs-tags-item-meta">
          <span class="exvs-tag-cat">{{ r.cat }}</span>
          <a v-for="t in r.tags" :key="t" class="exvs-tags-mini" :href="`?tag=${t}`" @click.prevent="active = t">#{{ t }}</a>
        </div>
      </li>
    </ul>
  </div>
</template>

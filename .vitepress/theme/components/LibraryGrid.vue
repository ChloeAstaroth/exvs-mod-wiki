<script setup>
import { computed } from 'vue'
import { CATEGORIES } from '../../../scripts/taxonomy.mjs'
import { useWiki } from '../useWiki'

const { l, prefix, docs } = useWiki()

const groups = computed(() =>
  CATEGORIES.filter((c) => c.id !== 'start')
    .map((c) => {
      const items = docs
        .filter((p) => p.category === c.id)
        .sort((a, b) => a.order - b.order || a.title[l.value].localeCompare(b.title[l.value]))
        .map((p) => ({ title: p.title[l.value], href: p.url[l.value] }))
      return {
        id: c.id,
        name: l.value === 'zh' ? c.zh : c.en,
        desc: l.value === 'zh' ? c.descZh : c.descEn,
        accent: c.accent,
        items,
      }
    })
    .filter((g) => g.items.length > 0),
)
const totalDocs = computed(() => groups.value.reduce((n, g) => n + g.items.length, 0))
</script>

<template>
  <div class="exvs-lib">
    <p class="exvs-lib-lead">
      {{ l === 'zh'
        ? `共 ${totalDocs} 篇研究文档，全部来自 EXVS2MODTOOLS 的 docs/ 与社区补充，按主题归入 ${groups.length} 个分类。`
        : `${totalDocs} research documents imported from EXVS2MODTOOLS docs/ plus community additions, grouped into ${groups.length} topics.` }}
    </p>

    <a class="exvs-feature-btn" :href="`${prefix}/research-notes`">
      <span class="exvs-feature-btn-main">
        <span class="exvs-feature-btn-label">神采飞扬的研究记录</span>
        <span class="exvs-feature-btn-sub">
          {{ l === 'zh'
            ? '按问题组织的工作笔记：定位方法、验收清单与尚未定论的事'
            : 'A problem-oriented notebook: how to locate things, what to verify, and what is still open' }}
        </span>
      </span>
      <span class="exvs-feature-btn-arrow" aria-hidden="true">→</span>
    </a>

    <div class="exvs-lib-cards">
      <a v-for="g in groups" :key="g.id" class="exvs-card exvs-lib-card" :class="`accent-${g.accent}`" :href="`#cat-${g.id}`">
        <div class="exvs-lib-card-head">
          <span class="exvs-lib-card-name">{{ g.name }}</span>
          <span class="exvs-lib-count">{{ g.items.length }}</span>
        </div>
        <p class="exvs-lib-card-desc">{{ g.desc }}</p>
      </a>
    </div>

    <section v-for="g in groups" :id="`cat-${g.id}`" :key="g.id" class="exvs-lib-section">
      <h2 class="exvs-lib-h2">
        {{ g.name }} <span class="exvs-lib-h2-count">{{ g.items.length }}</span>
      </h2>
      <p class="exvs-lib-desc">{{ g.desc }}</p>
      <ul class="exvs-lib-list">
        <li v-for="it in g.items" :key="it.href">
          <a :href="it.href">{{ it.title }}</a>
        </li>
      </ul>
    </section>
  </div>
</template>

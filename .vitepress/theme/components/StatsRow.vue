<script setup>
import { computed } from 'vue'
import { CATEGORIES, SERIES } from '../../../scripts/taxonomy.mjs'
import { useWiki } from '../useWiki'

const { l, counts } = useWiki()
const total = computed(() => counts.docs + counts.curated)
const zhPct = computed(() => Math.round((counts.zh / Math.max(1, counts.total)) * 100))
const items = computed(() => [
  { value: String(total.value), label: l.value === 'zh' ? '篇内容页' : 'pages' },
  { value: String(CATEGORIES.length), label: l.value === 'zh' ? '个知识分类' : 'categories' },
  { value: String(SERIES.length), label: l.value === 'zh' ? '个作品系列' : 'series' },
  { value: `${zhPct.value}%`, label: l.value === 'zh' ? '中文覆盖率' : 'Chinese coverage' },
])
</script>

<template>
  <div class="exvs-stats">
    <div v-for="it in items" :key="it.label" class="exvs-stat">
      <div class="exvs-stat-value">{{ it.value }}</div>
      <div class="exvs-stat-label">{{ it.label }}</div>
    </div>
  </div>
</template>

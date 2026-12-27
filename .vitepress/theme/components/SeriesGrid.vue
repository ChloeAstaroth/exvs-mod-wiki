<script setup>
import { computed } from 'vue'
import { SERIES } from '../../../scripts/taxonomy.mjs'
import { useWiki } from '../useWiki'

const { l, prefix } = useWiki()
const list = computed(() =>
  SERIES.map((s) => ({
    id: s.id,
    name: s.id.toUpperCase(),
    full: l.value === 'zh' ? s.fullZh : s.fullEn,
    desc: l.value === 'zh' ? s.descZh : s.descEn,
    accent: s.accent,
    href: `${prefix.value}/series/${s.id}`,
  })),
)
</script>

<template>
  <div class="exvs-series-grid">
    <a v-for="s in list" :key="s.id" class="exvs-card exvs-series-card" :class="`accent-${s.accent}`" :href="s.href">
      <div class="exvs-series-badge">{{ s.name }}</div>
      <div class="exvs-series-full">{{ s.full }}</div>
      <p class="exvs-series-desc">{{ s.desc }}</p>
      <span class="exvs-card-more">{{ l === 'zh' ? '进入系列 →' : 'Open series →' }}</span>
    </a>
  </div>
</template>

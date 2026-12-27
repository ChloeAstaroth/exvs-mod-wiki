<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { repoUrl, repoBranch } from '../useWiki'

const { frontmatter: fm, lang } = useData()
const show = computed(() => fm.value.translated === false && !!fm.value.editPath)
const isZh = computed(() => String(lang.value).startsWith('zh'))
const origLabel = computed(() => (isZh.value ? '英文' : 'Chinese'))
const newFileUrl = computed(() => {
  const p = String(fm.value.editPath || '').replace(/\.md$/, '') + (isZh.value ? '.zh.md' : '.en.md')
  return `${repoUrl}/new/${repoBranch}/${p}`
})
</script>

<template>
  <div v-if="show" class="exvs-banner">
    <span v-if="isZh">
      这篇文档还没有中文译文，下面显示的是<strong>英文原文</strong>。内容同样准确，只是还没人翻译。
    </span>
    <span v-else>
      This page has not been translated into English yet — the <strong>Chinese original</strong> is shown below.
    </span>
    <a :href="newFileUrl" target="_blank" rel="noreferrer">
      {{ isZh ? '认领这篇翻译 →' : 'Claim this translation →' }}
    </a>
  </div>
</template>

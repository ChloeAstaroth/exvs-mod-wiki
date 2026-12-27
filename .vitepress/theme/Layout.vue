<script setup>
import Theme from 'vitepress/theme'
import TranslationBanner from './components/TranslationBanner.vue'
import PageFooter from './components/PageFooter.vue'
const { Layout } = Theme
</script>

<template>
  <Layout>
    <template #doc-before>
      <TranslationBanner />
    </template>
    <template #doc-footer-before>
      <PageFooter />
    </template>
  </Layout>
</template>

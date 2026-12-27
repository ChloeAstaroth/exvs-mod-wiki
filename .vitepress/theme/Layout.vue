<script setup>
import Theme from 'vitepress/theme'
import TranslationBanner from './components/TranslationBanner.vue'
import PageFooter from './components/PageFooter.vue'
import MusicPlayer from './components/MusicPlayer.vue'
import DisclaimerModal from './components/DisclaimerModal.vue'
const { Layout } = Theme
</script>

<template>
  <Layout>
    <template #layout-top>
      <DisclaimerModal />
    </template>
    <template #doc-before>
      <TranslationBanner />
    </template>
    <template #doc-footer-before>
      <PageFooter />
    </template>
    <template #nav-bar-content-after>
      <MusicPlayer />
    </template>
  </Layout>
</template>

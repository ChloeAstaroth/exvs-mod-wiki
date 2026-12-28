<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const TRACKS = [
  {
    src: '/music/departures-instrumental.mp3',
    title: 'EGOIST — Departures 〜あなたにおくるアイの歌〜 (Instrumental)',
  },
  {
    src: '/music/tong-poo.mp3',
    title: '坂本龍一 — Tong Poo',
  },
]

const DEFAULT_VOLUME = 8 // percent — starts very quiet
const STORAGE_KEY = 'exvs-player-volume'

const index = ref(0)
const playing = ref(false)
const volume = ref(DEFAULT_VOLUME)
let audio = null

const current = computed(() => TRACKS[index.value])
const label = computed(() => `${current.value.title}${playing.value ? ' · 播放中' : ''}`)

function applyVolume() {
  if (audio) audio.volume = Math.max(0, Math.min(100, volume.value)) / 100
}

function onVolume() {
  applyVolume()
  try {
    localStorage.setItem(STORAGE_KEY, String(volume.value))
  } catch {}
}

function loadTrack(autoplay) {
  if (!audio) return
  audio.src = TRACKS[index.value].src
  audio.load()
  applyVolume()
  if (autoplay) {
    audio.play().catch(() => {
      playing.value = false
    })
  } else {
    playing.value = false
  }
}

function toggle() {
  if (!audio) return
  if (playing.value) {
    audio.pause()
  } else {
    audio.play().catch(() => {
      playing.value = false
    })
  }
}

function step(delta) {
  const n = TRACKS.length
  index.value = (index.value + delta + n) % n
  loadTrack(playing.value)
}

function prev() {
  if (audio && audio.currentTime > 3) {
    audio.currentTime = 0
    return
  }
  step(-1)
}

function next() {
  step(1)
}

onMounted(() => {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY))
    if (Number.isFinite(saved) && saved >= 0 && saved <= 100) volume.value = saved
  } catch {}

  audio = new Audio()
  audio.preload = 'none'
  audio.src = TRACKS[index.value].src
  audio.volume = volume.value / 100
  audio.addEventListener('play', () => (playing.value = true))
  audio.addEventListener('pause', () => (playing.value = false))
  audio.addEventListener('ended', () => {
    index.value = (index.value + 1) % TRACKS.length
    loadTrack(true)
  })
})

onBeforeUnmount(() => {
  if (!audio) return
  audio.pause()
  audio.src = ''
  audio = null
})
</script>

<template>
  <div class="exvs-player" :title="label">
    <button class="exvs-player-btn" type="button" aria-label="上一首 / Previous track" title="上一首 / Previous" @click="prev">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor" d="M6 5h2v14H6zm12.5 1.2v11.6L9 12z" />
      </svg>
    </button>
    <button
      class="exvs-player-btn exvs-player-play"
      type="button"
      :aria-label="playing ? '暂停 / Pause' : '播放 / Play'"
      :title="playing ? '暂停 / Pause' : '播放 / Play'"
      @click="toggle"
    >
      <svg v-if="!playing" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor" d="M7 4.5v15l13-7.5z" />
      </svg>
      <svg v-else viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor" d="M6.5 4.5h4v15h-4zm7 0h4v15h-4z" />
      </svg>
    </button>
    <button class="exvs-player-btn" type="button" aria-label="下一首 / Next track" title="下一首 / Next" @click="next">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor" d="M16 5h2v14h-2zM5.5 6.2 14 12l-8.5 5.8z" />
      </svg>
    </button>
    <svg class="exvs-player-speaker" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9zm11.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" />
    </svg>
    <input
      class="exvs-player-vol"
      type="range"
      min="0"
      max="100"
      step="1"
      :value="volume"
      aria-label="音量 / Volume"
      title="音量 / Volume"
      @input="volume = Number($event.target.value); onVolume()"
    />
  </div>
</template>

<style scoped>
.exvs-player {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: 6px;
  padding-left: 6px;
  border-left: 1px solid var(--vp-c-divider);
  height: 24px;
}

.exvs-player-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s;
}

.exvs-player-btn:hover {
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-default-soft);
}

.exvs-player-play {
  color: var(--vp-c-brand-1);
}

.exvs-player-speaker {
  margin-left: 4px;
  color: var(--vp-c-text-3);
  flex: none;
}

.exvs-player-vol {
  width: 52px;
  height: 16px;
  margin: 0 2px 0 0;
  padding: 0;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

@media (max-width: 767px) {
  .exvs-player {
    display: none;
  }
}
</style>

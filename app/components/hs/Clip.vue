<script setup lang="ts">
import { VIDEOS, type VideoKey } from '~/utils/videos'

// One of the short explainers (utils/videos.ts). Nothing but the still loads
// until somebody presses play. Pair it with videoJsonLd() in the page's schema.
const props = defineProps<{ k: VideoKey }>()
const v = computed(() => VIDEOS[props.k])
</script>

<template>
  <figure class="hs-clip">
    <video controls playsinline preload="none" :poster="`/video/${v.file}.png`" :aria-label="v.title" width="1920" height="1080">
      <source :src="`/video/${v.file}.mp4`" type="video/mp4">
      <track kind="captions" srclang="es" label="Español" :src="`/video/${v.file}.vtt`">
    </video>
    <figcaption class="hs-meta">
      También en <a class="link" :href="`https://www.youtube.com/watch?v=${v.youtube}`" target="_blank" rel="noopener">YouTube</a>
    </figcaption>
  </figure>
</template>

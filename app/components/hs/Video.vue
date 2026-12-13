<script setup lang="ts">
import { HOME_VIDEO_POSTER, HOME_VIDEO_URL } from '~/utils/links'

// The 90-second walkthrough. Renders nothing while HOME_VIDEO_URL is
// empty, so the page never shows a "coming soon" box.
const c = useCopy()
const v = computed(() => c('home.v2.video'))
const src: string = HOME_VIDEO_URL
const webm = src.replace(/\.mp4$/, '.webm')
</script>

<template>
  <section v-if="src" id="video" class="section" aria-labelledby="video-h">
    <div class="wrap hs-stack">
      <h2 id="video-h" class="hs-h2">{{ v.h2 }}</h2>
      <video class="hs-video" controls playsinline preload="none" :poster="HOME_VIDEO_POSTER" :aria-label="v.label" width="1920" height="1080">
        <source v-if="webm !== src" :src="webm" type="video/webm">
        <source :src="src" type="video/mp4">
      </video>
    </div>
  </section>
</template>

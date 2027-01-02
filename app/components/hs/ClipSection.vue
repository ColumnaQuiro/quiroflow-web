<script setup lang="ts">
import { VIDEOS, type VideoKey } from '~/utils/videos'

// A product page's explainer as its own section, under the facts strip.
defineProps<{ k: VideoKey }>()
</script>

<template>
  <section id="video" class="section" aria-labelledby="video-h">
    <div class="wrap hs-stack hs-stack--clip">
      <h2 id="video-h" class="hs-h2">{{ VIDEOS[k].title }}</h2>
      <HsClip :k="k" />
    </div>
  </section>
</template>

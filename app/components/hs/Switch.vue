<script setup lang="ts">
// Switching software in three steps, with the line drawing of papers and a
// spreadsheet moving into a QuiroFlow record. One line names the programs
// QuiroFlow imports from directly.
const c = useCopy()
const s = computed(() => c('home.v2.switch'))
const localePath = useLocalePath()
</script>

<template>
  <section id="migracion" class="section hs-tint" aria-labelledby="cam-h">
    <div class="wrap hs-split hs-split--top">
      <div class="hs-panel__text">
        <h2 id="cam-h" class="hs-h2">{{ s.h2 }}</h2>
        <p class="hs-p">{{ s.lead }}</p>
        <p class="hs-note">{{ s.from }}</p>
        <p><a class="link" :href="localePath('cambiar-de-programa')">{{ s.link }}</a></p>
        <svg class="hs-ill" viewBox="0 0 440 210" role="img" :aria-label="s.illAlt" fill="none" stroke="#4F46E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <g transform="rotate(-8 80 110)"><rect x="34" y="52" width="96" height="124" rx="8" fill="#fff" /><path d="M48 76h54M48 92h68M48 108h60M48 124h68M48 140h40" stroke="#C7CBF7" /></g>
          <g transform="rotate(5 110 120)"><rect x="62" y="64" width="104" height="120" rx="8" fill="#EEF0FE" /><path d="M62 94h104M62 124h104M62 154h104M97 64v120M132 64v120" /></g>
          <path d="M186 120c22-26 44-26 66 0" stroke-dasharray="2 9" /><path d="M244 108l9 12-14 3" />
          <rect x="270" y="34" width="150" height="150" rx="12" fill="#fff" /><path d="M270 62h150" />
          <circle cx="284" cy="48" r="3" fill="#4F46E5" stroke="none" /><circle cx="296" cy="48" r="3" fill="#C7CBF7" stroke="none" />
          <circle cx="296" cy="88" r="10" fill="#EEF0FE" /><path d="M316 84h60M316 94h36" stroke="#C7CBF7" />
          <circle cx="296" cy="122" r="10" fill="#EEF0FE" /><path d="M316 118h72M316 128h44" stroke="#C7CBF7" />
          <circle cx="296" cy="156" r="10" fill="#EEF0FE" /><path d="M316 152h52M316 162h40" stroke="#C7CBF7" />
          <circle cx="412" cy="180" r="18" fill="#4F46E5" /><path d="M404 180l6 6 11-12" stroke="#fff" stroke-width="2.5" />
        </svg>
      </div>
      <ol class="hs-steps">
        <li v-for="st in s.steps" :key="st[0]" class="hs-card">
          <h3>{{ st[0] }}</h3>
          <p>{{ st[1] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'

// The home's closing band in the brand colour, with the line drawing of a
// calendar and a confirmed message. On the home the footer leaves out its
// own closing row (see KitFooter), so the offer is made once.
// A specialty page passes its own heading and line.
defineProps<{ title?: string; line?: string }>()
const c = useCopy()
const site = computed(() => c('site'))
const alt = computed(() => c('home.v2.cta.illAlt'))
</script>

<template>
  <section id="probar" class="hs-cta" aria-labelledby="probar-h">
    <div class="wrap hs-split">
      <div class="hs-panel__text">
        <h2 id="probar-h" class="hs-h2">{{ title ?? site.close.title }}</h2>
        <p class="hs-p">{{ line ?? site.close.line }}</p>
        <div class="btn-row">
          <a class="btn hs-cta__btn" :href="SIGNUP_URL">{{ site.cta }}</a>
          <a class="hs-cta__link" :href="BOOKING_URL">{{ site.demo }}</a>
        </div>
      </div>
      <svg class="hs-ill hs-ill--cta" viewBox="0 0 380 240" role="img" :aria-label="alt" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="20" y="36" width="230" height="180" rx="14" fill="#fff" fill-opacity="0.08" /><path d="M20 76h230M76 22v28M194 22v28" />
        <rect x="42" y="96" width="54" height="26" rx="6" fill="#fff" fill-opacity="0.9" stroke="none" /><rect x="108" y="96" width="54" height="26" rx="6" stroke-opacity="0.5" /><rect x="174" y="96" width="54" height="26" rx="6" fill="#fff" fill-opacity="0.35" stroke="none" />
        <rect x="42" y="134" width="54" height="26" rx="6" stroke-opacity="0.5" /><rect x="108" y="134" width="54" height="26" rx="6" fill="#fff" fill-opacity="0.9" stroke="none" /><rect x="174" y="134" width="54" height="26" rx="6" stroke-opacity="0.5" />
        <rect x="42" y="172" width="54" height="26" rx="6" fill="#fff" fill-opacity="0.35" stroke="none" /><rect x="108" y="172" width="54" height="26" rx="6" stroke-opacity="0.5" />
        <rect x="246" y="60" width="110" height="170" rx="18" fill="#4F46E5" /><path d="M288 74h26" />
        <rect x="260" y="96" width="70" height="34" rx="10" fill="#fff" fill-opacity="0.9" stroke="none" /><path d="M270 108h44M270 118h28" stroke="#4F46E5" />
        <rect x="278" y="142" width="64" height="26" rx="10" stroke-opacity="0.6" /><path d="M290 155h36" stroke-opacity="0.6" />
        <circle cx="301" cy="198" r="16" fill="#fff" stroke="none" /><path d="M294 198l5 5 10-11" stroke="#4F46E5" stroke-width="2.5" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'

// The home's first screen: the search the page answers as the h1, three
// facts, the two actions, and two real screens of the fictional Clínica Demo
// (the day's calendar on a tablet, the patient app on a phone).
const c = useCopy()
const h = computed(() => c('home.v2.hero'))
</script>

<template>
  <section class="hs-hero" aria-labelledby="hero-h">
    <div class="wrap hs-split">
      <div class="hs-hero__text">
        <h1 id="hero-h">{{ h.h1 }}</h1>
        <p class="hs-lead">{{ h.lead }}</p>
        <ul class="hs-ticks">
          <li v-for="t in h.checks" :key="t">{{ t }}</li>
        </ul>
        <div class="btn-row">
          <a class="btn btn--primary" :href="SIGNUP_URL">{{ h.cta }}</a>
          <a class="btn btn--secondary" :href="BOOKING_URL">{{ c('site.demo') }}</a>
        </div>
        <p class="hs-note">{{ h.note }}</p>
      </div>
      <div class="hs-stage hs-stage--hero">
        <img class="hs-tablet" src="/screens/tablet-dia.webp" :alt="h.alts[0]" width="1398" height="1053" fetchpriority="high">
        <img class="hs-phone hs-stage__phone" src="/screens/movil-paciente.webp" :alt="h.alts[1]" width="518" height="1110">
      </div>
    </div>
  </section>
</template>

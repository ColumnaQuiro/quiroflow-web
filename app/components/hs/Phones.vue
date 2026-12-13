<script setup lang="ts">
// Three whole phones: the team's day, a patient's record, the patient app.
const c = useCopy()
const p = computed(() => c('home.v2.phones'))
const SHOTS = ['movil-midia', 'movil-ficha', 'movil-paciente']
</script>

<template>
  <section id="movil" class="section hs-tint" aria-labelledby="movil-h">
    <div class="wrap hs-stack">
      <h2 id="movil-h" class="hs-h2">{{ p.h2 }}</h2>
      <div class="hs-phones">
        <figure v-for="(it, i) in p.items" :key="it[0]">
          <img class="hs-phone" :src="`/screens/${SHOTS[i]}.webp`" :alt="it[2]" width="518" height="1110" loading="lazy" decoding="async">
          <figcaption><strong>{{ it[0] }}</strong>{{ it[1] }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

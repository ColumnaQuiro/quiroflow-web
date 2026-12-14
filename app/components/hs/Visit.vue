<script setup lang="ts">
// One visit in five steps, from the booking to the patient coming back: the
// whole product in one row, right under the facts.
const c = useCopy()
const v = computed(() => c('home.v2.visit'))
const num = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section id="visita" class="hs-visit" aria-labelledby="visita-h">
    <div class="wrap">
      <h2 id="visita-h" class="hs-eyebrow">{{ v.h2 }}</h2>
      <ol>
        <li v-for="(s, i) in v.steps" :key="s[0]">
          <span class="hs-visit__n">{{ num(i) }} · {{ s[0] }}</span>
          <h3>{{ s[1] }}</h3>
          <p>{{ s[2] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

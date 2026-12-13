<script setup lang="ts">
// One linked card per specialty that has its own page. The id stays
// "clinicas": the header's menu links to it.
const c = useCopy()
const s = computed(() => c('home.v2.specialties'))
const localePath = useLocalePath()
const ROUTES = ['software-fisioterapia', 'software-quiropractica', 'software-osteopatia', 'software-podologia']
</script>

<template>
  <section id="clinicas" class="section" aria-labelledby="cli-h">
    <div class="wrap hs-stack">
      <h2 id="cli-h" class="hs-h2">{{ s.h2 }}</h2>
      <div class="hs-cards hs-cards--links">
        <a v-for="(it, i) in s.items" :key="it[0]" class="hs-card" :href="localePath(ROUTES[i])">
          <h3>{{ it[0] }} <span aria-hidden="true">→</span></h3>
          <p>{{ it[1] }}</p>
        </a>
      </div>
    </div>
  </section>
</template>

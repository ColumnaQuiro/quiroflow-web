<script setup lang="ts">
// A heading and a row of short text cards, each a title and one sentence
// under a hairline: the problems, the benefits and the data-protection facts.
defineProps<{ id: string; h2: string; items: string[][]; tint?: boolean }>()
</script>

<template>
  <section :id="id" class="section" :class="{ 'hs-tint': tint }" :aria-labelledby="`${id}-h`">
    <div class="wrap hs-stack">
      <h2 :id="`${id}-h`" class="hs-h2">{{ h2 }}</h2>
      <div class="hs-cards">
        <div v-for="it in items" :key="it[0]" class="hs-card">
          <h3>{{ it[0] }}</h3>
          <p>{{ it[1] }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

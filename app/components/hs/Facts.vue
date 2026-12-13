<script setup lang="ts">
// A strip of facts anyone can check, where other sites put customer counts:
// QuiroFlow shows no numbers or reviews it cannot back.
const c = useCopy()
const facts = computed(() => c('home.v2.facts') as string[])
</script>

<template>
  <div class="hs-facts">
    <ul class="wrap">
      <li v-for="f in facts" :key="f">{{ f }}</li>
    </ul>
  </div>
</template>

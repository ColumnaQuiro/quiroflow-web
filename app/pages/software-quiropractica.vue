<script setup lang="ts">
// Localised slugs rather than /en/software-quiropractica: this page exists to rank,
// and the slug is one of the strongest on-page signals for the term it
// targets. Everything else is in components/sp/Page.vue and
// utils/specialties.ts.
definePageMeta({
  layout: 'kit',
  i18n: { paths: { en: '/chiropractic-software', fr: '/logiciel-chiropraxie' } },
})
</script>

<template>
  <SpPage k="quiro" />
</template>

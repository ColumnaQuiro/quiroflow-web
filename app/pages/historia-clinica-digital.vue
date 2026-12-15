<script setup lang="ts">
// Localised slugs, like the specialty pages: the slug is one of the strongest
// on-page signals for the search the page answers. Everything else is in
// components/ft/Page.vue and utils/features.ts.
definePageMeta({
  layout: 'kit',
  i18n: { paths: { en: '/digital-clinical-records', fr: '/dossier-patient-numerique' } },
})
</script>

<template>
  <FtPage k="historia" />
</template>

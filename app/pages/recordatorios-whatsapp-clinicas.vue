<script setup lang="ts">
// Localised slugs, like the specialty pages: the slug is one of the strongest
// on-page signals for the search the page answers. Everything else is in
// components/ft/Page.vue and utils/features.ts.
definePageMeta({
  layout: 'kit',
  i18n: { paths: { en: '/whatsapp-appointment-reminders', fr: '/rappels-rendez-vous-whatsapp' } },
})
</script>

<template>
  <FtPage k="recordatorios" />
</template>

<script setup lang="ts">
import { AI_ASSISTANTS_DOCS_URL, BOOKING_URL } from '~/utils/links'
import type { LocalisedText } from '~/composables/usePageSeo'

// The homepage. It answers one search, the category itself ("software de
// gestión clínica" and its variants), in the order a clinic owner reads it:
// what it is, the problems it takes away, the functions with a real screen
// each, the specialties, switching, data, price, questions. Pricing, features,
// comparison, switching and each specialty have their own page, so each can
// rank for its own search.
//
// Its sections are as tall as their content, not one per screen like the
// other kit pages: they sit inside .hs, which the kit's main > section rules
// do not reach. The styles are in assets/css/hs.css, shared with the
// specialty pages.
definePageMeta({ layout: 'kit' })

const c = useCopy()
const home = computed(() => c('home'))
const v2 = computed(() => c('home.v2'))
const localePath = useLocalePath()

const titles: LocalisedText = {
  es: 'Software de gestión clínica: agenda, WhatsApp y VeriFactu · QuiroFlow',
  en: 'Practice management software: calendar, WhatsApp, invoices · QuiroFlow',
  fr: 'Logiciel de gestion de cabinet : agenda, WhatsApp, factures · QuiroFlow',
}
const descriptions: LocalisedText = {
  es: 'Software para clínicas con agenda online, recordatorios y recepcionista con IA en WhatsApp, historia clínica, bonos y facturas VeriFactu. Pruébalo 15 días sin tarjeta.',
  en: 'Software for clinics with an online calendar, WhatsApp reminders and AI receptionist, clinical records, packages and VeriFactu invoices. Try it 15 days, no card.',
  fr: 'Logiciel pour cabinets : agenda en ligne, rappels et réceptionniste IA sur WhatsApp, dossier patient, forfaits et factures VeriFactu. 15 jours d’essai sans carte.',
}
const imageAlts: LocalisedText = {
  es: 'QuiroFlow — software de gestión clínica',
  en: 'QuiroFlow — practice management software for clinics',
  fr: 'QuiroFlow — logiciel de gestion de cabinet',
}

// The FAQ schema lists exactly the questions shown on the page.
const faqItems = useFaqItems('home.faq.items')

usePageSeo({
  titles,
  descriptions,
  image: '/og-image.png',
  imageAlts,
  jsonLdKey: 'ld-json-home',
  jsonLd: ({ url, locale, description }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: titles[locale], description, locale }),
      faqJsonLd(faqItems.value),
    ],
  }),
})
</script>

<template>
  <main id="top">
    <div class="hs">
      <HsHero />
      <HsFacts />
      <HsVisit />
      <HsCards id="problemas" :h2="v2.problems.h2" :items="v2.problems.items" />
      <HsVideo />
      <HsCards id="ventajas" :h2="v2.benefits.h2" :items="v2.benefits.items" tint />
      <HsTabs />
      <HsPhones />
      <KitSplitChat
        id="claude"
        :h2="home.claude.h2"
        :lead="home.claude.lead"
        :rows="home.claude.rows"
        :link="{ href: AI_ASSISTANTS_DOCS_URL, label: home.claude.link }"
        :chat="home.claude.chat"
      />
      <HsSpecialties />
      <HsSwitch />
      <HsCards id="datos" :h2="v2.data.h2" :items="v2.data.items" />
      <HsSupport />
      <KitHomePricing class="hs-tint" />
      <KitFaq
        id="preguntas"
        :h2="home.faq.h2"
        :lead="home.faq.lead"
        :items="home.faq.items"
        :link="{ href: BOOKING_URL, label: home.faq.link }"
      >
        <KitEmailCapture />
      </KitFaq>
      <HsCta />
    </div>
  </main>
</template>


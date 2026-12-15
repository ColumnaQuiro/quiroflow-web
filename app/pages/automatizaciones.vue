<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import { FEATURES, FEATURE_ORDER, featureRoute } from '~/utils/features'
import { SHOTS, type ShotName } from '~/utils/specialties'
import type { LocalisedText } from '~/composables/usePageSeo'

// Built as the destination for the "Fisio - automatizaciones IA" ad group:
// the ads promise an AI receptionist and WhatsApp automation, and the
// homepage has that between everything else. Localised slugs for the same
// reason as the specialty pages.
//
// On the new layout, built from the home's pieces (components/hs) like the
// feature pages. The words are the ones it already had (automatizaciones.*,
// and one block each from receptionist, whatsapp, waitlist, booking and
// data); the drawn mockups gave way to real captures of the demo clinic.
definePageMeta({
  layout: 'kit',
  i18n: { paths: { en: '/automation', fr: '/automatisations' } },
})

const c = useCopy()
const a = computed(() => c('automatizaciones'))
const sp = computed(() => c('specialty.common'))
const common = computed(() => c('feature.common'))
const facts = computed(() => c('home.v2.facts') as string[])
const demo = computed(() => c('site.demo') as string)
const data = computed(() => c('data'))
const localePath = useLocalePath()
const { locale } = useLocale()

const alts = computed<Record<string, string>>(() => ({ ...sp.value.alts, ...common.value.alts }))
const hero = SHOTS.automatizacion

// The four things it takes off the desk, each beside the screen that does it.
const BLOCKS: { key: string; shot: ShotName }[] = [
  { key: 'receptionist', shot: 'recepcionista' },
  { key: 'whatsapp', shot: 'bandeja' },
  { key: 'waitlist', shot: 'dia' },
  { key: 'booking', shot: 'citas' },
]
const blocks = computed(() => BLOCKS.map(b => ({ ...c(b.key), id: b.key, shot: SHOTS[b.shot] })))

const edge = computed(() => (a.value.edge.items as { title: string; body: string }[]).map(i => [i.title, i.body]))
const dataItems = computed(() => (data.value.items as { title: string; body: string }[]).map(i => [i.title, i.body]))
const others = computed(() => [
  ...FEATURE_ORDER.map(k => ({ href: localePath(FEATURES[k].route), label: common.value.names[k] })),
  { href: localePath(featureRoute('verifactu', locale.value)), label: common.value.names.verifactu },
])

const titles: LocalisedText = {
  es: 'Recepcionista con IA y recordatorios por WhatsApp | QuiroFlow',
  en: 'AI receptionist and WhatsApp reminders for clinics | QuiroFlow',
  fr: 'Réceptionniste IA et rappels WhatsApp pour cabinets | QuiroFlow',
}
const descriptions: LocalisedText = {
  es: 'La recepcionista con IA contesta tu WhatsApp y reserva, los recordatorios se confirman en un toque y el hueco cancelado se reofrece solo a la lista de espera.',
  en: 'An AI receptionist that answers your WhatsApp and books, reminders confirmed in one tap, and cancelled slots re-offered to the waiting list.',
  fr: "Une réceptionniste IA qui répond à votre WhatsApp et réserve, des rappels confirmés en un geste et les créneaux annulés reproposés automatiquement.",
}
const imageAlts: LocalisedText = {
  es: 'QuiroFlow — recepcionista con IA y automatizaciones para clínicas',
  en: 'QuiroFlow — AI receptionist and automation for clinics',
  fr: 'QuiroFlow — réceptionniste IA et automatisations pour cabinets',
}

// The FAQ schema lists exactly the questions shown on the page, and the
// breadcrumb schema the trail above the h1.
const faqItems = useFaqItems('automatizaciones.faq.items')

usePageSeo({
  titles,
  descriptions,
  image: '/og-image.png',
  imageAlts,
  jsonLdKey: 'ld-json-automatizaciones',
  jsonLd: ({ url, locale: l, description }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: titles[l], description, locale: l }),
      breadcrumbJsonLd([
        { name: sp.value.home, url: `https://quiroflow.com${localePath('index')}` },
        { name: common.value.functions, url: `https://quiroflow.com${localePath('funcionalidades')}` },
        { name: a.value.badge, url },
      ]),
      faqJsonLd(faqItems.value),
    ],
  }),
})
</script>

<template>
  <main id="top">
    <div class="hs hs--sp">
      <section class="hs-hero" aria-labelledby="hero-h">
        <div class="wrap hs-split">
          <div class="hs-hero__text">
            <nav class="hs-crumbs" :aria-label="sp.crumbs">
              <ol>
                <li><a :href="localePath('index')">{{ sp.home }}</a></li>
                <li><a :href="localePath('funcionalidades')">{{ common.functions }}</a></li>
                <li aria-current="page">{{ a.badge }}</li>
              </ol>
            </nav>
            <h1 id="hero-h">{{ a.title }}</h1>
            <p class="hs-lead">{{ a.description }}</p>
            <div class="btn-row">
              <a class="btn btn--primary" :href="SIGNUP_URL">{{ sp.cta }}</a>
              <a class="btn btn--secondary" :href="BOOKING_URL">{{ demo }}</a>
            </div>
            <p class="hs-note">{{ sp.note }}</p>
          </div>
          <div class="hs-stage">
            <img :class="`hs-${hero.kind}`" :src="hero.src" :alt="alts[hero.alt]" :width="hero.w" :height="hero.h" fetchpriority="high">
          </div>
        </div>
      </section>

      <div class="hs-facts">
        <ul class="wrap">
          <li v-for="f in facts" :key="f">{{ f }}</li>
        </ul>
      </div>

      <section id="funcionalidades" class="section" aria-labelledby="funcionalidades-h">
        <div class="wrap hs-stack">
          <h2 id="funcionalidades-h" class="hs-h2">{{ a.sectionTitle }}</h2>
          <div v-for="b in blocks" :key="b.id" class="hs-split hs-block">
            <div class="hs-panel__text">
              <p class="hs-eyebrow">{{ b.eyebrow }}</p>
              <h3>{{ b.title }}</h3>
              <p class="hs-p">{{ b.description }}</p>
            </div>
            <div class="hs-stage" :class="{ 'hs-stage--single': b.shot.kind !== 'tablet' }">
              <img :class="`hs-${b.shot.kind}`" :src="b.shot.src" :alt="alts[b.shot.alt]" :width="b.shot.w" :height="b.shot.h" loading="lazy" decoding="async">
            </div>
          </div>
        </div>
      </section>

      <HsCards id="semana" :h2="a.edge.title" :items="edge" tint />
      <HsCards id="datos" :h2="data.title" :items="dataItems" />

      <KitFaq id="preguntas" :h2="a.faq.title" :lead="sp.faqLead" :items="a.faq.items" :hm="2">
        <KitEmailCapture form-name="automatizaciones-info" />
      </KitFaq>

      <section class="hs-others" :aria-label="common.others">
        <ul class="wrap">
          <li>{{ common.others }}</li>
          <li v-for="o in others" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ sp.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta :title="a.cta.title" :line="a.cta.description" />
    </div>
  </main>
</template>

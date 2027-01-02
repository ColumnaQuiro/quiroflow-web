<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import { SHOTS, SPECIALTIES, SPECIALTY_ORDER, type SpecialtyKey } from '~/utils/specialties'

// A specialty page: the search it answers as the h1, the problems, what
// changes, the functions in tabs with a real screen each, the specialty's
// own block, teams, data, the price, the questions and the way to the other
// specialties. Built from the home's pieces (components/hs) inside .hs.
// No reviews, counts or other programs' names: the site shows none it
// cannot back.
const props = defineProps<{ k: SpecialtyKey }>()
const sp = SPECIALTIES[props.k]

const c = useCopy()
const t = computed(() => c(`specialty.${props.k}`))
const common = computed(() => c('specialty.common'))
const facts = computed(() => c('home.v2.facts') as string[])
const demo = computed(() => c('site.demo') as string)
const localePath = useLocalePath()

const own = sp.own ? SHOTS[sp.own] : null
const heroPhone = SHOTS[sp.heroPhone]
const { locale } = useLocale()
// Spanish-only pages and guides that belong to one specialty. Linked from it
// so Google reaches them from a page it already weighs, not only through the
// sitemap.
const MORE: Partial<Record<SpecialtyKey, { href: string; label: string }[]>> = {
  fisio: [
    { href: '/software-fisioterapia-pilates', label: 'Fisioterapia y pilates' },
    { href: '/software-ejercicios-fisioterapia', label: 'Ejercicios para casa' },
    { href: '/recursos/mejor-software-fisioterapia', label: 'Comparativa de programas de fisioterapia' },
    { href: '/recursos/factura-fisioterapia-iva', label: 'Factura de fisioterapia e IVA' },
    { href: '/recursos/historia-clinica-fisioterapia', label: 'Historia clínica en fisioterapia' },
  ],
  quiro: [{ href: '/recursos/programas-gestion-clinica-quiropractica', label: 'Comparativa de programas de quiropráctica' }],
}
const more = computed(() => (locale.value === 'es' ? MORE[props.k] ?? [] : []))
// Spanish narration, so Spanish only.
const video = computed(() => (props.k === 'fisio' && locale.value === 'es' ? 'fisioterapia' as const : null))
const others = computed(() => SPECIALTY_ORDER.filter(k => k !== props.k).map(k => ({ href: localePath(SPECIALTIES[k].route), label: common.value.names[k] })))

// The FAQ schema lists exactly the questions shown on the page, and the
// breadcrumb schema the trail above the h1.
const faqItems = useFaqItems(`specialty.${props.k}.faq.items`)
usePageSeo({
  titles: sp.titles,
  descriptions: sp.descriptions,
  image: sp.image,
  imageAlts: sp.imageAlts,
  jsonLdKey: `ld-json-${sp.route}`,
  jsonLd: ({ url, locale, description }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: sp.titles[locale], description, locale }),
      breadcrumbJsonLd([
        { name: common.value.home, url: `https://quiroflow.com${localePath('index')}` },
        { name: t.value.crumb, url },
      ]),
      faqJsonLd(faqItems.value),
      ...(video.value ? [videoJsonLd(video.value)] : []),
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
            <nav class="hs-crumbs" :aria-label="common.crumbs">
              <ol>
                <li><a :href="localePath('index')">{{ common.home }}</a></li>
                <li aria-current="page">{{ t.crumb }}</li>
              </ol>
            </nav>
            <h1 id="hero-h">{{ t.h1 }}</h1>
            <p class="hs-lead">{{ t.lead }}</p>
            <ul class="hs-ticks">
              <li v-for="x in t.checks" :key="x">{{ x }}</li>
            </ul>
            <div class="btn-row">
              <a class="btn btn--primary" :href="SIGNUP_URL">{{ common.cta }}</a>
              <a class="btn btn--secondary" :href="BOOKING_URL">{{ demo }}</a>
            </div>
            <p class="hs-note">{{ common.note }}</p>
          </div>
          <div class="hs-stage hs-stage--hero">
            <img class="hs-tablet" :src="SHOTS.dia.src" :alt="common.alts.dia" :width="SHOTS.dia.w" :height="SHOTS.dia.h" fetchpriority="high">
            <img class="hs-phone hs-stage__phone" :src="heroPhone.src" :alt="common.alts[heroPhone.alt]" :width="heroPhone.w" :height="heroPhone.h">
          </div>
        </div>
      </section>

      <div class="hs-facts">
        <ul class="wrap">
          <li v-for="f in facts" :key="f">{{ f }}</li>
        </ul>
      </div>

      <HsClipSection v-if="video" :k="video" />

      <HsCards id="problemas" :h2="t.problems.h2" :items="t.problems.items" />
      <HsCards id="ventajas" :h2="t.benefits.h2" :items="t.benefits.items" tint />
      <SpTabs :h2="t.tabs.h2" :label="t.tabs.label" :items="t.tabs.items" :meta="sp.tabs" :alts="common.alts" />

      <section v-if="own" id="especialidad" class="section hs-own" aria-labelledby="especialidad-h" style="border-top: 1px solid var(--line)">
        <div class="wrap hs-split">
          <div class="hs-stage">
            <img :class="`hs-${own.kind}`" :src="own.src" :alt="common.alts[own.alt]" :width="own.w" :height="own.h" loading="lazy" decoding="async">
          </div>
          <div>
            <h2 id="especialidad-h" class="hs-h2">{{ t.own.h2 }}</h2>
            <div v-for="it in t.own.items" :key="it[0]" class="hs-card">
              <h3>{{ it[0] }}</h3>
              <p>{{ it[1] }}</p>
            </div>
          </div>
        </div>
      </section>
      <HsCards v-else id="especialidad" :h2="t.own.h2" :items="t.own.items" />

      <HsCards id="equipo" :h2="t.team.h2" :items="t.team.items" tint />
      <HsCards id="datos" :h2="t.data.h2" :items="common.data" />

      <section id="precios" class="section hs-tint" aria-labelledby="precios-h">
        <div class="wrap hs-price">
          <div>
            <h2 id="precios-h" class="hs-h2">{{ t.price.h2 }}</h2>
            <p class="hs-p">{{ t.price.text }}</p>
          </div>
          <a class="btn btn--primary" :href="localePath('precios')">{{ common.priceLink }}</a>
        </div>
      </section>

      <KitFaq
        id="preguntas"
        :h2="t.faq.h2"
        :lead="common.faqLead"
        :items="t.faq.items"
        :link="{ href: BOOKING_URL, label: demo }"
      />

      <section v-if="more.length" class="hs-others" aria-label="Guías">
        <ul class="wrap">
          <li>También te interesa</li>
          <li v-for="o in more" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
        </ul>
      </section>

      <section class="hs-others" :aria-label="common.others">
        <ul class="wrap">
          <li>{{ common.others }}</li>
          <li v-for="o in others" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ common.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta :title="t.cta.title" :line="t.cta.line" />
    </div>
  </main>
</template>

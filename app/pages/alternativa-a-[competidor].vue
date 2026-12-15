<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import type { LocalisedText } from '~/composables/usePageSeo'
import { alternatives, findAlternative } from '~/content/alternatives'
import { ROW_FLAGS } from '~/utils/comparison'
import { SHOTS } from '~/utils/specialties'

// Spanish only, like /verifactu-clinicas: "alternativa a PracticeHub" is a
// search a Spanish clinic makes, and the copy leans on VeriFactu and on
// Spanish competitors that mean nothing in /en or /fr.
//
// On the new layout, built from the home's pieces (components/hs). The words
// are the ones in content/alternatives.ts and the table is still
// utils/comparison.ts, so nothing said about another program changed.
definePageMeta({
  layout: 'kit',
  i18n: { locales: ['es'] },
})

const route = useRoute()
const alternative = findAlternative(String(route.params.competidor))
if (!alternative) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const c = useCopy()
const cmp = computed(() => c('comparison'))
const sp = computed(() => c('specialty.common'))
const facts = computed(() => c('home.v2.facts') as string[])
const demo = computed(() => c('site.demo') as string)
const compare = computed(() => c('site.footer.compare') as string)
const localePath = useLocalePath()

const alts = computed<Record<string, string>>(() => ({ ...sp.value.alts, ...c('feature.common.alts') }))
const hero = [SHOTS.dia, SHOTS.citas]
const crumb = `Alternativa a ${alternative.name}`

// usePageSeo takes a string per locale; this page only ever renders in one.
const onlyEs = (text: string): LocalisedText => ({ es: text, en: text, fr: text })

// QuiroFlow against this one competitor, from the same flags as the
// comparison page. The last row (published price) is left out: it is not a
// feature.
const rows = computed(() =>
  (cmp.value.rows as string[]).slice(0, -1).map((feature, i) => ({
    feature,
    quiroflow: ROW_FLAGS[i].quiroflow,
    competitor: ROW_FLAGS[i][alternative.competitor],
  })),
)
const honest = [
  [`Lo que ${alternative.name} hace bien`, alternative.strengths],
  ['Cuándo puede seguir encajándote', alternative.stillFits],
]
const others = alternatives.filter(x => x.slug !== alternative.slug)

usePageSeo({
  titles: onlyEs(alternative.title),
  descriptions: onlyEs(alternative.description),
  image: '/og-image.png',
  imageAlts: onlyEs(`QuiroFlow, alternativa a ${alternative.name}`),
  jsonLdKey: 'ld-json-alternativa',
  jsonLd: ({ url, description }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: alternative.title, description, locale: 'es' }),
      breadcrumbJsonLd([
        { name: sp.value.home, url: 'https://quiroflow.com/' },
        { name: compare.value, url: `https://quiroflow.com${localePath('comparativa')}` },
        { name: crumb, url },
      ]),
      faqJsonLd(alternative.faq),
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
                <li><a :href="localePath('comparativa')">{{ compare }}</a></li>
                <li aria-current="page">{{ crumb }}</li>
              </ol>
            </nav>
            <h1 id="hero-h">{{ alternative.heading }}</h1>
            <p class="hs-lead">{{ alternative.intro }}</p>
            <div class="btn-row">
              <a class="btn btn--primary" :href="SIGNUP_URL">{{ sp.cta }}</a>
              <a class="btn btn--secondary" :href="BOOKING_URL">{{ demo }}</a>
            </div>
            <p class="hs-note">{{ sp.note }}</p>
          </div>
          <div class="hs-stage hs-stage--hero">
            <img class="hs-tablet" :src="hero[0].src" :alt="alts[hero[0].alt]" :width="hero[0].w" :height="hero[0].h" fetchpriority="high">
            <img class="hs-phone hs-stage__phone" :src="hero[1].src" :alt="alts[hero[1].alt]" :width="hero[1].w" :height="hero[1].h">
          </div>
        </div>
      </section>

      <div class="hs-facts">
        <ul class="wrap">
          <li v-for="f in facts" :key="f">{{ f }}</li>
        </ul>
      </div>

      <HsCards id="encaje" :h2="`${alternative.name}, con sus puntos fuertes`" :items="honest" />

      <section id="funcionalidades" class="section hs-tint" aria-labelledby="funcionalidades-h">
        <div class="wrap hs-stack">
          <div class="hs-stack hs-stack--tight">
            <h2 id="funcionalidades-h" class="hs-h2">QuiroFlow frente a {{ alternative.name }}</h2>
            <p class="hs-p">{{ cmp.subtitle }}</p>
          </div>
          <div class="hs-table hs-table--yn">
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ cmp.featureHeader }}</th>
                  <th scope="col">QuiroFlow</th>
                  <th scope="col">{{ alternative.name }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in rows" :key="row.feature">
                  <th scope="row">{{ row.feature }}</th>
                  <td v-for="(on, i) in [row.quiroflow, row.competitor]" :key="i">
                    <template v-if="on"><span class="hs-yes" aria-hidden="true">✓</span><span class="sr-only">{{ cmp.yes }}</span></template>
                    <template v-else><span aria-hidden="true">—</span><span class="sr-only">{{ cmp.notShown }}</span></template>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="hs-note">{{ cmp.footnote }}</p>
          <p><a class="link" :href="localePath('comparativa')">Ver la comparativa completa</a></p>
        </div>
      </section>

      <section id="cambio" class="section" aria-labelledby="cambio-h">
        <div class="wrap hs-price">
          <div>
            <h2 id="cambio-h" class="hs-h2">Cómo es el cambio desde {{ alternative.name }}</h2>
            <p class="hs-p">{{ alternative.migration }}</p>
          </div>
          <a class="btn btn--primary" :href="localePath('cambiar-de-programa')">Ver cómo se cambia</a>
        </div>
      </section>

      <KitFaq
        id="preguntas"
        :h2="`Preguntas frecuentes sobre ${alternative.name} y QuiroFlow`"
        :lead="sp.faqLead"
        :items="alternative.faq"
        :link="{ href: BOOKING_URL, label: demo }"
      />

      <section class="hs-others" aria-label="Otras comparativas">
        <ul class="wrap">
          <li>Otras comparativas</li>
          <li v-for="o in others" :key="o.slug"><a class="link" :href="`/alternativa-a-${o.slug}`">Alternativa a {{ o.name }}</a></li>
          <li><a class="link" :href="localePath('comparativa')">{{ compare }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ sp.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta
        title="Pruébalo con los datos de tu clínica"
        :line="`15 días de prueba sin tarjeta, con la migración incluida, o cuéntanos cómo trabajáis con ${alternative.name} y te enseñamos el cambio.`"
      />
    </div>
  </main>
</template>

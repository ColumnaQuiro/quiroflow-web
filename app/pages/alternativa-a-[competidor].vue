<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import type { LocalisedText } from '~/composables/usePageSeo'
import { alternatives, findAlternative } from '~/content/alternatives'
import { SHOTS } from '~/utils/specialties'

// Spanish only, like /verifactu-clinicas: "alternativa a PracticeHub" is a
// search a Spanish clinic makes, and the copy leans on VeriFactu and on
// Spanish competitors that mean nothing in /en or /fr.
//
// Built from the home's pieces (components/hs). Everything but the frame comes
// from content/alternatives.ts, sections and their order included, so that the
// five pages are five pages and not one with the name swapped.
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
const sp = computed(() => c('specialty.common'))
const demo = computed(() => c('site.demo') as string)
const compare = computed(() => c('site.footer.compare') as string)
const localePath = useLocalePath()

const alts = computed<Record<string, string>>(() => ({ ...sp.value.alts, ...c('feature.common.alts') }))
const hero = alternative.shots.map(name => SHOTS[name])
const crumb = `Alternativa a ${alternative.name}`

// usePageSeo takes a string per locale; this page only ever renders in one.
const onlyEs = (text: string): LocalisedText => ({ es: text, en: text, fr: text })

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

      <template v-for="b in alternative.blocks" :key="b.id">
        <HsCards v-if="b.type === 'cards'" :id="b.id" :h2="b.h2" :items="b.items" />

        <section v-else :id="b.id" class="section" :class="{ 'hs-tint': 'tint' in b && b.tint }" :aria-labelledby="`${b.id}-h`">
          <div class="wrap hs-stack">
            <div class="hs-stack hs-stack--tight">
              <h2 :id="`${b.id}-h`" class="hs-h2">{{ b.h2 }}</h2>
              <p v-if="'lead' in b && b.lead" class="hs-p">{{ b.lead }}</p>
              <template v-if="b.type === 'text'">
                <p v-for="p in b.paragraphs" :key="p" class="hs-p">{{ p }}</p>
                <p v-if="b.link"><a class="link" :href="b.link.href">{{ b.link.label }}</a></p>
              </template>
            </div>

            <template v-if="b.type === 'table'">
              <div class="hs-table hs-table--alt" tabindex="0" role="region" :aria-labelledby="`${b.id}-h`">
                <table role="table">
                  <thead role="rowgroup">
                    <tr role="row">
                      <template v-for="(col, i) in b.cols" :key="i">
                        <th v-if="col" scope="col" role="columnheader">{{ col }}</th>
                        <td v-else role="cell" />
                      </template>
                    </tr>
                  </thead>
                  <tbody role="rowgroup">
                    <tr v-for="row in b.rows" :key="row[0]" role="row">
                      <th scope="row" role="rowheader">{{ row[0] }}</th>
                      <td v-for="(cell, i) in row.slice(1)" :key="i" role="cell" :data-col="b.cols[i + 1]">{{ cell }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p v-if="b.note" class="hs-note">{{ b.note }}</p>
            </template>

            <ol v-else-if="b.type === 'steps'" class="hs-how">
              <li v-for="(it, i) in b.items" :key="it[0]">
                <span class="hs-how__n" aria-hidden="true">{{ i + 1 }}</span>
                <div>
                  <h3>{{ it[0] }}</h3>
                  <p>{{ it[1] }}</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
      </template>

      <KitFaq
        id="preguntas"
        :h2="`Preguntas sobre ${alternative.name} y QuiroFlow`"
        :lead="alternative.faqLead"
        :items="alternative.faq"
        :link="{ href: BOOKING_URL, label: demo }"
      />

      <div class="wrap">
        <p class="hs-note hs-source">{{ alternative.source }} Si algo ha cambiado, escríbenos y lo corregimos.</p>
      </div>

      <section class="hs-others" aria-label="Otras comparativas">
        <ul class="wrap">
          <li>Otras comparativas</li>
          <li v-for="o in others" :key="o.slug"><a class="link" :href="`/alternativa-a-${o.slug}`">Alternativa a {{ o.name }}</a></li>
          <li><a class="link" :href="localePath('comparativa')">{{ compare }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ sp.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta :title="alternative.close.title" :line="alternative.close.line" />
    </div>
  </main>
</template>

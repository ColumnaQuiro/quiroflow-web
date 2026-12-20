<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import { LANDINGS } from '~/content/landings'
import { SHOTS } from '~/utils/specialties'
import type { LocalisedText } from '~/composables/usePageSeo'

// A Spanish-only product page (content/landings.ts), on the same pieces as
// pages/verifactu-clinicas.vue: hero with two real screens, the facts strip,
// sections alternating with a screen, the FAQ and the closing band.
const props = defineProps<{ k: keyof typeof LANDINGS }>()
const lp = LANDINGS[props.k]

const c = useCopy()
const sp = computed(() => c('specialty.common'))
const facts = computed(() => c('home.v2.facts') as string[])
const demo = computed(() => c('site.demo') as string)
const localePath = useLocalePath()

const onlyEs = (text: string): LocalisedText => ({ es: text, en: text, fr: text })
const hero = lp.hero.map(n => SHOTS[n])
const shotAlt = (name: string) => (sp.value.alts as Record<string, string>)[name] ?? `QuiroFlow — ${lp.crumb}`

usePageSeo({
  titles: onlyEs(lp.title),
  descriptions: onlyEs(lp.description),
  image: '/og-fisioterapia.png',
  imageAlts: onlyEs(`QuiroFlow — ${lp.crumb}`),
  jsonLdKey: `ld-json-${lp.route}`,
  jsonLd: ({ url }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: lp.title, description: lp.description, locale: 'es' }),
      breadcrumbJsonLd([
        { name: sp.value.home, url: 'https://quiroflow.com/' },
        { name: sp.value.names.fisio, url: 'https://quiroflow.com/software-fisioterapia' },
        { name: lp.crumb, url },
      ]),
      faqJsonLd(lp.faq),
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
                <li><a :href="localePath('software-fisioterapia')">{{ sp.names.fisio }}</a></li>
                <li aria-current="page">{{ lp.crumb }}</li>
              </ol>
            </nav>
            <h1 id="hero-h">{{ lp.h1 }}</h1>
            <p class="hs-lead">{{ lp.lead }}</p>
            <ul class="hs-ticks">
              <li v-for="x in lp.checks" :key="x">{{ x }}</li>
            </ul>
            <div class="btn-row">
              <a class="btn btn--primary" :href="SIGNUP_URL">{{ sp.cta }}</a>
              <a class="btn btn--secondary" :href="BOOKING_URL">{{ demo }}</a>
            </div>
            <p class="hs-note">{{ sp.note }}</p>
          </div>
          <div class="hs-stage hs-stage--row">
            <img
              v-for="(s, i) in hero"
              :key="s.src"
              :class="`hs-${s.kind}`"
              :src="s.src"
              :alt="shotAlt(lp.hero[i]!)"
              :width="s.w"
              :height="s.h"
              :fetchpriority="i === 0 ? 'high' : undefined"
            >
          </div>
        </div>
      </section>

      <div class="hs-facts">
        <ul class="wrap">
          <li v-for="f in facts" :key="f">{{ f }}</li>
        </ul>
      </div>

      <section
        v-for="(s, i) in lp.sections"
        :id="s.id"
        :key="s.id"
        class="section"
        :class="{ 'hs-tint': i % 2 === 1 }"
        :aria-labelledby="`${s.id}-h`"
      >
        <div v-if="s.shot" class="wrap hs-split">
          <div class="hs-stack" :style="i % 2 === 1 ? 'order: 2' : undefined">
            <h2 :id="`${s.id}-h`" class="hs-h2">{{ s.h2 }}</h2>
            <p class="hs-p">{{ s.p }}</p>
            <ul v-if="s.list" class="hs-ticks">
              <li v-for="x in s.list" :key="x">{{ x }}</li>
            </ul>
            <div v-if="s.cards" class="hs-cards">
              <div v-for="it in s.cards" :key="it[0]" class="hs-card">
                <h3>{{ it[0] }}</h3>
                <p>{{ it[1] }}</p>
              </div>
            </div>
          </div>
          <div class="hs-stage">
            <img
              :class="`hs-${SHOTS[s.shot].kind}`"
              :src="SHOTS[s.shot].src"
              :alt="shotAlt(s.shot)"
              :width="SHOTS[s.shot].w"
              :height="SHOTS[s.shot].h"
              loading="lazy"
              decoding="async"
            >
          </div>
        </div>
        <div v-else class="wrap hs-stack">
          <h2 :id="`${s.id}-h`" class="hs-h2">{{ s.h2 }}</h2>
          <p class="hs-p">{{ s.p }}</p>
          <ul v-if="s.list" class="hs-ticks">
            <li v-for="x in s.list" :key="x">{{ x }}</li>
          </ul>
          <div v-if="s.cards" class="hs-cards">
            <div v-for="it in s.cards" :key="it[0]" class="hs-card">
              <h3>{{ it[0] }}</h3>
              <p>{{ it[1] }}</p>
            </div>
          </div>
        </div>
      </section>

      <KitFaq
        id="preguntas"
        h2="Preguntas frecuentes"
        :lead="sp.faqLead"
        :items="lp.faq"
        :link="{ href: BOOKING_URL, label: demo }"
      />

      <section class="hs-others" aria-label="También te interesa">
        <ul class="wrap">
          <li>También te interesa</li>
          <li v-for="o in lp.related" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ sp.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta :title="lp.cta.title" :line="lp.cta.line" />
    </div>
  </main>
</template>

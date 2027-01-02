<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import { FEATURES, FEATURE_ORDER, featureRoute, type FeatureKey } from '~/utils/features'
import { SHOTS, SPECIALTIES, SPECIALTY_ORDER } from '~/utils/specialties'

// A feature page: the search it answers as the h1, what it saves, what it
// includes, how it works in steps beside a real screen, how each specialty
// uses it, the price, the questions and the way to the other functions.
// Built from the home's pieces (components/hs) inside .hs, like the
// specialty pages. No reviews, counts or other programs' names.
const props = defineProps<{ k: FeatureKey }>()
const ft = FEATURES[props.k]

const c = useCopy()
const t = computed(() => c(`feature.${props.k}`))
const common = computed(() => c('feature.common'))
const sp = computed(() => c('specialty.common'))
const facts = computed(() => c('home.v2.facts') as string[])
const demo = computed(() => c('site.demo') as string)
const localePath = useLocalePath()
const { locale } = useLocale()

const alts = computed<Record<string, string>>(() => ({ ...sp.value.alts, ...common.value.alts }))
const hero = ft.hero.shots.map(n => SHOTS[n])
const how = SHOTS[ft.how]
const num = (i: number) => String(i + 1).padStart(2, '0')

const specialties = computed(() => SPECIALTY_ORDER.map(k => ({ href: localePath(SPECIALTIES[k].route), name: sp.value.names[k], line: t.value.specialties.items[k] })))
// Spanish narration, so Spanish only.
const video = computed(() => (props.k === 'recepcionista' && locale.value === 'es' ? 'recepcionista' as const : null))
const others = computed(() => [
  ...FEATURE_ORDER.filter(k => k !== props.k).map(k => ({ href: localePath(FEATURES[k].route), label: common.value.names[k] })),
  { href: localePath(featureRoute('verifactu', locale.value)), label: common.value.names.verifactu },
  { href: localePath('automatizaciones'), label: common.value.names.automatizaciones },
])

// The FAQ schema lists exactly the questions shown on the page, and the
// breadcrumb schema the trail above the h1.
const faqItems = useFaqItems(`feature.${props.k}.faq.items`)
usePageSeo({
  titles: ft.titles,
  descriptions: ft.descriptions,
  image: '/og-image.png',
  imageAlts: ft.imageAlts,
  jsonLdKey: `ld-json-${ft.route}`,
  jsonLd: ({ url, locale: l, description }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: ft.titles[l], description, locale: l }),
      breadcrumbJsonLd([
        { name: sp.value.home, url: `https://quiroflow.com${localePath('index')}` },
        { name: common.value.functions, url: `https://quiroflow.com${localePath('funcionalidades')}` },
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
            <nav class="hs-crumbs" :aria-label="sp.crumbs">
              <ol>
                <li><a :href="localePath('index')">{{ sp.home }}</a></li>
                <li><a :href="localePath('funcionalidades')">{{ common.functions }}</a></li>
                <li aria-current="page">{{ t.crumb }}</li>
              </ol>
            </nav>
            <h1 id="hero-h">{{ t.h1 }}</h1>
            <p class="hs-lead">{{ t.lead }}</p>
            <ul class="hs-ticks">
              <li v-for="x in t.checks" :key="x">{{ x }}</li>
            </ul>
            <div class="btn-row">
              <a class="btn btn--primary" :href="SIGNUP_URL">{{ sp.cta }}</a>
              <a class="btn btn--secondary" :href="BOOKING_URL">{{ demo }}</a>
            </div>
            <p class="hs-note">{{ sp.note }}</p>
          </div>
          <div v-if="ft.hero.kind === 'duo'" class="hs-stage hs-stage--hero">
            <img class="hs-tablet" :src="hero[0].src" :alt="alts[hero[0].alt]" :width="hero[0].w" :height="hero[0].h" fetchpriority="high">
            <img class="hs-phone hs-stage__phone" :src="hero[1].src" :alt="alts[hero[1].alt]" :width="hero[1].w" :height="hero[1].h">
          </div>
          <div v-else class="hs-stage" :class="`hs-stage--${ft.hero.kind}`">
            <img v-for="(s, i) in hero" :key="s.src" :class="`hs-${s.kind}`" :src="s.src" :alt="alts[s.alt]" :width="s.w" :height="s.h" :fetchpriority="i === 0 ? 'high' : undefined">
          </div>
        </div>
      </section>

      <div class="hs-facts">
        <ul class="wrap">
          <li v-for="f in facts" :key="f">{{ f }}</li>
        </ul>
      </div>

      <HsClipSection v-if="video" :k="video" />

      <HsCards id="ventajas" :h2="t.benefits.h2" :items="t.benefits.items" />
      <HsCards id="incluye" :h2="t.features.h2" :items="t.features.items" tint />

      <section id="como-funciona" class="section" aria-labelledby="como-funciona-h">
        <div class="wrap hs-split hs-split--top">
          <div class="hs-stack">
            <h2 id="como-funciona-h" class="hs-h2">{{ t.how.h2 }}</h2>
            <ol class="hs-how">
              <li v-for="(s, i) in t.how.steps" :key="s[0]">
                <span class="hs-how__n">{{ num(i) }}</span>
                <div>
                  <h3>{{ s[0] }}</h3>
                  <p>{{ s[1] }}</p>
                </div>
              </li>
            </ol>
          </div>
          <div class="hs-stage">
            <img :class="`hs-${how.kind}`" :src="how.src" :alt="alts[how.alt]" :width="how.w" :height="how.h" loading="lazy" decoding="async">
          </div>
        </div>
      </section>

      <section id="especialidades" class="section hs-tint" aria-labelledby="especialidades-h">
        <div class="wrap hs-stack">
          <h2 id="especialidades-h" class="hs-h2">{{ t.specialties.h2 }}</h2>
          <div class="hs-cards hs-cards--links">
            <a v-for="s in specialties" :key="s.href" class="hs-card" :href="s.href">
              <h3>{{ s.name }}</h3>
              <p>{{ s.line }}</p>
            </a>
          </div>
        </div>
      </section>

      <section id="precios" class="section" aria-labelledby="precios-h">
        <div class="wrap hs-price">
          <div>
            <h2 id="precios-h" class="hs-h2">{{ t.price.h2 }}</h2>
            <p class="hs-p">{{ t.price.text }}</p>
          </div>
          <a class="btn btn--primary" :href="localePath('precios')">{{ sp.priceLink }}</a>
        </div>
      </section>

      <KitFaq
        id="preguntas"
        :h2="t.faq.h2"
        :lead="sp.faqLead"
        :items="t.faq.items"
        :link="{ href: BOOKING_URL, label: demo }"
      />

      <section class="hs-others" :aria-label="common.others">
        <ul class="wrap">
          <li>{{ common.others }}</li>
          <li v-for="o in others" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ sp.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta :title="t.cta.title" :line="t.cta.line" />
    </div>
  </main>
</template>

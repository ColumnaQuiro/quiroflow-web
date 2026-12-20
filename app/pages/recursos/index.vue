<script setup lang="ts">
import { posts } from '~/content/posts'
import { guides } from '~/content/guides'
import type { LocalisedText } from '~/composables/usePageSeo'

// The guides, on the new layout: a plain heading, each guide as a card under
// a hairline, the email form and the closing band. Same words as before.
definePageMeta({
  layout: 'kit',
  i18n: { paths: { en: '/resources', fr: '/ressources' } },
})

const c = useCopy()
const r = computed(() => c('resources'))
const sp = computed(() => c('specialty.common'))
const { locale } = useLocale()
const localePath = useLocalePath()

const titles: LocalisedText = {
  es: 'Recursos para gestionar una clínica | QuiroFlow',
  en: 'Resources for running a clinic | QuiroFlow',
  fr: 'Ressources pour gérer un cabinet | QuiroFlow',
}
const descriptions: LocalisedText = {
  es: 'Guías prácticas sobre agenda, retención de pacientes, bonos y protección de datos en clínicas de quiropráctica, fisioterapia y osteopatía.',
  en: 'Practical guides on scheduling, patient retention, packages and data protection in chiropractic, physiotherapy and osteopathy clinics.',
  fr: "Guides pratiques sur l'agenda, la fidélisation des patients, les forfaits et la protection des données pour les cabinets de chiropraxie et de kinésithérapie.",
}

const hasPosts = computed(() => posts.length > 0)

// The translated posts, plus the Spanish-only guides on /recursos. Each guide
// is its own page file, so its link is a plain path rather than recursos-slug.
const entries = computed(() =>
  [
    ...posts.map(post => ({
      href: localePath({ name: 'recursos-slug', params: { slug: post.slug[locale.value] } }),
      date: post.date,
      title: post.title[locale.value],
      description: post.description[locale.value],
      readingMinutes: post.readingMinutes,
    })),
    ...(locale.value === 'es'
      ? guides.map(g => ({ href: `/recursos/${g.slug}`, date: g.date, title: g.title, description: g.description, readingMinutes: g.readingMinutes }))
      : []),
  ].sort((a, b) => b.date.localeCompare(a.date)),
)

const dateFormatter = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }))

usePageSeo({
  titles,
  descriptions,
  // An index page with nothing on it is a thin page, and a thin page in the
  // sitemap is worse than no page at all. It indexes itself the moment the
  // first post lands -- see the matching note in nuxt.config.ts's sitemap
  // exclude list, which has to be edited by hand at the same time.
  robots: hasPosts.value ? undefined : 'noindex, follow',
})
</script>

<template>
  <main id="top">
    <div class="hs hs--sp">
      <section class="hs-hero hs-hero--plain" aria-labelledby="hero-h">
        <div class="wrap hs-hero__text">
          <nav class="hs-crumbs" :aria-label="sp.crumbs">
            <ol>
              <li><a :href="localePath('index')">{{ sp.home }}</a></li>
              <li aria-current="page">{{ r.badge }}</li>
            </ol>
          </nav>
          <h1 id="hero-h">{{ r.title }}</h1>
          <p class="hs-lead">{{ r.description }}</p>
        </div>
      </section>

      <section id="guias" class="section hs-posts" :aria-label="r.badge">
        <div class="wrap">
          <div v-if="hasPosts" class="hs-cards hs-cards--posts">
            <a
              v-for="entry in entries"
              :key="entry.href"
              class="hs-card"
              :href="entry.href"
            >
              <p class="hs-meta">
                <time :datetime="entry.date">{{ dateFormatter.format(new Date(entry.date)) }}</time>
                · {{ entry.readingMinutes }} {{ r.readingTime }}
              </p>
              <h2>{{ entry.title }}</h2>
              <p>{{ entry.description }}</p>
              <span class="link">{{ r.readMore }}</span>
            </a>
          </div>
          <div v-else class="hs-stack hs-stack--tight">
            <h2 class="hs-h2">{{ r.empty.title }}</h2>
            <p class="hs-p">{{ r.empty.body }}</p>
          </div>
        </div>
      </section>

      <section class="section hs-tint" aria-label="Email">
        <div class="wrap hs-capture">
          <KitEmailCapture form-name="recursos-info" />
        </div>
      </section>

      <HsCta />
    </div>
  </main>
</template>

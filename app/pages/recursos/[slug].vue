<script setup lang="ts">
import { findPost } from '~/content/posts'
import type { Locale } from '~/composables/useLocale'

// One guide, on the new layout: a single reading column, the email form and
// the closing band. The text comes from content/posts.ts, unchanged.
definePageMeta({
  layout: 'kit',
  i18n: { paths: { en: '/resources/[slug]', fr: '/ressources/[slug]' } },
})

const c = useCopy()
const r = computed(() => c('resources'))
const sp = computed(() => c('specialty.common'))
const { locale } = useLocale()
const localePath = useLocalePath()
const route = useRoute()

const post = computed(() => findPost(String(route.params.slug), locale.value as Locale))

// A slug that does not match any entry is a 404, not an empty article page --
// otherwise every typo under /recursos/ renders a blank indexable URL.
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

// Each locale has its own slug. Without this, the language switcher and the
// hreflang links keep the current slug and point /en/resources/ at the
// Spanish one.
const setI18nParams = useSetI18nParams()
setI18nParams(
  Object.fromEntries((['es', 'en', 'fr'] as Locale[]).map(l => [l, { slug: post.value!.slug[l] }])),
)

const entry = computed(() => {
  const p = post.value!
  const l = locale.value as Locale
  return {
    title: p.title[l],
    description: p.description[l],
    body: p.body[l],
    date: p.date,
    readingMinutes: p.readingMinutes,
  }
})

const dateFormatter = computed(() => new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }))

usePageSeo({
  titles: Object.fromEntries(
    (['es', 'en', 'fr'] as Locale[]).map(l => [l, `${post.value!.title[l]} | QuiroFlow`]),
  ) as Record<Locale, string>,
  descriptions: post.value!.description,
  jsonLdKey: 'ld-json-post',
  jsonLd: ({ url, locale: l }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.value!.title[l],
        description: post.value!.description[l],
        datePublished: post.value!.date,
        mainEntityOfPage: url,
        publisher: { '@id': 'https://quiroflow.com/#organization' },
      },
      breadcrumbJsonLd([
        { name: sp.value.home, url: `https://quiroflow.com${localePath('index')}` },
        { name: r.value.badge, url: `https://quiroflow.com${localePath('recursos')}` },
        { name: post.value!.title[l], url },
      ]),
    ],
  }),
})
</script>

<template>
  <main id="top">
    <div class="hs hs--sp">
      <article class="hs-hero hs-hero--plain" aria-labelledby="hero-h">
        <div class="wrap">
          <div class="hs-article">
            <nav class="hs-crumbs" :aria-label="sp.crumbs">
              <ol>
                <li><a :href="localePath('index')">{{ sp.home }}</a></li>
                <li><a :href="localePath('recursos')">{{ r.badge }}</a></li>
              </ol>
            </nav>
            <p class="hs-meta">
              {{ r.publishedOn }}
              <time :datetime="entry.date">{{ dateFormatter.format(new Date(entry.date)) }}</time>
              · {{ entry.readingMinutes }} {{ r.readingTime }}
            </p>
            <h1 id="hero-h">{{ entry.title }}</h1>
            <p class="hs-lead">{{ entry.description }}</p>
            <div class="hs-article__body">
              <template v-for="(block, i) in entry.body" :key="i">
                <h2 v-if="block.type === 'h2'">{{ block.text }}</h2>
                <p v-else-if="block.type === 'p'">{{ block.text }}</p>
                <ul v-else class="hs-ticks">
                  <li v-for="item in block.items" :key="item">{{ item }}</li>
                </ul>
              </template>
            </div>
            <p><a class="link" :href="localePath('recursos')">{{ r.backToList }}</a></p>
          </div>
        </div>
      </article>

      <section class="section hs-tint" aria-label="Email">
        <div class="wrap hs-capture">
          <KitEmailCapture form-name="recursos-articulo-info" />
        </div>
      </section>

      <HsCta />
    </div>
  </main>
</template>

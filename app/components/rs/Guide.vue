<script setup lang="ts">
import { findGuide } from '~/content/guides'
import type { LocalisedText } from '~/composables/usePageSeo'

// A Spanish-only guide (content/guides.ts) on the same reading column as the
// translated posts in pages/recursos/[slug].vue, plus what those do not
// have: tables, links inside the text, its own FAQ and a "read next" row.
const props = defineProps<{ slug: string }>()
const guide = findGuide(props.slug)
if (!guide) {
  throw createError({ statusCode: 404, statusMessage: 'Guide not found', fatal: true })
}

const c = useCopy()
const r = computed(() => c('resources'))
const sp = computed(() => c('specialty.common'))
const localePath = useLocalePath()

const onlyEs = (text: string): LocalisedText => ({ es: text, en: text, fr: text })
const dateFormatter = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' })
const title = guide.seoTitle ?? `${guide.title} | QuiroFlow`

usePageSeo({
  titles: onlyEs(title),
  descriptions: onlyEs(guide.description),
  image: '/og-image.png',
  imageAlts: onlyEs(`QuiroFlow — ${guide.crumb}`),
  jsonLdKey: `ld-json-guide-${guide.slug}`,
  jsonLd: ({ url }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        inLanguage: 'es-ES',
        datePublished: guide.date,
        dateModified: guide.updated,
        mainEntityOfPage: url,
        author: { '@id': 'https://quiroflow.com/#organization' },
        publisher: { '@id': 'https://quiroflow.com/#organization' },
      },
      breadcrumbJsonLd([
        { name: sp.value.home, url: 'https://quiroflow.com/' },
        { name: r.value.badge, url: 'https://quiroflow.com/recursos' },
        { name: guide.crumb, url },
      ]),
      ...(guide.faq?.length ? [faqJsonLd(guide.faq)] : []),
      ...(guide.video ? [videoJsonLd(guide.video)] : []),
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
                <li aria-current="page">{{ guide!.crumb }}</li>
              </ol>
            </nav>
            <p class="hs-meta">
              {{ r.publishedOn }}
              <time :datetime="guide!.date">{{ dateFormatter.format(new Date(guide!.date)) }}</time>
              <template v-if="guide!.updated !== guide!.date">
                · actualizado el <time :datetime="guide!.updated">{{ dateFormatter.format(new Date(guide!.updated)) }}</time>
              </template>
              · {{ guide!.readingMinutes }} {{ r.readingTime }}
            </p>
            <h1 id="hero-h">{{ guide!.title }}</h1>
            <p class="hs-lead">{{ guide!.description }}</p>
            <HsClip v-if="guide!.video" :k="guide!.video" />
            <div class="hs-article__body">
              <template v-for="(block, i) in guide!.body" :key="i">
                <h2 v-if="block.type === 'h2'" :id="block.id">{{ block.text }}</h2>
                <h3 v-else-if="block.type === 'h3'">{{ block.text }}</h3>
                <p v-else-if="block.type === 'p'">{{ block.text }}</p>
                <p v-else-if="block.type === 'note'" class="hs-guide-note">{{ block.text }}</p>
                <p v-else-if="block.type === 'rich'">
                  <template v-for="(part, j) in block.parts" :key="j">
                    <template v-if="typeof part === 'string'">{{ part }}</template>
                    <a v-else class="link" :href="part.href">{{ part.label }}</a>
                  </template>
                </p>
                <ul v-else-if="block.type === 'list'" class="hs-ticks">
                  <li v-for="item in block.items" :key="item">{{ item }}</li>
                </ul>
                <ol v-else-if="block.type === 'steps'" class="hs-guide-steps">
                  <li v-for="item in block.items" :key="item">{{ item }}</li>
                </ol>
                <div v-else-if="block.type === 'table'" class="hs-table">
                  <table>
                    <caption v-if="block.caption" class="hs-meta">{{ block.caption }}</caption>
                    <thead>
                      <tr>
                        <th v-for="h in block.head" :key="h" scope="col">{{ h }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in block.rows" :key="row[0]">
                        <th scope="row">{{ row[0] }}</th>
                        <td v-for="(cell, k) in row.slice(1)" :key="k">{{ cell }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </template>
            </div>
          </div>
        </div>
      </article>

      <KitFaq
        v-if="guide!.faq?.length"
        id="preguntas"
        h2="Preguntas frecuentes"
        :lead="sp.faqLead"
        :items="guide!.faq"
      />

      <section class="hs-others" aria-label="Sigue leyendo">
        <ul class="wrap">
          <li>Sigue leyendo</li>
          <li v-for="o in guide!.related" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
          <li><a class="link" :href="localePath('recursos')">{{ r.backToList }}</a></li>
        </ul>
      </section>

      <section class="section hs-tint" aria-label="Email">
        <div class="wrap hs-capture">
          <KitEmailCapture form-name="recursos-articulo-info" />
        </div>
      </section>

      <HsCta />
    </div>
  </main>
</template>

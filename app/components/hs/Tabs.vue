<script setup lang="ts">
import { featureRoute } from '~/utils/features'

// The functions, one tab each, with a real screen beside the text. Every
// panel is in the page's HTML (hidden until its tab is chosen), so each
// function's heading and sentences are there for a search engine to read.
const c = useCopy()
const t = computed(() => c('home.v2.tabs'))
const inc = computed(() => c('home.v2.included'))
const localePath = useLocalePath()
const { locale } = useLocale()

type Shot = { src: string; w: number; h: number; kind: 'tablet' | 'phone' | 'plain' | 'plain-phone' }
const tablet = (name: string): Shot => ({ src: `/screens/${name}.webp`, w: 1398, h: 1053, kind: 'tablet' })
const phone = (name: string): Shot => ({ src: `/screens/${name}.webp`, w: 518, h: 1110, kind: 'phone' })
// In the order of home.v2.tabs.items.
// to: the page the tab's link opens; also: a second page the tab covers.
const META: { id: string; shot: Shot | null; to: string; also?: string }[] = [
  { id: 'agenda', shot: tablet('tablet-semana'), to: 'agenda' },
  { id: 'whatsapp', shot: tablet('tablet-bandeja'), to: 'recepcionista', also: 'recordatorios' },
  { id: 'historia', shot: tablet('tablet-nota'), to: 'historia' },
  { id: 'bonos', shot: phone('movil-cobro'), to: 'bonos' },
  { id: 'facturacion', shot: { src: '/screens/paciente-facturas.webp', w: 416, h: 870, kind: 'plain-phone' }, to: 'verifactu' },
  { id: 'automatizaciones', shot: { src: '/screens/automatizacion.webp', w: 1280, h: 800, kind: 'plain' }, to: 'automatizaciones' },
  { id: 'videoconsulta', shot: null, to: 'funcionalidades' },
  { id: 'app', shot: phone('movil-plan'), to: 'app' },
]
const see = computed(() => c('feature.common.see') as Record<string, string>)
const href = (to: string) => localePath(featureRoute(to, locale.value))

// A tab without a real screen yet is left out rather than shown with a placeholder.
const tabs = computed(() => (t.value.items as any[]).map((item, i) => ({ ...item, ...META[i] })).filter(x => x.shot))
const current = ref('agenda')

function onKey(e: KeyboardEvent, i: number) {
  const n = tabs.value.length
  const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : -1
  if (next < 0) return
  e.preventDefault()
  current.value = tabs.value[next].id
  nextTick(() => document.getElementById(`hs-tab-${current.value}`)?.focus())
}
</script>

<template>
  <section id="funciones" class="section" aria-labelledby="funciones-h">
    <div class="wrap hs-stack">
      <h2 id="funciones-h" class="hs-h2">{{ t.h2 }}</h2>
      <div class="hs-tablist" role="tablist" :aria-label="t.label">
        <button
          v-for="(tab, i) in tabs"
          :id="`hs-tab-${tab.id}`"
          :key="tab.id"
          class="hs-tab"
          type="button"
          role="tab"
          :aria-selected="current === tab.id"
          :aria-controls="`hs-panel-${tab.id}`"
          :tabindex="current === tab.id ? 0 : -1"
          @click="current = tab.id"
          @keydown="onKey($event, i)"
        >{{ tab.label }}</button>
      </div>
      <div
        v-for="tab in tabs"
        :id="`hs-panel-${tab.id}`"
        :key="tab.id"
        class="hs-split hs-panel"
        role="tabpanel"
        :aria-labelledby="`hs-tab-${tab.id}`"
        :hidden="current !== tab.id"
      >
        <div class="hs-panel__text">
          <h3 class="hs-eyebrow">{{ tab.h3 }}</h3>
          <p class="hs-big">{{ tab.big }}</p>
          <p class="hs-p">{{ tab.text }}</p>
          <ul class="hs-mini">
            <li v-for="p in tab.points" :key="p">{{ p }}</li>
          </ul>
          <div v-if="tab.pay" class="hs-pay">
            <p class="hs-pay__label">{{ tab.pay.label }}</p>
            <ul>
              <li v-for="w in tab.pay.items" :key="w">{{ w }}</li>
            </ul>
          </div>
          <p class="hs-links"><a class="link" :href="href(tab.to)">{{ tab.link }}</a><a v-if="tab.also" class="link" :href="href(tab.also)">{{ see[tab.also] }}</a></p>
        </div>
        <div class="hs-stage">
          <img :class="`hs-${tab.shot.kind}`" :src="tab.shot.src" :alt="tab.alt" :width="tab.shot.w" :height="tab.shot.h" loading="lazy" decoding="async">
        </div>
      </div>
      <div class="hs-inc">
        <div class="hs-inc__head">
          <h3>{{ inc.h3 }}</h3>
          <a class="link" :href="localePath('funcionalidades')">{{ inc.link }}</a>
        </div>
        <ul>
          <li v-for="it in inc.items" :key="it">{{ it }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// The functions, one tab each, with a real screen beside the text. Every
// panel is in the page's HTML (hidden until its tab is chosen), so each
// function's heading and sentences are there for a search engine to read.
const c = useCopy()
const t = computed(() => c('home.v2.tabs'))
const more = computed(() => c('home.v2.more'))
const localePath = useLocalePath()
const { locale } = useLocale()

type Shot = { src: string; w: number; h: number; kind: 'tablet' | 'phone' | 'plain' | 'plain-phone' }
const tablet = (name: string): Shot => ({ src: `/screens/${name}.webp`, w: 1398, h: 1053, kind: 'tablet' })
const phone = (name: string): Shot => ({ src: `/screens/${name}.webp`, w: 518, h: 1110, kind: 'phone' })
// In the order of home.v2.tabs.items.
const META: { id: string; shot: Shot | null; to: string }[] = [
  { id: 'agenda', shot: tablet('tablet-semana'), to: 'funcionalidades' },
  { id: 'whatsapp', shot: tablet('tablet-bandeja'), to: 'automatizaciones' },
  { id: 'historia', shot: tablet('tablet-nota'), to: 'funcionalidades' },
  { id: 'bonos', shot: phone('movil-cobro'), to: 'funcionalidades' },
  { id: 'facturacion', shot: { src: '/screens/paciente-facturas.webp', w: 416, h: 870, kind: 'plain-phone' }, to: 'verifactu' },
  { id: 'automatizaciones', shot: { src: '/screens/automatizacion.webp', w: 1280, h: 800, kind: 'plain' }, to: 'automatizaciones' },
  { id: 'videoconsulta', shot: null, to: 'funcionalidades' },
  { id: 'app', shot: phone('movil-plan'), to: 'funcionalidades' },
]
// The VeriFactu guide exists in Spanish only.
const href = (to: string) => to === 'verifactu' ? localePath(locale.value === 'es' ? 'verifactu-clinicas' : 'funcionalidades') : localePath(to)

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
          <h3>{{ tab.h3 }}</h3>
          <p class="hs-p">{{ tab.text }}</p>
          <ul class="hs-points">
            <li v-for="p in tab.points" :key="p">{{ p }}</li>
          </ul>
          <p><a class="link" :href="href(tab.to)">{{ tab.link }}</a></p>
        </div>
        <div class="hs-stage">
          <img :class="`hs-${tab.shot.kind}`" :src="tab.shot.src" :alt="tab.alt" :width="tab.shot.w" :height="tab.shot.h" loading="lazy" decoding="async">
        </div>
      </div>
      <h3 class="hs-more">{{ more.h3 }}</h3>
      <div class="hs-cards">
        <div v-for="it in more.items" :key="it[0]" class="hs-card">
          <h4>{{ it[0] }}</h4>
          <p>{{ it[1] }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

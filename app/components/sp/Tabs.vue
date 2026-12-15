<script setup lang="ts">
import { FEATURES, featureRoute } from '~/utils/features'
import { SHOTS, type Specialty } from '~/utils/specialties'

// The specialty's functions, one tab each, with a real screen beside the
// text: the same pattern as the home's tabs (HsTabs), fed with the page's
// own copy. Every panel is in the HTML, hidden until its tab is chosen.
const props = defineProps<{ h2: string; label: string; items: any[]; meta: Specialty['tabs']; alts: Record<string, string> }>()
const localePath = useLocalePath()
const { locale } = useLocale()

const c = useCopy()
const see = computed(() => c('feature.common.see') as Record<string, string>)
// A tab that has its own page links to it, with that page's name on the link.
const href = (to: string) => localePath(featureRoute(to, locale.value))
const linkText = (to: string, fallback: string) => to in FEATURES ? see.value[to] : fallback
const tabs = computed(() => props.items.map((item, i) => ({ ...item, id: props.meta[i].id, to: props.meta[i].to, link: linkText(props.meta[i].to, item.link), shot: SHOTS[props.meta[i].shot] })))
const current = ref(props.meta[0].id)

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
      <h2 id="funciones-h" class="hs-h2">{{ h2 }}</h2>
      <div class="hs-tablist" role="tablist" :aria-label="label">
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
          <p><a class="link" :href="href(tab.to)">{{ tab.link }}</a></p>
        </div>
        <div class="hs-stage">
          <img :class="`hs-${tab.shot.kind}`" :src="tab.shot.src" :alt="alts[tab.shot.alt]" :width="tab.shot.w" :height="tab.shot.h" loading="lazy" decoding="async">
        </div>
      </div>
    </div>
  </section>
</template>

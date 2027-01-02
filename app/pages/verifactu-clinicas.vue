<script setup lang="ts">
import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'
import { FEATURES, FEATURE_ORDER } from '~/utils/features'
import { SHOTS, SPECIALTIES, SPECIALTY_ORDER } from '~/utils/specialties'
import type { LocalisedText } from '~/composables/usePageSeo'

// Spanish only: VERI*FACTU is a Spanish tax obligation, so an /en or /fr copy
// would be a page nobody searches for, competing with the real one for the
// same signals. Its copy lives here rather than in the dictionaries for the
// same reason -- es.ts is the type every other locale has to match, and this
// page has nothing for en.ts or fr.ts to say.
//
// It is also the invoicing page of the Funciones menu, on the same layout and
// pieces as the other feature pages (components/ft, components/hs).
definePageMeta({
  layout: 'kit',
  i18n: { locales: ['es'] },
})

const c = useCopy()
const sp = computed(() => c('specialty.common'))
const common = computed(() => c('feature.common'))
const facts = computed(() => c('home.v2.facts') as string[])
const demo = computed(() => c('site.demo') as string)
const localePath = useLocalePath()

// usePageSeo takes a string per locale; this page only ever renders in one.
const onlyEs = (text: string): LocalisedText => ({ es: text, en: text, fr: text })

// Last checked on 15 Dec 2026 against the BOE (Real Decreto-ley 43/2026, BOE
// of 25 Nov 2026, which rewrote the disposición final cuarta of the Real
// Decreto 1007/2023) and the AEAT's note "Ampliación del plazo de adaptación
// de los sistemas informáticos de facturación" (page updated 10 Dec 2026),
// which gives the date. The dates below are the part of this page that goes
// stale: update DATES, the FAQ, UPDATED and dateModified together.
const UPDATED = '15 de diciembre de 2026'

const DATES = [
  {
    who: 'Sociedades, autónomos y profesionales',
    date: '6 de octubre de 2028',
    note: 'Fecha en vigor hoy. El Real Decreto-ley 43/2026 (BOE del 25 de noviembre de 2026) une el plazo al de la factura electrónica obligatoria, y la AEAT lo concreta: los sistemas de facturación deben estar adaptados antes de ese día.',
  },
  {
    who: 'Fechas anteriores, ya sin efecto',
    date: '1 de enero y 1 de julio de 2027',
    note: 'Las fijaba el Real Decreto-ley 15/2025: enero para las sociedades y julio para autónomos y profesionales. Ya no hay una fecha distinta para cada uno.',
  },
]

const STEPS = [
  {
    title: 'Cada factura sale con su QR',
    body: 'Desde el día en que pasas a producción, el código QR tributario y la leyenda VERI*FACTU se imprimen en el PDF de la factura que recibe el paciente, para que pueda comprobarla en la sede de la AEAT.',
  },
  {
    title: 'Encadenada a la anterior',
    body: 'Cada registro lleva la huella de la factura anterior, de modo que no se puede borrar ni alterar una sin que se note. Cada sede tiene su propia serie.',
  },
  {
    title: 'Enviada a la AEAT al minuto',
    body: 'El registro se envía solo en cuanto emites la factura. Si la AEAT no responde, se reintenta, y ves en los ajustes cuántos registros hay enviados, en espera o con error.',
  },
  {
    title: 'Rectificativas sin pensar',
    body: 'Al devolver un pago se genera la factura rectificativa correspondiente, con su propio registro y su envío, sin rehacer nada a mano.',
  },
  {
    title: 'Tu certificado o el nuestro',
    body: 'Envía con el certificado electrónico de tu clínica o autoriza a QuiroFlow para que envíe por ti mediante apoderamiento o colaboración social, si no quieres gestionar certificados.',
  },
  {
    title: 'Tú eliges el día',
    body: 'Prueba hoy en modo de pruebas, sin coste y sin enviar nada real. Cuando decidas el día de paso a producción, desde la medianoche de ese día cada factura va al servicio real de la AEAT.',
  },
]

const faqItems = [
  {
    q: '¿Qué es VERI*FACTU?',
    a: 'Es el sistema de la Agencia Tributaria que obliga a que los programas de facturación generen un registro de cada factura, encadenado con el anterior y con un código QR, para que no se puedan alterar ni borrar. Lo regula el Real Decreto 1007/2023 (Reglamento de requisitos de los sistemas informáticos de facturación) y desarrolla la Ley Antifraude 11/2021. En la modalidad VERI*FACTU, además, cada registro se envía a la AEAT en el momento.',
  },
  {
    q: '¿Cuándo es obligatorio VERI*FACTU para una clínica?',
    a: `A ${UPDATED}, los sistemas de facturación tienen que estar adaptados antes del 6 de octubre de 2028, tanto en sociedades como en autónomos y profesionales. El Real Decreto-ley 43/2026, publicado en el BOE el 25 de noviembre de 2026, sustituyó las fechas anteriores (1 de enero y 1 de julio de 2027) y unió el plazo al de la factura electrónica obligatoria; la fecha concreta la da la AEAT en su nota informativa.`,
  },
  {
    // Not "fisioterapia o quiropráctica": chiropractic is not a regulated
    // health profession in Spain, so its sessions usually carry IVA.
    q: 'Mis sesiones están exentas de IVA. ¿Me afecta igual?',
    a: 'La exención de IVA no te libra de emitir factura: los servicios sanitarios exentos, como los de fisioterapia, siguen facturándose. VERI*FACTU afecta al programa con el que emites esas facturas, no al IVA que llevan. Si facturas con un programa informático, ese programa tendrá que cumplir. Cada caso tiene matices (régimen, territorio, SII), así que confírmalo con tu asesor.',
  },
  {
    q: '¿Qué pasa si sigo facturando con un programa que no cumple?',
    a: 'La Ley General Tributaria (artículo 201 bis) sanciona con hasta 50.000 € por ejercicio la tenencia de sistemas de facturación que no cumplan los requisitos, además de las sanciones para quien los fabrica o comercializa. Por eso el cambio de programa conviene hacerlo con margen, no la semana antes.',
  },
  {
    q: '¿Afecta en el País Vasco y Navarra?',
    a: 'No. Las haciendas forales tienen sus propios sistemas (TicketBAI en el País Vasco y su equivalente en Navarra). VERI*FACTU tampoco aplica a quien ya lleva sus libros por el Suministro Inmediato de Información (SII).',
  },
  {
    q: '¿Cuánto cuesta VERI*FACTU en QuiroFlow?',
    a: 'Nada aparte. VERI*FACTU está incluido en todos los planes de QuiroFlow, tanto en modo de pruebas como cuando envías a la AEAT de verdad.',
  },
  {
    q: '¿Necesito un certificado digital?',
    a: 'No necesariamente. Puedes enviar con el certificado de tu clínica o autorizar a QuiroFlow para que envíe por ti mediante apoderamiento o colaboración social. QuiroFlow comprueba que el certificado pertenece a tu empresa, que no ha caducado y que la AEAT lo acepta antes de usarlo.',
  },
  {
    q: '¿Puedo cambiar a QuiroFlow ahora y facturar con VERI*FACTU desde el primer día?',
    a: 'Sí. Migramos tus pacientes, citas y bonos (la migración está incluida) y puedes empezar en modo de pruebas desde hoy. El día que elijas pasar a producción, todas las facturas siguientes salen ya con VERI*FACTU, sin cambiar de programa cuando llegue la fecha.',
  },
]

const title = 'VeriFactu para clínicas y autónomos sanitarios: qué cambia'
const description =
  'VERI*FACTU para clínicas de fisioterapia, quiropráctica, osteopatía y podología: la fecha en vigor tras el aplazamiento a 2028 y cómo facturar con QR.'
const CRUMB = 'Facturación VeriFactu'

const stepCards = STEPS.map(s => [s.title, s.body])
const faqShown = faqItems.map(f => ({ q: f.q, a: f.a }))
const others = computed(() => [
  ...FEATURE_ORDER.map(k => ({ href: localePath(FEATURES[k].route), label: common.value.names[k] })),
  ...SPECIALTY_ORDER.map(k => ({ href: localePath(SPECIALTIES[k].route), label: sp.value.names[k] })),
  { href: localePath('cambiar-de-programa'), label: 'Cambiar de programa' },
])

usePageSeo({
  titles: onlyEs(title),
  descriptions: onlyEs(description),
  image: '/og-image.png',
  imageAlts: onlyEs('QuiroFlow — facturación VERI*FACTU para clínicas'),
  jsonLdKey: 'ld-json-verifactu',
  jsonLd: ({ url }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      // dateModified is the ISO form of UPDATED above -- change both together.
      webPageJsonLd({ url, name: title, description, locale: 'es', dateModified: '2026-12-15' }),
      breadcrumbJsonLd([
        { name: sp.value.home, url: 'https://quiroflow.com/' },
        { name: common.value.functions, url: `https://quiroflow.com${localePath('funcionalidades')}` },
        { name: CRUMB, url },
      ]),
      faqJsonLd(faqItems),
      videoJsonLd('verifactu'),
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
                <li aria-current="page">{{ CRUMB }}</li>
              </ol>
            </nav>
            <h1 id="hero-h">VeriFactu para clínicas y sanitarios autónomos: qué cambia y cómo cumplir</h1>
            <p class="hs-lead">Una clínica de fisioterapia, quiropráctica, osteopatía o podología emite factura por sus sesiones, lleven IVA o estén exentas, y el programa con el que la emite tendrá que cumplir VERI*FACTU. Aquí tienes la fecha como está hoy, qué tienes que hacer y cómo lo resuelve QuiroFlow.</p>
            <div class="btn-row">
              <a class="btn btn--primary" :href="SIGNUP_URL">{{ sp.cta }}</a>
              <a class="btn btn--secondary" :href="BOOKING_URL">{{ demo }}</a>
            </div>
            <p class="hs-note">{{ sp.note }}</p>
          </div>
          <div class="hs-stage hs-stage--row">
            <img :class="`hs-${SHOTS.cobro.kind}`" :src="SHOTS.cobro.src" :alt="sp.alts.cobro" :width="SHOTS.cobro.w" :height="SHOTS.cobro.h" fetchpriority="high">
            <img :class="`hs-${SHOTS.facturas.kind}`" :src="SHOTS.facturas.src" :alt="sp.alts.facturas" :width="SHOTS.facturas.w" :height="SHOTS.facturas.h">
          </div>
        </div>
      </section>

      <div class="hs-facts">
        <ul class="wrap">
          <li v-for="f in facts" :key="f">{{ f }}</li>
        </ul>
      </div>

      <section id="fechas" class="section" aria-labelledby="fechas-h">
        <div class="wrap hs-stack">
          <h2 id="fechas-h" class="hs-h2">Fechas de VERI*FACTU</h2>
          <p class="hs-p">Actualizado el {{ UPDATED }}. Las fechas han cambiado varias veces; las mantenemos al día en esta página.</p>
          <div class="hs-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Quién</th>
                  <th scope="col">Desde</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in DATES" :key="row.who">
                  <th scope="row">{{ row.who }}</th>
                  <td>{{ row.date }}</td>
                  <td>{{ row.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HsClipSection k="verifactu" />

      <section id="como-funciona" class="section hs-tint" aria-labelledby="como-funciona-h">
        <div class="wrap hs-stack">
          <h2 id="como-funciona-h" class="hs-h2">Cómo factura QuiroFlow con VERI*FACTU</h2>
          <p class="hs-p">La agenda, los bonos y los cobros ya viven en QuiroFlow, así que la factura sale de la misma ficha del paciente y el registro va con ella. No hay un segundo programa que sincronizar.</p>
          <div class="hs-cards">
            <div v-for="it in stepCards" :key="it[0]" class="hs-card">
              <h3>{{ it[0] }}</h3>
              <p>{{ it[1] }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="paciente" class="section" aria-labelledby="paciente-h">
        <div class="wrap hs-split">
          <div class="hs-stage">
            <img :class="`hs-${SHOTS.facturas.kind}`" :src="SHOTS.facturas.src" :alt="sp.alts.facturas" :width="SHOTS.facturas.w" :height="SHOTS.facturas.h" loading="lazy" decoding="async">
          </div>
          <div class="hs-stack">
            <h2 id="paciente-h" class="hs-h2">Una factura que se puede comprobar</h2>
            <p class="hs-p">El paciente recibe la factura con su QR y puede verificarla en la sede de la AEAT. Tú ves en los ajustes de VERI*FACTU cuántos registros se han enviado, cuántos esperan y la última respuesta de la AEAT, sin tener que entrar en su sede a mirarlo.</p>
            <p><a class="link" :href="localePath(FEATURES.bonos.route)">{{ common.see.bonos }}</a></p>
          </div>
        </div>
      </section>

      <KitFaq
        id="preguntas"
        h2="Preguntas frecuentes sobre VERI*FACTU"
        :lead="sp.faqLead"
        :items="faqShown"
        :link="{ href: BOOKING_URL, label: demo }"
      />

      <section class="hs-others" :aria-label="common.others">
        <ul class="wrap">
          <li>{{ common.others }}</li>
          <li v-for="o in others" :key="o.href"><a class="link" :href="o.href">{{ o.label }}</a></li>
          <li><a class="link" :href="localePath('index')">{{ sp.homeLink }}</a></li>
        </ul>
      </section>

      <HsCta title="Llega a 2028 sin cambiar de programa a última hora" line="Prueba QuiroFlow 15 días sin tarjeta, con VERI*FACTU en modo de pruebas desde el primer día, o cuéntanos cómo facturáis hoy y te enseñamos el paso." />
    </div>
  </main>
</template>

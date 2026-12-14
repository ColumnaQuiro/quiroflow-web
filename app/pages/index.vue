<script setup lang="ts">
import { AI_ASSISTANTS_DOCS_URL, BOOKING_URL } from '~/utils/links'
import type { LocalisedText } from '~/composables/usePageSeo'

// The homepage. It answers one search, the category itself ("software de
// gestión clínica" and its variants), in the order a clinic owner reads it:
// what it is, the problems it takes away, the functions with a real screen
// each, the specialties, switching, data, price, questions. Pricing, features,
// comparison, switching and each specialty have their own page, so each can
// rank for its own search.
//
// Its sections are as tall as their content, not one per screen like the
// other kit pages: they sit inside .hs, which the kit's main > section rules
// do not reach. The styles are at the foot of this file.
definePageMeta({ layout: 'kit' })

const c = useCopy()
const home = computed(() => c('home'))
const v2 = computed(() => c('home.v2'))
const localePath = useLocalePath()

const titles: LocalisedText = {
  es: 'Software de gestión clínica: agenda, WhatsApp y VeriFactu · QuiroFlow',
  en: 'Practice management software: calendar, WhatsApp, invoices · QuiroFlow',
  fr: 'Logiciel de gestion de cabinet : agenda, WhatsApp, factures · QuiroFlow',
}
const descriptions: LocalisedText = {
  es: 'Software para clínicas con agenda online, recordatorios y recepcionista con IA en WhatsApp, historia clínica, bonos y facturas VeriFactu. Pruébalo 15 días sin tarjeta.',
  en: 'Software for clinics with an online calendar, WhatsApp reminders and AI receptionist, clinical records, packages and VeriFactu invoices. Try it 15 days, no card.',
  fr: 'Logiciel pour cabinets : agenda en ligne, rappels et réceptionniste IA sur WhatsApp, dossier patient, forfaits et factures VeriFactu. 15 jours d’essai sans carte.',
}
const imageAlts: LocalisedText = {
  es: 'QuiroFlow — software de gestión clínica',
  en: 'QuiroFlow — practice management software for clinics',
  fr: 'QuiroFlow — logiciel de gestion de cabinet',
}

// The FAQ schema lists exactly the questions shown on the page.
const faqItems = useFaqItems('home.faq.items')

usePageSeo({
  titles,
  descriptions,
  image: '/og-image.png',
  imageAlts,
  jsonLdKey: 'ld-json-home',
  jsonLd: ({ url, locale, description }) => ({
    '@context': 'https://schema.org',
    '@graph': [
      webPageJsonLd({ url, name: titles[locale], description, locale }),
      faqJsonLd(faqItems.value),
    ],
  }),
})
</script>

<template>
  <main id="top">
    <div class="hs">
      <HsHero />
      <HsFacts />
      <HsVisit />
      <HsCards id="problemas" :h2="v2.problems.h2" :items="v2.problems.items" />
      <HsVideo />
      <HsCards id="ventajas" :h2="v2.benefits.h2" :items="v2.benefits.items" tint />
      <HsTabs />
      <HsPhones />
      <KitSplitChat
        id="claude"
        :h2="home.claude.h2"
        :lead="home.claude.lead"
        :rows="home.claude.rows"
        :link="{ href: AI_ASSISTANTS_DOCS_URL, label: home.claude.link }"
        :chat="home.claude.chat"
      />
      <HsSpecialties />
      <HsSwitch />
      <HsCards id="datos" :h2="v2.data.h2" :items="v2.data.items" />
      <HsSupport />
      <KitHomePricing class="hs-tint" />
      <KitFaq
        id="preguntas"
        :h2="home.faq.h2"
        :lead="home.faq.lead"
        :items="home.faq.items"
        :link="{ href: BOOKING_URL, label: home.faq.link }"
      >
        <KitEmailCapture />
      </KitFaq>
      <HsCta />
    </div>
  </main>
</template>

<style>
/* The home's own sections (components/hs). Everything is under .hs so it
   outranks the kit's element rules whatever order the stylesheets load in. */
.hs > section, .hs > .section { padding-block: clamp(64px, 7vw, 104px); }
.hs .hs-tint { background: #F7F8FF; }
.hs .hs-stack { display: flex; flex-direction: column; gap: clamp(24px, 3vw, 40px); }
.hs .hs-h2 { max-width: 24ch; text-wrap: balance; }
.hs .hs-p, .hs .hs-lead { color: var(--muted); font-size: var(--t-lead); line-height: 1.55; max-width: 56ch; }
.hs .hs-split { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(32px, 5vw, 64px); align-items: center; }
@media (min-width: 960px) { .hs .hs-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .hs .hs-split--top { align-items: start; } }

/* hero */
.hs .hs-hero { padding-top: calc(var(--nav) + clamp(32px, 5vw, 64px)); padding-bottom: clamp(56px, 6vw, 88px); }
.hs .hs-hero h1 { font-size: clamp(34px, 2.6vw + 18px, 54px); line-height: 1.08; letter-spacing: var(--display-tracking); text-wrap: balance; }
.hs .hs-hero__text { display: flex; flex-direction: column; gap: var(--s-5); }
.hs .hs-ticks { list-style: none; padding: 0; display: grid; gap: var(--s-2); }
.hs .hs-ticks li { display: grid; grid-template-columns: 20px 1fr; gap: var(--s-2); }
.hs .hs-ticks li::before { content: "\2713"; color: #4F46E5; font-weight: 600; }
.hs .hs-note { font-size: var(--t-small); color: var(--muted); }

/* real screens on the brand tint */
.hs .hs-stage { position: relative; background: #EEF0FE; border: 1px solid #D8DCFB; border-radius: 20px; padding: clamp(16px, 2.4vw, 28px); display: grid; place-items: center; min-width: 0; }
.hs .hs-stage img { display: block; height: auto; max-width: 100%; }
.hs .hs-tablet { width: 100%; border-radius: 3.4% / 4.5%; box-shadow: 0 24px 48px -28px rgb(21 23 30 / .45); }
.hs .hs-phone { width: min(52%, 280px); border-radius: 12.5% / 5.8%; box-shadow: 0 24px 48px -28px rgb(21 23 30 / .45); }
.hs .hs-plain { width: 100%; border-radius: 10px; border: 1px solid #E8E9ED; }
.hs .hs-plain-phone { width: min(52%, 280px); border-radius: 18px; border: 1px solid #E8E9ED; }
.hs .hs-stage--hero { padding-bottom: clamp(40px, 5vw, 56px); margin-bottom: 32px; }
.hs .hs-stage__phone { position: absolute; right: 12px; bottom: -32px; width: 27%; }

/* the strip of checkable facts */
.hs .hs-facts { border-block: 1px solid #E8E9ED; }
.hs .hs-facts ul { list-style: none; padding: 20px 0; display: flex; flex-wrap: wrap; gap: 10px 40px; justify-content: space-between; font-size: 15px; color: var(--muted); }
.hs .hs-facts li::before { content: "\2713\00a0"; color: #4F46E5; font-weight: 600; }

/* text cards under a hairline */
.hs .hs-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 0 40px; }
@media (min-width: 900px) { .hs .hs-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } .hs .hs-cards--links { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.hs .hs-card { display: block; border-top: 1px solid var(--line); padding: 22px 0 26px; color: inherit; text-decoration: none; }
.hs .hs-card :is(h3, h4) { font: 600 18px/1.35 var(--font-text); letter-spacing: 0; margin-bottom: 8px; }
.hs .hs-card p { font-size: 15px; line-height: 1.5; color: var(--muted); max-width: 44ch; }
.hs a.hs-card:hover h3 { color: #4F46E5; }
.hs .hs-steps { list-style: none; padding: 0; margin: 0; }

/* the functions in tabs */
.hs .hs-tablist { display: flex; flex-wrap: wrap; gap: 0 28px; border-bottom: 1px solid var(--line); }
.hs .hs-tab { appearance: none; background: none; border: 0; border-bottom: 2px solid transparent; margin-bottom: -1px; padding: 12px 2px; min-height: 44px; font: 400 15px/1.3 var(--font-text); color: var(--muted); cursor: pointer; }
.hs .hs-tab:hover { color: var(--ink); }
.hs .hs-tab[aria-selected="true"] { color: var(--ink); font-weight: 600; border-bottom-color: #4F46E5; }
.hs .hs-tab:focus-visible { outline: 2px solid #4F46E5; outline-offset: 2px; border-radius: 4px; }
.hs .hs-panel[hidden] { display: none; }
.hs .hs-panel__text { display: flex; flex-direction: column; gap: var(--s-4); min-width: 0; }
.hs .hs-panel__text h3 { font: 500 clamp(22px, 1vw + 16px, 28px)/1.2 var(--font-display); letter-spacing: -0.01em; text-wrap: balance; }
.hs .hs-eyebrow, .hs .hs-panel__text h3.hs-eyebrow { font: 400 13px/1.4 var(--font-text); letter-spacing: .06em; text-transform: uppercase; color: var(--muted); text-wrap: balance; }
.hs .hs-big { font: 500 clamp(24px, 1vw + 18px, 30px)/1.15 var(--font-display); letter-spacing: -0.01em; text-wrap: balance; margin-top: -6px; }
.hs .hs-mini { list-style: none; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 24px; font-size: 15px; }
@media (min-width: 520px) { .hs .hs-mini { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.hs .hs-mini li { position: relative; border-top: 1px solid var(--line); padding: 12px 0 12px 22px; line-height: 1.4; }
.hs .hs-mini li::before { content: "\2713"; position: absolute; left: 0; color: #4F46E5; font-weight: 600; }
.hs .hs-pay { display: grid; gap: 8px; }
.hs .hs-pay__label { font-size: 13px; color: var(--muted); }
.hs .hs-pay ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 6px 0; font-size: 15px; }
.hs .hs-pay li:not(:last-child) { padding-right: 14px; margin-right: 14px; border-right: 1px solid var(--line); }

/* everything else the plans include, one line each */
.hs .hs-inc { margin-top: clamp(16px, 2vw, 32px); }
.hs .hs-inc__head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 16px; border-bottom: 1px solid var(--ink); padding-bottom: 12px; }
.hs .hs-inc__head h3 { font: 500 22px/1.3 var(--font-display); letter-spacing: -0.01em; }
.hs .hs-inc ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 0 28px; font-size: 15px; }
.hs .hs-inc li { border-bottom: 1px solid var(--line); padding: 11px 0; line-height: 1.4; }

/* one visit in five steps, under the facts */
.hs > section.hs-visit { padding-top: clamp(40px, 5vw, 56px); padding-bottom: 0; }
.hs .hs-visit .wrap { display: grid; gap: 22px; }
.hs .hs-visit ol { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 24px 28px; }
.hs .hs-visit li { border-top: 1px solid var(--ink); padding-top: 16px; }
.hs .hs-visit__n { font-size: 13px; letter-spacing: .04em; color: var(--muted); }
.hs .hs-visit h3 { font: 600 17px/1.35 var(--font-text); letter-spacing: 0; margin: 6px 0; }
.hs .hs-visit li p { font-size: 14.5px; line-height: 1.5; color: var(--muted); }

/* the notices around the hero's screens */
.hs .hs-notices { display: none; }
@media (min-width: 1180px) {
  .hs .hs-notices { display: block; }
  .hs .hs-notice { position: absolute; min-width: 178px; background: #fff; border: 1px solid #E8E9ED; border-radius: 10px; padding: 9px 12px; box-shadow: 0 6px 20px rgb(34 37 47 / .08); text-align: left; }
  .hs .hs-notice__k { display: flex; align-items: center; gap: 6px; font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
  .hs .hs-notice__k span { width: 6px; height: 6px; border-radius: 50%; }
  .hs .hs-notice__t { font-size: 13px; font-weight: 500; margin-top: 3px; color: var(--ink); }
  .hs .hs-notice__s { font-size: 12px; color: var(--muted); margin-top: 1px; }
  .hs .hs-notice--1 { top: -18px; left: -34px; }
  .hs .hs-notice--2 { top: 38%; left: -48px; }
  .hs .hs-notice--3 { bottom: -26px; left: 8%; }
  .hs .hs-notice--4 { top: 18%; right: -24px; }
  .hs .hs-notice--5 { top: 56%; right: 31%; }
}

/* support: a person answers */
.hs > section.hs-support { padding-top: 0; }
.hs .hs-chat { justify-self: start; width: 100%; max-width: 440px; background: #F6F7F9; border: 1px solid #E8E9ED; border-radius: 16px; padding: 22px; display: flex; flex-direction: column; gap: 10px; font-size: 14px; line-height: 1.45; }
.hs .hs-chat__head { display: flex; align-items: center; gap: 10px; padding-bottom: 10px; border-bottom: 1px solid #E8E9ED; font-weight: 500; }
.hs .hs-chat__logo { width: 28px; height: 28px; border-radius: 8px; background: #4F46E5; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
.hs .hs-chat__now { margin-left: auto; font-size: 12px; font-weight: 400; color: var(--muted); }
.hs .hs-chat__me { align-self: flex-end; background: #4F46E5; color: #fff; border-radius: 12px 12px 4px 12px; padding: 9px 12px; max-width: 80%; }
.hs .hs-chat__them { align-self: flex-start; background: #fff; border: 1px solid #E8E9ED; border-radius: 12px 12px 12px 4px; padding: 9px 12px; max-width: 80%; }

/* three phones */
.hs .hs-phones { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 32px; }
.hs .hs-phones figure { display: grid; justify-items: center; gap: 16px; text-align: center; }
.hs .hs-phones .hs-phone { width: min(100%, 280px); height: auto; }
.hs .hs-phones figcaption { font-size: 15px; line-height: 1.5; color: var(--muted); }
.hs .hs-phones strong { display: block; font-weight: 600; color: var(--ink); }

/* line drawings */
.hs .hs-ill { width: 100%; max-width: 440px; height: auto; margin-top: var(--s-3); }
.hs .hs-ill--cta { max-width: 380px; justify-self: center; margin: 0; }

/* the closing band in the brand colour */
.hs .hs-cta { background: #4F46E5; color: #fff; }
.hs .hs-cta .hs-h2 { color: #fff; }
.hs .hs-cta .hs-p { color: #E0E3FF; }
.hs .hs-cta__btn { background: #fff; color: #4F46E5; }
.hs .hs-cta__btn:hover { background: #EEF0FE; }
.hs .hs-cta__link { color: #fff; text-decoration: underline; text-underline-offset: 4px; }

/* the footer without its closing row (KitFooter on the home): as tall as its links */
footer.closing.closing--bare { height: auto; min-height: 0; display: block; padding: clamp(48px, 6vw, 72px) 0 var(--s-6); }
footer.closing.closing--bare > .wrap { display: block; height: auto; }

/* the kit sections reused here keep their own insides */
.hs .faq__item h3 { text-wrap: balance; }
</style>

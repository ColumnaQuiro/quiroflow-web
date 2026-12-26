<script setup lang="ts">
// Same handling as aviso-legal.vue and politica-de-privacidad.vue: one file,
// the three languages inline, translated slugs, noindex and out of the sitemap.
//
// DRAFT until the gestoría has read it. Everything in the tables was measured
// on quiroflow.com on 15 Dec 2026 (the Google Analytics rows on 20 Dec 2026,
// against the build that added it; the no-choice and reject states
// re-checked on 26 Dec 2026 on quiroflow.com itself, for advanced consent
// mode: no cookies, and one Google Ads page-view ping with gcs=G100) with a
// clean browser in five states (no
// choice, reject, accept, and each category alone), reading the cookie jar,
// localStorage, sessionStorage and the hosts requested. It is the part of
// this page that goes stale: anything added to plugins/analytics.client.ts or
// utils/analytics.ts (a Meta pixel id, an analytics tool, a video embed)
// changes what the site stores, so measure again and update the tables, the
// review date and CONSENT_VERSION in useConsent.ts together.
definePageMeta({ i18n: { paths: { en: '/cookie-policy', fr: '/politique-de-cookies' } } })

const { locale } = useLocale()
const route = useRoute()
const localePath = useLocalePath()
const { reopen } = useConsent()

type Lang = 'es' | 'en' | 'fr'
type Part = { type: 'p'; text: string } | { type: 'list'; items: string[] } | { type: 'table'; rows: string[][] } | { type: 'button' } | { type: 'privacy'; text: string }
interface Section { heading: string; parts: Part[] }

const content: Record<Lang, { title: string; updated: string; head: string[]; button: string; privacy: string; sections: Section[]; seoDescription: string }> = {
  es: {
    title: 'Política de Cookies',
    updated: 'Última revisión: 22 de diciembre de 2026.',
    head: ['Nombre', 'Quién la pone', 'Para qué sirve', 'Duración', 'Tipo'],
    button: 'Cambiar mis preferencias de cookies',
    privacy: 'política de privacidad',
    sections: [
      {
        heading: '1. QUIÉN ES EL RESPONSABLE',
        parts: [
          { type: 'p', text: 'Esta política se refiere al sitio web quiroflow.com. Su titular es:' },
          {
            type: 'list',
            items: [
              'Identidad: COLUMNAQUIRO S.L. con NIF B16365504, titular de QuiroFlow',
              'Dirección: Calle dels vivons, 29 - 0 iz, 46006, Valencia',
              'Teléfono: 744735363',
              'Email de contacto: hola@quiroflow.com',
              'La empresa se encuentra inscrita en el Registro Mercantil de Valencia: Tomo 11548, Libro 8826, Folio 61, Sección 8, Hoja V-217556.',
            ],
          },
        ],
      },
      {
        heading: '2. QUÉ ES UNA COOKIE',
        parts: [
          { type: 'p', text: 'Una cookie es un pequeño archivo que una web guarda en tu navegador. El almacenamiento local y el almacenamiento de sesión del navegador sirven para lo mismo y se rigen por las mismas normas, así que esta política los trata igual y los enumera todos.' },
        ],
      },
      {
        heading: '3. LO QUE ESTE SITIO GUARDA SIN PEDIRTE PERMISO',
        parts: [
          { type: 'p', text: 'Mientras no aceptes nada, este sitio no pone ninguna cookie: las páginas, las tipografías y el vídeo se sirven desde quiroflow.com. Solo se usa lo siguiente, que se queda en tu navegador:' },
          {
            type: 'table',
            rows: [
              ['qf-consent (almacenamiento local)', 'quiroflow.com', 'Recuerda lo que elegiste en el aviso de cookies, para no volver a preguntártelo en cada página.', 'Hasta que borres los datos del navegador o cambie esta política', 'Técnica, propia'],
              ['qf_attribution (almacenamiento de sesión)', 'quiroflow.com', 'Solo si llegas desde un anuncio o un enlace de campaña: guarda los parámetros de ese enlace (gclid, utm_source, utm_medium, utm_campaign, utm_term) y los añade al enlace de alta o de reserva de demo si lo pulsas, para saber de qué campaña viene.', 'Hasta que cierres la pestaña', 'Propia, de medición de campañas'],
            ],
          },
          { type: 'p', text: 'Además, la etiqueta de Google (Google Ireland Limited) se carga en todas las páginas en modo «sin permiso» (el modo de consentimiento de Google): mientras no aceptes «Publicidad», no guarda ni lee ninguna cookie ni nada en tu navegador. Sí envía a Google avisos sin identificadores de que se ha visto una página o se ha pulsado el botón de prueba o de demo, con la dirección de la página y, si llegas desde un anuncio, el identificador de ese clic (gclid). Google los usa para estimar, de forma agregada, cuántas pruebas y demos salen de nuestros anuncios. Por eso tu navegador hace peticiones a googletagmanager.com y a dominios de Google Ads aunque no aceptes nada. Google Analytics, en cambio, no envía nada sin el permiso de «Analítica».' },
        ],
      },
      {
        heading: '4. LO QUE SE GUARDA SOLO SI ACEPTAS',
        parts: [
          { type: 'p', text: 'Si aceptas la categoría «Publicidad», la etiqueta de Google Ads (Google Ireland Limited) pasa a usar cookies para saber qué anuncios terminan en una prueba o en una demo. Entonces se guarda:' },
          {
            type: 'table',
            rows: [
              ['_gcl_au (cookie)', 'Google Ads, en quiroflow.com', 'Relaciona el clic en un anuncio con lo que haces después en la web (pedir una demo, empezar la prueba).', '90 días', 'Publicidad, de terceros'],
              ['_gcl_ls (almacenamiento local)', 'Google Ads, en quiroflow.com', 'La misma finalidad que la anterior, guardada en el almacenamiento local.', 'Hasta que borres los datos del navegador', 'Publicidad, de terceros'],
              ['IDE (cookie)', 'Google, en doubleclick.net', 'Medición y personalización de anuncios de Google.', '13 meses', 'Publicidad, de terceros'],
            ],
          },
          { type: 'p', text: 'Con esa categoría aceptada, tu navegador hace peticiones a googletagmanager.com, doubleclick.net, googlesyndication.com, google.com y google.es. Google puede tratar esos datos fuera del Espacio Económico Europeo; su política está en policies.google.com/privacy.' },
          { type: 'p', text: 'Si aceptas la categoría «Analítica», se carga Google Analytics 4 (Google Ireland Limited) para contar de forma agregada las visitas: cuántas hay, de dónde llegan (por ejemplo, desde Google) y qué páginas se leen. No lo usamos para publicidad ni para identificarte. Entonces se guarda:' },
          {
            type: 'table',
            rows: [
              ['_ga (cookie)', 'Google Analytics, en quiroflow.com', 'Distingue un navegador de otro con un identificador aleatorio, para contar visitantes y no solo páginas vistas.', '2 años', 'Analítica, de terceros'],
              ['_ga_PY1EF18KND (cookie)', 'Google Analytics, en quiroflow.com', 'Guarda el estado de la visita en curso (inicio de sesión, número de visitas) para medirla.', '2 años', 'Analítica, de terceros'],
            ],
          },
          { type: 'p', text: 'Con esa categoría aceptada, tu navegador hace peticiones a googletagmanager.com y google-analytics.com. Si aceptas solo «Publicidad», Google Analytics no envía nada; si aceptas solo «Analítica», la etiqueta de Google Ads se carga sin permiso de publicidad y no guarda ninguna cookie.' },
          { type: 'p', text: 'Este sitio no tiene chat, ni vídeos incrustados de otras plataformas, ni botones de redes sociales que pongan cookies.' },
        ],
      },
      {
        heading: '5. CÓMO CAMBIAR O RETIRAR TU CONSENTIMIENTO',
        parts: [
          { type: 'p', text: 'Puedes cambiar tu elección cuando quieras, y rechazar no limita nada de la web. Pulsa el botón de abajo, o «Preferencias de cookies» al pie de cualquier página, y elige de nuevo.' },
          { type: 'button' },
          { type: 'p', text: 'Si retiras el consentimiento, la etiqueta de Google vuelve al modo «sin permiso» descrito en el apartado 3 y Google Analytics deja de enviar datos. Las cookies que ya se hubieran guardado no se borran solas: puedes eliminarlas desde los ajustes de tu navegador (Chrome, Safari, Firefox y Edge lo permiten en su apartado de privacidad), y allí puedes también bloquear las cookies de terceros.' },
        ],
      },
      {
        heading: '6. OTROS SITIOS A LOS QUE ENLAZAMOS',
        parts: [
          { type: 'p', text: 'Los botones de prueba y de demo llevan a app.quiroflow.com y a la página de reservas de QuiroFlow, que son la aplicación y usan sus propias cookies técnicas de sesión. Esta política solo cubre quiroflow.com.' },
        ],
      },
      {
        heading: '7. TUS DERECHOS Y CAMBIOS EN ESTA POLÍTICA',
        parts: [
          { type: 'privacy', text: 'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a hola@quiroflow.com, y reclamar ante la Agencia Española de Protección de Datos (aepd.es). El resto está en la' },
          { type: 'p', text: 'Si cambiamos lo que este sitio guarda, actualizaremos esta página y volveremos a pedirte permiso.' },
        ],
      },
    ],
    seoDescription: 'Política de cookies de QuiroFlow: qué guarda quiroflow.com en tu navegador, para qué y cómo cambiar tu elección.',
  },
  en: {
    title: 'Cookie Policy',
    updated: 'Last reviewed: 22 December 2026.',
    head: ['Name', 'Who sets it', 'What it is for', 'How long', 'Type'],
    button: 'Change my cookie preferences',
    privacy: 'privacy policy',
    sections: [
      {
        heading: '1. WHO IS RESPONSIBLE',
        parts: [
          { type: 'p', text: 'This policy covers the website quiroflow.com. Its owner is:' },
          {
            type: 'list',
            items: [
              'Identity: COLUMNAQUIRO S.L., tax ID (NIF) B16365504, owner of QuiroFlow',
              'Address: Calle dels vivons, 29 - 0 iz, 46006, Valencia, Spain',
              'Phone: 744735363',
              'Contact email: hola@quiroflow.com',
              'The company is registered in the Mercantile Registry of Valencia: Tomo 11548, Libro 8826, Folio 61, Sección 8, Hoja V-217556.',
            ],
          },
        ],
      },
      {
        heading: '2. WHAT A COOKIE IS',
        parts: [
          { type: 'p', text: 'A cookie is a small file a website keeps in your browser. The browser’s local storage and session storage do the same job and fall under the same rules, so this policy treats them alike and lists all of them.' },
        ],
      },
      {
        heading: '3. WHAT THIS SITE KEEPS WITHOUT ASKING',
        parts: [
          { type: 'p', text: 'Until you accept something, this site sets no cookies: pages, fonts and the video are served from quiroflow.com. Only the following is used, and it stays in your browser:' },
          {
            type: 'table',
            rows: [
              ['qf-consent (local storage)', 'quiroflow.com', 'Remembers what you chose in the cookie notice, so you are not asked again on every page.', 'Until you clear your browser data or this policy changes', 'Technical, first-party'],
              ['qf_attribution (session storage)', 'quiroflow.com', 'Only if you arrive from an ad or a campaign link: keeps that link’s parameters (gclid, utm_source, utm_medium, utm_campaign, utm_term) and adds them to the sign-up or demo-booking link if you press it, so we know which campaign it came from.', 'Until you close the tab', 'First-party, campaign measurement'],
            ],
          },
          { type: 'p', text: 'In addition, the Google tag (Google Ireland Limited) loads on every page in “no permission” mode (Google’s consent mode): until you accept “Advertising” it stores and reads no cookie and nothing else in your browser. It does send Google signals without identifiers that a page was viewed or the trial or demo button was pressed, with the page address and, if you arrived from an ad, that click’s identifier (gclid). Google uses them to estimate, in aggregate, how many trials and demos come from our ads. That is why your browser makes requests to googletagmanager.com and Google Ads domains even if you accept nothing. Google Analytics, on the other hand, sends nothing without the “Analytics” permission.' },
        ],
      },
      {
        heading: '4. WHAT IS KEPT ONLY IF YOU ACCEPT',
        parts: [
          { type: 'p', text: 'If you accept the “Advertising” category, the Google Ads tag (Google Ireland Limited) starts using cookies to learn which ads end in a trial or a demo. Then the following is kept:' },
          {
            type: 'table',
            rows: [
              ['_gcl_au (cookie)', 'Google Ads, on quiroflow.com', 'Links the click on an ad to what you do next on the site (booking a demo, starting the trial).', '90 days', 'Advertising, third-party'],
              ['_gcl_ls (local storage)', 'Google Ads, on quiroflow.com', 'The same purpose as the one above, kept in local storage.', 'Until you clear your browser data', 'Advertising, third-party'],
              ['IDE (cookie)', 'Google, on doubleclick.net', 'Measurement and personalisation of Google ads.', '13 months', 'Advertising, third-party'],
            ],
          },
          { type: 'p', text: 'With that category accepted, your browser makes requests to googletagmanager.com, doubleclick.net, googlesyndication.com, google.com and google.es. Google may process that data outside the European Economic Area; its policy is at policies.google.com/privacy.' },
          { type: 'p', text: 'If you accept the “Analytics” category, Google Analytics 4 (Google Ireland Limited) is loaded to count visits in aggregate: how many there are, where they come from (for example, Google search) and which pages are read. We do not use it for advertising or to identify you. Then the following is kept:' },
          {
            type: 'table',
            rows: [
              ['_ga (cookie)', 'Google Analytics, on quiroflow.com', 'Tells one browser from another with a random identifier, to count visitors and not only page views.', '2 years', 'Analytics, third-party'],
              ['_ga_PY1EF18KND (cookie)', 'Google Analytics, on quiroflow.com', 'Keeps the state of the current visit (when it started, how many visits) to measure it.', '2 years', 'Analytics, third-party'],
            ],
          },
          { type: 'p', text: 'With that category accepted, your browser makes requests to googletagmanager.com and google-analytics.com. If you accept only “Advertising”, Google Analytics sends nothing; if you accept only “Analytics”, the Google Ads tag is loaded without advertising permission and keeps no cookie.' },
          { type: 'p', text: 'This site has no chat, no videos embedded from other platforms and no social buttons that set cookies.' },
        ],
      },
      {
        heading: '5. HOW TO CHANGE OR WITHDRAW YOUR CONSENT',
        parts: [
          { type: 'p', text: 'You can change your choice whenever you like, and declining limits nothing on the site. Press the button below, or “Cookie preferences” at the foot of any page, and choose again.' },
          { type: 'button' },
          { type: 'p', text: 'If you withdraw consent, the Google tag returns to the “no permission” mode described in section 3 and Google Analytics stops sending data. Cookies already stored are not removed on their own: you can delete them in your browser settings (Chrome, Safari, Firefox and Edge allow it under privacy), where you can also block third-party cookies.' },
        ],
      },
      {
        heading: '6. OTHER SITES WE LINK TO',
        parts: [
          { type: 'p', text: 'The trial and demo buttons lead to app.quiroflow.com and to QuiroFlow’s booking page, which are the application and use their own technical session cookies. This policy covers quiroflow.com only.' },
        ],
      },
      {
        heading: '7. YOUR RIGHTS AND CHANGES TO THIS POLICY',
        parts: [
          { type: 'privacy', text: 'You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to hola@quiroflow.com, and complain to the Spanish Data Protection Agency (aepd.es). The rest is in the' },
          { type: 'p', text: 'If we change what this site keeps, we will update this page and ask for your permission again.' },
        ],
      },
    ],
    seoDescription: 'QuiroFlow cookie policy: what quiroflow.com keeps in your browser, what for, and how to change your choice.',
  },
  fr: {
    title: 'Politique de Cookies',
    updated: 'Dernière révision : 22 décembre 2026.',
    head: ['Nom', 'Qui le dépose', 'À quoi il sert', 'Durée', 'Type'],
    button: 'Modifier mes préférences de cookies',
    privacy: 'politique de confidentialité',
    sections: [
      {
        heading: '1. QUI EST LE RESPONSABLE',
        parts: [
          { type: 'p', text: 'Cette politique concerne le site quiroflow.com. Son titulaire est :' },
          {
            type: 'list',
            items: [
              'Identité : COLUMNAQUIRO S.L., NIF B16365504, titulaire de QuiroFlow',
              'Adresse : Calle dels vivons, 29 - 0 iz, 46006, Valencia, Espagne',
              'Téléphone : 744735363',
              'Email de contact : hola@quiroflow.com',
              'La société est inscrite au Registre du Commerce de Valence : Tomo 11548, Libro 8826, Folio 61, Sección 8, Hoja V-217556.',
            ],
          },
        ],
      },
      {
        heading: '2. QU’EST-CE QU’UN COOKIE',
        parts: [
          { type: 'p', text: 'Un cookie est un petit fichier qu’un site conserve dans votre navigateur. Le stockage local et le stockage de session du navigateur remplissent le même rôle et relèvent des mêmes règles : cette politique les traite de la même façon et les énumère tous.' },
        ],
      },
      {
        heading: '3. CE QUE CE SITE CONSERVE SANS VOUS DEMANDER',
        parts: [
          { type: 'p', text: 'Tant que vous n’acceptez rien, ce site ne dépose aucun cookie : les pages, les polices et la vidéo sont servies depuis quiroflow.com. Seul ce qui suit est utilisé, et reste dans votre navigateur :' },
          {
            type: 'table',
            rows: [
              ['qf-consent (stockage local)', 'quiroflow.com', 'Retient votre choix dans le bandeau de cookies, pour ne pas vous le redemander à chaque page.', 'Jusqu’à ce que vous effaciez les données du navigateur ou que cette politique change', 'Technique, interne'],
              ['qf_attribution (stockage de session)', 'quiroflow.com', 'Uniquement si vous arrivez depuis une annonce ou un lien de campagne : conserve les paramètres de ce lien (gclid, utm_source, utm_medium, utm_campaign, utm_term) et les ajoute au lien d’inscription ou de réservation de démo si vous cliquez, pour savoir de quelle campagne il vient.', 'Jusqu’à la fermeture de l’onglet', 'Interne, mesure de campagnes'],
            ],
          },
          { type: 'p', text: 'En outre, la balise Google (Google Ireland Limited) est chargée sur toutes les pages en mode « sans autorisation » (le mode de consentement de Google) : tant que vous n’acceptez pas « Publicité », elle ne dépose ni ne lit aucun cookie ni rien d’autre dans votre navigateur. Elle envoie en revanche à Google des signaux sans identifiant indiquant qu’une page a été vue ou que le bouton d’essai ou de démo a été cliqué, avec l’adresse de la page et, si vous arrivez depuis une annonce, l’identifiant de ce clic (gclid). Google s’en sert pour estimer, de façon agrégée, combien d’essais et de démos viennent de nos annonces. C’est pourquoi votre navigateur envoie des requêtes à googletagmanager.com et à des domaines Google Ads même si vous n’acceptez rien. Google Analytics, en revanche, n’envoie rien sans l’autorisation « Analyse ».' },
        ],
      },
      {
        heading: '4. CE QUI N’EST CONSERVÉ QUE SI VOUS ACCEPTEZ',
        parts: [
          { type: 'p', text: 'Si vous acceptez la catégorie « Publicité », la balise Google Ads (Google Ireland Limited) se met à utiliser des cookies pour savoir quelles annonces aboutissent à un essai ou à une démo. Sont alors conservés :' },
          {
            type: 'table',
            rows: [
              ['_gcl_au (cookie)', 'Google Ads, sur quiroflow.com', 'Relie le clic sur une annonce à ce que vous faites ensuite sur le site (réserver une démo, commencer l’essai).', '90 jours', 'Publicité, tiers'],
              ['_gcl_ls (stockage local)', 'Google Ads, sur quiroflow.com', 'La même finalité que le précédent, conservée dans le stockage local.', 'Jusqu’à ce que vous effaciez les données du navigateur', 'Publicité, tiers'],
              ['IDE (cookie)', 'Google, sur doubleclick.net', 'Mesure et personnalisation des annonces Google.', '13 mois', 'Publicité, tiers'],
            ],
          },
          { type: 'p', text: 'Avec cette catégorie acceptée, votre navigateur envoie des requêtes à googletagmanager.com, doubleclick.net, googlesyndication.com, google.com et google.es. Google peut traiter ces données hors de l’Espace économique européen ; sa politique se trouve sur policies.google.com/privacy.' },
          { type: 'p', text: 'Si vous acceptez la catégorie « Analyse », Google Analytics 4 (Google Ireland Limited) est chargé pour compter les visites de façon agrégée : combien il y en a, d’où elles viennent (par exemple, de la recherche Google) et quelles pages sont lues. Nous ne l’utilisons ni pour la publicité ni pour vous identifier. Sont alors conservés :' },
          {
            type: 'table',
            rows: [
              ['_ga (cookie)', 'Google Analytics, sur quiroflow.com', 'Distingue un navigateur d’un autre grâce à un identifiant aléatoire, pour compter les visiteurs et pas seulement les pages vues.', '2 ans', 'Mesure d’audience, tiers'],
              ['_ga_PY1EF18KND (cookie)', 'Google Analytics, sur quiroflow.com', 'Conserve l’état de la visite en cours (début de la session, nombre de visites) pour la mesurer.', '2 ans', 'Mesure d’audience, tiers'],
            ],
          },
          { type: 'p', text: 'Avec cette catégorie acceptée, votre navigateur envoie des requêtes à googletagmanager.com et google-analytics.com. Si vous n’acceptez que « Publicité », Google Analytics n’envoie rien ; si vous n’acceptez que « Analyse », la balise Google Ads est chargée sans autorisation publicitaire et ne conserve aucun cookie.' },
          { type: 'p', text: 'Ce site n’a ni chat, ni vidéos intégrées depuis d’autres plateformes, ni boutons de réseaux sociaux déposant des cookies.' },
        ],
      },
      {
        heading: '5. COMMENT MODIFIER OU RETIRER VOTRE CONSENTEMENT',
        parts: [
          { type: 'p', text: 'Vous pouvez modifier votre choix à tout moment, et refuser ne limite rien sur le site. Cliquez sur le bouton ci-dessous, ou sur « Préférences de cookies » en bas de chaque page, et choisissez à nouveau.' },
          { type: 'button' },
          { type: 'p', text: 'Si vous retirez votre consentement, la balise Google revient au mode « sans autorisation » décrit à la section 3 et Google Analytics cesse d’envoyer des données. Les cookies déjà enregistrés ne s’effacent pas seuls : vous pouvez les supprimer dans les réglages de votre navigateur (Chrome, Safari, Firefox et Edge le permettent dans la rubrique confidentialité), où vous pouvez aussi bloquer les cookies tiers.' },
        ],
      },
      {
        heading: '6. AUTRES SITES VERS LESQUELS NOUS RENVOYONS',
        parts: [
          { type: 'p', text: 'Les boutons d’essai et de démo mènent à app.quiroflow.com et à la page de réservation de QuiroFlow, qui sont l’application et utilisent leurs propres cookies techniques de session. Cette politique ne couvre que quiroflow.com.' },
        ],
      },
      {
        heading: '7. VOS DROITS ET MODIFICATIONS DE CETTE POLITIQUE',
        parts: [
          { type: 'privacy', text: 'Vous pouvez exercer vos droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité en écrivant à hola@quiroflow.com, et saisir l’Agence espagnole de protection des données (aepd.es). Le reste figure dans la' },
          { type: 'p', text: 'Si nous modifions ce que ce site conserve, nous mettrons cette page à jour et vous redemanderons votre accord.' },
        ],
      },
    ],
    seoDescription: 'Politique de cookies de QuiroFlow : ce que quiroflow.com conserve dans votre navigateur, pourquoi, et comment modifier votre choix.',
  },
}

const c = computed(() => content[locale.value as Lang])
const i18nHead = useLocaleHead({ seo: true })
const pageUrl = computed(() => `https://quiroflow.com${route.path}`)

useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang },
  title: `${c.value.title} | QuiroFlow`,
  link: [...(i18nHead.value.link ?? [])],
  meta: [
    ...(i18nHead.value.meta ?? []),
    { name: 'description', content: c.value.seoDescription },
    { property: 'og:title', content: `${c.value.title} | QuiroFlow` },
    { property: 'og:description', content: c.value.seoDescription },
    { property: 'og:url', content: pageUrl.value },
    // Same as the other two legal pages: reachable, not indexed.
    { name: 'robots', content: 'noindex, follow' },
  ],
}))
</script>

<template>
  <section class="mx-auto max-w-3xl space-y-10 px-8 py-24">
    <div class="space-y-3">
      <h1 class="text-[32px] tracking-tightTitle text-ink-900">{{ c.title }}</h1>
      <p class="text-[14.5px] leading-[1.7] text-ink-muted">{{ c.updated }}</p>
    </div>
    <div v-for="section in c.sections" :key="section.heading" class="space-y-3">
      <h2 class="text-[18px] font-semibold tracking-tightTitle text-ink-900">{{ section.heading }}</h2>
      <template v-for="(part, i) in section.parts" :key="i">
        <p v-if="part.type === 'p'" class="text-[14.5px] leading-[1.7] text-ink-muted">{{ part.text }}</p>
        <ul v-else-if="part.type === 'list'" class="list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.7] text-ink-muted">
          <li v-for="(item, j) in part.items" :key="j">{{ item }}</li>
        </ul>
        <div v-else-if="part.type === 'table'" class="overflow-x-auto rounded-card border border-line">
          <table class="w-full min-w-[640px] border-collapse text-left text-[13.5px] leading-[1.55] text-ink-muted">
            <thead>
              <tr class="border-b border-line">
                <th v-for="h in c.head" :key="h" scope="col" class="px-4 py-3 text-[12.5px] font-semibold text-ink-900">{{ h }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in part.rows" :key="row[0]" class="border-b border-line align-top last:border-b-0">
                <th scope="row" class="px-4 py-3 font-semibold text-ink-900">{{ row[0] }}</th>
                <td v-for="(cell, k) in row.slice(1)" :key="k" class="px-4 py-3">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else-if="part.type === 'button'">
          <button type="button" class="min-h-[44px] rounded-ctl border border-line-control bg-white px-5 py-2.5 text-[14px] font-semibold text-ink-900 hover:bg-surface-page" @click="reopen">{{ c.button }}</button>
        </p>
        <p v-else class="text-[14.5px] leading-[1.7] text-ink-muted">
          {{ part.text }} <NuxtLink :to="localePath('politica-de-privacidad')" class="text-brand underline">{{ c.privacy }}</NuxtLink>.
        </p>
      </template>
    </div>
  </section>
</template>

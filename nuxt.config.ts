import { fileURLToPath } from 'node:url'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Was enabled: true. @nuxtjs/sitemap ships a devtools integration
  // (nuxtseo-shared) that calls extendServerRpc against this project's
  // Nuxt 4.5 devtools-kit -- two different devtools-kit majors end up in
  // the tree (4.0.0-alpha.7 pulled by Nuxt itself, 3.4.2 by the sitemap
  // module), and `nuxt dev` crashes on boot with "Failed to get devtools
  // context" the moment both are present. Disabled here rather than
  // pinning/deduping the alpha dependency, since the panel itself isn't
  // load-bearing for this project. Safe to flip back once sitemap (or
  // Nuxt's own devtools-kit) ships a compatible version.
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', '@nuxtjs/sitemap'],
  // Instrument Sans is self-hosted from @fontsource instead of
  // fonts.googleapis.com: the Google stylesheet was render-blocking, cost two
  // extra connections, and sent every visitor's IP to Google before the
  // consent banner had been answered. Only the four weights the design uses;
  // each file's unicode-range means a Spanish page only fetches the latin
  // subset.
  css: [
    '@fontsource/instrument-sans/400.css',
    '@fontsource/instrument-sans/500.css',
    '@fontsource/instrument-sans/600.css',
    '@fontsource/instrument-sans/700.css',
    // IBM Plex is the redesigned pages' face (layout "kit"), self-hosted for
    // the same reason as Instrument Sans above. Only the weights the kit
    // sets: 400 for text, 500 for headlines, labels and buttons.
    '@fontsource/ibm-plex-sans/400.css',
    '@fontsource/ibm-plex-sans/500.css',
    '@fontsource/ibm-plex-mono/400.css',
    '~/assets/css/legacy-preflight.css',
    '~/assets/css/main.css',
    // The home and the specialty pages (components/hs and components/sp).
    '~/assets/css/hs.css',
  ],
  // Canonical production origin -- backs the sitemap's <loc> entries and
  // every page's canonical/og:url tag (each page builds its own absolute
  // URL from this in useHead). Matches README.md: deployed at the bare
  // quiroflow.com domain, separate from app.quiroflow.com.
  site: {
    url: 'https://quiroflow.com',
  },
  // Real per-locale routes for proper bilingual SEO -- the ES/EN toggle
  // used to just flip client state at the same URL, which meant Google
  // could only ever index the Spanish version of every page. Spanish stays
  // unprefixed (the actual market, and matches every URL already indexed);
  // English lives under /en/*. detectBrowserLanguage is off on purpose --
  // auto-redirecting by Accept-Language serves different content at the
  // same URL depending on who's asking, which is exactly what search
  // engines flag as cloaking-adjacent. Messages come from the existing
  // es.ts/en.ts dictionaries via app/i18n/i18n.config.ts. Both a relative
  // path here and relying on auto-discovery silently resolved to zero
  // messages (every t()/tm() call logged "not found", which then crashed
  // rendering wherever a tm() result got iterated) -- an absolute path
  // sidesteps whatever directory the module was resolving against.
  i18n: {
    locales: [
      { code: 'es', language: 'es-ES', name: 'Español' },
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'fr', language: 'fr-FR', name: 'Français' },
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    baseUrl: 'https://quiroflow.com',
    detectBrowserLanguage: false,
    vueI18n: fileURLToPath(new URL('./app/i18n/i18n.config.ts', import.meta.url)),
  },
  // Keeps the three noindex'd legal pages (see their own robots meta) out of
  // the generated sitemap too, in both locales -- a URL that's both listed
  // and noindexed is a common inconsistency flagged by SEO audits.
  // /sitemap.xml is a redirect to sitemap_index.xml, and prerendering turns
  // a redirect into an HTML file containing <meta http-equiv="refresh">. That
  // file then wins over every redirect rule -- Netlify serves a matching
  // static asset first, and its pretty_urls processing sends /sitemap.xml to
  // /sitemap.xml/ before a netlify.toml rule can fire, so even force = true
  // never gets a turn. Not prerendering it leaves the path free for the real
  // 301 in netlify.toml. The index itself and the per-locale sitemaps are
  // unaffected; robots.txt points at the index directly either way.
  //
  // autoSubfolderIndex: false writes /software-fisioterapia.html instead of
  // /software-fisioterapia/index.html. With the folder version, Netlify's
  // pretty URLs 301'd every page except the root to its trailing-slash form,
  // while the canonical, hreflang and sitemap all name the URL without the
  // slash -- so every URL Google was told to index redirected to one that
  // pointed back at it. Only the homepage ever got indexed. A .html file is
  // served at the bare path with a 200.
  //
  // The per-locale sitemaps are listed explicitly because otherwise they only
  // exist if the prerender crawler follows them out of sitemap_index.xml, and
  // a local `netlify build` was seen skipping all three.
  nitro: {
    prerender: {
      // Same reason for the three routeRules redirects below: prerendered,
      // each became a meta-refresh .html stub that Netlify served with a 200
      // instead of applying the 301 in _redirects.
      ignore: ['/sitemap.xml', '/quienes-somos', '/en/about', '/fr/a-propos'],
      autoSubfolderIndex: false,
      routes: ['/__sitemap__/es-ES.xml', '/__sitemap__/en-US.xml', '/__sitemap__/fr-FR.xml'],
    },
  },

  // Redirects live here, not in netlify.toml. The netlify-static preset
  // writes a catch-all `/* /404.html 404` into dist/_redirects, and Netlify
  // evaluates _redirects before netlify.toml -- so every [[redirects]] rule
  // there was dead: /quienes-somos answered 404 and /sitemap.xml kept the
  // sitemap module's 302. Nitro writes route-rule redirects into _redirects
  // above its catch-all, which is the only place they get a turn.
  //
  // The "Quiénes somos" page was removed on 16 Oct 2026: it restated the
  // COLUMNAQUIRO S.L. identity block, the Valencia address and the names and
  // roles of the people behind the product, which is more than the owners
  // want public on a marketing page. The same identity data still exists in
  // aviso-legal and politica-de-privacidad because Spanish LSSI-CE art. 10
  // and the GDPR require a reachable controller identity -- those two pages
  // are noindexed, which is as far as it can be taken. 301 rather than 404:
  // all three locales were in the sitemap and linked from every page, so
  // they are indexed and may have external links.
  routeRules: {
    '/quienes-somos': { redirect: { to: '/', statusCode: 301 } },
    '/en/about': { redirect: { to: '/en', statusCode: 301 } },
    '/fr/a-propos': { redirect: { to: '/fr', statusCode: 301 } },
  },

  hooks: {
    // @nuxtjs/sitemap assigns routeRules['/sitemap.xml'] itself during setup
    // (a 302 to the index), overwriting anything set above. nitro:config runs
    // after every module, so this is where a permanent redirect can stick.
    'nitro:config'(nitroConfig) {
      nitroConfig.routeRules ||= {}
      nitroConfig.routeRules['/sitemap.xml'] = { redirect: { to: '/sitemap_index.xml', statusCode: 301 } }
    },
  },

  sitemap: {
    exclude: [
      '/aviso-legal',
      '/politica-de-privacidad',
      '/politica-de-cookies',
      '/en/cookie-policy',
      '/fr/politique-de-cookies',
      '/en/legal-notice',
      '/en/privacy-policy',
      '/fr/mentions-legales',
      '/fr/politique-de-confidentialite',
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      // Neutral, like the homepage it backs: these are the fallbacks every
      // page inherits, and a chiropractic-specific default was leaking onto
      // the physiotherapy page's social card.
      title: 'QuiroFlow — Software de gestión para clínicas',
      meta: [
        { name: 'description', content: 'Agenda con salas asignadas solas, historiales, facturación VeriFactu, bonos y WhatsApp para clínicas de quiropráctica, fisioterapia, osteopatía y podología.' },
        // Site-wide OG/Twitter defaults -- constant across every page, so
        // they live here rather than being repeated in each page's useHead.
        // Per-page og:title/og:description/og:url still override these
        // where a page sets its own (Nuxt's useHead merges by tag key).
        // og:locale/og:locale:alternate are NOT set here -- @nuxtjs/i18n's
        // useLocaleHead({ seo: true }) generates those per-page based on
        // the actual route locale, and a static pair here would just be
        // wrong on every /en/* page.
        { property: 'og:site_name', content: 'QuiroFlow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://quiroflow.com/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        // Per-page overrides come from usePageSeo(); this is only the
        // fallback for a page that does not set its own.
        { property: 'og:image:alt', content: 'QuiroFlow — software de gestión para clínicas' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://quiroflow.com/og-image.png' },
        { name: 'theme-color', content: '#4F46E5' },
        { name: 'robots', content: 'index, follow' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
})

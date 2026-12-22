import { BOOKING_URL, SIGNUP_URL } from '~/utils/links'

// Loads Google's tag on every page in Consent Mode v2's "denied" state, and
// keeps the consent signals in sync with the banner. See useConsent.ts for why
// this is "advanced" consent mode (since 22 Dec 2026) rather than "basic".

interface GtagWindow extends Window {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  fbq?: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[][]; loaded?: boolean; version?: string; push?: unknown }
  _fbq?: unknown
}

export default defineNuxtPlugin((nuxtApp) => {
  const { consent, granted, hydrate } = useConsent()
  const w = window as GtagWindow

  // Deferred to app:mounted rather than run here. Plugins execute before Vue
  // hydrates, so reading localStorage at this point flips the banner on while
  // Vue is still reconciling against server HTML that has no banner in it --
  // which is exactly a hydration mismatch. After mount, showing the banner is
  // an ordinary reactive update.
  nuxtApp.hook('app:mounted', () => hydrate())

  function ensureGtagShim() {
    w.dataLayer = w.dataLayer || []
    if (typeof w.gtag !== 'function') {
      // Google's own snippet shape: pushes the arguments object, not an array.
      w.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments)
      }
    }
  }

  let scriptLoaded = false

  function loadGtag() {
    // trackingEnabled() also covers the hostname check, so no Google request
    // is ever made from a deploy preview, a branch build or localhost.
    if (scriptLoaded || !trackingEnabled()) return
    scriptLoaded = true

    ensureGtagShim()
    // Defaults must be queued before the library evaluates them, so that the
    // very first state the tag sees is "denied" and only then our update.
    // wait_for_update: this runs before app:mounted reads the stored choice,
    // so a returning visitor who already accepted would otherwise have the
    // first page view sent as a denied ping; Google holds it up to 500 ms for
    // the update that follows.
    w.gtag!('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
    })
    // The same pair columnaquiro.com runs. With no cookie to keep the ad
    // click in, url_passthrough carries gclid on internal links instead, so a
    // visitor who lands on one page and presses the trial button on another
    // still sends a ping Google can tie to the click. ads_data_redaction
    // strips ad identifiers from the denied pings; sync() lifts it once
    // advertising is granted.
    w.gtag!('set', 'ads_data_redaction', true)
    w.gtag!('set', 'url_passthrough', true)

    // One gtag.js load for both tags; GA4 is configured separately, only
    // once analytics is granted (see syncAnalytics).
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${googleTagIds()[0]}`
    document.head.appendChild(s)

    w.gtag!('js', new Date())
    if (GOOGLE_ADS.id) w.gtag!('config', GOOGLE_ADS.id)
  }

  let analyticsConfigured = false

  // GA4 follows the Analytics grant alone. ga-disable-<id> is Google's own
  // switch: while it is true the GA4 tag sends nothing, so accepting only
  // advertising (or withdrawing analytics later in the same visit) leaves GA
  // silent instead of falling back to Consent Mode's cookieless pings. The
  // config comes after the consent update in sync(), so the first page_view
  // already carries analytics_storage: granted.
  function syncAnalytics(allowed: boolean) {
    const id = GOOGLE_ANALYTICS.id
    if (!id) return
    ;(w as unknown as Record<string, unknown>)[`ga-disable-${id}`] = !allowed
    if (!allowed || analyticsConfigured || typeof w.gtag !== 'function') return
    analyticsConfigured = true
    w.gtag('config', id)
  }

  let metaLoaded = false

  // Meta's own snippet, minus the automatic PageView: the pixel is only
  // reached after an explicit opt-in, so the first thing it must see is the
  // consent grant, and only then the page view. Firing PageView from inside
  // the snippet would send it before that grant is queued.
  function loadMeta() {
    if (metaLoaded || !metaEnabled()) return
    metaLoaded = true

    const n: GtagWindow['fbq'] = function fbq(...args: unknown[]) {
      const self = w.fbq!
      if (self.callMethod) self.callMethod(...args)
      else self.queue!.push(args)
    } as NonNullable<GtagWindow['fbq']>
    n.queue = []
    n.loaded = true
    n.version = '2.0'
    w.fbq = n
    w._fbq = n

    const s = document.createElement('script')
    s.async = true
    s.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(s)

    w.fbq('consent', 'grant')
    w.fbq('init', META_PIXEL.id)
    w.fbq('track', 'PageView')
  }

  function sync() {
    const g = granted.value
    // Advanced consent mode: the Google tag loads whatever the choice, in the
    // denied state, so a visitor who never answers the banner still sends
    // Google Ads cookieless conversion pings it can model from. Nothing is
    // stored without a grant -- that is what the denied state means -- and
    // GA4 stays fully silent without the Analytics grant (syncAnalytics).
    loadGtag()
    // Meta has no analytics/ads split and no denied state of its own: it is
    // an advertising pixel, so it still loads only on the ads grant.
    if (g.ads) loadMeta()
    w.gtag?.('consent', 'update', {
      ad_storage: g.ads ? 'granted' : 'denied',
      ad_user_data: g.ads ? 'granted' : 'denied',
      ad_personalization: g.ads ? 'granted' : 'denied',
      analytics_storage: g.analytics ? 'granted' : 'denied',
    })
    w.gtag?.('set', 'ads_data_redaction', !g.ads)
    syncAnalytics(g.analytics)
  }

  watch(consent, sync, { immediate: true })

  // Everything an ad network put on the landing URL, kept for the session so
  // it survives the walk from the landing page to whichever button the
  // visitor eventually presses. Without this the sign-up link arrives at
  // app.quiroflow.com naked and the account it creates can only be tied back
  // to a campaign by lining timestamps up by eye -- which is a guess.
  const ATTRIBUTION_KEYS = ['gclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term']

  // Captured here, while the plugin is still running, rather than read inside
  // rememberAttribution. Hydrating a prerendered page makes the router rewrite
  // history to the canonical route before app:mounted fires, so by the time a
  // hook runs window.location.search is briefly empty -- the query reappears
  // afterwards, which is why this looked fine in `nuxt dev` (no prerender, no
  // rewrite) and silently dropped every gclid on the generated site.
  const initialSearch = window.location.search

  function rememberAttribution() {
    try {
      const params = new URLSearchParams(initialSearch)
      const found = ATTRIBUTION_KEYS.filter(k => params.get(k))
      // Only when this page actually carries something: a later direct visit
      // must not wipe the click that brought them here earlier.
      if (!found.length) return
      const stored: Record<string, string> = {}
      for (const key of found) stored[key] = params.get(key)!.slice(0, 200)
      sessionStorage.setItem('qf_attribution', JSON.stringify(stored))
    }
    catch {
      // Private mode, blocked storage: attribution is a nice-to-have, never
      // a reason for a button to stop working.
    }
  }

  function signupHref(base: string) {
    try {
      const stored = sessionStorage.getItem('qf_attribution')
      if (!stored) return base
      const url = new URL(base)
      for (const [key, value] of Object.entries(JSON.parse(stored) as Record<string, string>)) {
        url.searchParams.set(key, value)
      }
      return url.toString()
    }
    catch {
      return base
    }
  }

  nuxtApp.hook('app:mounted', () => rememberAttribution())

  // A demo booking finishes on quiroflow.app.quiroflow.com and a trial
  // sign-up on app.quiroflow.com -- both off this domain, so the click-out
  // is the only thing we can observe. Delegated on document rather than wired
  // into each of the components that render one of these links, so a new
  // button anywhere is tracked without remembering to add it.
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target as HTMLElement | null
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!link) return
      if (link.href.startsWith(BOOKING_URL)) {
        trackConversion('demo')
        trackMetaConversion('demo')
        // The booking page reads gclid/utm_* from its own query and stores
        // them on the visit, so a demo booked from an ad is tied to it there.
        link.href = signupHref(link.href)
      }
      else if (link.href.startsWith(SIGNUP_URL)) {
        trackConversion('signup')
        trackMetaConversion('signup')
        // Rewritten here rather than in every template that renders a trial
        // button: this listener already exists precisely so a new button
        // anywhere is covered without anyone remembering to wire it up.
        link.href = signupHref(link.href)
      }
    },
    { capture: true },
  )
})

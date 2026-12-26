// Cookie consent state, shared by the banner and the analytics plugin.
//
// Google's "advanced" consent mode since 22 Dec 2026: gtag.js loads on every
// page with every storage type denied, and the banner only upgrades it. In the
// denied state Google keeps no cookie and reads none, but the Ads tag still
// sends cookieless pings (a page view, a conversion) that Google Ads uses to
// model the conversions of visitors who never answer the banner.
//
// It used to be "basic" mode -- nothing from Google until opt-in -- because
// the AEPD's guidance in Spain is that non-essential third-party trackers
// should not load before consent. The owner reversed that on 22 Dec 2026,
// knowingly: with basic mode Google Ads heard nothing from visitors who never
// accepted. "QF | ES | Fisioterapia" spent 62.57 EUR in the week of 14-20 Dec
// 2026 with zero conversions reported, and there was no telling whether that
// was the ads or the measurement. That AEPD risk is the cost of this choice;
// columnaquiro.com has run the same set-up since 13 Oct 2026.
//
// Still opt-in only: GA4 sends nothing at all without the Analytics grant
// (ga-disable in plugins/analytics.client.ts), and the Meta pixel, which has
// no denied state, loads only with the Advertising grant.

export interface ConsentState {
  /** Google Ads: ad_storage, ad_user_data, ad_personalization. */
  ads: boolean
  /** analytics_storage, and Google Analytics 4 itself. */
  analytics: boolean
  /** When the choice was made, ISO. Kept so consent can be re-asked if stale. */
  decidedAt: string
  /** Bump to re-ask everyone after a material change to what we load. */
  version: number
}

// 2 (20 Dec 2026): "Analytics" now loads Google Analytics 4, which sets the
// _ga cookies; a grant given when it set none must not carry over to it.
export const CONSENT_VERSION = 2
const STORAGE_KEY = 'qf-consent'

function read(): ConsentState | null {
  if (import.meta.server) return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ConsentState
    // A stored choice from an older version is treated as no choice, so a
    // change to what we load always re-asks rather than silently inheriting.
    if (parsed?.version !== CONSENT_VERSION) return null
    return parsed
  }
  catch {
    // Private mode, blocked storage, corrupt value -- treat as undecided
    // rather than throwing on every page load.
    return null
  }
}

function write(state: ConsentState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }
  catch {
    // Nothing to do: the choice applies for this page view, and we will ask
    // again next time rather than assuming consent we could not record.
  }
}

export function useConsent() {
  // null = not yet decided. Starts null on the server so the banner never
  // renders during SSR -- the client decides after mount, which keeps
  // hydration identical on both sides.
  const consent = useState<ConsentState | null>('qf-consent', () => null)
  const ready = useState<boolean>('qf-consent-ready', () => false)

  function hydrate() {
    consent.value = read()
    ready.value = true
  }

  function set(ads: boolean, analytics: boolean) {
    const next: ConsentState = {
      ads,
      analytics,
      decidedAt: new Date().toISOString(),
      version: CONSENT_VERSION,
    }
    consent.value = next
    write(next)
  }

  const acceptAll = () => set(true, true)
  const rejectAll = () => set(false, false)

  /** Re-opens the banner so a visitor can withdraw consent later. */
  function reopen() {
    consent.value = null
  }

  const decided = computed(() => consent.value !== null)
  const granted = computed(() => ({
    ads: consent.value?.ads === true,
    analytics: consent.value?.analytics === true,
  }))

  return { consent, ready, decided, granted, hydrate, set, acceptAll, rejectAll, reopen }
}

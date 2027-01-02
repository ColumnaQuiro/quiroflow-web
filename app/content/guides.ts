import { BEST_PHYSIO_SOFTWARE } from '~/content/guides/mejor-software-fisioterapia'
import { PHYSIO_INVOICE } from '~/content/guides/factura-fisioterapia'
import { PHYSIO_RECORDS } from '~/content/guides/historia-clinica-fisioterapia'
import { WHATSAPP_REMINDERS } from '~/content/guides/recordatorio-citas-whatsapp'
import type { VideoKey } from '~/utils/videos'

/**
 * Guides in Spanish only. The posts in content/posts.ts exist in es, en and
 * fr and share one dynamic route; these answer searches only a Spanish clinic
 * makes (IVA on a factura, VeriFactu, the Spanish market's programs), so an
 * /en or /fr copy would be a page nobody looks for.
 *
 * Each one is its own page file under pages/recursos/ with
 * `i18n: { locales: ['es'] }`, which keeps it out of the en and fr sitemaps
 * and its hreflang to itself -- the dynamic [slug] route cannot say "this
 * slug exists in one language only".
 *
 * Blocks stay structured, as in posts.ts, so a guide can never inject markup.
 * `rich` mixes text with internal links: a guide that links to the page it
 * talks about is how Google finds and weighs that page.
 */
export type GuideLink = { href: string; label: string }

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'rich'; parts: (string | GuideLink)[] }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'note'; text: string }

export interface Guide {
  /** The URL segment under /recursos/. Must match the page file's name. */
  slug: string
  /** ISO dates: first published, and last time the facts were checked. */
  date: string
  updated: string
  readingMinutes: number
  /** The h1. */
  title: string
  /** The <title>, when the h1 is too long for one. */
  seoTitle?: string
  description: string
  /** A short line for the breadcrumb. */
  crumb: string
  /** The explainer shown above the text, if the guide has one. */
  video?: VideoKey
  body: GuideBlock[]
  faq?: { q: string; a: string }[]
  /** Pages to read next, shown under the article. */
  related: GuideLink[]
}

export const guides: Guide[] = [BEST_PHYSIO_SOFTWARE, PHYSIO_INVOICE, PHYSIO_RECORDS, WHATSAPP_REMINDERS]

export function findGuide(slug: string) {
  return guides.find(g => g.slug === slug)
}

import type { LocalisedText } from '~/composables/usePageSeo'
import type { FeatureKey } from '~/utils/features'

// The four specialty pages share one template (components/sp/Page.vue). Here
// is what differs and is not copy: the route, the head tags and which real
// screen of the fictional Clínica Demo goes where. The words are in
// i18n/site/specialty.

export type SpecialtyKey = 'fisio' | 'quiro' | 'osteo' | 'podo'
export type ShotKind = 'tablet' | 'phone' | 'plain-phone' | 'plain'
export interface Shot { src: string; w: number; h: number; kind: ShotKind; alt: string }

const tablet = (name: string, alt: string): Shot => ({ src: `/screens/tablet-${name}.webp`, w: 1398, h: 1053, kind: 'tablet', alt })
const phone = (name: string, alt: string): Shot => ({ src: `/screens/movil-${name}.webp`, w: 518, h: 1110, kind: 'phone', alt })
const app = (name: string, alt: string): Shot => ({ src: `/screens/paciente-${name}.webp`, w: 416, h: 870, kind: 'plain-phone', alt })
const plain = (name: string, w: number, h: number, alt: string): Shot => ({ src: `/screens/${name}.webp`, w, h, kind: 'plain', alt })

// alt is a key of specialty.common.alts, or of feature.common.alts for the
// screens only the feature pages show.
export const SHOTS = {
  dia: tablet('dia', 'dia'),
  semana: tablet('semana', 'semana'),
  nota: tablet('nota', 'nota'),
  bandeja: tablet('bandeja', 'bandeja'),
  cobro: phone('cobro', 'cobro'),
  plan: phone('plan', 'plan'),
  paciente: phone('paciente', 'paciente'),
  ficha: phone('ficha', 'ficha'),
  facturas: app('facturas', 'facturas'),
  ejercicios: app('ejercicios', 'ejercicios'),
  progreso: app('progreso', 'progreso'),
  inicio: app('inicio', 'inicio'),
  citas: app('citas', 'citas'),
  midia: phone('midia', 'midia'),
  recepcionista: plain('recepcionista', 592, 706, 'recepcionista'),
  automatizacion: plain('automatizacion', 1280, 800, 'automatizacion'),
} as const
export type ShotName = keyof typeof SHOTS

type Tab = { id: string; shot: ShotName; to: 'funcionalidades' | 'automatizaciones' | 'verifactu' | FeatureKey }

export interface Specialty {
  route: string
  image: string
  titles: LocalisedText
  descriptions: LocalisedText
  imageAlts: LocalisedText
  /** the phone beside the day's calendar in the hero */
  heroPhone: ShotName
  /** in the order of specialty.<key>.tabs.items */
  tabs: Tab[]
  /** the screen beside the specialty's own block; without one the block is a row of cards */
  own: ShotName | null
}

export const SPECIALTY_ORDER: SpecialtyKey[] = ['fisio', 'quiro', 'osteo', 'podo']

export const SPECIALTIES: Record<SpecialtyKey, Specialty> = {
  fisio: {
    route: 'software-fisioterapia',
    image: '/og-fisioterapia.png',
    titles: {
      es: 'Software de fisioterapia: agenda, bonos y VeriFactu',
      en: 'Physiotherapy software: calendar, packages, invoices',
      fr: 'Logiciel de kinésithérapie : agenda, forfaits, factures',
    },
    descriptions: {
      es: 'Software para fisioterapeutas: agenda con box asignado, bonos que se descuentan solos, historia clínica, ejercicios para casa y facturas VeriFactu.',
      en: 'Software for physiotherapists: a calendar with rooms assigned, packages that deduct themselves, clinical records, home exercises and invoices. 15 days free.',
      fr: 'Logiciel pour kinésithérapeutes : agenda avec table attribuée, forfaits déduits seuls, dossier patient, exercices à la maison et factures. 15 jours gratuits.',
    },
    imageAlts: {
      es: 'QuiroFlow — software de gestión para clínicas de fisioterapia',
      en: 'QuiroFlow — practice management software for physiotherapy clinics',
      fr: 'QuiroFlow — logiciel de gestion pour cabinets de kinésithérapie',
    },
    heroPhone: 'paciente',
    tabs: [
      { id: 'agenda', shot: 'semana', to: 'agenda' },
      { id: 'historia', shot: 'nota', to: 'historia' },
      { id: 'bonos', shot: 'cobro', to: 'bonos' },
      { id: 'facturacion', shot: 'facturas', to: 'verifactu' },
      { id: 'ejercicios', shot: 'ejercicios', to: 'app' },
      { id: 'whatsapp', shot: 'bandeja', to: 'recordatorios' },
    ],
    own: 'ficha',
  },
  quiro: {
    route: 'software-quiropractica',
    image: '/og-quiropractica.png',
    titles: {
      es: 'Software para quiroprácticos: agenda y planes de cuidado',
      en: 'Chiropractic software: calendar and care plans',
      fr: 'Logiciel pour chiropracteurs : agenda et plans de soins',
    },
    descriptions: {
      es: 'Software para quiroprácticos: agenda para muchas visitas al día, planes de cuidado con aviso de retraso, hallazgos por vértebra, bonos y facturas.',
      en: 'Software for chiropractors: a calendar for many visits a day, care plans with late alerts, listings by vertebra, packages and invoices. 15 days free.',
      fr: 'Logiciel pour chiropracteurs : agenda pour de nombreuses séances, plans de soins avec alerte de retard, listings par vertèbre, forfaits et factures.',
    },
    imageAlts: {
      es: 'QuiroFlow — software de gestión para clínicas quiroprácticas',
      en: 'QuiroFlow — practice management software for chiropractic clinics',
      fr: 'QuiroFlow — logiciel de gestion pour cabinets de chiropraxie',
    },
    heroPhone: 'plan',
    tabs: [
      { id: 'agenda', shot: 'semana', to: 'agenda' },
      { id: 'historia', shot: 'nota', to: 'historia' },
      { id: 'planes', shot: 'ficha', to: 'funcionalidades' },
      { id: 'bonos', shot: 'cobro', to: 'bonos' },
      { id: 'whatsapp', shot: 'bandeja', to: 'recordatorios' },
      { id: 'app', shot: 'paciente', to: 'app' },
    ],
    own: 'progreso',
  },
  osteo: {
    route: 'software-osteopatia',
    image: '/og-osteopatia.png',
    titles: {
      es: 'Software de osteopatía: agenda, anamnesis y VeriFactu',
      en: 'Osteopathy software: calendar, case history, invoices',
      fr: 'Logiciel d’ostéopathie : agenda, anamnèse et factures',
    },
    descriptions: {
      es: 'Software para osteópatas: agenda con sala asignada, anamnesis y diagrama corporal desde el móvil del paciente, revisiones, bonos y facturas VeriFactu.',
      en: 'Software for osteopaths: a calendar with rooms assigned, a case history and body chart filled in on the patient’s phone, check-ups, packages and invoices.',
      fr: 'Logiciel pour ostéopathes : agenda avec salle attribuée, anamnèse et schéma corporel sur le téléphone du patient, suivis, forfaits et factures.',
    },
    imageAlts: {
      es: 'QuiroFlow — software de gestión para centros de osteopatía',
      en: 'QuiroFlow — practice management software for osteopathy clinics',
      fr: 'QuiroFlow — logiciel de gestion pour cabinets d’ostéopathie',
    },
    heroPhone: 'paciente',
    tabs: [
      { id: 'agenda', shot: 'semana', to: 'agenda' },
      { id: 'historia', shot: 'nota', to: 'historia' },
      { id: 'bonos', shot: 'cobro', to: 'bonos' },
      { id: 'facturacion', shot: 'facturas', to: 'verifactu' },
      { id: 'whatsapp', shot: 'bandeja', to: 'recordatorios' },
      { id: 'app', shot: 'plan', to: 'app' },
    ],
    own: 'progreso',
  },
  podo: {
    route: 'software-podologia',
    image: '/og-podologia.png',
    titles: {
      es: 'Software de podología: agenda, fotos de evolución y stock',
      en: 'Podiatry software: calendar, progress photos and stock',
      fr: 'Logiciel de podologie : agenda, photos d’évolution, stock',
    },
    descriptions: {
      es: 'Programa de podología: agenda por gabinete, fotos e informes en la historia clínica, venta de productos con stock, revisiones y facturas VeriFactu.',
      en: 'Podiatry software: a calendar by treatment room, photos and reports on the record, product sales with stock, check-ups and invoices. 15 days free.',
      fr: 'Logiciel de podologie : agenda par cabinet, photos et comptes rendus au dossier, vente de produits avec stock, suivis et factures. 15 jours gratuits.',
    },
    imageAlts: {
      es: 'QuiroFlow — software de gestión para clínicas de podología',
      en: 'QuiroFlow — practice management software for podiatry clinics',
      fr: 'QuiroFlow — logiciel de gestion pour cabinets de podologie',
    },
    heroPhone: 'paciente',
    tabs: [
      { id: 'agenda', shot: 'semana', to: 'agenda' },
      { id: 'historia', shot: 'nota', to: 'historia' },
      { id: 'cobros', shot: 'cobro', to: 'bonos' },
      { id: 'facturacion', shot: 'facturas', to: 'verifactu' },
      { id: 'whatsapp', shot: 'bandeja', to: 'recordatorios' },
      { id: 'app', shot: 'plan', to: 'app' },
    ],
    own: null,
  },
}

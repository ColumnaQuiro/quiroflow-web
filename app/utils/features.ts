import type { LocalisedText } from '~/composables/usePageSeo'
import type { ShotName } from '~/utils/specialties'

// The feature pages share one template (components/ft/Page.vue). Here is
// what differs and is not copy: the route, the head tags and which real
// screen of the fictional Clínica Demo goes where. The words are in
// i18n/site/feature.
//
// The seventh function, invoicing, is the VeriFactu guide
// (pages/verifactu-clinicas.vue): Spanish only, with its own text.

export type FeatureKey = 'agenda' | 'recordatorios' | 'recepcionista' | 'historia' | 'bonos' | 'app'

export interface Feature {
  route: string
  titles: LocalisedText
  descriptions: LocalisedText
  imageAlts: LocalisedText
  /** duo: a tablet with a phone over its corner. row: phones side by side. single: one screen. */
  hero: { kind: 'duo' | 'row' | 'single'; shots: ShotName[] }
  /** the screen beside the steps */
  how: ShotName
}

// The order of the Funciones menu.
export const FEATURE_ORDER: FeatureKey[] = ['agenda', 'recordatorios', 'recepcionista', 'historia', 'bonos', 'app']

export const FEATURES: Record<FeatureKey, Feature> = {
  agenda: {
    route: 'agenda-online-clinicas',
    titles: {
      es: 'Agenda online para clínicas con salas y lista de espera',
      en: 'Online scheduling for clinics: rooms and a waiting list',
      fr: 'Agenda en ligne pour cabinets : salles et liste d’attente',
    },
    descriptions: {
      es: 'Agenda de citas online para clínicas: cada cita con su sala, lista de espera que rellena huecos, reserva online con tu marca y todas las sedes juntas.',
      en: 'Appointment scheduling for clinics: a room for every visit, a waiting list that fills gaps, online booking with your brand and every site together.',
      fr: 'Agenda de rendez-vous pour cabinets : une salle par rendez-vous, liste d’attente qui comble les créneaux, réservation en ligne à vos couleurs.',
    },
    imageAlts: {
      es: 'QuiroFlow — agenda online para clínicas',
      en: 'QuiroFlow — online scheduling for clinics',
      fr: 'QuiroFlow — agenda en ligne pour cabinets',
    },
    hero: { kind: 'duo', shots: ['dia', 'citas'] },
    how: 'semana',
  },
  recordatorios: {
    route: 'recordatorios-whatsapp-clinicas',
    titles: {
      es: 'Recordatorio de citas por WhatsApp para clínicas',
      en: 'WhatsApp appointment reminders for clinics',
      fr: 'Rappel de rendez-vous par WhatsApp pour cabinets',
    },
    descriptions: {
      es: 'Recordatorio de citas por WhatsApp desde el número de tu clínica: el paciente confirma respondiendo al mensaje y la cita queda confirmada en la agenda.',
      en: 'Appointment reminders on WhatsApp from your clinic’s own number: the patient confirms by replying and the visit shows as confirmed on the calendar.',
      fr: 'Rappels de rendez-vous par WhatsApp depuis le numéro de votre cabinet : le patient confirme en répondant et le rendez-vous passe à confirmé.',
    },
    imageAlts: {
      es: 'QuiroFlow — recordatorios de citas por WhatsApp',
      en: 'QuiroFlow — WhatsApp appointment reminders',
      fr: 'QuiroFlow — rappels de rendez-vous par WhatsApp',
    },
    hero: { kind: 'duo', shots: ['bandeja', 'citas'] },
    how: 'automatizacion',
  },
  recepcionista: {
    route: 'recepcionista-ia-clinicas',
    titles: {
      es: 'Recepcionista IA para clínicas: reserva por WhatsApp',
      en: 'AI receptionist for clinics: books over WhatsApp',
      fr: 'Réceptionniste IA pour cabinets : réserve par WhatsApp',
    },
    descriptions: {
      es: 'Recepcionista con IA para clínicas: contesta el WhatsApp con tus precios y horarios, mira la agenda, reserva la cita y pasa lo delicado a una persona.',
      en: 'An AI receptionist for clinics: answers WhatsApp with your prices and hours, checks the calendar, books the visit and hands anything delicate to a person.',
      fr: 'Réceptionniste IA pour cabinets : répond sur WhatsApp avec vos tarifs et horaires, consulte l’agenda, réserve et passe le délicat à une personne.',
    },
    imageAlts: {
      es: 'QuiroFlow — recepcionista con IA para clínicas',
      en: 'QuiroFlow — AI receptionist for clinics',
      fr: 'QuiroFlow — réceptionniste IA pour cabinets',
    },
    hero: { kind: 'single', shots: ['recepcionista'] },
    how: 'bandeja',
  },
  historia: {
    route: 'historia-clinica-digital',
    titles: {
      es: 'Historia clínica digital: notas, formularios y firma',
      en: 'Digital clinical records: notes, forms and signatures',
      fr: 'Dossier patient numérique : notes, formulaires, signature',
    },
    descriptions: {
      es: 'Historia clínica digital para clínicas: notas con tus plantillas, formularios y consentimientos firmados en el móvil, fotos y documentos en la ficha.',
      en: 'Digital clinical records for clinics: notes on your own templates, forms and consents signed on a phone, photos and documents on the record.',
      fr: 'Dossier patient numérique pour cabinets : notes sur vos modèles, formulaires et consentements signés sur téléphone, photos et documents au dossier.',
    },
    imageAlts: {
      es: 'QuiroFlow — historia clínica digital',
      en: 'QuiroFlow — digital clinical records',
      fr: 'QuiroFlow — dossier patient numérique',
    },
    hero: { kind: 'duo', shots: ['nota', 'ficha'] },
    how: 'progreso',
  },
  bonos: {
    route: 'bonos-y-membresias',
    titles: {
      es: 'Bonos de fisioterapia y membresías para tu clínica',
      en: 'Session packages and memberships for your clinic',
      fr: 'Forfaits de séances et abonnements pour votre cabinet',
    },
    descriptions: {
      es: 'Bonos de sesiones que se descuentan al cobrar cada visita, membresías que se cobran solas, enlace de pago y caja del día, para fisioterapia y más.',
      en: 'Session packages deducted as each visit is checked out, memberships that charge themselves, payment links and a daily cash close for your clinic.',
      fr: 'Forfaits de séances déduits à l’encaissement de chaque visite, abonnements prélevés seuls, lien de paiement et caisse du jour pour votre cabinet.',
    },
    imageAlts: {
      es: 'QuiroFlow — bonos, membresías y cobros para clínicas',
      en: 'QuiroFlow — packages, memberships and payments for clinics',
      fr: 'QuiroFlow — forfaits, abonnements et paiements pour cabinets',
    },
    hero: { kind: 'row', shots: ['cobro', 'plan'] },
    how: 'inicio',
  },
  app: {
    route: 'app-pacientes',
    titles: {
      es: 'App para pacientes: citas, ejercicios y pagos',
      en: 'Patient app: appointments, exercises and payments',
      fr: 'Application patients : rendez-vous, exercices, paiements',
    },
    descriptions: {
      es: 'La app para los pacientes de tu clínica, en iPhone y Android: reservan o cambian su cita, siguen sus ejercicios, pagan y descargan sus facturas.',
      en: 'The app for your clinic’s patients, on iPhone and Android: they book or change a visit, follow their exercises, pay and download their invoices.',
      fr: 'L’application des patients de votre cabinet, sur iPhone et Android : ils réservent ou modifient un rendez-vous, suivent leurs exercices et paient.',
    },
    imageAlts: {
      es: 'QuiroFlow — app para los pacientes de tu clínica',
      en: 'QuiroFlow — the app for your clinic’s patients',
      fr: 'QuiroFlow — l’application des patients de votre cabinet',
    },
    hero: { kind: 'row', shots: ['inicio', 'citas', 'ejercicios'] },
    how: 'plan',
  },
}

// Where a link "to" a function goes. The VeriFactu guide is Spanish only.
export function featureRoute(to: string, locale: string): string {
  if (to === 'verifactu') return locale === 'es' ? 'verifactu-clinicas' : 'funcionalidades'
  return (FEATURES as Record<string, Feature>)[to]?.route ?? to
}

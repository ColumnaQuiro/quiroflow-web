import type { FlaggedCompetitor } from '~/utils/comparison'

// Copy for the /alternativa-a-* pages, Spanish only like the page itself:
// these are searches made by Spanish clinics weighing a switch.
//
// The rule for everything here is the comparison table's rule: say only what
// the competitor's own site shows (checked October 2026), credit what it does
// well, and say who it still suits. The feature table on each page comes from
// app/utils/comparison.ts, not from this file, so the two cannot disagree.
//
// Migration claims follow the app's importers: PracticeHub has a full API
// import (patients, appointments, care plans, clinical notes, forms, files,
// packages and ledger); every other system goes through the CSV patient
// import plus the assisted migration.
export interface Alternative {
  slug: string
  competitor: FlaggedCompetitor
  name: string
  title: string
  description: string
  heading: string
  intro: string
  strengths: string
  stillFits: string
  migration: string
  faq: { q: string; a: string }[]
}

export const alternatives: Alternative[] = [
  {
    slug: 'practicehub',
    competitor: 'practicehub',
    name: 'PracticeHub',
    title: 'Alternativa a PracticeHub para quiroprácticos en España | QuiroFlow',
    description: 'PracticeHub o QuiroFlow para clínicas en España: VeriFactu, WhatsApp sin integraciones, sala asignada sola y migración por API con notas y planes de cuidado.',
    heading: 'La alternativa a PracticeHub pensada para clínicas en España',
    intro: 'PracticeHub es un programa de gestión pensado para quiroprácticos, con clínicas en más de treinta países. Si tu consulta está en España, hay dos cosas que su web no menciona: la facturación VeriFactu que pedirá Hacienda y los recordatorios por WhatsApp, que en PracticeHub llegan a través de integraciones de terceros. QuiroFlow está hecho para clínicas españolas, en español, y trae tus datos de PracticeHub por API.',
    strengths: 'PracticeHub hace bien lo básico de una consulta quiropráctica: agenda, reserva online, formularios, facturas de bonos y membresías, estadísticas de retención, exportación de tus datos a Excel y una app de ejercicios para el paciente.',
    stillFits: 'Si tu clínica trabaja en inglés o fuera de España, o si no echas en falta nada de la tabla de abajo, PracticeHub puede seguir siendo una buena opción.',
    migration: 'Es la migración que mejor cubrimos. Conectas tu cuenta de PracticeHub y QuiroFlow importa por API pacientes, citas, tipos de cita, planes de cuidado, notas clínicas, formularios, archivos, bonos y movimientos de caja, sin tocar un CSV. Suele hacerse en un fin de semana y está incluida en todos los planes.',
    faq: [
      {
        q: '¿Puedo pasarme de PracticeHub sin perder las notas clínicas?',
        a: 'Sí. La importación por API trae las notas clínicas, los planes de cuidado, los formularios rellenados y los archivos de cada paciente, además de pacientes, citas, bonos y pagos. Antes de empezar a usar QuiroFlow puedes revisar la conciliación de lo importado.',
      },
      {
        q: '¿QuiroFlow emite facturas VeriFactu?',
        a: 'Sí. Cada factura lleva su QR, se encadena con la anterior y se envía a la AEAT automáticamente desde el día en que pasas a producción. Hasta entonces funciona en modo de pruebas. Está incluido en todos los planes, sin coste.',
      },
      {
        q: '¿Los recordatorios por WhatsApp necesitan una integración aparte?',
        a: 'No. Los recordatorios con botón para confirmar o cambiar la cita, la bandeja de WhatsApp y las plantillas vienen en QuiroFlow desde el plan Solo.',
      },
      {
        q: '¿Tiene app de ejercicios para el paciente, como PracticeHub?',
        a: 'Sí. Asignas ejercicios o programas con tu propio vídeo o foto desde la ficha, el paciente los sigue en la app con un recordatorio diario y QuiroFlow te avisa si deja de hacerlos.',
      },
      {
        q: '¿Cuánto cuesta QuiroFlow?',
        a: 'Solo, para un profesional, 45 €/mes; Practice, hasta cuatro profesionales, 99 €/mes; Clinic, con seis profesionales y dos sedes incluidos, 149 €/mes; cada profesional más son 19 €/mes y cada sede más, 29 €/mes. Precios sin IVA, pacientes ilimitados y 15 días de prueba sin tarjeta.',
      },
    ],
  },
  {
    slug: 'clinic-cloud',
    competitor: 'cliniccloud',
    name: 'Clinic Cloud',
    title: 'Alternativa a Clinic Cloud para fisioterapia y quiropráctica | QuiroFlow',
    description: 'Clinic Cloud o QuiroFlow para clínicas de terapia manual: sala asignada sola, lista de espera, aviso de plan retrasado, análisis postural y ejercicios.',
    heading: 'Una alternativa a Clinic Cloud para clínicas de terapia manual',
    intro: 'Clinic Cloud es el programa de gestión de Doctoralia para clínicas y consultas de muchas especialidades, con facturación VeriFactu y TicketBAI, WhatsApp, historia clínica con IA y la reserva online de Doctoralia. Es una opción sólida y generalista. QuiroFlow está pensado solo para clínicas de terapia manual —quiropráctica, fisioterapia, osteopatía y podología— y se centra en lo que en esas consultas decide el mes: que el paciente complete su plan y que la agenda no deje huecos.',
    strengths: 'Clinic Cloud cubre bien la gestión de una clínica generalista: agenda, comunicaciones por WhatsApp, SMS y email, facturación preparada para VeriFactu y TicketBAI, consentimientos digitales, stock, informes y herramientas de IA para la historia clínica y la recepción.',
    stillFits: 'Si tu clínica es multidisciplinar, con especialidades médicas, o si captas buena parte de tus pacientes a través del directorio de Doctoralia, Clinic Cloud encaja bien en ese ecosistema.',
    migration: 'Tus pacientes se importan por CSV desde el export de tu programa, mapeando tus propias columnas, sin depender de un formato fijo. Para el resto de datos te acompañamos en una migración asistida, incluida en todos los planes.',
    faq: [
      {
        q: '¿Qué tiene QuiroFlow que no muestre Clinic Cloud?',
        a: 'Según lo que cada uno publica en su web: asignación automática de sala o camilla, lista de espera que reofrece sola los huecos cancelados, aviso cuando un paciente se retrasa en su plan de tratamiento, análisis postural a partir de fotos, ejercicios con vídeo para el paciente y exportación completa de tus datos desde tu propia cuenta. La tabla de esta página lo detalla fila a fila.',
      },
      {
        q: '¿QuiroFlow es compatible con VeriFactu?',
        a: 'Sí. Cada factura lleva su QR, se encadena con la anterior y se envía a la AEAT automáticamente desde el día en que pasas a producción. QuiroFlow no emite TicketBAI, así que no sirve todavía para clínicas del País Vasco.',
      },
      {
        q: '¿Puedo seguir recibiendo reservas desde Doctoralia?',
        a: 'Tu perfil de Doctoralia es independiente de QuiroFlow, pero QuiroFlow no se sincroniza con la agenda de Doctoralia: las reservas que entren por allí tendrías que pasarlas a mano. QuiroFlow tiene su propia página de reservas online con tu marca y la disponibilidad real de cada profesional.',
      },
      {
        q: '¿Cuánto cuesta QuiroFlow?',
        a: 'Solo, para un profesional, 45 €/mes; Practice, hasta cuatro profesionales, 99 €/mes; Clinic, con seis profesionales y dos sedes incluidos, 149 €/mes; cada profesional más son 19 €/mes y cada sede más, 29 €/mes. Precios sin IVA, pacientes ilimitados y 15 días de prueba sin tarjeta.',
      },
    ],
  },
  {
    slug: 'doctoralia',
    competitor: 'doctoralia',
    name: 'Doctoralia',
    title: 'Alternativa a la agenda de Doctoralia para tu clínica | QuiroFlow',
    description: 'Doctoralia o un programa de gestión: qué cubre cada uno, comparado con QuiroFlow para clínicas: planes de tratamiento, bonos, salas, ejercicios y tus datos.',
    heading: 'Doctoralia te trae pacientes. QuiroFlow lleva la clínica.',
    intro: 'Doctoralia es sobre todo un directorio de salud donde los pacientes buscan profesional y reservan, con agenda online, recordatorios, reseñas y una página para tu perfil. Para que te encuentren pacientes nuevos es muy útil. Para llevar la clínica por dentro —planes de tratamiento, bonos, salas, ejercicios, la retención de cada paciente— hace falta un programa de gestión, y ahí es donde entra QuiroFlow.',
    strengths: 'Doctoralia destaca en visibilidad: perfiles que aparecen en Google, reserva online 24/7, recordatorios y confirmación por WhatsApp, reseñas de pacientes y lista de espera.',
    stillFits: 'Si tu agenda se llena sobre todo con pacientes que llegan por el directorio y no necesitas más que agenda y recordatorios, la agenda de Doctoralia puede bastarte. Muchas clínicas mantienen su perfil para captar y llevan la gestión en otro programa.',
    migration: 'Tus pacientes se importan por CSV desde el export que tengas, mapeando tus propias columnas, y te acompañamos en una migración asistida, incluida en todos los planes. Tu perfil de Doctoralia no se toca.',
    faq: [
      {
        q: '¿Tengo que dejar Doctoralia para usar QuiroFlow?',
        a: 'No. Tu perfil del directorio es independiente. Lo que tienes que saber es que QuiroFlow no se sincroniza con la agenda de Doctoralia: si sigues recibiendo reservas por allí, tendrías que pasarlas a QuiroFlow a mano, o mover esas reservas a la página de reservas de QuiroFlow.',
      },
      {
        q: '¿Qué hace QuiroFlow que no haga la agenda de Doctoralia?',
        a: 'Según lo que cada uno publica: asignación automática de sala, formularios digitales de primera visita y consentimiento, aviso cuando un paciente se retrasa en su plan, recepcionista con IA que contesta y reserva, análisis postural, ejercicios con vídeo para el paciente y exportación completa de tus datos. La tabla de esta página lo detalla fila a fila.',
      },
      {
        q: '¿QuiroFlow tiene reserva online?',
        a: 'Sí. Cada clínica tiene su propia página de reservas con su marca y la disponibilidad real de cada profesional, y la cita entra directa en la agenda.',
      },
      {
        q: '¿Cuánto cuesta QuiroFlow?',
        a: 'Solo, para un profesional, 45 €/mes; Practice, hasta cuatro profesionales, 99 €/mes; Clinic, con seis profesionales y dos sedes incluidos, 149 €/mes; cada profesional más son 19 €/mes y cada sede más, 29 €/mes. Precios sin IVA, pacientes ilimitados y 15 días de prueba sin tarjeta.',
      },
    ],
  },
  {
    // Checked on pro.docfav.com (/tarifas, /software-para-fisioterapeutas,
    // /recordatorios-citas-clinicas) on 20 Dec 2026. "docfav precio" and
    // "docfav opiniones" are both searched (DinoRank, 12 Dec 2026).
    slug: 'docfav',
    competitor: 'docfav',
    name: 'DocFav',
    title: 'Alternativa a DocFav para fisioterapia y quiropráctica | QuiroFlow',
    description: 'DocFav o QuiroFlow: precio por profesional, WhatsApp, bonos y VeriFactu en los dos; lista de espera, sala asignada, ejercicios en app y recepcionista con IA en QuiroFlow.',
    heading: 'Una alternativa a DocFav para clínicas de terapia manual',
    intro: 'DocFav es un software médico para muchas especialidades, con un plan único por profesional que incluye agenda, recordatorios por WhatsApp, bonos, historia clínica y facturación VeriFactu. Es una buena opción todo incluido. QuiroFlow está pensado solo para clínicas de fisioterapia, quiropráctica, osteopatía y podología con mucho volumen de visitas, y añade lo que en esas clínicas llena la agenda: la lista de espera que ofrece sola los huecos, la sala asignada al reservar, los ejercicios en la app del paciente y una recepcionista con IA en WhatsApp.',
    strengths: 'DocFav incluye en un solo precio recordatorios automáticos por WhatsApp, SMS y email sin coste por envío, portal del paciente con reserva 24/7, bonos que se descuentan solos, consentimientos firmados en el móvil, facturación VeriFactu y TicketBAI, estadísticas y exportación de tus datos. Su precio publicado es de 39,90 € al mes más IVA por profesional, o 33,25 € pagando el año, con 30 días de prueba.',
    stillFits: 'Si trabajas solo o con un compañero, en una consulta con varias especialidades, o facturas en el País Vasco con TicketBAI, DocFav puede encajarte mejor. Para más de un profesional, su precio se pide por formulario.',
    migration: 'Tus pacientes se importan por CSV desde el export de DocFav, mapeando tus propias columnas, y te acompañamos en una migración asistida de citas y bonos, incluida en todos los planes.',
    faq: [
      {
        q: '¿Cuánto cuesta DocFav y cuánto QuiroFlow?',
        a: 'Según su web, a 20 de diciembre de 2026, DocFav cuesta 39,90 € al mes más IVA por profesional (33,25 € en anual), y el precio con más profesionales se da tras un formulario. QuiroFlow publica todos sus precios: Solo, para un profesional, 45 €/mes; Practice, hasta cuatro profesionales, 99 €/mes; Clinic, con seis profesionales y dos sedes incluidos, 149 €/mes; cada profesional más son 19 €/mes y cada sede más, 29 €/mes. Precios sin IVA, pacientes ilimitados y 15 días de prueba sin tarjeta.',
      },
      {
        q: '¿Qué tiene QuiroFlow que no muestre DocFav?',
        a: 'Según lo que cada uno publica en su web: lista de espera que ofrece sola los huecos cancelados, asignación automática de sala o camilla, aviso cuando un paciente se retrasa en su plan, recepcionista con IA que contesta el WhatsApp y reserva, ejercicios con vídeo en una app para el paciente, clases en grupo con plazas y análisis postural. La tabla de esta página lo detalla fila a fila.',
      },
      {
        q: '¿Los dos tienen VeriFactu?',
        a: 'Sí. En QuiroFlow cada factura lleva su QR y se envía a la AEAT desde el día en que pasas a producción, incluido en todos los planes. QuiroFlow no emite TicketBAI; DocFav sí.',
      },
      {
        q: '¿Los recordatorios por WhatsApp tienen coste aparte en QuiroFlow?',
        a: 'No. Los recordatorios por WhatsApp desde el número de tu clínica, con confirmación respondiendo al mensaje, están en todos los planes.',
      },
    ],
  },
  {
    // Checked on clinni.com/es and its tutorial site videos.clinni.com on
    // 20 Dec 2026. "clinni precio" is a Google.es suggestion.
    slug: 'clinni',
    competitor: 'clinni',
    name: 'Clinni',
    title: 'Alternativa a Clinni para clínicas de fisioterapia | QuiroFlow',
    description: 'Clinni o QuiroFlow: los dos con WhatsApp, bonos y consentimientos; QuiroFlow añade reserva online, lista de espera, sala asignada, ejercicios en app y recepcionista con IA.',
    heading: 'Una alternativa a Clinni cuando la clínica crece',
    intro: 'Clinni es un programa en la nube para profesionales de la salud, con un precio muy ajustado por centro y todas sus funciones incluidas: agenda, recordatorios por WhatsApp Business, bonos, citas grupales, consentimientos y resúmenes con IA. Para una consulta pequeña es difícil de batir en precio. QuiroFlow cuesta más y está pensado para clínicas de terapia manual con varios profesionales, donde lo que cuenta es que la agenda se llene y se confirme sola.',
    strengths: 'Clinni publica un precio de 17,95 € más impuestos con todas las funciones, por centro, y un mes de prueba. Tiene recordatorios automáticos por WhatsApp Business con los que el paciente gestiona su cita, también por email, SMS y Telegram; bonos; citas grupales; portal del paciente; consentimientos firmados; informes; resúmenes de conversaciones con IA y exportación de pacientes e historias. Su interfaz está en seis idiomas.',
    stillFits: 'Si trabajas solo o en un centro pequeño y el precio es lo primero, Clinni cubre lo esencial. También si necesitas TicketBAI.',
    migration: 'Clinni permite exportar pacientes con sus historias y facturas. Importamos los pacientes por CSV, mapeando tus columnas, y te acompañamos en una migración asistida, incluida en todos los planes.',
    faq: [
      {
        q: '¿Cuánto cuesta Clinni y cuánto QuiroFlow?',
        a: 'Según su web, a 20 de diciembre de 2026, Clinni cuesta 17,95 € más impuestos por centro, con todas las funciones. QuiroFlow cuesta más: Solo, para un profesional, 45 €/mes; Practice, hasta cuatro profesionales, 99 €/mes; Clinic, con seis profesionales y dos sedes incluidos, 149 €/mes; cada profesional más son 19 €/mes y cada sede más, 29 €/mes. Precios sin IVA, pacientes ilimitados y 15 días de prueba sin tarjeta.',
      },
      {
        q: '¿Qué tiene QuiroFlow que no muestre Clinni?',
        a: 'Según lo que cada uno publica en su web: reserva online 24/7 con la disponibilidad real de cada profesional, lista de espera que ofrece sola los huecos cancelados, asignación automática de sala, aviso cuando un paciente se retrasa en su plan, recepcionista con IA que contesta el WhatsApp y reserva, ejercicios con vídeo en una app para el paciente y análisis postural.',
      },
      {
        q: '¿QuiroFlow tiene clases en grupo, como Clinni?',
        a: 'Sí. Una clase es un tipo de cita con plazas, que se repite cada semana; los pacientes reservan su plaza online y, si está llena, se apuntan a la lista de espera.',
      },
      {
        q: '¿Tiene VeriFactu?',
        a: 'Sí, incluido en todos los planes: cada factura lleva su QR y se envía a la AEAT desde que pasas a producción. QuiroFlow no emite TicketBAI.',
      },
    ],
  },
]

export function findAlternative(slug: string) {
  return alternatives.find(alternative => alternative.slug === slug)
}

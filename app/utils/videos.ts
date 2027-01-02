// The six short explainers, one per Spanish page. Like the home's video they
// are files under public/video (<file>.mp4, .png for the still, .vtt for the
// captions), not YouTube embeds: the cookie policy says this site has no
// embedded videos from other platforms, and a file keeps that true. The same
// videos are on the QuiroFlow channel; `youtube` is that copy's id.
//
// Spanish narration, so they only show on Spanish pages.
export interface PageVideo {
  file: string
  youtube: string
  title: string
  description: string
  /** ISO 8601, as schema.org wants it. */
  duration: string
}

export const VIDEOS = {
  fisioterapia: {
    file: 'software-fisioterapia',
    youtube: 'E4DmOsJ0MAo',
    title: 'Software de fisioterapia: 5 cosas que debe hacer por tu clínica',
    description: 'Las cinco cosas que debería hacer un software de fisioterapia: agenda, recordatorios por WhatsApp, bonos, historia clínica y facturas. Con pantallas reales y tres preguntas que conviene hacer antes de contratar.',
    duration: 'PT1M14S',
  },
  factura: {
    file: 'factura-fisioterapia-iva',
    youtube: 'ErRgbchqfAs',
    title: 'Factura de fisioterapia: ¿lleva IVA? ¿Y retención? Con ejemplo',
    description: 'Cuándo una factura de fisioterapia está exenta de IVA, cuándo lleva el 21 % o retención de IRPF, qué datos debe tener y un ejemplo completo.',
    duration: 'PT1M34S',
  },
  verifactu: {
    file: 'verifactu-clinicas',
    youtube: '7Qn5LR9FAZQ',
    title: 'VeriFactu para clínicas y fisioterapeutas: fecha, qué cambia y qué hacer',
    description: 'Qué es VeriFactu, cuándo es obligatorio para una clínica (a enero de 2027, el 6 de octubre de 2028) y qué puedes hacer ya.',
    duration: 'PT1M18S',
  },
  recordatorios: {
    file: 'recordatorios-whatsapp',
    youtube: 'UKxe0Paz--Y',
    title: 'Recordatorios de citas por WhatsApp: gratis o automáticos (con plantilla)',
    description: 'Cómo enviar recordatorios de citas por WhatsApp, gratis y a mano o automáticos, con un mensaje para copiar y cuándo enviarlo.',
    duration: 'PT1M13S',
  },
  recepcionista: {
    file: 'recepcionista-ia',
    youtube: '34T33WFzDaA',
    title: 'Recepcionista con IA para clínicas: qué hace, qué no y cómo se controla',
    description: 'Qué hace una recepcionista con inteligencia artificial en una clínica, qué no hace y cómo se controla: borradores que apruebas tú o respuestas automáticas, qué información usa y cuánto cuesta.',
    duration: 'PT1M18S',
  },
  historia: {
    file: 'historia-clinica-fisioterapia',
    youtube: '2eEzUwaTi_8',
    title: 'Historia clínica de fisioterapia: qué debe incluir y cuántos años guardarla',
    description: 'Los siete apartados de una historia clínica de fisioterapia, la nota S/O/A/P de cada sesión y cuántos años hay que guardarla según la Ley 41/2002.',
    duration: 'PT1M30S',
  },
} satisfies Record<string, PageVideo>

export type VideoKey = keyof typeof VIDEOS

/** VideoObject schema, for the page that shows the video. */
export function videoJsonLd(key: VideoKey) {
  const v = VIDEOS[key]
  return {
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: `https://quiroflow.com/video/${v.file}.png`,
    contentUrl: `https://quiroflow.com/video/${v.file}.mp4`,
    uploadDate: '2027-01-02T15:00:00+01:00',
    duration: v.duration,
    inLanguage: 'es-ES',
    publisher: { '@id': ORGANIZATION_ID },
    sameAs: `https://www.youtube.com/watch?v=${v.youtube}`,
  }
}

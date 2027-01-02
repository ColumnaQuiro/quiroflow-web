import type { Guide } from '~/content/guides'

// For the informational half of "recordatorio citas whatsapp": Google.es
// suggests "recordatorio de citas por whatsapp gratis" and "app recordatorio
// citas whatsapp gratis" (20 Dec 2026), and the results are how-to posts.
// The product page (/recordatorios-whatsapp-clinicas) answers the commercial
// half; this guide links to it rather than repeating it. No prices for Meta's
// per-message charges: they change by country and category, and we have not
// checked them for this page.
export const WHATSAPP_REMINDERS: Guide = {
  slug: 'recordatorio-citas-whatsapp',
  date: '2026-12-20',
  updated: '2026-12-20',
  readingMinutes: 6,
  title: 'Recordatorio de citas por WhatsApp: cómo enviarlos gratis o automáticos (con plantillas)',
  seoTitle: 'Recordatorio de citas por WhatsApp: gratis o automático',
  description: 'Las tres formas de recordar las citas por WhatsApp en una clínica, qué cuesta cada una, cuándo enviarlos y plantillas de mensaje listas para copiar.',
  crumb: 'Recordatorio de citas por WhatsApp',
  video: 'recordatorios',
  body: [
    { type: 'p', text: 'Un paciente lee un WhatsApp en minutos y lo contesta; un email puede tardar días en abrirse. Por eso cada vez más clínicas recuerdan las citas por WhatsApp. Hay tres maneras de hacerlo, de la gratuita y manual a la automática, y la elección depende sobre todo de cuántas citas tienes al día.' },

    { type: 'h2', text: '1. A mano desde WhatsApp Business (gratis)', id: 'manual' },
    { type: 'p', text: 'La app WhatsApp Business es gratuita y permite guardar respuestas rápidas: escribes «/recordatorio» y aparece el texto, que solo tienes que completar con el día y la hora. Cada tarde, alguien de recepción abre la agenda del día siguiente y envía un mensaje a cada paciente.' },
    { type: 'list', items: [
      'A favor: no cuesta nada y el mensaje sale del número de la clínica.',
      'En contra: son unos minutos por paciente, todos los días; si recepción falta, no sale ninguno, y las respuestas hay que pasarlas a la agenda a mano.',
      'Sirve hasta unas diez o quince citas al día. A partir de ahí, se come una parte del turno de recepción.',
    ] },

    { type: 'h2', text: '2. Un programa que envía por la API de WhatsApp (automático)', id: 'automatico' },
    { type: 'p', text: 'Los programas de gestión envían los recordatorios a través de la API oficial de WhatsApp Business, desde el número de la clínica, con un mensaje de plantilla aprobado por Meta. Salen solos a la hora que configures y la respuesta del paciente vuelve al programa: si confirma, la cita queda confirmada en la agenda; si pide cambiarla, lo ves sin buscarlo.' },
    { type: 'list', items: [
      'A favor: no depende de nadie, sale para todas las citas y confirma la agenda sola.',
      'En contra: Meta cobra por cada mensaje de plantilla. Según el programa, ese coste va incluido en la cuota o se paga aparte por mensaje, así que pregunta antes.',
      'Ojo con los «recordatorios por WhatsApp» que son solo un botón para abrir el chat con el texto escrito: sigue siendo envío manual.',
    ] },

    { type: 'h2', text: '3. Apps de recordatorios sueltas', id: 'apps' },
    { type: 'p', text: 'Hay aplicaciones que solo hacen recordatorios, conectadas a un calendario de Google o a una hoja de cálculo. Son una opción si tu agenda vive ahí, pero añaden un programa más: las citas se crean en un sitio, se recuerdan desde otro y las confirmaciones hay que cruzarlas a mano con la facturación.' },

    { type: 'h2', text: 'Cuándo enviar el recordatorio', id: 'cuando' },
    { type: 'list', items: [
      'El día antes, a media tarde: tiempo para cambiar la cita y para que la clínica recoloque el hueco.',
      'Para primeras visitas o citas reservadas con semanas de antelación, uno más unos días antes.',
      'Un aviso el mismo día, solo si el paciente lo quiere: a muchos les sobra.',
      'Nunca de madrugada ni en domingo, salvo que la cita sea el lunes a primera hora.',
    ] },

    { type: 'h2', text: 'Plantillas de recordatorio de cita por WhatsApp', id: 'plantillas' },
    { type: 'p', text: 'Un buen recordatorio lleva el nombre del paciente, el día y la hora, con quién es la cita, la dirección si es la primera vez y una forma fácil de confirmar o cambiar. Tres ejemplos para copiar y adaptar:' },
    { type: 'h3', text: 'Recordatorio estándar' },
    { type: 'p', text: '«Hola, Marta. Te recordamos tu cita en Clínica Ejemplo mañana, martes 12, a las 18:30 con Laura. Responde SÍ para confirmarla o escríbenos si necesitas cambiarla. ¡Hasta mañana!»' },
    { type: 'h3', text: 'Primera visita' },
    { type: 'p', text: '«Hola, Pablo. Mañana a las 10:00 tienes tu primera visita en Clínica Ejemplo, en Calle Mayor 1. Ven con ropa cómoda y, si tienes, trae informes o pruebas. Responde SÍ para confirmar o escríbenos si no puedes venir.»' },
    { type: 'h3', text: 'Con política de cancelación' },
    { type: 'p', text: '«Hola, Ana. Tu cita es el jueves 14 a las 17:00. Si no puedes venir, avísanos con 24 horas de antelación para dar el hueco a otro paciente. Responde SÍ para confirmar.»' },

    { type: 'h2', text: 'Protección de datos: qué cuidar', id: 'rgpd' },
    { type: 'p', text: 'El recordatorio forma parte de la atención al paciente, pero sigue siendo un mensaje con datos de salud implícitos. Envíalo solo al teléfono que el paciente te dio para eso, no pongas en el mensaje el motivo de la consulta ni el diagnóstico y no aproveches el recordatorio para publicidad: las promociones necesitan su propio consentimiento.' },

    { type: 'h2', text: 'Recordatorios que además llenan la agenda', id: 'agenda' },
    { type: 'rich', parts: ['Un recordatorio que confirma es bueno; uno que también recoloca el hueco cuando el paciente cancela es mejor. En QuiroFlow, el paciente confirma respondiendo al mensaje, elige cuántos recordatorios quiere, y si cancela, el hueco se ofrece al primero de la lista de espera. Lo explicamos en ', { href: '/recordatorios-whatsapp-clinicas', label: 'recordatorio de citas por WhatsApp para clínicas' }, ', y si además quieres que alguien conteste el WhatsApp fuera de horario, en ', { href: '/recepcionista-ia-clinicas', label: 'la recepcionista con IA' }, '.'] },
  ],
  faq: [
    { q: '¿Se pueden enviar recordatorios de citas por WhatsApp gratis?', a: 'Sí, a mano desde la app WhatsApp Business, que es gratuita, usando respuestas rápidas. Para enviarlos automáticamente hace falta la API de WhatsApp Business, que Meta cobra por mensaje de plantilla.' },
    { q: '¿Cuándo es mejor enviar el recordatorio de una cita?', a: 'El día antes, por la tarde, da tiempo al paciente a cambiar la cita y a la clínica a ofrecer el hueco a otro. Para citas reservadas con mucha antelación, añade uno unos días antes.' },
    { q: '¿Qué debe decir un recordatorio de cita por WhatsApp?', a: 'El nombre del paciente, el día, la hora, el profesional, la dirección si es la primera visita y cómo confirmar o cambiar la cita. Sin el motivo de la consulta.' },
    { q: '¿Reducen las ausencias los recordatorios por WhatsApp?', a: 'Convierten muchos olvidos en cancelaciones con tiempo para recolocar el hueco, sobre todo si confirmar y cambiar la cita es fácil desde el propio mensaje.' },
  ],
  related: [
    { href: '/recordatorios-whatsapp-clinicas', label: 'Recordatorios por WhatsApp para clínicas' },
    { href: '/recursos/reducir-ausencias-pacientes-clinica', label: 'Cómo reducir las ausencias' },
    { href: '/recepcionista-ia-clinicas', label: 'Recepcionista con IA' },
    { href: '/automatizaciones', label: 'Automatizaciones' },
  ],
}

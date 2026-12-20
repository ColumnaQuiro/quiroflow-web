import type { ShotName } from '~/utils/specialties'

/**
 * Spanish-only product pages for searches Google.es suggests on its own
 * (20 Dec 2026): "software fisioterapia y pilates" and "software ejercicios
 * fisioterapia". They sit beside /software-fisioterapia rather than inside it
 * because the results for each search are pages about that one thing.
 *
 * Only what the product does today, checked against the app's code on
 * 20 Dec 2026: group classes are appointment types with places
 * (20261015161028_group_classes.sql) -- weekly sessions, a room, online
 * booking of a place, a waiting list when full, and each place an ordinary
 * appointment, so reminders, bonos and invoices work on it unchanged.
 * Exercises are the library and the patient app's Ejercicios tab.
 *
 * Rendered by components/lp/Page.vue, one page file each.
 */
export interface Landing {
  route: string
  title: string
  description: string
  crumb: string
  h1: string
  lead: string
  checks: string[]
  hero: [ShotName, ShotName]
  sections: {
    id: string
    h2: string
    p: string
    cards?: [string, string][]
    list?: string[]
    shot?: ShotName
  }[]
  faq: { q: string; a: string }[]
  related: { href: string; label: string }[]
  cta: { title: string; line: string }
}

export const LANDINGS: Record<'pilates' | 'ejercicios', Landing> = {
  pilates: {
    route: 'software-fisioterapia-pilates',
    title: 'Software para fisioterapia y pilates: clases, plazas y bonos | QuiroFlow',
    description: 'Programa para clínicas de fisioterapia con pilates: clases en grupo con plazas, reserva online de plaza, lista de espera, bonos de sesiones y factura en el mismo sitio.',
    crumb: 'Fisioterapia y pilates',
    h1: 'Software para fisioterapia y pilates',
    lead: 'Sesiones individuales y clases en grupo en la misma agenda: si tu clínica da fisioterapia y pilates, no necesitas dos programas. En QuiroFlow una clase es un tipo de cita con plazas: la pones en la agenda una vez para todas las semanas, los pacientes reservan su plaza online y cada plaza se recuerda, se descuenta del bono y se factura como una sesión más.',
    checks: ['Clases con plazas que se repiten cada semana', 'Reserva de plaza online y lista de espera', 'Bonos que valen para clases y sesiones'],
    hero: ['citas', 'paciente'],
    sections: [
      {
        id: 'clases',
        h2: 'Clases de pilates con plazas, en la agenda de la clínica',
        p: 'Das plazas a un tipo de cita («Pilates terapéutico», 8 plazas) y creas la sesión: quién la da, en qué sala, el primer día, la hora y cuántas semanas se repite. La agenda muestra la clase con las plazas ocupadas, y el profesional queda ocupado a esa hora para las citas individuales.',
        cards: [
          ['Una vez para todo el trimestre', 'La sesión se repite el mismo día y a la misma hora las semanas que elijas.'],
          ['Sala asignada', 'La clase ocupa su sala, y las sesiones individuales van a otra.'],
          ['Nunca más plazas de las que hay', 'Dos personas no pueden coger la última plaza a la vez, ni desde la agenda ni desde la web.'],
          ['Un paciente, una plaza', 'El mismo paciente no puede apuntarse dos veces a la misma clase.'],
        ],
        shot: 'semana',
      },
      {
        id: 'reserva',
        h2: 'Reserva online de plaza y lista de espera',
        p: 'En tu página de reservas, el paciente ve las clases con las plazas que quedan y reserva la suya sin llamar. Si la clase está llena, se apunta a la lista de espera y, cuando alguien deja su plaza, se le avisa para que la coja.',
        list: ['El paciente ve cuántas plazas quedan en cada clase.', 'Si ya tiene plaza, la página se lo dice en lugar de duplicarla.', 'Las plazas que se liberan se ofrecen a la lista de espera.'],
        shot: 'citas',
      },
      {
        id: 'bonos',
        h2: 'Bonos y cobros de pilates sin cuadrar a mano',
        p: 'Cada plaza es una cita normal, así que todo lo que ya funciona con las sesiones funciona igual con las clases: el recordatorio por WhatsApp, la confirmación, la asistencia, el descuento del bono al pasarla y la factura. Puedes vender bonos de clases, de sesiones o tarifas planas mensuales que se cobran solas.',
        cards: [
          ['Bonos de clases', 'Bono de 8 o 12 clases que se descuenta al pasar cada una.'],
          ['Tarifa plana', 'Una membresía mensual que se cobra sola con tarjeta o domiciliación.'],
          ['Recordatorio y confirmación', 'Por WhatsApp, como cualquier otra cita.'],
          ['Factura con VeriFactu', 'La clase, el bono o la cuota, facturados desde la ficha.'],
        ],
      },
      {
        id: 'fisio',
        h2: 'Y todo lo de la fisioterapia, en el mismo programa',
        p: 'Las sesiones individuales siguen con su box asignado, su historia clínica con tus plantillas, sus ejercicios para casa en la app del paciente y sus planes de tratamiento. Un paciente que pasa de la camilla a la clase de grupo tiene una sola ficha y un solo historial de pagos.',
      },
    ],
    faq: [
      { q: '¿Puedo gestionar clases de pilates con QuiroFlow?', a: 'Sí. Una clase es un tipo de cita con plazas (de 2 a 200). La creas en la agenda con su profesional, su sala y su hora, y se repite las semanas que elijas.' },
      { q: '¿Los pacientes pueden reservar su plaza online?', a: 'Sí. Tu página de reservas muestra las clases con las plazas que quedan. Si está llena, el paciente se apunta a la lista de espera.' },
      { q: '¿Los bonos sirven para las clases de pilates?', a: 'Sí. Cada plaza es una cita normal, así que se descuenta del bono al pasarla, igual que una sesión individual. También puedes cobrar una tarifa plana mensual.' },
      { q: '¿Las clases de pilates llevan IVA?', a: 'Depende de su finalidad: dentro de un tratamiento pueden estar exentas como asistencia sanitaria; como actividad deportiva sin finalidad terapéutica suelen llevar el 21 %. Lo explicamos en nuestra guía de facturación de fisioterapia, y conviene confirmarlo con tu gestoría.' },
      { q: '¿Cuánto cuesta?', a: 'Las clases en grupo están en todos los planes: Solo 45 €, Practice 99 € y Clinic 149 € al mes más IVA, con 15 días de prueba sin tarjeta.' },
    ],
    related: [
      { href: '/software-fisioterapia', label: 'Software de fisioterapia' },
      { href: '/bonos-y-membresias', label: 'Bonos y membresías' },
      { href: '/agenda-online-clinicas', label: 'Agenda online' },
      { href: '/recursos/factura-fisioterapia-iva', label: 'Factura de fisioterapia e IVA' },
      { href: '/recursos/mejor-software-fisioterapia', label: 'Comparativa de programas de fisioterapia' },
    ],
    cta: { title: 'Prueba QuiroFlow con tus clases de pilates', line: '15 días sin tarjeta. Crea tu primera clase con plazas en cinco minutos.' },
  },
  ejercicios: {
    route: 'software-ejercicios-fisioterapia',
    title: 'Software de ejercicios para fisioterapia: vídeos en la app | QuiroFlow',
    description: 'Pauta ejercicios para casa con tu propio vídeo o foto, el paciente los sigue en la app con un recordatorio diario y tú ves si los hace. Dentro del software de tu clínica.',
    crumb: 'Ejercicios de fisioterapia',
    h1: 'Software de ejercicios para fisioterapia',
    lead: 'El paciente hace los ejercicios en casa, y tú lo ves. Los ejercicios para casa son media recuperación, y la hoja impresa acaba en un cajón. En QuiroFlow los pautas desde la ficha del paciente, con tu propio vídeo o foto, y el paciente los tiene en la app de tu clínica, con un recordatorio y una casilla para marcar los que hace.',
    checks: ['Tu biblioteca de ejercicios, con tus vídeos', 'En la app del paciente, en iPhone y Android', 'Aviso si el paciente deja de hacerlos'],
    hero: ['ejercicios', 'plan'],
    sections: [
      {
        id: 'biblioteca',
        h2: 'Tu biblioteca de ejercicios, con tus vídeos',
        p: 'Grabas cada ejercicio una vez, con tu explicación, y queda en la biblioteca de la clínica para todo el equipo. Lo encuentras por zona o por tipo de paciente y lo combinas en programas que reutilizas: lumbar, hombro, rodilla después de la cirugía.',
        cards: [
          ['Tus vídeos y tus fotos', 'Los ejercicios como los explicas tú, no un catálogo genérico.'],
          ['Programas reutilizables', 'Un conjunto de ejercicios con sus series y repeticiones, en un clic.'],
          ['En el idioma del paciente', 'Cada ejercicio puede tener su texto en varios idiomas.'],
          ['De todo el equipo', 'Lo que graba un fisio lo puede pautar el resto.'],
        ],
        shot: 'nota',
      },
      {
        id: 'app',
        h2: 'El paciente los sigue en la app de tu clínica',
        p: 'Al pautarlos, aparecen en la app del paciente con el vídeo, las series y las repeticiones. Recibe un recordatorio en el móvil y marca los que hace. No hay hojas que se pierdan ni enlaces que caducan.',
        list: ['App gratuita para el paciente, en iPhone y Android.', 'En la misma app, su próxima cita, su bono y sus facturas.', 'Recordatorio diario para que no se le olviden.'],
        shot: 'ejercicios',
      },
      {
        id: 'seguimiento',
        h2: 'Sabes si los hace antes de la siguiente sesión',
        p: 'Ves en la ficha qué ejercicios ha marcado y cuándo, y QuiroFlow te avisa si el paciente deja de hacerlos. Llegas a la siguiente sesión sabiendo si el poco progreso es del tratamiento o de que no ha hecho la parte de casa.',
      },
      {
        id: 'clinica',
        h2: 'Dentro del software de tu clínica, no en otra app',
        p: 'Los ejercicios viven en la misma ficha que la historia clínica, la agenda, los bonos y las facturas. No hay que dar de alta al paciente en un segundo programa ni pagar otra suscripción por profesional.',
      },
    ],
    faq: [
      { q: '¿Puedo usar mis propios vídeos de ejercicios?', a: 'Sí. Cada ejercicio de la biblioteca lleva tu vídeo o tu foto y tu explicación, y lo puede pautar cualquier profesional de la clínica.' },
      { q: '¿El paciente necesita descargar una app?', a: 'Sí, la app de pacientes de QuiroFlow, gratuita en iPhone y Android. En ella ve los ejercicios, sus citas, su bono y sus facturas.' },
      { q: '¿Puedo saber si el paciente hace los ejercicios?', a: 'Sí. El paciente marca los que hace, lo ves en su ficha y QuiroFlow te avisa si deja de hacerlos.' },
      { q: '¿Los ejercicios tienen coste aparte?', a: 'No. La biblioteca de ejercicios y la app de pacientes están en todos los planes, desde 45 € al mes más IVA.' },
    ],
    related: [
      { href: '/app-pacientes', label: 'App para pacientes' },
      { href: '/software-fisioterapia', label: 'Software de fisioterapia' },
      { href: '/historia-clinica-digital', label: 'Historia clínica digital' },
      { href: '/recursos/historia-clinica-fisioterapia', label: 'Historia clínica en fisioterapia' },
      { href: '/recursos/mejor-software-fisioterapia', label: 'Comparativa de programas de fisioterapia' },
    ],
    cta: { title: 'Prueba los ejercicios con tus pacientes', line: '15 días sin tarjeta. Graba tu primer ejercicio y mándalo a la app hoy.' },
  },
}

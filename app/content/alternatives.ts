import type { ShotName } from '~/utils/specialties'

// Copy for the /alternativa-a-* pages, Spanish only like the page itself:
// these are searches made by Spanish clinics weighing a switch.
//
// The rule for everything here is the comparison table's rule: say only what
// the competitor's own site shows, credit what it does well, and say who it
// still suits. All five were re-read on their own sites on 31 Dec 2026; the
// pages checked are named above each entry. If a claim here and a flag in
// app/utils/comparison.ts are about the same thing, change both.
//
// Each page answers the question its own visitor has, with its own sections
// in its own order: the five used to share a template, a feature table and a
// price answer, so ~60% of their text was the same and Google crawled them
// without indexing them. Before adding a section, check it says something the
// other four do not. What every page would repeat (the whole feature table,
// how a migration works) is linked, not copied.
//
// Migration claims follow the app's importers: PracticeHub has a full API
// import; any other system brings patients and appointments from its export,
// and the rest depends on what that program lets out.
export type AltBlock =
  | { type: 'cards'; id: string; h2: string; items: [string, string][] }
  | { type: 'table'; id: string; h2: string; lead: string; cols: string[]; rows: string[][]; note?: string; tint?: boolean }
  | { type: 'steps'; id: string; h2: string; lead?: string; items: [string, string][] }
  | { type: 'text'; id: string; h2: string; paragraphs: string[]; link?: { href: string; label: string }; tint?: boolean }

export interface Alternative {
  slug: string
  name: string
  title: string
  description: string
  heading: string
  intro: string
  /** the clinic screen and the phone in the hero */
  shots: [ShotName, ShotName]
  blocks: AltBlock[]
  faqLead: string
  faq: { q: string; a: string }[]
  /** where the facts about the other program come from */
  source: string
  close: { title: string; line: string }
}

export const alternatives: Alternative[] = [
  {
    // practicehub.io: home, /pricing, /integrations, /patient-app.
    slug: 'practicehub',
    name: 'PracticeHub',
    title: 'Alternativa a PracticeHub en España, con VeriFactu | QuiroFlow',
    description: 'PracticeHub cobra en libras y no menciona VeriFactu. Qué cambia si llevas tu centro quiropráctico a QuiroFlow, qué pierdes y qué se importa por API.',
    heading: 'La alternativa a PracticeHub para un centro quiropráctico en España',
    intro: 'PracticeHub conoce bien la quiropráctica, y en agenda y planes de cuidado los dos programas se parecen mucho. La diferencia está en lo que pide una clínica española: facturas VeriFactu, WhatsApp sin contratar otra herramienta y una cuota en euros.',
    shots: ['nota', 'ficha'],
    blocks: [
      {
        type: 'table',
        id: 'espana',
        h2: 'Lo que cambia por estar en España',
        lead: 'Son los puntos por los que un centro español suele plantearse el cambio.',
        cols: ['', 'PracticeHub', 'QuiroFlow'],
        rows: [
          ['Facturas para Hacienda', 'Su web no menciona VeriFactu', 'Cada factura con su QR y su envío a la AEAT, en todos los planes'],
          ['WhatsApp', 'A través de integraciones de terceros', 'Bandeja, recordatorios y plantillas dentro del programa'],
          ['Avisos al paciente', 'Notificaciones en su app', 'WhatsApp con botón para confirmar, además de la app y el email'],
          ['Moneda', 'Libras, sin IVA', 'Euros, sin IVA'],
          ['Quién contesta fuera de horario', 'Integraciones de captación, como Autochiro', 'Recepcionista con IA propia, que mira tu agenda y reserva'],
        ],
      },
      {
        type: 'table',
        id: 'cuota',
        h2: 'Cuánto pagarías según tu equipo',
        lead: 'PracticeHub cobra 100 £ al mes con un profesional y 20 £ por cada uno más. También deja pagar por número de citas.',
        cols: ['Profesionales', 'PracticeHub', 'QuiroFlow'],
        rows: [
          ['1', '100 £', '45 € (Solo)'],
          ['2', '120 £', '99 € (Practice)'],
          ['4', '160 £', '99 € (Practice)'],
          ['6', '200 £', '149 € (Clinic, con dos sedes)'],
        ],
        note: 'Al mes, pagando mes a mes. En PracticeHub las sedes no se cobran aparte; en QuiroFlow, a partir de la tercera son 29 € al mes cada una.',
        tint: true,
      },
      {
        type: 'cards',
        id: 'pierdes',
        h2: 'Lo que PracticeHub hace y QuiroFlow no',
        items: [
          ['Escribe la nota por ti', 'Su AI Scribe transcribe la consulta y ordena la nota. En QuiroFlow la escribes tú, sobre una plantilla y con los hallazgos por vértebra al lado.'],
          ['Pasa al paciente a la camilla', 'Echo lleva a quien ha llegado a la primera camilla libre. QuiroFlow asigna la sala antes, al reservar la cita.'],
          ['Más tiempo de prueba', 'Son 30 días, frente a los 15 de QuiroFlow. Ninguno de los dos pide tarjeta.'],
        ],
      },
      {
        type: 'steps',
        id: 'importacion',
        h2: 'De PracticeHub se importa casi todo',
        lead: 'Es la migración más completa que hacemos: va por API, sin tocar un CSV, y suele caber en un fin de semana.',
        items: [
          ['Conectas tu cuenta', 'Con la clave de la API de PracticeHub. Tu cuenta sigue funcionando mientras tanto.'],
          ['Entran las fichas completas', 'Pacientes, citas, planes de cuidado, notas clínicas, formularios, archivos, bonos y movimientos de caja.'],
          ['Revisas la conciliación', 'Comparas lo importado con lo que había. Puedes repetir la importación sin duplicar nada.'],
          ['Cambias de programa', 'Cuando los números cuadran, el equipo empieza el lunes en QuiroFlow.'],
        ],
      },
      {
        type: 'text',
        id: 'quedarse',
        h2: 'Cuándo es mejor quedarse en PracticeHub',
        paragraphs: ['Si tu clínica está fuera de España, si tenéis muchas sedes con pocos profesionales o si el equipo ya depende de su AI Scribe, cambiar te aportaría poco. PracticeHub está en más de treinta países, no cobra las sedes y dice responder a soporte en menos de cinco minutos de mediana.'],
      },
    ],
    faqLead: 'Lo que preguntan los centros que ya trabajan con PracticeHub.',
    faq: [
      { q: '¿Se conservan las notas clínicas antiguas?', a: 'Sí. Llegan por la API con su fecha y dentro de la ficha de cada paciente, igual que los planes de cuidado, los formularios rellenados y los archivos.' },
      { q: '¿Puedo usar los dos programas a la vez durante unas semanas?', a: 'Sí. Repites la importación cuando quieras y lo que ya estaba no se duplica. Conviene cobrar solo en uno de los dos, para que la caja no se cuente dos veces.' },
      { q: '¿Qué pasa con los bonos a medias?', a: 'Pasan con sus sesiones usadas y las que quedan. El paciente sigue gastando el mismo bono en su siguiente visita.' },
      { q: '¿Mis pacientes pierden los ejercicios de la app?', a: 'QuiroFlow tiene su propia app, para iPhone y Android, con ejercicios en vídeo y un recordatorio diario. Tus pacientes tendrán que instalarla, porque es una app distinta.' },
    ],
    source: 'Datos de PracticeHub tomados de practicehub.io el 31 de diciembre de 2026.',
    close: {
      title: 'Conecta tu PracticeHub y míralo con tus pacientes',
      line: 'La prueba dura 15 días y no pide tarjeta. Si prefieres verlo antes con alguien, te enseñamos una importación en una demo.',
    },
  },
  {
    // clinic-cloud.com: home, /tarifas, /integracion-doctoralia, /noa-reception.
    slug: 'clinic-cloud',
    name: 'Clinic Cloud',
    title: 'Alternativa a Clinic Cloud para terapia manual | QuiroFlow',
    description: 'Clinic Cloud cobra por agenda y sirve a cualquier especialidad. QuiroFlow cobra por profesional y sigue planes, bonos y camillas. Precios y diferencias.',
    heading: 'Clinic Cloud vale para cualquier clínica. QuiroFlow, para las de terapia manual',
    intro: 'Un dermatólogo, un dentista y un fisioterapeuta pueden trabajar con Clinic Cloud. Esa amplitud es su ventaja, y también el motivo por el que algunas consultas de camilla buscan otra cosa: un programa que sepa si el paciente va por la sesión 4 de 12 y si ha dejado de venir.',
    shots: ['dia', 'plan'],
    blocks: [
      {
        type: 'cards',
        id: 'generalista',
        h2: 'Dónde se nota la diferencia en el día a día',
        items: [
          ['El tratamiento son muchas visitas', 'En QuiroFlow el plan se reserva entero, con su cadencia, y avisa cuando alguien se retrasa. Clinic Cloud ordena la historia por episodios SOAP, más cerca de la consulta médica.'],
          ['El recurso escaso es la camilla', 'QuiroFlow asigna la sala libre al crear la cita. En Clinic Cloud la gestión de salas y grupos entra desde el plan Pro.'],
          ['El paciente trabaja en casa', 'Le mandas ejercicios con vídeo a la app y ves qué días los ha hecho. No lo encontramos en la web de Clinic Cloud.'],
        ],
      },
      {
        type: 'table',
        id: 'tarifas',
        h2: 'Pagar por agenda o pagar por profesional',
        lead: 'Clinic Cloud pone el límite en las agendas, y cada una de más cuesta 10 € al mes, hasta el tope del plan. En la cuota es más barato que QuiroFlow; lo que hay que mirar es qué queda fuera.',
        cols: ['Plan de Clinic Cloud', 'Qué incluye', 'Lo más parecido en QuiroFlow'],
        rows: [
          ['Mini, 29 €', '1 agenda. Historia, firma digital, facturación, caja y recordatorios', 'Solo, 45 €. Suma bonos, sala asignada, lista de espera y app del paciente'],
          ['Pro, 49 €', '3 agendas. Añade bonos, salas, grupos, presupuestos, stock, informes y videoconsulta', 'Practice, 99 €, hasta 4 profesionales. Suma lista de espera, app del paciente, recepcionista con IA y leads de Meta'],
          ['Max, 79 €', '5 agendas. Añade CRM, recetas REMPe, firma certificada y soporte premium', 'Clinic, 149 €, con 6 profesionales y 2 sedes. Suma API y soporte prioritario'],
        ],
        note: 'Precios al mes, sin IVA. Clinic Cloud ofrece Doctoralia Pro, con la visibilidad en el directorio y los recordatorios por WhatsApp, junto a sus planes: pregunta qué suma a tu cuota.',
        tint: true,
      },
      {
        type: 'text',
        id: 'telefono',
        h2: 'Dos recepcionistas con IA: una coge el teléfono, la otra el WhatsApp',
        paragraphs: [
          'Noa Reception, de Clinic Cloud, atiende las llamadas: recoge las que nadie coge, da citas y resuelve dudas. Si tus pacientes llaman, es un punto fuerte y QuiroFlow no lo tiene.',
          'La de QuiroFlow contesta por escrito, en WhatsApp, Instagram y el chat de la web. Entiende notas de voz, mira los huecos reales y reserva, cambia o cancela. Lo delicado se lo pasa a una persona.',
        ],
        link: { href: '/recepcionista-ia-clinicas', label: 'Ver qué contesta la recepcionista de QuiroFlow' },
      },
      {
        type: 'cards',
        id: 'mejor-clinic-cloud',
        h2: 'Tres motivos para elegir Clinic Cloud',
        items: [
          ['Trabajas con aseguradoras', 'Concilia la facturación de las mutuas con su integración con SEOGA. QuiroFlow no la tiene.'],
          ['Recetas o llevas odontología', 'Incluye receta electrónica REMPe y odontograma en el plan Max.'],
          ['Facturas en el País Vasco', 'Emite TicketBAI además de VeriFactu. QuiroFlow, por ahora, solo VeriFactu.'],
        ],
      },
    ],
    faqLead: 'Dudas de consultas que están en Clinic Cloud o lo están comparando.',
    faq: [
      { q: '¿Qué puedo traer de Clinic Cloud?', a: 'Pacientes y citas, con el archivo que exportes: eliges qué columna va a cada campo. Las notas, los pagos y los documentos dependen de lo que Clinic Cloud te deje sacar, y eso lo miramos contigo antes de empezar.' },
      { q: '¿Y mis reservas de Doctoralia?', a: 'Clinic Cloud pertenece a Doctoralia y las recibe directamente. QuiroFlow no se sincroniza con esa agenda, así que tendrías que pasarlas a mano o dirigir a los pacientes a tu página de reservas.' },
      { q: '¿QuiroFlow redacta la historia, como Noa Notes?', a: 'No. Las notas las escribes tú sobre tus plantillas, y en el móvil puedes usar el dictado del teclado.' },
      { q: '¿Sirve para una clínica con médicos y fisioterapeutas?', a: 'Si la parte médica necesita recetas o mutuas, encaja mejor Clinic Cloud. Si casi todo son sesiones de fisioterapia, osteopatía, quiropráctica o podología, encaja mejor QuiroFlow.' },
    ],
    source: 'Datos de Clinic Cloud tomados de clinic-cloud.com el 31 de diciembre de 2026.',
    close: {
      title: 'Compruébalo con un plan de diez sesiones',
      line: 'Crea un paciente, resérvale el plan entero y mira qué pasa cuando falta a una. En 15 días de prueba te da tiempo de sobra.',
    },
  },
  {
    // pro.doctoralia.es: home, /precios/para-especialistas,
    // /productos/doctoralia-pro-para-clinicas, /integraciones.
    slug: 'doctoralia',
    name: 'Doctoralia',
    title: 'Alternativa a la agenda de Doctoralia para clínicas | QuiroFlow',
    description: 'Doctoralia capta pacientes; un programa de gestión los atiende. Cuánto cuesta cada cosa, qué plan incluye WhatsApp y cómo usar los dos sin líos.',
    heading: 'Doctoralia te trae pacientes. QuiroFlow lleva la clínica.',
    intro: 'La pregunta no suele ser cuál de los dos, sino si necesitas ambos. Doctoralia es un directorio con agenda, y su trabajo termina cuando el paciente reserva. El de un programa de gestión empieza justo ahí: sesiones, bonos, sala, notas, facturas y que vuelva.',
    shots: ['bandeja', 'inicio'],
    blocks: [
      {
        type: 'steps',
        id: 'recorrido',
        h2: 'Quién hace qué, desde la búsqueda hasta la décima visita',
        lead: 'El recorrido de un paciente nuevo, y el programa que cubre cada tramo.',
        items: [
          ['Te busca en internet: Doctoralia', 'Tu perfil, tus opiniones y su posición en Google. QuiroFlow no es un directorio y no te da esa visibilidad.'],
          ['Reserva la primera visita: cualquiera', 'En tu perfil de Doctoralia o en la página de reservas de QuiroFlow, con tu marca y sin otros profesionales al lado.'],
          ['Llega a la consulta: QuiroFlow', 'Ha rellenado la anamnesis y firmado el consentimiento en el móvil, y su cita ya tiene sala.'],
          ['Empieza un tratamiento: QuiroFlow', 'Compra un bono, le reservas las sesiones del plan y se descuentan solas.'],
          ['Deja de venir: QuiroFlow', 'Salta el aviso de retraso y le escribes antes de perderlo.'],
        ],
      },
      {
        type: 'table',
        id: 'planes',
        h2: 'Qué incluye cada plan de Doctoralia',
        lead: 'Son los planes para especialistas que publica en su web. Algunas funciones que se dan por hechas empiezan en el segundo o en el tercero.',
        cols: ['Plan', 'Al mes, más IVA', 'Desde ese plan tienes'],
        rows: [
          ['Starter', '89 €', 'Perfil de pago, reserva online, recordatorios por email y app, pagos online'],
          ['Plus', '109 €', 'Expediente digital, recordatorios también por SMS y WhatsApp, facturas y recetas'],
          ['VIP', '129 €', 'Perfil mejor posicionado, campañas, estadísticas avanzadas, lista de espera y web propia'],
        ],
        note: 'Facturados por años. Los planes para clínicas tienen su propia tarifa y añaden preregistro en la app y paquetes de servicios. QuiroFlow empieza en 45 € al mes, con WhatsApp y lista de espera ya en ese plan, pero sin directorio.',
        tint: true,
      },
      {
        type: 'cards',
        id: 'combinar',
        h2: 'Tres formas de combinarlos',
        items: [
          ['Perfil gratuito y QuiroFlow', 'Mantienes tu ficha y tus opiniones en Doctoralia, y las reservas entran por tu web, Google y WhatsApp.'],
          ['Perfil de pago para primeras visitas', 'Abres en Doctoralia solo unas horas para pacientes nuevos y las bloqueas en QuiroFlow. Las demás citas se dan desde la clínica.'],
          ['Solo Doctoralia', 'Tiene sentido si casi todo son consultas sueltas y no vendes bonos ni sigues planes de varias semanas.'],
        ],
      },
      {
        type: 'text',
        id: 'sincronizacion',
        h2: 'Las dos agendas no se hablan',
        paragraphs: [
          'Doctoralia tiene un programa de integraciones con otros sistemas de gestión, y QuiroFlow no está en él. Una cita reservada en Doctoralia no aparece sola en QuiroFlow: hay que apuntarla.',
          'Con dos o tres reservas a la semana se lleva bien. Si te entran varias al día, busca un programa que sí se conecte, como Clinic Cloud o Clinni, o pasa esas reservas a tu propia página.',
        ],
        link: { href: '/agenda-online-clinicas', label: 'Ver la página de reservas de QuiroFlow' },
      },
    ],
    faqLead: 'Si ya tienes perfil en Doctoralia, empieza por aquí.',
    faq: [
      { q: '¿Pierdo mis opiniones si dejo de pagar Doctoralia?', a: 'Eso lo decide Doctoralia, así que pregúntaselo antes de cambiar de plan. QuiroFlow no toca tu perfil. Lo que sí hace es pedir la reseña en Google después de la visita, para que tengas opiniones también en tu ficha de Google.' },
      { q: '¿Cómo saco mis pacientes de Doctoralia?', a: 'Con el listado que puedas exportar, en CSV o Excel. Al importarlo eliges qué columna es el nombre, el teléfono o el email, y te ayudamos si algo no cuadra.' },
      { q: '¿Sin directorio, de dónde salen los pacientes nuevos?', a: 'De tu web, tu ficha de Google, las recomendaciones y los anuncios. QuiroFlow recoge los contactos de Facebook e Instagram, les contesta por WhatsApp y te dice cuántos acaban en cita.' },
    ],
    source: 'Planes y funciones de Doctoralia tomados de pro.doctoralia.es el 31 de diciembre de 2026.',
    close: {
      title: 'Deja el perfil donde está y prueba la gestión aparte',
      line: 'No hace falta cancelar nada para probar QuiroFlow. Son 15 días, y tu ficha de Doctoralia sigue igual.',
    },
  },
  {
    // pro.docfav.com: /tarifas, /software-para-fisioterapeutas,
    // /recordatorios-citas-clinicas, /verifactu-para-clinicas. "docfav precio"
    // and "docfav opiniones" are both searched (DinoRank, 12 Dec 2026).
    slug: 'docfav',
    name: 'DocFav',
    title: 'Alternativa a DocFav para clínicas con equipo | QuiroFlow',
    description: 'DocFav cuesta 39,90 € al mes con un profesional y lo incluye todo. Cuándo te basta y cuándo compensa QuiroFlow: huecos, salas, ejercicios y WhatsApp con IA.',
    heading: '¿DocFav o QuiroFlow? Depende de cuántos seáis',
    intro: 'Con un solo profesional, DocFav es difícil de discutir: un plan, todo dentro y algo más barato que QuiroFlow. La cuenta cambia cuando hay varios profesionales, camillas que repartir y cancelaciones que alguien tiene que rellenar.',
    shots: ['semana', 'ejercicios'],
    blocks: [
      {
        type: 'table',
        id: 'precio',
        h2: 'El precio de DocFav y el de QuiroFlow',
        lead: 'DocFav tiene un único plan cuyo precio depende del número de profesionales. Solo publica el de uno; para el resto hay que dejar los datos en su configurador.',
        cols: ['Equipo', 'DocFav', 'QuiroFlow'],
        rows: [
          ['1 profesional', '39,90 €, o 33,25 € pagando el año', '45 €, o 40 € pagando el año'],
          ['De 2 a 4', 'Según configurador', '99 €, el mismo precio para dos que para cuatro'],
          ['6, con dos sedes', 'Según configurador', '149 €'],
          ['Prueba', '30 días o 100 citas, lo que llegue antes', '15 días, sin límite de citas'],
        ],
        note: 'Al mes, sin IVA. Pide a DocFav el precio para tu equipo antes de comparar: con cuatro profesionales, QuiroFlow sale a menos de 25 € por persona.',
      },
      {
        type: 'text',
        id: 'iguales',
        h2: 'En qué empatan',
        paragraphs: [
          'No cambies por ninguna de estas cosas, porque ya las tienes: recordatorios automáticos por WhatsApp, reserva online a cualquier hora, bonos que se descuentan al pasar la cita, consentimientos firmados en el móvil, mapa corporal, videoconsulta y facturas VeriFactu.',
          'Los dos importan tus pacientes sin cobrarte la migración y te dejan exportar los datos si te vas.',
        ],
        tint: true,
      },
      {
        type: 'steps',
        id: 'cancelacion',
        h2: 'Un martes con una cancelación a las 9:40',
        lead: 'Donde QuiroFlow va más lejos es en llenar la agenda sin que nadie esté pendiente. Este es el orden en que ocurre.',
        items: [
          ['El paciente cancela desde el recordatorio', 'Pulsa el botón de WhatsApp y su hora queda libre al momento.'],
          ['El hueco se ofrece solo', 'La lista de espera recibe un enlace y se lo queda quien lo reserva primero.'],
          ['La cita nueva entra con su camilla', 'QuiroFlow mira qué sala está libre a esa hora y la asigna.'],
          ['Quien canceló no se pierde', 'Si no vuelve a reservar y tiene un plan a medias, te sale el aviso de retraso.'],
        ],
      },
      {
        type: 'cards',
        id: 'propio',
        h2: 'Lo que cada uno tiene y el otro no',
        items: [
          ['Solo en DocFav', 'TicketBAI, sincronización con Google Calendar y plantillas para muchas más especialidades, de psicología a dermatología.'],
          ['Solo en QuiroFlow', 'Recepcionista con IA en WhatsApp, ejercicios con vídeo en la app del paciente, clases con plazas y análisis postural con fotos.'],
        ],
      },
    ],
    faqLead: 'Respuestas cortas para quien ya ha mirado la web de DocFav.',
    faq: [
      { q: '¿DocFav cobra los recordatorios de WhatsApp?', a: 'Según su web van incluidos, sin coste por envío. En QuiroFlow también están en todos los planes, y salen desde el número de tu clínica.' },
      { q: '¿Qué opinan de DocFav quienes lo usan?', a: 'Las reseñas de Google que enseña en su web destacan sobre todo la atención durante la puesta en marcha. Es un buen motivo para probarlo. Haz lo mismo con QuiroFlow y compara con tus propias citas.' },
      { q: '¿Se pueden traer los bonos y las citas de DocFav?', a: 'Pacientes y citas entran con su export. Para los bonos a medias revisamos contigo cuántas sesiones le quedan a cada uno, de forma que nadie empiece con un saldo equivocado.' },
      { q: 'Uso Google Calendar, ¿puedo seguir?', a: 'Con QuiroFlow no como agenda de la clínica: no se sincroniza. El paciente sí puede guardar su cita en el calendario del móvil. Si dependes de Google Calendar, quédate en DocFav.' },
    ],
    source: 'Precios y funciones de DocFav tomados de pro.docfav.com el 31 de diciembre de 2026.',
    close: {
      title: 'Mete a todo el equipo en la prueba',
      line: 'La diferencia se ve con varias agendas a la vez, no con una. Da de alta a tus compañeros y trabajad una semana así.',
    },
  },
  {
    // clinni.com/es on 31 Dec 2026, and its tutorial site videos.clinni.com on
    // 20 Dec 2026 (per-centre price, group appointments, patient portal).
    // "clinni precio" is a Google.es suggestion.
    slug: 'clinni',
    name: 'Clinni',
    title: 'Alternativa a Clinni cuando el centro crece | QuiroFlow',
    description: 'Clinni cuesta 17,95 € e incluye todas sus funciones. Cuándo no merece la pena cambiar, qué señales indican que se queda corto y qué añade QuiroFlow.',
    heading: 'Clinni cuesta 17,95 €. ¿Cuándo compensa pagar más?',
    intro: 'Muchas veces, nunca. Si llevas tu consulta en solitario y Clinni te funciona, ahorrarás dinero quedándote. Esta página es para el centro que ha contratado gente, atiende el doble de mensajes y nota que la recepción no da abasto.',
    shots: ['bandeja', 'midia'],
    blocks: [
      {
        type: 'cards',
        id: 'senales',
        h2: 'Señales de que se te ha quedado pequeño',
        items: [
          ['Las reservas pasan por alguien', 'En el portal de Clinni el paciente solicita la cita. En QuiroFlow elige la hora y queda reservada, sin que nadie la apruebe.'],
          ['Los huecos se quedan vacíos', 'Alguien cancela y recepción tira de libreta. La lista de espera de QuiroFlow ofrece esa hora sin que nadie llame.'],
          ['El WhatsApp se contesta por la noche', 'La recepcionista con IA responde precios, horarios y cambios de cita, también en domingo.'],
          ['No sabes quién ha dejado de venir', 'El aviso de retraso señala a cada paciente que va por detrás de su plan.'],
        ],
      },
      {
        type: 'text',
        id: 'cuenta',
        h2: 'La cuenta, con números',
        paragraphs: [
          'Clinni publica una tarifa única de 17,95 € más impuestos, por centro. Con cuatro profesionales, QuiroFlow son 99 € al mes: unos 81 € de diferencia.',
          'A 40 € la sesión, esos 81 € son algo más de dos sesiones. Si la lista de espera rellena tres huecos al mes que hoy pierdes, el cambio se paga. Si tu agenda ya está llena y nadie falla, no.',
          'Con un solo profesional la diferencia es menor, 45 € frente a 17,95 €, pero también es menor lo que hay que automatizar.',
        ],
        link: { href: '/precios', label: 'Ver los planes de QuiroFlow' },
        tint: true,
      },
      {
        type: 'table',
        id: 'conexiones',
        h2: 'Con qué se conecta cada uno',
        lead: 'Clinni gana en conexiones con otras agendas. Revísalo si dependes de alguna.',
        cols: ['', 'Clinni', 'QuiroFlow'],
        rows: [
          ['Doctoralia', 'Sincroniza profesionales, servicios y disponibilidad', 'No se sincroniza'],
          ['TuoTempo', 'Sí', 'No'],
          ['TicketBAI', 'Sí', 'No'],
          ['Telegram', 'Para recordatorios', 'No; WhatsApp, Instagram, email y app'],
          ['Anuncios de Facebook e Instagram', 'No lo indica', 'Los contactos entran en un tablero y reciben respuesta'],
          ['Cobro recurrente', 'No lo indica', 'Stripe y domiciliación con GoCardless'],
        ],
      },
      {
        type: 'steps',
        id: 'salida',
        h2: 'Salir de Clinni sin perder el historial',
        items: [
          ['Descarga tus datos', 'Clinni permite exportar los pacientes con sus historias, y también las facturas.'],
          ['Guarda las facturas emitidas', 'No se reescriben en otro programa. Consérvalas tal como salieron, por si Hacienda las pide.'],
          ['Importa los pacientes', 'Subes el archivo a QuiroFlow y dices qué es cada columna. Te acompañamos con lo que no entre a la primera.'],
          ['Empieza una serie nueva', 'Las facturas de QuiroFlow llevan su propia numeración desde el primer día.'],
        ],
      },
    ],
    faqLead: 'Para decidir si te toca cambiar o todavía no.',
    faq: [
      { q: '¿Clinni es peor por ser barato?', a: 'No. Tiene recordatorios por WhatsApp Business, bonos, citas grupales, consentimientos firmados, informes y resúmenes con IA. Lo que no enseña es la parte que rellena la agenda y contesta sola.' },
      { q: 'Damos clases de pilates, ¿funcionan igual?', a: 'Parecido. En QuiroFlow una clase tiene plazas y se repite cada semana; el paciente coge la suya online y, si está completa, se apunta por si alguien falla.' },
      { q: '¿Puedo usar QuiroFlow en catalán, euskera o gallego?', a: 'No. Clinni sí está en esos idiomas. QuiroFlow está en español, inglés, portugués y alemán para el equipo y los pacientes.' },
    ],
    source: 'Datos de Clinni tomados de clinni.com y de sus videotutoriales en diciembre de 2026.',
    close: {
      title: 'Haz la prueba en un mes flojo',
      line: 'Apunta cuántos huecos se rellenan solos en 15 días. Si no llegan a compensar la cuota, sigue con Clinni.',
    },
  },
]

export function findAlternative(slug: string) {
  return alternatives.find(alternative => alternative.slug === slug)
}

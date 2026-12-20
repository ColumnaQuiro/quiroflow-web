import type { Guide } from '~/content/guides'

// For "mejor software fisioterapia" and "programa gestión clínica
// fisioterapia": on 20 Dec 2026 the whole first page of Google.es for the first
// was "best of" roundups, most written by one of the programs compared.
//
// Same rules as the comparison table (utils/comparison.ts) and the
// chiropractic roundup: say only what each vendor's OWN site shows, checked on
// 20 Dec 2026 (pricing pages, feature pages and help centres), credit what it
// does well, say who it suits, and say up front that QuiroFlow wrote it.
// "No lo indica" means we did not find it on their site, not that the product
// lacks it. Where a vendor's own pages disagree with each other, say so rather
// than pick one. Prices go stale first: re-check them before changing
// `updated`.
export const BEST_PHYSIO_SOFTWARE: Guide = {
  slug: 'mejor-software-fisioterapia',
  date: '2026-12-20',
  updated: '2026-12-20',
  readingMinutes: 10,
  title: 'Los mejores programas de gestión para fisioterapeutas en 2026: comparativa con precios',
  seoTitle: 'Mejor software de fisioterapia 2026: comparativa y precios',
  description: 'Tufisio, DocFav, Clinni, Clinic Cloud, Fisiomap, Reasoning Physios y QuiroFlow comparados: precio publicado, WhatsApp, VeriFactu, bonos, ejercicios y para quién es cada uno.',
  crumb: 'Mejor software de fisioterapia',
  body: [
    { type: 'note', text: 'Esta comparativa la escribe QuiroFlow, que es uno de los programas comparados. Para que sirva igual, cada dato de los demás sale de su propia web, consultada el 20 de diciembre de 2026, y decimos para quién encaja mejor cada uno, también cuando no es QuiroFlow. Si algo ha cambiado, escríbenos y lo corregimos.' },
    { type: 'p', text: 'No hay un mejor software de fisioterapia para todos. Un fisioterapeuta autónomo que hace domicilios necesita cosas distintas que una clínica con cinco boxes, pilates y mutuas. Lo útil es saber qué mirar y qué ofrece cada programa de verdad, con su precio.' },

    { type: 'h2', text: 'Qué mirar antes de elegir', id: 'criterios' },
    { type: 'list', items: [
      'Precio real: si es por profesional o por centro, con o sin IVA, y qué va aparte (VeriFactu, WhatsApp, SMS, usuarios).',
      'Recordatorios por WhatsApp automáticos, con confirmación del paciente, no solo un botón para enviarlo a mano.',
      'Bonos que se descuentan solos al pasar la cita.',
      'Facturación con VeriFactu incluida, aunque el plazo sea 2028: cambiar de programa con prisa sale caro.',
      'Historia clínica con tus plantillas y consentimiento firmado en el móvil.',
      'Ejercicios para casa que el paciente vea en una app.',
      'Clases en grupo con plazas, si das pilates o ejercicio terapéutico.',
      'Que puedas exportar tus datos y que la migración desde tu programa actual esté incluida.',
    ] },

    { type: 'h2', text: 'Resumen: precio y funciones clave', id: 'tabla' },
    { type: 'table', caption: 'Según la web de cada programa, 20 de diciembre de 2026. «No lo indica» = no lo encontramos en su web.', head: ['Programa', 'Precio publicado (al mes)', 'Recordatorios por WhatsApp', 'VeriFactu', 'Clases en grupo'], rows: [
      ['Tufisio', 'Desde 14,95 € + IVA (autónomo) y 39,95 € + IVA (clínica)', 'Sí, en su web; su ayuda lo describe como un botón para compartir la cita', 'Sí, de pago aparte (hasta 8 € + IVA al mes por línea)', 'No lo indica'],
      ['DocFav', '39,90 € + IVA (33,25 € en anual) por profesional; más profesionales, bajo consulta', 'Sí, automáticos', 'Sí', 'No lo indica'],
      ['Clinni', '17,95 € + impuestos por centro', 'Sí, automáticos', 'Su web dice que lo integra y que está preparado para conectarse', 'Sí, citas grupales'],
      ['Clinic Cloud', 'Desde 29 € + IVA (1 agenda) hasta 79 € (5 agendas)', 'Sí; su página de precios lo sitúa en Doctoralia Pro', 'Sí', 'Sí, desde el plan Pro'],
      ['Fisiomap', 'Desde 14,95 € IVA incluido (Básico) hasta 44,95 €', 'No lo indica (SMS y email)', 'Sí, desde Premium', 'No lo indica'],
      ['Reasoning Physios', '39 € + IVA con 2 usuarios', 'Sí, de pago aparte (7,60 € por 100 mensajes)', 'Sí, 7 € al mes aparte', 'Sí, grupos de pilates'],
      ['QuiroFlow', 'Desde 45 € + IVA (1 profesional) hasta 149 € (6 profesionales y 2 sedes)', 'Sí, automáticos, desde el número de la clínica', 'Sí, incluido en todos los planes', 'Sí, con plazas y lista de espera'],
    ] },

    { type: 'h2', text: 'Tufisio', id: 'tufisio' },
    { type: 'p', text: 'Software de gestión hecho solo para fisioterapeutas, con planes para autónomos (Fisio Pro 14,95 € y Fisio Premium 29,95 €) y para clínicas (39,95 € y 64,95 €), todos más IVA y con un 10 % de descuento anual. Incluye agenda con reserva y pago online, bonos, consentimientos firmados y un asistente con IA que transcribe la sesión y redacta el informe clínico. VeriFactu se paga aparte, por línea de facturación, con un máximo de 8 € + IVA al mes por línea. Los planes Pro tienen límites anuales de historias, firmas y facturas. Además, la clínica aparece en el directorio de pacientes tufisio.com.' },
    { type: 'p', text: 'Encaja si: eres fisioterapeuta autónomo o una clínica pequeña y buscas el precio de entrada más bajo con las funciones básicas bien resueltas.' },

    { type: 'h2', text: 'DocFav', id: 'docfav' },
    { type: 'p', text: 'Software para todas las especialidades sanitarias, con una página propia para fisioterapia. Un único plan por profesional: 39,90 € al mes + IVA, o 33,25 € pagando el año; el precio con más profesionales lo dan tras un formulario. Incluye recordatorios automáticos por WhatsApp, SMS y email sin coste por envío, bonos que se descuentan solos, portal del paciente con reserva 24/7, consentimientos firmados en el móvil, facturación VeriFactu y exportación de datos. Prueba de 30 días o 100 citas, lo que llegue antes.' },
    { type: 'p', text: 'Encaja si: tienes una consulta de uno o dos profesionales que quiere todo incluido en un solo precio, o un centro con varias especialidades.' },

    { type: 'h2', text: 'Clinni', id: 'clinni' },
    { type: 'p', text: 'Programa en la nube para profesionales de la salud, de una empresa con origen en la fisioterapia. Publica 17,95 € más impuestos con todas las funciones, y cada centro necesita su propia suscripción. Tiene recordatorios automáticos por WhatsApp Business (también email, SMS y Telegram), bonos, citas grupales, portal del paciente, consentimientos firmados y resúmenes con IA de las conversaciones con el paciente. Sobre VeriFactu, su web dice a la vez que lo integra y que está preparado para conectarse.' },
    { type: 'p', text: 'Encaja si: el precio es lo primero y te basta un programa completo sin app propia para el paciente.' },

    { type: 'h2', text: 'Clinic Cloud', id: 'clinic-cloud' },
    { type: 'p', text: 'Software clínico para todas las especialidades, propiedad de Doctoralia. Planes por número de agendas: Mini 29 €, Pro 49 € y Max 79 € al mes más IVA, con agendas extra a 10 €. La reserva online 24/7 funciona a través de Doctoralia. Tiene facturación VeriFactu con bonos y mutuas, clases grupales y salas desde el plan Pro, multisede, y la suite de IA Noa: notas S/O/A/P a partir de la consulta y Noa Reception, que contesta el teléfono y gestiona citas (precio no publicado). Su página de precios muestra Noa Notes a la vez como incluido y como 20 € al mes aparte.' },
    { type: 'p', text: 'Encaja si: ya trabajas con Doctoralia o tienes un centro grande y multidisciplinar, con varias sedes.' },

    { type: 'h2', text: 'Fisiomap', id: 'fisiomap' },
    { type: 'p', text: 'Software para fisioterapia con app para pacientes en iPhone y Android. Precios con IVA incluido: Básico 14,95 €, Premium 29,95 € y Premium + 44,95 € al mes, con descuento anual. Reserva online 24/7 en todos los planes; VeriFactu, bonos, consentimientos y recordatorios por SMS y email desde Premium; la app del paciente completa, con pagos, chat y videollamada, solo en Premium +. Incluye planificación de rutas para domicilios.' },
    { type: 'p', text: 'Encaja si: haces fisioterapia a domicilio o quieres una app para tus pacientes a un precio bajo.' },

    { type: 'h2', text: 'Reasoning Physios', id: 'reasoning-physios' },
    { type: 'p', text: 'Programa hecho solo para fisioterapeutas, construido alrededor del razonamiento clínico: informes automáticos a partir de lo registrado, valoración de riesgo y un asistente de hipótesis clínicas. Un plan de 39 € + IVA al mes con dos usuarios; aparte se pagan cada usuario más (5 €), los pagos online (5 €), VeriFactu (7 €) y WhatsApp (7,60 € por 100 mensajes). Tiene bonos, suscripciones y grupos de pilates o entrenamiento.' },
    { type: 'p', text: 'Encaja si: lo que más valoras es una historia clínica que razone contigo, o trabajas en docencia.' },

    { type: 'h2', text: 'QuiroFlow', id: 'quiroflow' },
    { type: 'rich', parts: ['Programa de gestión para clínicas de fisioterapia, quiropráctica, osteopatía y podología, pensado para clínicas con mucho volumen de visitas. Es el más caro de esta lista: Solo 45 €, Practice 99 € (hasta cuatro profesionales) y Clinic 149 € al mes más IVA (seis profesionales y dos sedes), con recepción y pacientes ilimitados. A cambio, todo va incluido: recordatorios por WhatsApp desde el número de la clínica que el paciente confirma respondiendo, lista de espera que ofrece los huecos cancelados, bonos que se descuentan solos, VeriFactu, historia clínica con tus plantillas, ', { href: '/software-ejercicios-fisioterapia', label: 'ejercicios para casa en la app del paciente' }, ', ', { href: '/software-fisioterapia-pilates', label: 'clases de pilates con plazas' }, ' y, en Practice y Clinic, ', { href: '/recepcionista-ia-clinicas', label: 'una recepcionista con IA que contesta el WhatsApp y reserva' }, '. Prueba de 15 días sin tarjeta y migración incluida.'] },
    { type: 'p', text: 'Encaja si: tienes una clínica con varios profesionales y boxes, trabajas con bonos y planes de tratamiento, y quieres que la agenda se llene y se confirme sola.' },

    { type: 'h2', text: 'Cómo decidir', id: 'decidir' },
    { type: 'list', items: [
      'Fisioterapeuta autónomo, pocas visitas, precio ante todo: Tufisio, Fisiomap o Clinni.',
      'Consulta con todo incluido por un precio por profesional: DocFav.',
      'Centro multidisciplinar grande o ligado a Doctoralia: Clinic Cloud.',
      'Clínica con varios profesionales, bonos, pilates y mucho WhatsApp: QuiroFlow.',
    ] },
    { type: 'rich', parts: ['Sea cual sea, pruébalo con tu agenda real antes de pagar y pregunta cómo te llevas tus datos si un día te vas. Te dejamos ', { href: '/recursos/como-elegir-programa-gestion-clinica', label: 'diez preguntas para hacer a cualquier programa' }, ' y, si vienes de otro, ', { href: '/cambiar-de-programa', label: 'cómo es la migración a QuiroFlow' }, '.'] },
  ],
  faq: [
    { q: '¿Cuál es el mejor software para fisioterapeutas?', a: 'Depende del tamaño de tu consulta. Para un autónomo que busca el precio más bajo, Tufisio, Fisiomap o Clinni; para una consulta que quiere todo en un precio por profesional, DocFav; para un centro grande ligado a Doctoralia, Clinic Cloud; para una clínica con varios profesionales, bonos y WhatsApp, QuiroFlow.' },
    { q: '¿Cuánto cuesta un software de fisioterapia?', a: 'Según los precios publicados el 20 de diciembre de 2026, desde unos 15 € al mes para un autónomo hasta 50-150 € al mes para una clínica con varios profesionales. Fíjate en lo que va aparte: VeriFactu, WhatsApp, SMS o usuarios extra.' },
    { q: '¿Hay algún software de fisioterapia gratis?', a: 'Ninguno de los comparados tiene un plan gratuito para siempre; todos tienen una prueba gratis, de 15 días a un mes.' },
    { q: '¿Qué programas de fisioterapia incluyen VeriFactu?', a: 'DocFav, Clinic Cloud, Fisiomap (desde Premium) y QuiroFlow lo incluyen en el plan; Tufisio y Reasoning Physios lo cobran aparte; Clinni dice en su web que lo integra y que está preparado para conectarse.' },
    { q: '¿Qué software de fisioterapia tiene clases de pilates?', a: 'Clinni (citas grupales), Clinic Cloud (desde el plan Pro), Reasoning Physios y QuiroFlow, que además deja reservar plaza online y apunta a la lista de espera cuando la clase se llena.' },
  ],
  related: [
    { href: '/software-fisioterapia', label: 'Software de fisioterapia' },
    { href: '/comparativa', label: 'Comparativa función por función' },
    { href: '/precios', label: 'Precios de QuiroFlow' },
    { href: '/recursos/factura-fisioterapia-iva', label: 'Factura de fisioterapia: IVA e IRPF' },
  ],
}

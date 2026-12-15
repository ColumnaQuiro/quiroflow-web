// Copy of the four specialty pages (components/sp). One block per page with
// the same shape, plus what they share. The search each page answers leads
// its h1; the variants people also type go in the h2s and the questions.
//
// vue-i18n reserves @ { } | in messages: none of these strings may use them.
export const specialtyEs = {
  common: {
    home: 'Inicio',
    crumbs: 'Migas de pan',
    cta: 'Probar gratis 15 días',
    note: 'Sin tarjeta · Migración incluida',
    priceLink: 'Ver planes y precios',
    others: 'Otras especialidades',
    homeLink: 'Software de gestión clínica',
    faqLead: 'Si te queda alguna duda, te la resolvemos en una demo de 30 minutos.',
    names: {
      fisio: 'Software de fisioterapia',
      quiro: 'Software para quiroprácticos',
      osteo: 'Software de osteopatía',
      podo: 'Software de podología',
    },
    alts: {
      dia: 'La agenda del día de toda la clínica en QuiroFlow, con una columna por profesional',
      semana: 'La semana completa de la agenda en QuiroFlow',
      nota: 'La nota clínica de una visita, escrita sobre una plantilla',
      bandeja: 'La bandeja de WhatsApp con una conversación llevada por la recepcionista con IA',
      cobro: 'El cobro de una visita desde el móvil, con la opción de añadir un producto o vender un bono',
      facturas: 'Las facturas y los cargos de un paciente en la app',
      ejercicios: 'Los ejercicios para casa en la app del paciente, con los días que los ha hecho',
      plan: 'La app del paciente con su plan, su bono y su historial',
      paciente: 'La app del paciente con su próxima cita y su bono',
      ficha: 'La ficha de una paciente con su plan de cuidados y las semanas en que va con retraso',
      progreso: 'La comparación de la postura de una paciente entre dos fechas en la app',
    },
    data: [
      ['Datos en la Unión Europea', 'En servidores europeos y con copia diaria.'],
      ['Acceso en dos pasos', 'Y un registro de quién abre o cambia cada ficha.'],
      ['Tus datos son tuyos', 'Te los llevas en CSV y PDF cuando quieras, sin coste.'],
    ],
  },

  fisio: {
    crumb: 'Software de fisioterapia',
    h1: 'Software de fisioterapia: agenda, bonos y facturas VeriFactu para tu clínica',
    lead: 'El software para fisioterapeutas que trabajan solos o con equipo. Desde 45 € al mes.',
    checks: ['Bonos que se descuentan solos en cada sesión', 'Box o camilla asignada en cada cita', 'Ejercicios para casa en la app del paciente'],
    problems: {
      h2: '¿Pasas más tiempo gestionando la clínica que tratando pacientes?',
      items: [
        ['La agenda se te come el día', 'Llamadas y WhatsApps para cuadrar sesiones, y huecos que nadie rellena.'],
        ['Bonos apuntados a mano', 'Sesiones en una libreta o un Excel que no cuadran a final de mes.'],
        ['Pacientes que dejan el tratamiento', 'Se saltan dos sesiones y nadie se da cuenta hasta que ya no vuelven.'],
      ],
    },
    benefits: {
      h2: 'Lo que cambia con un software para tu clínica de fisioterapia',
      items: [
        ['Menos ausencias', 'El paciente confirma la sesión desde el recordatorio de WhatsApp.'],
        ['Bonos sin descuadres', 'Cada sesión se descuenta sola y ves cuántas quedan.'],
        ['Cada sesión con su box', 'La agenda asigna la camilla libre al crear la cita.'],
        ['Huecos que se rellenan', 'La lista de espera recibe el hueco cancelado con un enlace.'],
        ['Facturas en un clic', 'Con VeriFactu incluido, sin pagarlo aparte.'],
        ['Tratamientos que se terminan', 'Te avisa cuando un paciente se retrasa en su plan.'],
      ],
    },
    tabs: {
      h2: 'Todo lo que necesitas para gestionar tu clínica de fisioterapia',
      label: 'Funciones para fisioterapia',
      items: [
        { label: 'Agenda online', h3: 'Agenda para fisioterapeutas', big: 'Cada sesión, con su box', text: 'Ves el día de cada fisioterapeuta y quién ha llegado, en la misma pantalla.', points: ['Box o camilla asignada sola', 'Lista de espera que rellena huecos', 'Reserva online con tu marca', 'Día, semana o todas las sedes'], link: 'Ver todas las funciones' },
        { label: 'Historia clínica', h3: 'Historia clínica de fisioterapia', big: 'Valoración y evolución, sin papel', text: 'La valoración inicial y la evolución sesión a sesión, con tus propias plantillas.', points: ['Nota S/O/A/P lista para usar', 'Anamnesis rellenada en el móvil', 'Consentimiento firmado en la ficha', 'Pruebas y fotos adjuntas'], link: 'Ver todas las funciones' },
        { label: 'Bonos y cobros', h3: 'Bonos de fisioterapia', big: 'Sesiones que se descuentan solas', text: 'Vendes el bono una vez y cada sesión se descuenta al pasar la cita.', points: ['Bonos de las sesiones que quieras', 'Un bono para toda la familia', 'Tarifas planas que se cobran solas', 'Caja del día que cuadra'], link: 'Ver todas las funciones' },
        { label: 'Facturación VeriFactu', h3: 'Facturas de fisioterapia con VeriFactu', big: 'La factura sale sola', text: 'Emites la factura desde la ficha, con su QR, y el paciente la tiene en su app.', points: ['Factura con su QR en un clic', 'Incluido en todos los planes', 'Cobros y facturas en la misma ficha', 'El paciente la descarga en la app'], link: 'Ver la facturación VeriFactu' },
        { label: 'Ejercicios y app', h3: 'App para fisioterapeutas y pacientes', big: 'El tratamiento sigue en casa', text: 'Mandas los ejercicios desde la ficha y el paciente los sigue en su móvil.', points: ['Ejercicios con tu vídeo o tu foto', 'El paciente marca los que hace', 'Confirma o cambia su cita', 'Paga y descarga sus facturas'], link: 'Ver todas las funciones' },
        { label: 'WhatsApp', h3: 'Recordatorios por WhatsApp', big: 'Menos huecos por un olvido', text: 'El recordatorio lleva botones para confirmar o cambiar la cita.', points: ['Recordatorios que el paciente confirma', 'Bandeja compartida del equipo', 'Recepcionista con IA que reserva', 'Contesta fuera de horario'], link: 'Ver las automatizaciones' },
      ],
    },
    own: {
      h2: 'Dos detalles para tratamientos largos',
      items: [
        ['Aviso cuando un paciente se retrasa', 'Le tocaba venir dos veces por semana y lleva días sin cita: te sale en una lista, mientras aún puedes llamarle.'],
        ['Ejercicios para casa con recordatorio', 'El paciente los ve en su app y marca los que hace. Si los deja, también lo ves.'],
      ],
    },
    team: {
      h2: 'Software para clínicas de fisioterapia con varios profesionales',
      items: [
        ['Una agenda por fisioterapeuta', 'Y permisos por persona: cada uno ve lo que le toca.'],
        ['Recepción no paga', 'Solo cuenta quien pasa consulta. Recepción y administración entran gratis.'],
        ['Varias sedes en una cuenta', 'Con una agenda que las junta todas.'],
      ],
    },
    data: { h2: 'Protección de datos de tus pacientes de fisioterapia' },
    price: { h2: 'Cuánto cuesta QuiroFlow para fisioterapeutas', text: 'Desde 45 € al mes por profesional, con pacientes ilimitados y VeriFactu incluido. 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre el software para fisioterapeutas',
      items: [
        { q: '¿Cuál es el mejor software para fisioterapeutas?', a: 'Depende de si trabajas solo o con equipo. Comprueba que tenga agenda con boxes, bonos que se descuenten solos, historia clínica, recordatorios por WhatsApp y facturación con VeriFactu, y compara los precios publicados.' },
        { q: '¿Hay un software de fisioterapia gratis?', a: 'QuiroFlow no tiene plan gratuito. Puedes probarlo entero 15 días sin tarjeta.' },
        { q: '¿Sirve si trabajo solo?', a: 'Sí. El plan Solo es para un fisioterapeuta y una sede.' },
        { q: '¿Cómo funcionan los bonos de sesiones?', a: 'Creas bonos del número de sesiones que quieras. Cada sesión se descuenta al pasar la cita y el bono lo puede usar toda la familia.' },
        { q: '¿Puedo mandar ejercicios a mis pacientes?', a: 'Sí. Los asignas desde la ficha, con tu propio vídeo o foto. El paciente los ve en la app y marca los que hace.' },
        { q: '¿Cómo se asignan las camillas o los boxes?', a: 'QuiroFlow asigna el espacio libre al crear la cita, según la duración y el tipo de sesión. Puedes cambiarlo a mano cuando lo necesites.' },
        { q: '¿Cumple con VeriFactu?', a: 'Sí. Cada factura lleva su QR y se envía a la AEAT desde que lo activas. Está incluido en todos los planes.' },
        { q: '¿Puedo traer mis pacientes desde otro programa o un Excel?', a: 'Sí. La migración va incluida: importamos pacientes y citas desde tu programa actual o desde un CSV o un Excel.' },
        { q: '¿Dónde se guardan las historias clínicas?', a: 'En servidores dentro de la Unión Europea, con copia diaria.' },
      ],
    },
    cta: { title: 'Prueba QuiroFlow 15 días en tu clínica de fisioterapia', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  quiro: {
    crumb: 'Software para quiroprácticos',
    h1: 'Software para quiroprácticos: agenda, planes de cuidado y facturas',
    lead: 'Hecho junto a un centro quiropráctico, para consultas de un profesional y para centros con varias sedes. Desde 45 € al mes.',
    checks: ['Planes de cuidado con su cadencia y aviso de retraso', 'Hallazgos por vértebra en la nota de cada ajuste', 'Muchas visitas al día sin perder a nadie de vista'],
    problems: {
      h2: '¿Tu centro quiropráctico se te va en llevar la cuenta?',
      items: [
        ['Muchas visitas cortas', 'Con la sala llena, cuesta saber quién ha llegado, quién espera y quién está en caja.'],
        ['Planes que se quedan a medias', 'El paciente se salta una semana, luego otra, y nadie lo ve hasta final de mes.'],
        ['Bonos y cuotas a mano', 'Sesiones apuntadas en papel y cobros mensuales que hay que perseguir.'],
      ],
    },
    benefits: {
      h2: 'Lo que cambia con un software para clínicas quiroprácticas',
      items: [
        ['Sabes quién está dónde', 'Llegó, en sala, en caja: el estado de cada visita, de un vistazo.'],
        ['Planes que se completan', 'Te avisa cuando un paciente se sale de su cadencia.'],
        ['El plan entero, reservado', 'Reservas todas las visitas del plan de una vez.'],
        ['Bonos y cuotas sin perseguir', 'La sesión se descuenta sola y la cuota mensual se cobra sola.'],
        ['Huecos que se rellenan', 'La lista de espera recibe el hueco cancelado con un enlace.'],
        ['Revaloraciones con fotos', 'Comparas la postura del paciente entre dos fechas.'],
      ],
    },
    tabs: {
      h2: 'Un programa para quiroprácticos con todo lo del día a día',
      label: 'Funciones para quiropráctica',
      items: [
        { label: 'Agenda', h3: 'Agenda para un centro quiropráctico', big: 'Volumen alto, sin perder a nadie', text: 'Ves quién ha llegado, quién está en sala y quién en caja.', points: ['Sala asignada sola en cada visita', 'Estados de la visita, de un vistazo', 'Lista de espera que rellena huecos', 'Día, semana o todas las sedes'], link: 'Ver todas las funciones' },
        { label: 'Notas y hallazgos', h3: 'Historia clínica quiropráctica', big: 'El ajuste, anotado en segundos', text: 'La nota de cada ajuste, con los hallazgos por vértebra al lado.', points: ['Hallazgos por segmento, izquierda o derecha', 'Repite los de la última visita', 'Nota S/O/A/P con tu plantilla', 'Formularios firmados en el móvil'], link: 'Ver todas las funciones' },
        { label: 'Planes de cuidado', h3: 'Planes de cuidado quiropráctico', big: 'La cadencia de cada paciente', text: 'Dos por semana, luego una, luego mantenimiento: QuiroFlow lo sigue por ti.', points: ['N visitas cada M semanas', 'El plan entero reservado de una vez', 'Semana a semana, si va al día', 'Aviso cuando alguien se retrasa'], link: 'Ver todas las funciones' },
        { label: 'Bonos y cobros', h3: 'Bonos de ajustes y cuotas', big: 'Cobrado sin perseguir a nadie', text: 'Vendes bonos de ajustes o cuotas de mantenimiento y se cobran solos.', points: ['La sesión se descuenta en cada visita', 'Un bono para toda la familia', 'Cuotas mensuales que se cobran solas', 'Facturas VeriFactu incluidas'], link: 'Ver la facturación VeriFactu' },
        { label: 'WhatsApp', h3: 'Recordatorios por WhatsApp', big: 'El hueco cancelado se llena solo', text: 'El recordatorio lleva botones para confirmar o cambiar la cita.', points: ['Recordatorios que el paciente confirma', 'Bandeja compartida del equipo', 'Recepcionista con IA que reserva', 'Contesta fuera de horario'], link: 'Ver las automatizaciones' },
        { label: 'App del paciente', h3: 'App para tus pacientes', big: 'Su plan, en su móvil', text: 'El paciente ve su plan, sus citas y su bono en la misma app.', points: ['Confirma o cambia su cita', 'Ve por dónde va su plan', 'Su bono en Apple y Google Wallet', 'Paga y descarga sus facturas'], link: 'Ver todas las funciones' },
      ],
    },
    own: {
      h2: 'Lo que decide el año de una consulta quiropráctica',
      items: [
        ['Aviso antes de que abandone el plan', 'Si un paciente con plan activo se sale de su cadencia, lo ves mientras aún puedes llamarle.'],
        ['Análisis postural y revaloraciones', 'Fotos de frente, de lado y de espaldas con sus puntos de referencia, para comparar en cada revaloración. Son estimaciones para documentar la evolución, no un diagnóstico.'],
        ['La reseña de Google se pide sola', 'Tras la visita, QuiroFlow puede pedir la valoración al paciente.'],
      ],
    },
    team: {
      h2: 'Para un quiropráctico solo y para centros con equipo',
      items: [
        ['Una agenda por profesional', 'Y permisos por persona: cada uno ve lo que le toca.'],
        ['Recepción no paga', 'Solo cuenta quien pasa consulta. Recepción y administración entran gratis.'],
        ['Varias sedes en una cuenta', 'Con una agenda que las junta todas.'],
      ],
    },
    data: { h2: 'Protección de datos de tus pacientes' },
    price: { h2: 'Cuánto cuesta QuiroFlow para quiroprácticos', text: 'Desde 45 € al mes por profesional, con pacientes ilimitados y VeriFactu incluido. 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre el software para clínicas quiroprácticas',
      items: [
        { q: '¿Sirve si soy un solo quiropráctico?', a: 'Sí. El plan Solo es para un profesional y una sede, y funciona igual que en un centro con varias salas.' },
        { q: '¿Puedo llevar planes de cuidado con cadencias distintas?', a: 'Sí. Cada plan se define como N visitas cada M semanas, se reserva entero de una vez y QuiroFlow te avisa cuando un paciente se retrasa respecto a su cadencia.' },
        { q: '¿Puedo anotar los hallazgos por vértebra?', a: 'Sí. En la nota de la visita marcas cada segmento, a izquierda o derecha, y con un toque repites los de la última visita.' },
        { q: '¿Cómo se asignan las salas?', a: 'QuiroFlow asigna la sala libre al crear la cita, según la duración y el tipo de visita. Puedes cambiarla a mano cuando lo necesites.' },
        { q: '¿Puedo vender bonos de ajustes y cuotas mensuales?', a: 'Sí. Los bonos descuentan una sesión en cada visita y las cuotas mensuales se cobran solas.' },
        { q: '¿Cumple con VeriFactu?', a: 'Sí. Cada factura lleva su QR y se envía a la AEAT desde que lo activas. Está incluido en todos los planes.' },
        { q: '¿Puedo traer mis pacientes desde el programa que uso ahora?', a: 'Sí. La migración va incluida: importamos pacientes y citas desde tu programa actual o desde un CSV o un Excel.' },
        { q: '¿Dónde se guardan los datos de mis pacientes?', a: 'En servidores dentro de la Unión Europea, con copia diaria.' },
      ],
    },
    cta: { title: 'Prueba QuiroFlow 15 días en tu centro quiropráctico', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  osteo: {
    crumb: 'Software de osteopatía',
    h1: 'Software de osteopatía: agenda, anamnesis y facturas VeriFactu',
    lead: 'El software para osteópatas que trabajan solos o en un centro con equipo. Desde 45 € al mes.',
    checks: ['Anamnesis rellenada en el móvil antes de venir', 'Revisiones que no dependen de la memoria', 'Bonos y facturas desde la misma ficha'],
    problems: {
      h2: '¿La primera visita se te va en rellenar papeles?',
      items: [
        ['La anamnesis, en consulta', 'Diez minutos de preguntas que el paciente podía traer contestadas.'],
        ['Revisiones que se olvidan', 'El paciente tenía que volver en unos meses y nadie le escribe.'],
        ['Cobros y facturas aparte', 'La agenda en un sitio, las facturas en otro y los bonos en una libreta.'],
      ],
    },
    benefits: {
      h2: 'Lo que cambia con un software para osteópatas',
      items: [
        ['El paciente llega con todo hecho', 'Anamnesis y consentimiento, firmados en su móvil.'],
        ['Marca dónde le duele', 'Sobre el diagrama corporal que tú subes.'],
        ['Pacientes que vuelven', 'Una lista de quién lleva tiempo sin cita, para escribirle.'],
        ['Menos ausencias', 'El paciente confirma la cita desde el recordatorio de WhatsApp.'],
        ['Bonos sin descuadres', 'Cada sesión se descuenta sola y ves cuántas quedan.'],
        ['Facturas en un clic', 'Con VeriFactu incluido, sin pagarlo aparte.'],
      ],
    },
    tabs: {
      h2: 'Todo lo que necesita tu consulta de osteopatía',
      label: 'Funciones para osteopatía',
      items: [
        { label: 'Agenda online', h3: 'Agenda para osteópatas', big: 'Cada visita, con su duración', text: 'Una primera visita no dura lo mismo que una revisión: cada tipo de sesión tiene la suya.', points: ['Sala o camilla asignada sola', 'Lista de espera que rellena huecos', 'Reserva online con tu marca', 'Día, semana o todas las sedes'], link: 'Ver todas las funciones' },
        { label: 'Anamnesis y notas', h3: 'Historia clínica de osteopatía', big: 'La anamnesis, antes de que llegue', text: 'El paciente rellena el formulario de primera visita en su móvil y marca dónde le duele.', points: ['Formularios con tus preguntas', 'Tu propio diagrama corporal', 'Consentimiento firmado en la ficha', 'Informes y pruebas adjuntos'], link: 'Ver todas las funciones' },
        { label: 'Bonos y cobros', h3: 'Bonos de sesiones y cobros', big: 'Cobrado desde la ficha', text: 'Vendes bonos que se descuentan solos y cobras con tarjeta o en caja.', points: ['Bonos de las sesiones que quieras', 'Un bono para toda la familia', 'Enlace de pago por WhatsApp', 'Caja del día que cuadra'], link: 'Ver todas las funciones' },
        { label: 'Facturación VeriFactu', h3: 'Facturas de osteopatía con VeriFactu', big: 'La factura sale sola', text: 'Emites la factura desde la ficha, con su QR, y el paciente la tiene en su app.', points: ['Factura con su QR en un clic', 'Incluido en todos los planes', 'Cobros y facturas en la misma ficha', 'El paciente la descarga en la app'], link: 'Ver la facturación VeriFactu' },
        { label: 'WhatsApp', h3: 'Recordatorios por WhatsApp', big: 'Menos huecos por un olvido', text: 'El recordatorio lleva botones para confirmar o cambiar la cita.', points: ['Recordatorios que el paciente confirma', 'Bandeja compartida del equipo', 'Recepcionista con IA que reserva', 'Contesta fuera de horario'], link: 'Ver las automatizaciones' },
        { label: 'App del paciente', h3: 'App para tus pacientes', big: 'Su consulta, en su móvil', text: 'El paciente ve sus citas, su bono y sus documentos en la misma app.', points: ['Confirma o cambia su cita', 'Ejercicios para casa con vídeo', 'Su bono en Apple y Google Wallet', 'Paga y descarga sus facturas'], link: 'Ver todas las funciones' },
      ],
    },
    own: {
      h2: 'Dos cosas que una consulta de osteopatía agradece',
      items: [
        ['Análisis postural a partir de fotos', 'Fotos de frente, de lado y de espaldas con sus puntos de referencia, para comparar en la revaloración. Son estimaciones para documentar la evolución, no un diagnóstico.'],
        ['Planes de tratamiento con aviso de retraso', 'Si propones varias sesiones, las reservas de una vez y te avisa cuando el paciente se sale de su cadencia.'],
      ],
    },
    team: {
      h2: 'Para el osteópata que trabaja solo y para centros con equipo',
      items: [
        ['Una agenda por profesional', 'Y permisos por persona: cada uno ve lo que le toca.'],
        ['Recepción no paga', 'Solo cuenta quien pasa consulta. Recepción y administración entran gratis.'],
        ['Varias sedes en una cuenta', 'Con una agenda que las junta todas.'],
      ],
    },
    data: { h2: 'Protección de datos de tus pacientes de osteopatía' },
    price: { h2: 'Cuánto cuesta QuiroFlow para osteópatas', text: 'Desde 45 € al mes por profesional, con pacientes ilimitados y VeriFactu incluido. 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre el software para osteópatas',
      items: [
        { q: '¿Sirve si soy un osteópata que trabaja solo?', a: 'Sí. El plan Solo es para un profesional y una sede. Recepción y administración no pagan.' },
        { q: '¿Puedo usar mi propio diagrama corporal?', a: 'Sí. En el editor de formularios añades una imagen para dibujar y subes el diagrama que quieras. El paciente marca encima desde el móvil y queda guardado en su ficha.' },
        { q: '¿Cómo sigo a los pacientes que vuelven cada pocos meses?', a: 'Una lista muestra los pacientes que llevan tiempo sin cita. Desde ahí los contactas, los pospones hasta una fecha o los descartas.' },
        { q: '¿Puedo vender bonos de sesiones?', a: 'Sí. Cada sesión se descuenta al pasar la cita y el bono lo puede usar toda la familia.' },
        { q: '¿Cumple con VeriFactu?', a: 'Sí. Cada factura lleva su QR y se envía a la AEAT desde que lo activas. Está incluido en todos los planes.' },
        { q: '¿Puedo traer mis pacientes desde otro programa o un Excel?', a: 'Sí. La migración va incluida: importamos pacientes y citas desde tu programa actual o desde un CSV o un Excel.' },
        { q: '¿Dónde se guardan las historias clínicas?', a: 'En servidores dentro de la Unión Europea, con copia diaria.' },
      ],
    },
    cta: { title: 'Prueba QuiroFlow 15 días en tu consulta de osteopatía', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  podo: {
    crumb: 'Software de podología',
    h1: 'Software de podología: agenda, fotos de evolución y stock',
    lead: 'El programa de podología para la consulta de un podólogo y para clínicas con varios gabinetes. Desde 45 € al mes.',
    checks: ['Quiropodias cortas y estudios largos en el mismo día', 'Fotos de la evolución en la ficha', 'Venta de productos con su stock'],
    problems: {
      h2: '¿Tu clínica podológica vive entre la agenda, las fotos del móvil y un Excel?',
      items: [
        ['Fotos repartidas', 'La evolución de cada lesión, en la galería del móvil y no en la ficha.'],
        ['Productos sin control', 'Cremas y plantillas que se venden en el mostrador y no cuadran con la estantería.'],
        ['Revisiones que se olvidan', 'El paciente tenía que volver en unas semanas y nadie le avisa.'],
      ],
    },
    benefits: {
      h2: 'Lo que cambia con un software para tu clínica podológica',
      items: [
        ['Cada visita, con su gabinete', 'La agenda asigna el gabinete libre al crear la cita.'],
        ['La evolución, con sus fotos', 'Fotos e informes en la ficha, con su fecha.'],
        ['Stock que cuadra', 'El producto se descuenta al venderlo, junto a la sesión.'],
        ['Pacientes que vuelven', 'Una lista de quién lleva tiempo sin cita, para escribirle.'],
        ['Menos ausencias', 'El paciente confirma la cita desde el recordatorio de WhatsApp.'],
        ['Facturas en un clic', 'Con la sesión y los productos juntos, y VeriFactu incluido.'],
      ],
    },
    tabs: {
      h2: 'Un programa de podología con todo lo que necesitas',
      label: 'Funciones para podología',
      items: [
        { label: 'Agenda online', h3: 'Agenda por gabinete', big: 'Cada visita, con su duración', text: 'Una quiropodia de veinte minutos y un estudio de una hora, en el mismo día.', points: ['Gabinete asignado solo', 'Lista de espera que rellena huecos', 'Reserva online con tu marca', 'Día, semana o todas las sedes'], link: 'Ver todas las funciones' },
        { label: 'Historia clínica', h3: 'Historia clínica de podología', big: 'La evolución de cada lesión', text: 'Tus notas de cada visita, con las fotos y los informes en la misma ficha.', points: ['Fotos e informes en PDF adjuntos', 'Anamnesis rellenada en el móvil', 'Tu propio diagrama del pie', 'Consentimiento firmado en la ficha'], link: 'Ver todas las funciones' },
        { label: 'Cobros y productos', h3: 'Cobros, productos y bonos', big: 'La sesión y la crema, en un cobro', text: 'Añades el producto al cobrar la visita y el stock se descuenta solo.', points: ['Cada producto con su IVA y su stock', 'Aviso de stock mínimo', 'Bonos que se descuentan solos', 'Caja del día que cuadra'], link: 'Ver todas las funciones' },
        { label: 'Facturación VeriFactu', h3: 'Facturas de podología con VeriFactu', big: 'La factura sale sola', text: 'Emites la factura desde la ficha, con su QR, y el paciente la tiene en su app.', points: ['Factura con su QR en un clic', 'Incluido en todos los planes', 'Sesión y productos en la misma factura', 'El paciente la descarga en la app'], link: 'Ver la facturación VeriFactu' },
        { label: 'WhatsApp', h3: 'Recordatorios por WhatsApp', big: 'Menos huecos por un olvido', text: 'El recordatorio lleva botones para confirmar o cambiar la cita.', points: ['Recordatorios que el paciente confirma', 'Bandeja compartida del equipo', 'Recepcionista con IA que reserva', 'Contesta fuera de horario'], link: 'Ver las automatizaciones' },
        { label: 'App del paciente', h3: 'App para tus pacientes', big: 'Su clínica, en su móvil', text: 'El paciente ve sus citas, su bono y sus documentos en la misma app.', points: ['Confirma o cambia su cita', 'Reserva la siguiente revisión', 'Su bono en Apple y Google Wallet', 'Paga y descarga sus facturas'], link: 'Ver todas las funciones' },
      ],
    },
    own: {
      h2: 'Tres cosas que una clínica de podología agradece',
      items: [
        ['Lo que vendes en el mostrador, con su stock', 'El stock solo se mueve con una entrada, un ajuste con motivo o una venta, así que la estantería cuadra con la lista.'],
        ['La revisión, sin depender de la memoria', 'Una lista de los pacientes que llevan tiempo sin cita, para contactarlos antes de que se vayan a otra consulta.'],
        ['La reseña de Google se pide sola', 'Tras la visita, QuiroFlow puede pedir la valoración al paciente.'],
      ],
    },
    team: {
      h2: 'Para la consulta de un podólogo y para clínicas con varios gabinetes',
      items: [
        ['Una agenda por podólogo', 'Y permisos por persona: cada uno ve lo que le toca.'],
        ['Recepción no paga', 'Solo cuenta quien pasa consulta. Recepción y administración entran gratis.'],
        ['Varias sedes en una cuenta', 'Con una agenda que las junta todas.'],
      ],
    },
    data: { h2: 'Protección de datos de tus pacientes de podología' },
    price: { h2: 'Cuánto cuesta QuiroFlow para podólogos', text: 'Desde 45 € al mes por profesional, con pacientes ilimitados y VeriFactu incluido. 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre el programa de podología',
      items: [
        { q: '¿Sirve si soy un podólogo que trabaja solo?', a: 'Sí. El plan Solo es para un profesional y una sede. Recepción y administración no pagan.' },
        { q: '¿Puedo vender productos y llevar el stock?', a: 'Sí. Cada producto tiene su IVA y su stock con un mínimo. Lo vendes junto a la sesión y el stock se descuenta solo.' },
        { q: '¿Puedo guardar fotos en la historia clínica de podología?', a: 'Sí. Adjuntas fotos e informes en PDF a la ficha del paciente y se ven ahí mismo, con su fecha y quién los subió.' },
        { q: '¿Puedo usar un diagrama del pie en mis formularios?', a: 'Sí. En el editor de formularios añades una imagen para dibujar y subes el diagrama que quieras. El paciente marca encima desde el móvil.' },
        { q: '¿Los pacientes pueden reservar cita online?', a: 'Sí. Tu clínica tiene su propia página de reservas, con la disponibilidad real de cada podólogo.' },
        { q: '¿Cumple con VeriFactu?', a: 'Sí. Cada factura lleva su QR y se envía a la AEAT desde que lo activas. Está incluido en todos los planes.' },
        { q: '¿Puedo traer mis pacientes desde otro programa o un Excel?', a: 'Sí. La migración va incluida: importamos pacientes y citas desde tu programa actual o desde un CSV o un Excel.' },
        { q: '¿Dónde se guardan las historias clínicas?', a: 'En servidores dentro de la Unión Europea, con copia diaria.' },
      ],
    },
    cta: { title: 'Prueba QuiroFlow 15 días en tu clínica de podología', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },
}

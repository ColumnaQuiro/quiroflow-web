export const es = {
  nav: {
    features: 'Funcionalidades',
    pricing: 'Precios',
    // "Comparativa" and "Migración" were internal labels -- they name the
    // artefact we built, not the job the visitor came to do. "Comparar" and
    // "Cambiar de programa" say the same thing from their side of the screen.
    comparison: 'Comparar',
    migrate: 'Cambiar de programa',
    chiro: 'Quiropráctica',
    physio: 'Fisioterapia',
    resources: 'Recursos',
    contact: 'Contacto',
    bookDemo: 'Reservar demo',
    // Shown instead of bookDemo below 640px: the logo, the ES/EN/FR toggle and
    // a full-length CTA cannot all fit on a 375px header without one of them
    // being squeezed until its text wraps.
    bookDemoShort: 'Demo',
    startTrial: 'Empezar prueba',
    startTrialShort: 'Probar',
  },

  hero: {
    // Neutral on purpose. The old badge ("Software para quiroprácticos") and
    // closing line ("Más tiempo ajustando") told every fisio, osteópata and
    // podólogo arriving from an ad or a referral that the page was not for
    // them. The vertical-specific framing now lives on /software-quiropractica
    // and /software-fisioterapia, where it earns its keyword instead of
    // excluding three quarters of the market on the root URL.
    badge: 'Software de gestión para clínicas',
    titleLine1: 'Toda tu clínica en una sola app.',
    titleLine2: 'Del primer mensaje a la revisión.',
    description: 'Los leads de tus anuncios, la recepcionista con IA que contesta y reserva, la agenda, el análisis postural, los planes de cuidado, los bonos, las facturas VeriFactu y la app de tus pacientes. Todo comparte la misma ficha, así que nada se sincroniza y nada se pierde por el camino. Para clínicas de quiropráctica, fisioterapia, osteopatía y podología.',
    ctaPrimary: 'Empezar prueba de 15 días',
    ctaSecondary: 'Reservar una demo',
    seeFeatures: 'Ver funcionalidades',
    // The risk-reversal used to be buried in the small print under Pricing,
    // which is the one place a visitor who has not scrolled will never see it.
    proof: ['15 días de prueba', 'Sin tarjeta', 'Migración incluida'],
    // The five steps of a patient's journey, which name the One app section below.
    verbs: ['Captar', 'Atender', 'Tratar', 'Cobrar', 'Fidelizar'],
  },



  video: {
    eyebrow: 'Ver el producto',
    title: 'QuiroFlow funcionando, en 90 segundos',
    description: 'Una vuelta por la agenda, los bonos y los recordatorios con datos reales de clínica — sin diapositivas.',
  },











  whatsapp: {
    eyebrow: 'WhatsApp integrado',
    title: 'Recordatorios que se confirman en un toque',
    description: 'Recordatorios automáticos con botones para confirmar o cambiar la cita en un toque, recalls para pacientes inactivos, y los mensajes que te escriben tus pacientes llegan directamente a tu bandeja en QuiroFlow — sin cambiar de app ni depender de que abran un email.',
    short: 'Recordatorios por WhatsApp con botón para confirmar o cambiar la cita, y recalls automáticos para los pacientes que hace tiempo que no vienen.',
  },

  booking: {
    eyebrow: 'Reserva online',
    title: 'Un widget de reserva en tu propio subdominio',
    description: 'Cada clínica recibe su propia página pública de reservas, con tu marca y horarios reales. Los pacientes reservan cita sin llamar, y la cita entra directamente en tu agenda.',
    short: 'Tu propia página de reservas, con tu marca y tus horarios reales. La cita entra directa en la agenda.',
  },

  // The headline feature since October 2026: it answers and books on its
  // own, and is sold on its own as well as inside Growth, Practice and Clinic.
  receptionist: {
    eyebrow: 'Nuevo · Recepcionista con IA',
    title: 'Contesta tu WhatsApp y reserva la cita, también a las once de la noche',
    description: 'La recepcionista con IA responde por WhatsApp a tus pacientes y a quien te escribe por primera vez, con lo que tú le cuentas de la clínica: precios, horarios, qué tratáis. Ofrece huecos reales de tu agenda y, cuando el paciente elige uno, reserva o mueve la cita ella sola. Tú decides cuándo contesta sola — fuera de horario, o también en horario — y cuándo solo deja un borrador para que lo apruebes. Lo que no le toca lo pasa a una persona con una nota en la conversación.',
    visual: {
      header: 'WHATSAPP · 22:47',
      patient1: 'Hola, ¿tenéis hueco esta semana para una primera visita? Tengo la espalda fatal',
      ai1: 'Hola, Laura. La primera visita cuesta 50 € e incluye la valoración y la primera sesión. Tengo el jueves a las 10:00 o el viernes a las 17:30. ¿Te encaja alguna?',
      patient2: 'El jueves a las 10',
      ai2: 'Hecho: tu primera visita queda el jueves a las 10:00 con Marta. Te llegará la confirmación por aquí.',
      booked: 'Reservada por la recepcionista IA',
      footer: 'Contestado sola, fuera de horario',
    },
  },

  waitlist: {
    eyebrow: 'Lista de espera y continuidad',
    title: 'Ningún hueco vacío ni paciente perdido a medio tratamiento',
    description: 'Cuando se cancela una cita, QuiroFlow ofrece automáticamente ese hueco al primer paciente en lista de espera, con un enlace para reservarlo al momento. Y si un paciente con un plan de tratamiento activo se retrasa respecto a su propia cadencia, te avisa antes de que deje de venir. Los planes se definen como N visitas cada M semanas, se reservan enteros de una vez y muestran semana a semana si el paciente va al día.',
    short: 'El hueco cancelado se reofrece solo, y te avisa cuando un paciente se retrasa en su plan.',
    visual: {
      canceledHeader: 'CITA CANCELADA → REOFRECIDA',
      slot: 'Jue 10:00 · Sala 2',
      canceledBadge: 'Cancelada',
      offeredTo: 'Ofrecida a María G.',
      bookedBadge: 'Reservada',
      delayedHeader: 'PLAN DE TRATAMIENTO RETRASADO',
      patient: 'Carlos R. · cada 1 semana',
      delayBadge: '12 días de retraso',
    },
  },





  data: {
    badge: 'Datos y salida',
    title: 'Tus datos son tuyos, también el día que te vayas',
    // The quiet objection to buying from a small vendor is not "does it
    // work?" but "what happens to my clinical records if this company
    // disappears or I change my mind?". Saying it out loud, including the
    // exit, defuses it; leaving it unsaid does not make it go away.
    description: 'Nos estás pidiendo que guardemos el historial clínico de tus pacientes. Lo mínimo es decirte dónde está, quién responde de él y cómo te lo llevas si un día decides irte.',
    items: [
      {
        title: 'Alojados en la Unión Europea',
        body: 'Los datos de tu clínica y de tus pacientes se alojan en servidores dentro de la UE, sin transferencias internacionales para el tratamiento ordinario.',
      },
      {
        title: 'Copias de seguridad diarias',
        body: 'Copia diaria con retención, y restauración a un punto anterior si algo se borra por error desde tu propia cuenta.',
      },
      {
        title: 'Exportación completa, cuando quieras',
        body: 'Pacientes, citas, notas clínicas, formularios y facturación se exportan en formatos abiertos (CSV y PDF) desde tu cuenta, sin pedirlo por email y sin coste. No hay puerta de salida cerrada.',
      },
      {
        title: 'Encargado del tratamiento, por contrato',
        body: 'Tu clínica sigue siendo la responsable de los datos de sus pacientes. QuiroFlow actúa como encargado del tratamiento y firma el contrato correspondiente, conforme al RGPD y a la LOPDGDD.',
      },
      {
        title: 'Doble factor al entrar',
        body: 'Cada persona puede proteger su acceso con un código de una app de autenticación, y tu clínica puede exigirlo a todo el equipo. Una contraseña robada, por sí sola, no abre ninguna ficha.',
      },
      {
        title: 'Registro de actividad',
        body: 'Quién ha abierto o cambiado cada ficha, y quién ha entrado y cuándo, queda registrado y lo consultas desde Ajustes. Y si mandas un informe por WhatsApp, va en un PDF que solo se abre con el DNI o NIE del paciente.',
      },
    ],
    note: '¿Necesitas el detalle técnico o el contrato de encargado antes de decidir? Escríbenos y te lo mandamos sin pasar por una demo.',
  },

  // Homepage IntegrationsSection: who moves the money and sends the
  // messages. See the component for the brand rules (no Meta logo,
  // never "partner" for Stripe).
  integrations: {
    badge: 'Cobros y mensajes',
    title: 'Tu dinero y tus mensajes van por proveedores oficiales',
    description: 'QuiroFlow no guarda el dinero de tus pacientes ni manda WhatsApp por atajos. Cada cosa va por un proveedor especializado, conectado a la cuenta de tu propia clínica.',
    items: [
      {
        key: 'stripe',
        title: 'Pagos con tarjeta',
        body: 'Enlaces de pago desde el chat y facturas que el paciente paga desde la app. Conectas tu propia cuenta de Stripe y el dinero llega directo a tu banco.',
      },
      {
        key: 'gocardless',
        title: 'Domiciliación bancaria',
        body: 'Cuotas y pagos recurrentes por domiciliación SEPA. Si ya domicilias con GoCardless, conectas la misma cuenta y tus pacientes no tienen que volver a firmar el mandato.',
      },
      {
        key: 'whatsapp',
        title: 'API oficial de WhatsApp Business',
        body: 'Recordatorios, mensajes y la recepcionista con IA salen por la API oficial de WhatsApp Business, desde el número de tu clínica. Nada de extensiones ni de WhatsApp Web automatizado que acaban en un número bloqueado.',
      },
    ],
    note: 'Stripe, GoCardless y WhatsApp son marcas de sus respectivos titulares. Cada proveedor cobra sus propias comisiones, aparte de la suscripción a QuiroFlow.',
  },

  comparison: {
    badge: 'Comparar',
    title: 'Cómo se compara QuiroFlow',
    subtitle: 'Sin exagerar: esto es lo que cada plataforma muestra públicamente en su propia web.',
    featureHeader: 'Funcionalidad',
    yes: 'Sí',
    notShown: 'No lo muestra públicamente',
    rows: [
      'Exportación completa de tus datos desde tu cuenta',
      'Asigna sala o camilla libre en automático',
      'Recordatorios y confirmación de cita por WhatsApp',
      'El paciente elige cuántos recordatorios recibir',
      'Reserva online 24/7 para tus pacientes',
      'Formularios digitales de intake y consentimiento',
      'Facturas legales automáticas para bonos y membresías',
      'Estadísticas de retención, conversión y valor por visita',
      'Lista de espera: reoferta automática de huecos cancelados',
      'Alerta cuando un paciente se retrasa en su plan de tratamiento',
      'Campaña automática de agradecimiento a pacientes que refieren',
      'Solicitud automática de reseña de Google tras la visita',
      'Recepcionista con IA que contesta y reserva citas',
      'Análisis postural a partir de fotos',
      'Biblioteca de ejercicios con vídeo para el paciente',
      'Precio de entrada publicado en su propia web',
    ],
    footnote: 'Comparativa elaborada a partir de la información publicada en las webs oficiales de cada proveedor, o confirmada por el propio proveedor (octubre de 2026). Un "—" indica que el proveedor no lo muestra públicamente, no que no exista — confirma directamente con cada uno antes de decidir.',
  },


  pricing: {
    badge: 'Precios',
    title: 'Precio por profesional, no por paciente',
    description: 'Pacientes ilimitados en todos los planes. Solo pagas por los profesionales que pasan consulta — recepción y administración son gratis e ilimitados.',
    monthly: 'Mensual',
    annual: 'Anual',
    annualSave: 'Ahorra un 10%',
    perMonth: '/mes',
    billedAnnually: 'facturado anualmente',
    // Was "Más elegido", which asserts a fact about customer distribution we
    // cannot yet back. "Recomendado" carries the same signal honestly.
    mostChosen: 'Recomendado',
    extraPro: 'Profesional adicional: 19 €/mes',
    extraSite: 'Sede adicional: 29 €/mes',
    growthAddOn: 'Growth (leads de Facebook e Instagram, recepcionista con IA y reseñas de Google): +39 €/mes',
    receptionistAddOn: 'Solo la recepcionista con IA: +19 €/mes',
    // The trial button now opens the real sign-up at app.quiroflow.com, and
    // the call has its own separate button. Before, both promises were on one
    // button that only ever led to a calendar.
    cta: 'Empezar prueba de 15 días',
    ctaSecondary: 'Hablar con el equipo',
    exVat: 'sin IVA',
    vatNote: 'Precios sin IVA. Se añade un 21% en la factura.',
    // VeriFactu has been free since 2026-11-20 (it used to be 7,50 €/month
    // per location from go-live). Keep in step with the app's billing.
    verifactuNote: 'VeriFactu: incluido en todos los planes, sin coste, también cuando envías de verdad a la AEAT.',
    receptionistNote: 'Recepcionista con IA: 19 €/mes (17 €/mes en anual) por sí sola, o incluida en Growth y en los planes Practice y Clinic. 1.000 respuestas al mes incluidas; las de más, a 19 € cada 1.000, solo las que uses.',
    ctaNote: '15 días de prueba. Sin tarjeta. Migración incluida.',
    anchor: {
      title: 'Con lo que cuesta un hueco perdido a la semana',
      body: 'Una cancelación que no se vuelve a llenar, a 45 € la sesión, son unos 180 € al mes. El plan Practice cuesta 99 €. La reoferta automática del hueco y el aviso de paciente retrasado existen justamente para tapar ese agujero.',
    },
    tiers: {
      solo: {
        name: 'Solo',
        for: '1 profesional, 1 sede',
        features: [
          'Pacientes ilimitados',
          'Usuarios de administración gratis e ilimitados',
          'Agenda con asignación automática de sala',
          'Reserva online en tu propia página',
          'WhatsApp: bandeja, recordatorios y plantillas',
          'Recordatorios de revisión y campañas automáticas',
          'Lista de espera y alertas de continuidad',
          'Facturación, pagos y bonos',
          'App para tu equipo y tus pacientes',
        ],
      },
      practice: {
        name: 'Practice',
        for: 'Hasta 4 profesionales, 1 sede',
        features: [
          'Todo lo de Solo',
          'Roles y permisos personalizados',
          'Informes avanzados: PVA, retención y conversión',
          'Profesionales adicionales a 19 €/mes',
          'Growth incluido: leads de tus anuncios de Facebook e Instagram, recepcionista con IA y reseñas de Google',
        ],
      },
      clinic: {
        name: 'Clinic',
        for: '6 profesionales y 2 sedes incluidos',
        features: [
          'Todo lo de Practice',
          'Multi-sede',
          'API y webhooks',
          'Migración asistida y soporte prioritario',
          'Growth incluido: leads de tus anuncios de Facebook e Instagram, recepcionista con IA y reseñas de Google',
        ],
      },
    },
  },

  faq: {
    title: 'Preguntas frecuentes',
    description: 'Las dos más caras — protección de datos y migración — primero.',
    items: [
      {
        q: '¿Cómo se tratan los datos de mis pacientes?',
        a: 'Conforme al RGPD y a la LOPDGDD. Tu clínica sigue siendo la responsable de los datos de sus pacientes y QuiroFlow actúa como encargado del tratamiento, firmando el contrato correspondiente con cada clínica. Los datos se alojan en servidores dentro de la Unión Europea.',
      },
      {
        q: '¿Puedo migrar desde el programa que uso ahora?',
        a: 'Sí, y suele hacerse en un fin de semana. Pacientes y citas se importan desde el export de tu programa actual; cuando el sistema de origen lo permite, notas clínicas, planes de tratamiento, pagos y formularios se sincronizan por API. Si vienes de un Excel o de un programa sin exportación estándar, importas por CSV mapeando tus propias columnas. La migración está incluida, no se factura aparte.',
      },
      {
        q: '¿Y si un día quiero irme? ¿Puedo llevarme mis datos?',
        a: 'Sí, y sin pedir permiso. Pacientes, citas, notas clínicas, formularios y facturación se exportan en CSV y PDF desde tu propia cuenta, cuando quieras y sin coste. Preferimos decirlo antes de que lo preguntes.',
      },
      {
        q: '¿Qué hace la recepcionista con IA y cuánto cuesta?',
        a: 'Contesta los WhatsApp de tus pacientes y de quien te escribe por primera vez, con la información que tú le das de la clínica y los huecos reales de tu agenda, y reserva o mueve la cita cuando el paciente elige una hora. Tú eliges si contesta sola (fuera de horario, o también en horario) o si deja borradores para que los apruebes, y lo que no le corresponde lo pasa a una persona. Cuesta 19 €/mes (17 €/mes en anual) e incluye 1.000 respuestas al mes; las de más, a 19 € cada 1.000, pagando solo las que uses, y puedes ponerle un límite mensual. Está incluida en Growth y en los planes Practice y Clinic.',
      },
      {
        q: '¿QuiroFlow está preparado para VeriFactu?',
        a: 'Sí. Cada factura lleva su QR, se encadena con la anterior y se envía a la AEAT automáticamente. Puedes enviar con el certificado de tu clínica o autorizar a QuiroFlow para que envíe por ti. Empiezas en modo de pruebas y pasas a envío real el día que elijas. Está incluido en todos los planes, sin coste.',
      },
      {
        q: '¿Hay app para el móvil?',
        a: 'Sí, para iPhone, iPad y Android. Tu equipo tiene la agenda, las fichas, los cobros y la bandeja en el móvil, y tus pacientes usan la misma app para confirmar sus citas, pagar y hacer sus ejercicios. Está incluida en todos los planes.',
      },
      {
        q: '¿Sirve si no soy quiropráctico?',
        a: 'Sí. QuiroFlow se usa en clínicas de quiropráctica, fisioterapia, osteopatía y podología. Los tipos de sesión, las salas, los formularios y los planes de tratamiento los defines tú, así que la herramienta se adapta a cómo trabajas en lugar de imponerte un flujo.',
      },
      {
        q: '¿Qué incluye la prueba de 15 días?',
        a: 'El producto entero, sin recortes y sin tarjeta. Si durante la prueba decides quedarte, migramos tus datos antes de que empieces a pagar.',
      },
      {
        q: '¿Cómo se cuentan los profesionales del precio?',
        a: 'Solo cuentan los profesionales que pasan consulta. Recepción, administración y dirección son usuarios gratis e ilimitados en todos los planes, y los pacientes no se cuentan nunca.',
      },
    ],
  },

  capture: {
    title: '¿Todavía no quieres una demo?',
    description: 'Te enviamos los precios y un resumen de funcionalidades por email, y lo miras con calma. Sin llamadas y sin compromiso.',
    emailLabel: 'Tu email',
    clinicLabel: 'Nombre de tu clínica (opcional)',
    consentBefore: 'He leído y acepto la',
    consentLink: 'política de privacidad',
    button: 'Enviar',
    sending: 'Enviando...',
    success: 'Recibido. Te escribimos en menos de 24 horas.',
    error: 'No hemos podido enviarlo. Inténtalo de nuevo o escríbenos directamente.',
  },



  resources: {
    badge: 'Recursos',
    title: 'Recursos para gestionar una clínica',
    description: 'Guías prácticas sobre agenda, retención, bonos y protección de datos en clínicas de terapia manual. Sin relleno.',
    empty: {
      title: 'Todavía no hay nada publicado',
      body: 'Estamos escribiendo las primeras guías. Déjanos tu email y te avisamos cuando salga la primera — es el mismo formulario con el que te mandamos los precios.',
    },
    readMore: 'Leer',
    backToList: 'Volver a Recursos',
    publishedOn: 'Publicado el',
    readingTime: 'min de lectura',
  },





  // Landing de campaña para el ángulo de automatizaciones. Las secciones de
  // producto reutilizan receptionist/whatsapp/waitlist/booking en vez de
  // duplicar texto: si cambia la funcionalidad, cambia en un sitio.
  automatizaciones: {
    badge: 'Automatizaciones',
    title: 'Tu clínica contesta, recuerda y recupera pacientes sola',
    description: 'La recepcionista con IA responde tu WhatsApp y reserva la cita, los recordatorios se confirman en un toque, el hueco que se cancela se reofrece solo y te avisa cuando un paciente se retrasa en su plan. Tú estás en la camilla, no en el móvil.',
    ctaPrimary: 'Empezar prueba de 15 días',
    ctaSecondary: 'Reservar una demo',
    seeFeatures: 'Ver cómo funciona',
    sectionTitle: 'Las cuatro cosas que dejas de hacer a mano',
    edge: {
      title: 'Qué cambia en la semana de una clínica',
      description: 'No es "ahorrar tiempo" en abstracto. Son cuatro agujeros concretos que se tapan solos.',
      items: [
        {
          title: 'El WhatsApp de las 23:00',
          body: 'Quien te escribe fuera de horario recibe respuesta, huecos reales de tu agenda y la cita reservada. No espera a mañana — y mañana no se ha ido a otra clínica.',
        },
        {
          title: 'La cancelación de última hora',
          body: 'Una sesión que no se vuelve a llenar, a 45 € la sesión, son unos 180 € al mes. El hueco se ofrece solo al primero de la lista de espera, con enlace para reservarlo al momento.',
        },
        {
          title: 'El paciente que deja de venir',
          body: 'Si alguien con un plan activo se retrasa respecto a su propia cadencia, te avisa antes de que desaparezca. No dos meses después, cuando ya no vuelve.',
        },
        {
          title: 'Las llamadas para confirmar',
          body: 'Los recordatorios llevan botón para confirmar o cambiar la cita. Lo que el paciente responde entra en la agenda sin que nadie lo teclee.',
        },
      ],
    },
    faq: {
      title: 'Preguntas sobre las automatizaciones',
      items: [
        {
          q: '¿La recepcionista con IA puede cancelar una cita?',
          a: 'Sí, si la dejas gestionar citas: reserva, mueve y cancela la cita que el paciente le pide. Lo que no le toca lo pasa a una persona, con una nota en la conversación para que sepa por dónde iba.',
        },
        {
          q: '¿Contesta siempre o solo fuera de horario?',
          a: 'Lo decides tú. Puede contestar sola siempre, solo fuera de horario, o limitarse a dejar un borrador para que lo apruebes antes de que salga.',
        },
        {
          q: '¿Qué sabe decir de mi clínica?',
          a: 'Lo que tú le cuentes: precios, horarios, qué tratáis y qué no. Los huecos que ofrece son los reales de tu agenda, no inventados.',
        },
        {
          q: '¿Está todo incluido en el precio?',
          a: 'Los recordatorios por WhatsApp, la lista de espera y los avisos de plan de tratamiento están en todos los planes. La recepcionista con IA va incluida en los planes Practice y Clinic; en Solo la añades con el add-on Growth, 39 €/mes + IVA, o sola por 19 €/mes + IVA.',
        },
      ],
    },
    cta: {
      title: 'Pruébalo con tu propia agenda',
      description: '15 días, sin tarjeta y con la migración incluida. Si no te encaja, no has perdido nada.',
      button: 'Empezar prueba de 15 días',
      buttonSecondary: 'Reservar una demo',
    },
  },

  errorPage: {
    notFoundTitle: 'Página no encontrada',
    notFoundHeading: 'Esta página no existe',
    notFoundBody: 'Puede que el enlace esté mal escrito o que la página se haya movido. Desde el inicio llegas a todo lo demás.',
    genericTitle: 'Algo ha fallado',
    genericHeading: 'Algo ha fallado',
    genericBody: 'No hemos podido cargar esta página. Prueba de nuevo en un momento o vuelve al inicio.',
    home: 'Ir al inicio',
  },

  footer: {
    productTitle: 'Producto',
    sectorsTitle: 'Por especialidad',
    companyTitle: 'Empresa',
    features: 'Funcionalidades',
    automations: 'Automatizaciones',
    pricing: 'Precios',
    comparison: 'Comparar',
    migrate: 'Cambiar de programa',
    chiro: 'Quiropráctica',
    physio: 'Fisioterapia',
    osteo: 'Osteopatía',
    podo: 'Podología',
    resources: 'Recursos',
    copyright: '© 2026 QuiroFlow. Todos los derechos reservados.',
    privacy: 'Política de privacidad',
    terms: 'Aviso legal',
    verifactu: 'Declaración responsable VERI*FACTU',
    verifactuGuide: 'VERI*FACTU para clínicas',
    cookiePolicy: 'Política de cookies',
    cookies: 'Preferencias de cookies',
  },

  consent: {
    title: 'Cookies',
    body: 'Usamos cookies necesarias para que la web funcione y, solo si nos das permiso, cookies de Google para medir si nuestros anuncios acaban en una demo. Rechazarlas no limita nada de la web.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    settings: 'Configurar',
    save: 'Guardar preferencias',
    always: 'Siempre activas',
    necessaryTitle: 'Necesarias',
    necessaryBody: 'Imprescindibles para que la web funcione y recuerde tu elección de cookies.',
    adsTitle: 'Publicidad',
    adsBody: 'Google Ads. Nos permite saber qué anuncios terminan en una demo o en una solicitud de precios.',
    analyticsTitle: 'Analítica',
    analyticsBody: 'Medición agregada del uso de la web para saber qué páginas funcionan y cuáles no.',
  },

  mockups: {
    calendar: {
      weekLabel: 'Semana laboral',
      dateRange: '1 – 5 sept',
      days: ['LUN', 'MAR', 'MIÉ'],
      types: {
        // Neutral by default; the per-vertical pages pass their own label for
        // the primary appointment type (see quiropractica/fisioterapia.mockups).
        ajuste: 'Sesión',
        primeraVisita: '1ª visita',
        revision: 'Revisión',
        cancelada: 'Cancelada',
      },
    },
    whatsapp: {
      reminderHeader: 'RECORDATORIO AUTOMÁTICO',
      reminderMessage: 'Hola Ana 👋 Te recordamos tu cita mañana a las 10:00 con Marta.',
      confirmBtn: '✅ Confirmar asistencia',
      rescheduleBtn: '🔁 Cambiar cita',
      confirmedReply: 'Confirmado ✅',
      inboundHeader: 'MENSAJE ENTRANTE → BANDEJA QUIROFLOW',
      inboundMessage: '¿Puedo llevar a mi hijo a la misma cita?',
    },
    booking: {
      label: 'RESERVA ONLINE · tuclinica.quiroflow.com',
      practitioners: [
        { initials: 'AT', name: 'Ana Torres', avail: 'Disponible lunes a viernes' },
        { initials: 'MR', name: 'Marco Ruiz', avail: 'Disponible martes y jueves' },
      ],
    },
  },
}

export type Messages = typeof es

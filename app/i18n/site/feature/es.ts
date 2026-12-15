// Copy of the feature pages (components/ft). One block per page with the
// same shape, plus what they share; the rest of the shared words (home,
// buttons, screen descriptions) are specialty.common. The search each page
// answers leads its h1; the variants people also type go in the h2s and the
// questions.
//
// Every claim here was checked against the product's code on 15 Dec 2026.
// What the product does not do is said as such (no card terminal, no phone
// calls, no SMS) rather than left out.
//
// vue-i18n reserves @ { } | in messages: none of these strings may use them.
export const featureEs = {
  common: {
    functions: 'Funciones',
    others: 'Otras funciones',
    names: {
      agenda: 'Agenda online',
      recordatorios: 'Recordatorios por WhatsApp',
      recepcionista: 'Recepcionista con IA',
      historia: 'Historia clínica digital',
      bonos: 'Bonos y membresías',
      app: 'App del paciente',
      verifactu: 'Facturación VeriFactu',
      automatizaciones: 'Automatizaciones',
    },
    see: {
      agenda: 'Ver la agenda online',
      recordatorios: 'Ver los recordatorios por WhatsApp',
      recepcionista: 'Ver la recepcionista con IA',
      historia: 'Ver la historia clínica',
      bonos: 'Ver bonos y cobros',
      app: 'Ver la app del paciente',
    },
    alts: {
      inicio: 'El inicio de la app del paciente, con su próxima cita, la lista de espera y las sesiones que le quedan',
      citas: 'Las citas de una paciente en la app, con el botón para confirmar su asistencia',
      midia: 'El día de un profesional en la app del equipo',
      recepcionista: 'Una conversación de WhatsApp en la que la recepcionista con IA cambia una cita y la confirma',
      automatizacion: 'El editor de automatizaciones con un flujo de mensajes y esperas',
    },
  },

  agenda: {
    crumb: 'Agenda online',
    h1: 'Agenda online para clínicas, con salas y lista de espera',
    lead: 'La agenda de citas de toda la clínica en una pantalla, con reserva online para tus pacientes. Incluida en todos los planes, desde 45 € al mes.',
    checks: ['Cada cita, con su sala o su camilla', 'Lista de espera que ofrece el hueco cancelado', 'Reserva online con tu marca, a cualquier hora'],
    benefits: {
      h2: 'Una agenda de citas online que te quita llamadas',
      items: [
        ['Menos llamadas para cuadrar citas', 'El paciente reserva o cambia su cita sin llamar, con tus horarios reales.'],
        ['Menos huecos vacíos', 'Cuando alguien cancela, la lista de espera recibe el hueco con un enlace.'],
        ['Sabes quién está dónde', 'Llegó, en sala, en caja: el estado de cada visita, de un vistazo.'],
      ],
    },
    features: {
      h2: 'Lo que incluye el software de citas online',
      items: [
        ['Salas y camillas', 'Una columna por sala. En la reserva online, la sala libre se asigna sola.'],
        ['Lista de espera', 'Uno a uno con plazo, o a todos a la vez: se lo queda quien lo pide primero.'],
        ['Reserva online', 'Tu página de reservas, con tu logo, tu color y tus tipos de cita.'],
        ['Día, semana y mes', 'Y el día de todas las sedes juntas en una pantalla.'],
        ['Citas que se repiten', 'Cada día, semana o mes, o el plan de cuidados entero de una vez.'],
        ['Varias plazas y clases', 'Más de un paciente en la misma hora, y clases con su lista de espera.'],
      ],
    },
    how: {
      h2: 'Cómo funciona la agenda de tu clínica',
      steps: [
        ['Defines horarios, salas y tipos de cita', 'Cada profesional con su horario por sede, y los festivos de tu comunidad ya cargados.'],
        ['El paciente reserva o lo apuntas tú', 'Desde tu página de reservas, desde la app o en recepción.'],
        ['Le llega la confirmación y el recordatorio', 'Por WhatsApp o por email.'],
        ['Si alguien cancela, el hueco se ofrece', 'La lista de espera recibe un enlace para quedárselo.'],
      ],
    },
    specialties: {
      h2: 'Una agenda para cada tipo de clínica',
      items: {
        fisio: 'Agenda para fisioterapeutas, con box o camilla en cada sesión.',
        quiro: 'Muchas visitas cortas al día, con el estado de cada una.',
        osteo: 'Sesiones largas con su sala y las revisiones en su fecha.',
        podo: 'Agenda por gabinete, con las revisiones periódicas.',
      },
    },
    price: { h2: 'Cuánto cuesta la agenda online', text: 'Va incluida en todos los planes, con la reserva online y la lista de espera. Desde 45 € al mes, con 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre la agenda de citas online',
      items: [
        { q: '¿Los pacientes pueden reservar su cita online?', a: 'Sí. Cada clínica tiene su página de reservas, con su logo y su color, en español, inglés y francés. El paciente elige tipo de cita, profesional y hora, y la cita entra en la agenda al momento.' },
        { q: '¿Puedo pedir un pago al reservar?', a: 'Sí. Puedes pedir el pago entero o una señal al reservar online. Si no se paga, la hora vuelve a quedar libre.' },
        { q: '¿Cómo se asignan las salas o las camillas?', a: 'En la reserva online y en la app, la cita se queda con la primera sala libre. En recepción creas la cita en la columna de la sala que quieras, y puedes cambiarla después.' },
        { q: '¿Cómo funciona la lista de espera?', a: 'Apuntas a quien quiere venir antes. Si lo activas, cuando una cita se cancela el hueco se ofrece solo, por WhatsApp o email, con un enlace personal para quedárselo.' },
        { q: '¿Sirve para una clínica con varias sedes?', a: 'Sí. Cada sede tiene sus horarios y sus salas, y puedes ver el día de todas juntas.' },
        { q: '¿Se sincroniza con Google Calendar?', a: 'No. El paciente puede añadir su cita al calendario del móvil, y el equipo lleva la agenda en la app de QuiroFlow.' },
        { q: '¿Puedo traer mis citas desde otro programa?', a: 'Sí. La migración va incluida: importamos pacientes y citas desde tu programa actual o desde un CSV o un Excel.' },
      ],
    },
    cta: { title: 'Prueba la agenda online 15 días en tu clínica', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  recordatorios: {
    crumb: 'Recordatorios por WhatsApp',
    h1: 'Recordatorio de citas por WhatsApp para clínicas',
    lead: 'El recordatorio sale solo, desde el número de tu clínica, y el paciente confirma respondiendo. Incluido en todos los planes.',
    checks: ['Desde el WhatsApp de tu clínica', 'La cita confirmada se marca sola en la agenda', 'También por email, para quien no usa WhatsApp'],
    benefits: {
      h2: 'Recordatorios de citas por WhatsApp que se contestan',
      items: [
        ['Menos ausencias por un olvido', 'El aviso llega donde el paciente ya mira: su WhatsApp.'],
        ['Nadie llama para confirmar', 'El paciente responde y la cita queda confirmada en la agenda.'],
        ['Las cancelaciones llegan a tiempo', 'Si cancela, la hora queda libre y se puede ofrecer a la lista de espera.'],
      ],
    },
    features: {
      h2: 'Lo que hace cada mensaje de recordatorio de cita',
      items: [
        ['Confirmar', 'El paciente responde o pulsa el botón y la cita pasa a confirmada.'],
        ['Cambiar', 'La cita queda marcada en la agenda para que recepción le busque otra hora.'],
        ['Cancelar', 'La cita se cancela, el profesional recibe el aviso y el hueco queda libre.'],
        ['Tus plantillas', 'Editas el texto y, si quieres, le añades botones de respuesta.'],
        ['En su idioma', 'Cada paciente recibe la plantilla del idioma que tiene en su ficha.'],
        ['Bandeja compartida', 'Las respuestas llegan a una bandeja del equipo, con notas y asignación.'],
      ],
    },
    how: {
      h2: 'Cómo funciona el recordatorio de citas por WhatsApp',
      steps: [
        ['Conectas el número de tu clínica', 'Con la cuenta de WhatsApp Business de tu clínica. Puedes seguir usando la app en el móvil.'],
        ['Eliges cuándo sale', 'De uno a siete días antes de la cita, a las 10:00.'],
        ['Añades los que quieras', 'El mismo día a las 9:00 o unas horas antes, con una automatización.'],
        ['El paciente contesta', 'Y la agenda refleja si confirma, quiere cambiar o cancela.'],
      ],
    },
    specialties: {
      h2: 'Recordatorios para cada tipo de clínica',
      items: {
        fisio: 'Menos sesiones perdidas a mitad de un tratamiento.',
        quiro: 'Recordatorio de cada visita del plan de cuidados.',
        osteo: 'Aviso de la revisión cuando toca volver.',
        podo: 'Recordatorio de la revisión periódica.',
      },
    },
    price: { h2: 'Cuánto cuestan los recordatorios por WhatsApp', text: 'Van incluidos en todos los planes, junto con las automatizaciones. Desde 45 € al mes, con 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre el mensaje de recordatorio de cita',
      items: [
        { q: '¿Desde qué número se envían los recordatorios?', a: 'Desde el número de WhatsApp de tu clínica, conectado con tu cuenta de WhatsApp Business. Puedes seguir usando la app de WhatsApp Business en el móvil con el mismo número.' },
        { q: '¿Qué pasa cuando el paciente confirma?', a: 'La cita aparece como confirmada en la agenda. Si pide cambiarla, queda marcada para que recepción le busque otra hora. Si cancela, la cita se cancela y el profesional recibe el aviso.' },
        { q: '¿Cuándo se envía el recordatorio?', a: 'Eliges entre uno y siete días antes de la cita. Puedes añadir más avisos, como uno el mismo día por la mañana, con una automatización.' },
        { q: '¿Y si el paciente no usa WhatsApp?', a: 'El recordatorio puede salir también por email. Cada canal se activa por separado. No enviamos SMS.' },
        { q: '¿Puedo cambiar el texto del mensaje?', a: 'Sí. Editas tus plantillas, en español e inglés, y puedes añadirles botones para confirmar, cambiar o cancelar.' },
        { q: '¿Qué otros mensajes puede enviar sola la clínica?', a: 'La confirmación al reservar va de serie. Con las automatizaciones añades, entre otros, el mensaje tras una ausencia, el aviso a quien se fue sin próxima cita, la felicitación de cumpleaños y la petición de reseña.' },
      ],
    },
    cta: { title: 'Prueba los recordatorios por WhatsApp 15 días en tu clínica', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  recepcionista: {
    crumb: 'Recepcionista con IA',
    h1: 'Recepcionista IA para clínicas: contesta y reserva por WhatsApp',
    lead: 'Una recepcionista virtual que responde con tus precios y tus horarios, mira la agenda y reserva la cita. 19 € al mes, o incluida en Practice y Clinic.',
    checks: ['Reserva, cambia y cancela citas en tu agenda', 'Contesta fuera de horario', 'Lo delicado lo pasa a una persona'],
    benefits: {
      h2: 'Una recepcionista virtual que no deja mensajes sin contestar',
      items: [
        ['Los mensajes de la noche, contestados', 'Quien escribe fuera de horario tiene respuesta y, si quiere, cita.'],
        ['Recepción atiende a quien está delante', 'Las preguntas de precios, horarios y huecos se contestan solas.'],
        ['Tú decides cuánto hace', 'Que envíe sola, o que te deje el borrador para que lo apruebes.'],
      ],
    },
    features: {
      h2: 'Lo que hace esta IA para clínicas',
      items: [
        ['Contesta con tus datos', 'Precios de tus tipos de cita y bonos, horarios y lo que tú le cuentes de la clínica.'],
        ['Reserva en tu agenda', 'Busca huecos libres, los ofrece y reserva. También a pacientes nuevos.'],
        ['Cambia y cancela', 'Mueve la cita o la cancela, y apunta en la lista de espera.'],
        ['Pasa el relevo', 'Avisa al equipo según tus reglas y calla cuando contestas tú.'],
        ['Entiende audios', 'Transcribe las notas de voz y las contesta.'],
        ['WhatsApp y más', 'También Instagram, Messenger y el chat de tu web.'],
      ],
    },
    how: {
      h2: 'Cómo funciona el chatbot para clínicas que reserva citas',
      steps: [
        ['Le cuentas lo que tiene que saber', 'Con una entrevista o leyendo tu web. Precios y horarios los toma de QuiroFlow.'],
        ['Eliges cuándo contesta sola', 'Fuera de horario, también en horario, o solo borradores para aprobar.'],
        ['Contesta y reserva', 'Responde en el idioma en que le escriben, entre los que tú elijas.'],
        ['Ves lo que ha hecho', 'Cada conversación en la bandeja, y un informe con sus respuestas y sus reservas.'],
      ],
    },
    specialties: {
      h2: 'Una recepcionista con IA para cada tipo de clínica',
      items: {
        fisio: 'Da hora para la primera sesión y dice lo que cuesta un bono.',
        quiro: 'Reserva la primera visita y mueve las del plan de cuidados.',
        osteo: 'Contesta mientras estás en una sesión larga.',
        podo: 'Da hora para la revisión y contesta sobre precios.',
      },
    },
    price: { h2: 'Cuánto cuesta la recepcionista con IA', text: '19 € al mes (17 € en anual), con 1.000 respuestas al mes. Va incluida en Growth, Practice y Clinic. Las respuestas de más, a 19 € cada 1.000, solo las que uses, y puedes ponerle un límite. Precios sin IVA.' },
    faq: {
      h2: 'Preguntas frecuentes sobre la recepcionista virtual',
      items: [
        { q: '¿Qué es una recepcionista con IA?', a: 'Es un asistente que contesta los mensajes de tus pacientes con los datos de tu clínica y que puede reservar, cambiar o cancelar citas en tu agenda. No sustituye a tu equipo: le pasa las conversaciones que no debe llevar sola.' },
        { q: '¿Por dónde contesta?', a: 'Por el WhatsApp de tu clínica, y también por Instagram, Facebook Messenger y el chat de tu web. No atiende llamadas de teléfono.' },
        { q: '¿De dónde saca los precios y los horarios?', a: 'De tu cuenta de QuiroFlow: los tipos de cita, los bonos y el horario de cada profesional. Lo demás se lo cuentas tú en una ficha que puedes cambiar cuando quieras.' },
        { q: '¿Qué pasa si no sabe contestar o es algo delicado?', a: 'Pasa la conversación a una persona según las reglas que tú pongas, con un aviso al equipo. Ante una señal de alarma no da consejo médico: lo pasa al profesional. No diagnostica ni promete resultados.' },
        { q: '¿Puedo revisar lo que escribe antes de que lo envíe?', a: 'Sí. Hay un modo en el que solo prepara borradores para que los apruebes. Y si contestas tú en una conversación, se calla en ella durante una hora.' },
        { q: '¿En qué idiomas contesta?', a: 'En el idioma del último mensaje del paciente, entre los que actives: español, catalán, euskera, gallego, inglés, francés, portugués, alemán e italiano.' },
        { q: '¿Cuánto cuesta la recepcionista con IA?', a: '19 € al mes (17 € en anual) con 1.000 respuestas, o incluida en Growth, Practice y Clinic. Las de más, a 19 € cada 1.000, solo las que uses, y puedes ponerle un límite.' },
      ],
    },
    cta: { title: 'Prueba la recepcionista con IA 15 días en tu clínica', line: 'Sin tarjeta. La prueba incluye 200 respuestas de la recepcionista.' },
  },

  historia: {
    crumb: 'Historia clínica digital',
    h1: 'Historia clínica digital para clínicas: notas, formularios y firma',
    lead: 'La historia clínica de cada paciente en su ficha: notas con tus plantillas, formularios firmados en el móvil y documentos. Incluida en todos los planes.',
    checks: ['Plantillas de nota con tus propios campos', 'Formularios y consentimientos firmados en el móvil', 'Fotos, pruebas y documentos en la ficha'],
    benefits: {
      h2: 'Un software de historia clínica sin papel',
      items: [
        ['Notas en menos tiempo', 'La nota parte de tu plantilla, de lo que el paciente contestó o de la nota anterior.'],
        ['Nada que escanear', 'El paciente rellena y firma antes de venir, y queda en su ficha.'],
        ['Todo en la misma ficha', 'Notas, formularios, documentos, plan y cobros del paciente, juntos.'],
      ],
    },
    features: {
      h2: 'Lo que incluye el programa de historias clínicas',
      items: [
        ['Plantillas de nota', 'Creas las tuyas con los campos que usas y las unes a cada tipo de cita.'],
        ['Nota S/O/A/P', 'Lista para usar cuando la visita no tiene plantilla.'],
        ['Formularios y consentimientos', 'Se envían por WhatsApp o email y se firman con el dedo.'],
        ['Diagrama corporal', 'El paciente dibuja sobre una imagen dónde le duele.'],
        ['Documentos y fotos', 'Radiografías, informes y fotos, arrastrando el archivo a la ficha.'],
        ['Postura comparada', 'Fotos de frente, de lado y de espalda, comparadas entre dos fechas.'],
      ],
    },
    how: {
      h2: 'Cómo funciona la historia clínica digital',
      steps: [
        ['Preparas tus plantillas', 'Las de nota y las de formulario. Para los formularios, la IA te hace un primer borrador.'],
        ['El paciente rellena y firma', 'Recibe el formulario por WhatsApp o email, o lo rellena en la clínica.'],
        ['Escribes la nota de la visita', 'Una por visita, con lo que el paciente ya contestó.'],
        ['Compartes lo que haga falta', 'Los informes y documentos que el paciente ve en su app.'],
      ],
    },
    specialties: {
      h2: 'Una historia clínica para cada especialidad',
      items: {
        fisio: 'Historia clínica de fisioterapia: valoración inicial y evolución sesión a sesión.',
        quiro: 'Hallazgos por vértebra en la nota de cada ajuste.',
        osteo: 'Anamnesis y diagrama corporal antes de la primera visita.',
        podo: 'Historia clínica de podología, con fotos de la evolución.',
      },
    },
    price: { h2: 'Cuánto cuesta la historia clínica digital', text: 'Va incluida en todos los planes, con pacientes ilimitados. Desde 45 € al mes, con 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre la historia clínica digital',
      items: [
        { q: '¿Qué es una historia clínica digital?', a: 'Es el registro de la atención a un paciente guardado en un programa en vez de en papel: sus datos, las notas de cada visita, los formularios y consentimientos firmados y sus documentos.' },
        { q: '¿Puedo crear mis propias plantillas de nota?', a: 'Sí. Las montas con los campos que usas y las unes a los tipos de cita que quieras. Un campo puede venir ya relleno con la respuesta de un formulario o con la nota anterior.' },
        { q: '¿Cómo firma el paciente un consentimiento?', a: 'Con el dedo, en su móvil, desde un enlace que recibe por WhatsApp o email, o en la clínica. El formulario firmado queda en su ficha, y puedes ponerle caducidad para que te avise.' },
        { q: '¿Quién puede ver la historia de un paciente?', a: 'Quien tú decidas: cada persona del equipo tiene sus permisos. Queda un registro de quién abre o cambia cada ficha, y puedes exigir el acceso en dos pasos.' },
        { q: '¿Dónde se guardan las historias clínicas?', a: 'En servidores dentro de la Unión Europea, con copia diaria.' },
        { q: '¿Puedo exportar la historia de un paciente?', a: 'Sí. Descargas la historia clínica completa de un paciente en un PDF, y los datos de tus pacientes y citas en CSV, sin coste.' },
        { q: '¿Se pueden dictar las notas?', a: 'QuiroFlow no escribe ni dicta las notas por ti. En el móvil puedes usar el dictado del teclado.' },
      ],
    },
    cta: { title: 'Prueba la historia clínica digital 15 días en tu clínica', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  bonos: {
    crumb: 'Bonos y membresías',
    h1: 'Bonos de fisioterapia y membresías, con cada sesión descontada en caja',
    lead: 'Vendes el bono una vez y cada sesión se descuenta al cobrar la visita. Para fisioterapia, quiropráctica, osteopatía y podología. Incluido en todos los planes.',
    checks: ['Sesiones restantes a la vista, también para el paciente', 'Un bono para toda la familia', 'Membresías que se cobran solas'],
    benefits: {
      h2: 'Un programa de bonos de sesiones que cuadra',
      items: [
        ['Bonos sin libreta', 'Cada sesión queda descontada al cobrar, y ves cuántas quedan.'],
        ['Cobros sin perseguir', 'La cuota se cobra sola y lo pendiente se manda con un enlace de pago.'],
        ['Caja que cuadra', 'Cierras el día con lo cobrado por cada método.'],
      ],
    },
    features: {
      h2: 'Bonos, membresías y cobros para tu clínica',
      items: [
        ['Bonos de sesiones', 'De las sesiones que quieras, con caducidad si la necesitas y pago a plazos.'],
        ['Bono compartido', 'Lo usa toda la familia, cada uno desde su ficha.'],
        ['Membresías', 'Cuotas periódicas cobradas con la cuenta de Stripe de tu clínica.'],
        ['Domiciliación SEPA', 'Recibos por banco, con tu cuenta de GoCardless.'],
        ['Enlace de pago', 'Por WhatsApp o email; el paciente paga con tarjeta.'],
        ['Productos con stock', 'Vendes en la misma caja y te avisa cuando queda poco.'],
      ],
    },
    how: {
      h2: 'Cómo funcionan los bonos de sesiones',
      steps: [
        ['Creas tus bonos', 'Con sus sesiones, su precio y, si quieres, su caducidad.'],
        ['Lo vendes en caja', 'El cobro queda en la ficha y la factura sale con él.'],
        ['Cada visita descuenta una sesión', 'Al cobrar, el bono del paciente ya viene elegido.'],
        ['El paciente ve lo que le queda', 'En su app, y en Apple Wallet o Google Wallet.'],
      ],
    },
    specialties: {
      h2: 'Bonos y cobros para cada tipo de clínica',
      items: {
        fisio: 'Bonos de fisioterapia de las sesiones que quieras.',
        quiro: 'Bonos y cuotas mensuales para planes de cuidado largos.',
        osteo: 'Bonos de pocas sesiones y cobro por visita.',
        podo: 'Cobro por visita y venta de productos con stock.',
      },
    },
    price: { h2: 'Cuánto cuestan los bonos y los cobros', text: 'Van incluidos en todos los planes, y QuiroFlow no se queda comisión de lo que cobras. Stripe y GoCardless aplican sus propias tarifas. Desde 45 € al mes.' },
    faq: {
      h2: 'Preguntas frecuentes sobre los bonos de fisioterapia y las membresías',
      items: [
        { q: '¿Cómo funcionan los bonos de sesiones?', a: 'Creas bonos del número de sesiones que quieras. Al cobrar la visita, el bono del paciente viene ya elegido y se descuenta una sesión. Si la visita se cancela, la sesión vuelve al bono.' },
        { q: '¿Puede usar un bono toda la familia?', a: 'Sí. Un bono compartido lo usan las personas de la familia que tú unas, cada una desde su ficha.' },
        { q: '¿Los bonos pueden caducar?', a: 'Si quieres, sí. La caducidad cuenta desde la venta o desde la primera sesión, como tú elijas.' },
        { q: '¿Qué diferencia hay entre un bono y una membresía?', a: 'El bono es un número de sesiones pagadas por adelantado. La membresía es una cuota periódica que se cobra sola, con tarjeta a través de Stripe o por domiciliación bancaria.' },
        { q: '¿Se puede devolver un bono?', a: 'Sí. Lo devuelves desde la ficha del paciente y la factura rectificativa se genera sola.' },
        { q: '¿Puedo cobrar con datáfono?', a: 'QuiroFlow no se conecta al datáfono: cobras con el tuyo y apuntas el pago con su método, como tarjeta, efectivo o Bizum. Los pagos online van por Stripe.' },
        { q: '¿QuiroFlow cobra comisión por los pagos?', a: 'No. Los pagos con tarjeta van a la cuenta de Stripe de tu clínica y las domiciliaciones a tu cuenta de GoCardless, cada uno con sus tarifas.' },
      ],
    },
    cta: { title: 'Prueba los bonos y las membresías 15 días en tu clínica', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },

  app: {
    crumb: 'App del paciente',
    h1: 'App para pacientes: citas, ejercicios y pagos de tu clínica',
    lead: 'La app que tus pacientes llevan en el móvil, para iPhone y Android. Incluida en todos los planes.',
    checks: ['Reservan o cambian su cita sin llamar', 'Ejercicios para casa con vídeo', 'Pagos, facturas y su bono en Wallet'],
    benefits: {
      h2: 'Una app para los pacientes de tu clínica',
      items: [
        ['Menos llamadas', 'El paciente mira su cita, la cambia o reserva otra sin llamar.'],
        ['Tratamientos que se siguen', 'Ve sus ejercicios y marca los que hace.'],
        ['Cobros más fáciles', 'Paga lo pendiente y descarga sus facturas.'],
      ],
    },
    features: {
      h2: 'Lo que el paciente hace desde la app',
      items: [
        ['Sus citas', 'Reserva, cambia o cancela, según lo que tú permitas.'],
        ['Ejercicios y hábitos', 'Con vídeo o foto, y recordatorios en el móvil.'],
        ['Pagos y facturas', 'Paga con tarjeta y descarga cada factura en PDF.'],
        ['Su bono en Wallet', 'En Apple Wallet y Google Wallet, con las sesiones que le quedan.'],
        ['Familia', 'Un mismo acceso para las citas de sus hijos.'],
        ['Documentos y mensajes', 'Los informes que compartes y los mensajes con la clínica.'],
      ],
    },
    how: {
      h2: 'Cómo empiezan tus pacientes a usar la app',
      steps: [
        ['Descargan la app', 'Se llama QuiroFlow y está en App Store y Google Play.'],
        ['Entran con el código de tu clínica', 'Lo escriben o escanean el QR del cartel de recepción.'],
        ['Ven lo suyo', 'Su próxima cita, su bono, sus ejercicios y sus facturas.'],
        ['Tú decides qué se muestra', 'Activas o escondes cada parte de la app.'],
      ],
    },
    specialties: {
      h2: 'La app del paciente en cada especialidad',
      items: {
        fisio: 'Ejercicios para casa entre sesión y sesión.',
        quiro: 'Su plan de cuidados y su postura comparada.',
        osteo: 'Sus citas de revisión y sus documentos.',
        podo: 'Sus revisiones y sus facturas.',
      },
    },
    price: { h2: 'Cuánto cuesta la app del paciente', text: 'Va incluida en todos los planes. Ponerle el logo y el color de tu clínica es un extra. Desde 45 € al mes, con 15 días de prueba sin tarjeta.' },
    faq: {
      h2: 'Preguntas frecuentes sobre la app para pacientes',
      items: [
        { q: '¿Está en iPhone y en Android?', a: 'Sí. Se llama QuiroFlow y está en App Store y en Google Play. El paciente también puede entrar desde el navegador.' },
        { q: '¿Cómo entra un paciente en la app de mi clínica?', a: 'Con el código de tu clínica, una sola vez: lo escribe o escanea el QR del cartel que pones en recepción.' },
        { q: '¿El paciente puede reservar su cita desde la app?', a: 'Sí, y cambiarla o cancelarla, si lo permites. Cada opción se activa por separado.' },
        { q: '¿La app lleva el nombre de mi clínica?', a: 'En las tiendas la app se llama QuiroFlow. Dentro puede llevar el logo, el nombre y el color de tu clínica, como extra.' },
        { q: '¿Pueden los padres llevar las citas de sus hijos?', a: 'Sí. Recepción une las fichas de la familia y el adulto cambia de una persona a otra con el mismo acceso.' },
        { q: '¿En qué idiomas está la app?', a: 'En español, inglés, portugués y alemán.' },
        { q: '¿Se puede hacer una videoconsulta desde la app?', a: 'Sí. El paciente entra a la videoconsulta desde la app o desde un enlace, sin instalar nada más.' },
      ],
    },
    cta: { title: 'Prueba QuiroFlow 15 días y pon la app en manos de tus pacientes', line: 'Sin tarjeta. Si te quedas, migramos tus datos antes de que empieces a pagar.' },
  },
}

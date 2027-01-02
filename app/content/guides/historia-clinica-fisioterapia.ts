import type { Guide } from '~/content/guides'

// For "historia clínica fisioterapia" (40/month, DinoRank 12 Dec 2026) and the
// informational side of "historia clínica digital" (1.300), whose results are
// guides and templates rather than software pages. The law cited is state law
// (Ley 41/2002 arts. 14-18, RGPD art. 9); regional rules that extend the
// retention period are mentioned without naming numbers we have not checked.
// The QuiroFlow paragraph only names what the /historia-clinica-digital page
// already shows.
export const PHYSIO_RECORDS: Guide = {
  slug: 'historia-clinica-fisioterapia',
  date: '2026-12-20',
  updated: '2026-12-20',
  readingMinutes: 7,
  title: 'Historia clínica en fisioterapia: qué debe incluir y cuánto tiempo guardarla',
  seoTitle: 'Historia clínica de fisioterapia: qué incluir y cuánto guardarla',
  description: 'Los apartados de una historia clínica de fisioterapia, de la anamnesis al alta, cuánto tiempo hay que conservarla, quién puede verla y cómo llevarla en digital.',
  crumb: 'Historia clínica de fisioterapia',
  video: 'historia',
  body: [
    { type: 'p', text: 'La historia clínica es el registro de todo lo que pasa con un paciente en tu consulta: por qué vino, qué encontraste, qué hiciste y cómo evolucionó. Además de ser una herramienta de trabajo, es una obligación legal para cualquier profesional sanitario, también para el fisioterapeuta que trabaja solo.' },

    { type: 'h2', text: 'Qué dice la ley', id: 'ley' },
    { type: 'p', text: 'La Ley 41/2002, de autonomía del paciente, regula la historia clínica en toda España. Obliga a que cada paciente tenga una, con la información necesaria para conocer su estado de salud, a que se conserve de forma que se pueda recuperar y a que el paciente pueda acceder a ella. Las comunidades autónomas pueden añadir requisitos, sobre todo en los plazos de conservación.' },
    { type: 'p', text: 'Los datos de salud son, además, una categoría especial de datos para el Reglamento General de Protección de Datos (RGPD): hay que guardarlos con medidas de seguridad adecuadas, limitar quién los ve y poder demostrar todo eso.' },

    { type: 'h2', text: 'Qué debe incluir una historia clínica de fisioterapia', id: 'apartados' },
    { type: 'h3', text: '1. Datos de identificación' },
    { type: 'p', text: 'Nombre y apellidos, fecha de nacimiento, DNI, contacto, y quién lo deriva si viene derivado. Si es menor, los datos de su tutor.' },
    { type: 'h3', text: '2. Anamnesis' },
    { type: 'p', text: 'El motivo de consulta con las palabras del paciente, cuándo y cómo empezó, qué lo empeora y qué lo alivia, la intensidad del dolor (por ejemplo, en una escala de 0 a 10), antecedentes médicos y quirúrgicos, medicación, actividad laboral y deportiva, y pruebas que ya tenga hechas.' },
    { type: 'h3', text: '3. Exploración y valoración' },
    { type: 'p', text: 'Inspección, palpación, balance articular y muscular, pruebas funcionales y test específicos, con sus resultados. Es la parte que más se beneficia de una plantilla propia: si cada exploración recoge lo mismo, la evolución se compara sola.' },
    { type: 'h3', text: '4. Diagnóstico de fisioterapia y objetivos' },
    { type: 'p', text: 'Tu juicio clínico, los objetivos del tratamiento (mejor si son medibles: «subir escaleras sin dolor en 4 semanas») y el plan: número de sesiones previsto, frecuencia y técnicas.' },
    { type: 'h3', text: '5. Consentimiento informado' },
    { type: 'p', text: 'Para técnicas con riesgo, como la punción seca o la manipulación, el consentimiento debe ser por escrito, firmado antes de aplicarlas, y queda en la historia.' },
    { type: 'h3', text: '6. Evolución sesión a sesión' },
    { type: 'p', text: 'Una nota por visita. El formato S/O/A/P funciona bien: Subjetivo (lo que cuenta el paciente), Objetivo (lo que mides), Análisis (cómo va respecto a los objetivos) y Plan (qué harás la próxima vez). Incluye los ejercicios pautados para casa.' },
    { type: 'h3', text: '7. Informe de alta' },
    { type: 'p', text: 'Al terminar el proceso: situación final, objetivos conseguidos, recomendaciones y si hace falta seguimiento. Es la fecha desde la que se cuenta el plazo de conservación.' },

    { type: 'h2', text: 'Cuánto tiempo hay que guardar la historia clínica', id: 'conservacion' },
    { type: 'p', text: 'La Ley 41/2002 obliga a conservarla como mínimo cinco años desde la fecha del alta de cada proceso asistencial. Varias comunidades autónomas amplían ese plazo, así que comprueba el de la tuya. Pasado el plazo, los datos se pueden destruir o anonimizar, pero no antes.' },
    { type: 'p', text: 'Si cierras la consulta o te jubilas, la obligación de conservar sigue: las historias tienen que quedar custodiadas y accesibles para los pacientes.' },

    { type: 'h2', text: 'Quién puede ver la historia clínica', id: 'acceso' },
    { type: 'list', items: [
      'Los profesionales que atienden al paciente, y solo para atenderlo.',
      'El personal de administración, solo los datos que necesita para su trabajo (citas, facturas), no las notas clínicas.',
      'El propio paciente, que tiene derecho a una copia. Las anotaciones subjetivas del profesional pueden quedar fuera.',
      'Jueces e inspección, en los casos que prevé la ley.',
    ] },
    { type: 'p', text: 'En papel, esto se resuelve con un armario cerrado con llave. En digital, con permisos por perfil y un registro de quién abrió cada ficha.' },

    { type: 'h2', text: 'Plantilla de historia clínica de fisioterapia en papel o en digital', id: 'digital' },
    { type: 'p', text: 'Una plantilla en papel o en Word sirve para una consulta pequeña, pero cuesta mantenerla al día: la evolución queda en hojas sueltas, las pruebas en otra carpeta y el consentimiento firmado en un cajón. Una historia clínica digital lo pone todo en la ficha del paciente y añade lo que el papel no puede: copias de seguridad, permisos y búsqueda.' },
    { type: 'p', text: 'Al elegir una, mira cuatro cosas: que puedas usar tus propias plantillas de valoración y de evolución, que el paciente pueda rellenar la anamnesis y firmar el consentimiento desde su móvil antes de venir, que los datos estén en la Unión Europea con copia diaria y que puedas exportarlos cuando quieras.' },
    { type: 'rich', parts: ['QuiroFlow trae la nota S/O/A/P lista para usar y deja crear las tuyas, manda la anamnesis y el consentimiento al móvil del paciente para que los firme, guarda fotos y pruebas en la ficha y separa lo que ve recepción de lo que ve el profesional: ', { href: '/historia-clinica-digital', label: 'historia clínica digital de QuiroFlow' }, '.'] },
  ],
  faq: [
    { q: '¿Es obligatoria la historia clínica para un fisioterapeuta?', a: 'Sí. La Ley 41/2002 obliga a todo profesional sanitario que atiende a pacientes a llevar una historia clínica de cada uno, también en consulta privada y trabajando solo.' },
    { q: '¿Cuántos años hay que guardar la historia clínica de fisioterapia?', a: 'Como mínimo cinco años desde el alta de cada proceso asistencial, según la Ley 41/2002. Algunas comunidades autónomas exigen plazos más largos.' },
    { q: '¿Puede el paciente pedir una copia de su historia clínica?', a: 'Sí, tiene derecho de acceso y a obtener copia. Las anotaciones subjetivas del profesional pueden reservarse.' },
    { q: '¿Qué es una nota S/O/A/P?', a: 'Una forma de escribir la evolución de cada sesión en cuatro partes: Subjetivo, Objetivo, Análisis y Plan. Hace que las notas de distintos profesionales se lean igual.' },
    { q: '¿Se puede llevar la historia clínica en un programa informático?', a: 'Sí, y es lo habitual. Debe garantizar la seguridad y la confidencialidad de los datos, su conservación durante el plazo legal y el acceso del paciente.' },
  ],
  related: [
    { href: '/historia-clinica-digital', label: 'Historia clínica digital' },
    { href: '/software-fisioterapia', label: 'Software de fisioterapia' },
    { href: '/recursos/factura-fisioterapia-iva', label: 'Factura de fisioterapia: IVA e IRPF' },
    { href: '/software-ejercicios-fisioterapia', label: 'Ejercicios para casa en la app' },
  ],
}

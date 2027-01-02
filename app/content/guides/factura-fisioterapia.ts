import type { Guide } from '~/content/guides'

// For "factura fisioterapia iva", "factura de fisioterapia lleva iva",
// "plantilla factura fisioterapia" and "verifactu fisioterapeutas", all
// suggested by Google.es on 20 Dec 2026. Every rule here is general Spanish
// tax law (Ley 37/1992 art. 20.Uno.3º, RD 1619/2012 arts. 2-7, retention rates
// of the IRPF); the DGT's consulta V1044-13 says invoicing exempt health
// services is compulsory. Anything that depends on the case is sent to the
// reader's gestoría rather than decided here. The VeriFactu date must match
// pages/verifactu-clinicas.vue (6 Oct 2028 as of 15 Dec 2026).
export const PHYSIO_INVOICE: Guide = {
  slug: 'factura-fisioterapia-iva',
  date: '2026-12-20',
  updated: '2026-12-20',
  readingMinutes: 8,
  title: 'Factura de fisioterapia: IVA, IRPF y qué debe llevar (con ejemplo)',
  seoTitle: 'Factura de fisioterapia: ¿lleva IVA? Ejemplo y datos | QuiroFlow',
  description: 'Cuándo una sesión de fisioterapia está exenta de IVA, cuándo lleva retención de IRPF, los datos que tiene que llevar la factura y qué cambia con VeriFactu.',
  crumb: 'Factura de fisioterapia',
  video: 'factura',
  body: [
    { type: 'p', text: 'Casi todas las dudas de facturación de un fisioterapeuta se reducen a tres preguntas: si la sesión lleva IVA, si la factura lleva retención de IRPF y qué datos tiene que tener para ser válida. Aquí van las tres, con un ejemplo, y lo que cambia cuando el programa de facturación tenga que cumplir VeriFactu.' },
    { type: 'note', text: 'Es una guía general sobre la normativa estatal. Tu caso puede tener matices (territorio foral, sociedad o autónomo, venta de productos), así que confírmalo con tu gestoría.' },

    { type: 'h2', text: '¿La fisioterapia lleva IVA?', id: 'iva' },
    { type: 'p', text: 'Por regla general, no. El artículo 20.Uno.3º de la Ley 37/1992 del IVA declara exenta la asistencia a personas físicas prestada por profesionales médicos o sanitarios, y el fisioterapeuta titulado es un profesional sanitario. La exención alcanza a los servicios de diagnóstico, prevención y tratamiento, también cuando el servicio se factura a una mutua, a una aseguradora o a otra clínica para la que trabajas.' },
    { type: 'p', text: 'Lo que decide la exención es la finalidad del servicio, no el título de quien lo presta. Por eso hay servicios que un fisioterapeuta puede prestar y que sí llevan IVA:' },
    { type: 'table', caption: 'Orientativo: lo que suele llevar IVA y lo que no en una clínica de fisioterapia', head: ['Servicio', 'IVA habitual', 'Por qué'], rows: [
      ['Sesión de fisioterapia, valoración, tratamiento', 'Exenta', 'Asistencia sanitaria a una persona (art. 20.Uno.3º).'],
      ['Bono de sesiones de tratamiento', 'Exento', 'Es la misma asistencia sanitaria, pagada por adelantado.'],
      ['Pilates o ejercicio terapéutico dentro de un tratamiento', 'Puede estar exento', 'Si forma parte del tratamiento pautado. Conviene que conste en la historia clínica.'],
      ['Clases de pilates o de ejercicio sin finalidad terapéutica', '21 %', 'Es una actividad deportiva o de bienestar, no asistencia sanitaria.'],
      ['Masaje de relajación o tratamientos estéticos', '21 %', 'No tienen finalidad sanitaria.'],
      ['Venta de productos (cremas, vendajes, plantillas)', 'Según el producto', 'Es una entrega de bienes; cada producto tiene su tipo.'],
      ['Cursos y formación a otros profesionales', '21 %, salvo excepciones', 'Solo ciertas enseñanzas están exentas.'],
    ] },
    { type: 'p', text: 'Si en la misma factura van conceptos exentos y conceptos con IVA, cada línea lleva su tratamiento: la sesión exenta y el producto con su tipo.' },

    { type: 'h2', text: '¿Hay que hacer factura si está exenta de IVA?', id: 'obligacion' },
    { type: 'p', text: 'Sí. El Reglamento de facturación (Real Decreto 1619/2012) libera de facturar algunas operaciones exentas, pero no las del artículo 20.Uno.3º: la asistencia sanitaria exenta se factura, y así lo ha dicho la Dirección General de Tributos (consulta V1044-13). Que no lleve IVA cambia lo que pone la factura, no la obligación de hacerla.' },

    { type: 'h2', text: '¿La factura de fisioterapia lleva retención de IRPF?', id: 'irpf' },
    { type: 'list', items: [
      'Al paciente particular: sin retención. Un particular no practica retenciones.',
      'A una mutua, una aseguradora, una empresa u otra clínica, si eres autónomo y le facturas tus sesiones: retención del 15 % sobre la base.',
      'Si empezaste tu actividad profesional este año o en los dos anteriores, puedes aplicar el 7 % en lugar del 15 %, comunicándoselo a quien te paga.',
      'Si facturas como sociedad (una S.L.), no hay retención de IRPF.',
    ] },

    { type: 'h2', text: 'Qué datos tiene que llevar una factura de fisioterapia', id: 'datos' },
    { type: 'p', text: 'Una factura completa (artículo 6 del Real Decreto 1619/2012) lleva:' },
    { type: 'steps', items: [
      'Número de factura y, si usas varias, la serie. La numeración es correlativa dentro de cada serie.',
      'Fecha de expedición, y la de la sesión si es distinta.',
      'Tu nombre y apellidos o razón social, tu NIF y tu domicilio.',
      'Nombre y apellidos del paciente o de quien paga, su NIF y su domicilio.',
      'Descripción del servicio: por ejemplo, «Sesión de fisioterapia» o «Bono de 5 sesiones de fisioterapia».',
      'Base imponible de cada concepto.',
      'En lo exento, la mención a la exención: «Operación exenta de IVA según el artículo 20.Uno.3º de la Ley 37/1992». En lo que lleva IVA, el tipo y la cuota.',
      'Retención de IRPF, si corresponde, y el total a pagar.',
    ] },
    { type: 'p', text: 'Con un paciente particular y un importe de hasta 400 € (IVA incluido) puedes emitir una factura simplificada, que no exige los datos del paciente. Pero si el paciente la quiere para su seguro o para presentarla en otro sitio, hazla completa, con su nombre y su NIF.' },

    { type: 'h2', text: 'Ejemplo de factura de fisioterapia', id: 'ejemplo' },
    { type: 'p', text: 'Un ejemplo de factura completa de una fisioterapeuta autónoma a un paciente particular, con una sesión exenta y un producto con IVA. Los nombres y los números son inventados: Laura Martín Ruiz (NIF 00000000T) factura a Pablo Gil Soler (NIF 11111111H) la factura 2026-A-0143 del 20 de diciembre de 2026, con los domicilios de los dos.' },
    { type: 'table', head: ['Concepto', 'Base', 'IVA', 'Total'], rows: [
      ['Sesión de fisioterapia (exenta de IVA, art. 20.Uno.3º Ley 37/1992)', '45,00 €', '—', '45,00 €'],
      ['Banda elástica de ejercicio', '8,26 €', '21 % · 1,74 €', '10,00 €'],
      ['Total factura', '53,26 €', '1,74 €', '55,00 €'],
    ] },
    { type: 'p', text: 'Si la misma sesión se facturara a una mutua, desaparecería el producto, el destinatario sería la mutua con su NIF y se restaría la retención: 45,00 € de base, menos 6,75 € de IRPF al 15 %, 38,25 € a pagar.' },

    { type: 'h2', text: 'Bonos de sesiones: cuándo se factura', id: 'bonos' },
    { type: 'p', text: 'Un bono pagado por adelantado se factura cuando se cobra, por el importe cobrado y con la descripción del bono, no sesión a sesión. Luego cada visita descuenta una sesión del bono, pero no genera otra factura. Si el paciente no termina el bono y le devuelves dinero, la devolución va en una factura rectificativa.' },
    { type: 'rich', parts: ['Es justo la parte que más se descuadra a mano. En QuiroFlow el bono se factura al venderlo y cada sesión se descuenta sola al pasar la cita: ', { href: '/bonos-y-membresias', label: 'así funcionan los bonos y membresías' }, '.'] },

    { type: 'h2', text: 'VeriFactu: qué cambia en la factura del fisioterapeuta', id: 'verifactu' },
    { type: 'p', text: 'VERI*FACTU no cambia el IVA ni la retención: cambia el programa con el que facturas. Si emites facturas con un programa informático, ese programa tendrá que generar un registro de cada factura, encadenado con el anterior, e imprimir un código QR que el paciente puede comprobar en la sede de la AEAT. Afecta igual a las facturas exentas de IVA.' },
    { type: 'rich', parts: ['A 20 de diciembre de 2026, el plazo para tener el programa adaptado es el 6 de octubre de 2028, tras el aplazamiento del Real Decreto-ley 43/2026. Lo mantenemos al día en ', { href: '/verifactu-clinicas', label: 'nuestra guía de VeriFactu para clínicas' }, ', con las fechas y las preguntas frecuentes.'] },

    { type: 'h2', text: 'Plantilla de factura de fisioterapia o programa de facturación', id: 'plantilla' },
    { type: 'p', text: 'Una plantilla en Word o Excel sirve para empezar, pero tiene tres problemas en una clínica: la numeración correlativa depende de que nadie se equivoque, los bonos se cuadran a mano y no cumplirá VeriFactu cuando llegue la fecha. Un programa de gestión que factura desde la ficha del paciente evita los tres, porque la cita, el cobro y la factura son el mismo movimiento.' },
    { type: 'rich', parts: ['QuiroFlow emite la factura de la sesión o del bono desde la ficha del paciente, con su serie por sede y el QR de VeriFactu, y el paciente la descarga en su app. Está incluido en todos los planes: ', { href: '/software-fisioterapia', label: 'software de fisioterapia con VeriFactu' }, '.'] },
  ],
  faq: [
    { q: '¿Una factura de fisioterapia lleva IVA?', a: 'Normalmente no: la asistencia sanitaria que presta un fisioterapeuta está exenta de IVA por el artículo 20.Uno.3º de la Ley 37/1992. Sí llevan IVA los servicios sin finalidad sanitaria, como clases de pilates no terapéuticas, masajes de relajación o la venta de productos.' },
    { q: '¿Qué frase hay que poner en una factura exenta de IVA de fisioterapia?', a: 'Una referencia a la exención, por ejemplo: «Operación exenta de IVA según el artículo 20.Uno.3º de la Ley 37/1992, del Impuesto sobre el Valor Añadido».' },
    { q: '¿Cuándo lleva retención de IRPF una factura de fisioterapia?', a: 'Cuando facturas como autónomo a una empresa o a otro profesional, como una mutua, una aseguradora u otra clínica: un 15 %, o un 7 % en el año de inicio y los dos siguientes. A un paciente particular no se le aplica retención.' },
    { q: '¿Tengo que hacer factura si la sesión está exenta?', a: 'Sí. La asistencia sanitaria exenta del artículo 20.Uno.3º no está entre las operaciones que el Reglamento de facturación libera de factura.' },
    { q: '¿Los fisioterapeutas tienen que usar VeriFactu?', a: 'Si facturan con un programa informático, sí: ese programa tendrá que cumplir VeriFactu, lleve IVA la factura o no. A 20 de diciembre de 2026 el plazo es el 6 de octubre de 2028.' },
  ],
  related: [
    { href: '/verifactu-clinicas', label: 'VeriFactu para clínicas' },
    { href: '/bonos-y-membresias', label: 'Bonos de fisioterapia' },
    { href: '/software-fisioterapia', label: 'Software de fisioterapia' },
    { href: '/recursos/mejor-software-fisioterapia', label: 'Los mejores programas para fisioterapeutas' },
  ],
}

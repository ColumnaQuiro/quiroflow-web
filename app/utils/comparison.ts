// The comparison table's data: which competitors it covers and, row by row,
// what each one shows publicly. Shared by ComparisonSection (the homepage
// table) and the /alternativa-a-* pages, so a correction lands in both.
// Row order matches the comparison.rows labels in the i18n dictionaries.
type Cell = boolean

export interface RowFlags {
  quiroflow: Cell
  practicehub: Cell
  quirohiro: Cell
  cliniccloud: Cell
  doctoralia: Cell
  quirocitas: Cell
  // Only on their /alternativa-a-* pages, not columns of the comparison table:
  // see the December 2026 note above ROW_FLAGS.
  docfav: Cell
  clinni: Cell
}

export const COMPETITORS = [
  { key: 'practicehub', name: 'PracticeHub' },
  { key: 'quirohiro', name: 'QuiroHiro' },
  { key: 'cliniccloud', name: 'Clinic Cloud' },
  { key: 'doctoralia', name: 'Doctoralia' },
  { key: 'quirocitas', name: 'Quirocitas' },
] as const

// Every flag below was re-checked against each vendor's own website in
// October 2026, after QuiroHiro told us the table undersold them. A tick means
// the vendor states it on its own site (home, feature, pricing or product
// pages) or confirmed it to us directly; "—" means not shown publicly, per the footnote, not proven absent.
// Where a public claim is close enough to the row, it gets the tick -- erring
// generous on competitors is the safe side of a comparison table.
//
// What changed in that pass:
// - QuiroHiro: AI receptionist ticked from its site (CAi books, confirms and
//   reschedules 24/7 over WhatsApp and voice, quirohiro.io/cai). QuiroHiro
//   then sent us, in October 2026, a marked-up copy of this table claiming
//   data export, automatic room/table assignment, online booking, forms,
//   retention stats, waitlist, treatment-plan alerts and referral campaigns.
//   Those are ticked on their word -- the footnote covers vendor-confirmed
//   cells. They did not claim patient-chosen reminders or legal invoicing for
//   bonos, and the posture and exercise rows came after their markup.
// - PracticeHub: data export ("Export your records to Excel"), online booking,
//   invoicing for prepaid packages and memberships, and exercise programs in
//   its Patient App, all on practicehub.io/features-overview and /patient-app.
//   No WhatsApp or review requests of its own: those come via integrations.
// - Clinic Cloud: online booking (through its Doctoralia integration),
//   Verifactu invoicing with bonos, and Noa Reception, its AI phone
//   receptionist (early access at the time of checking).
// - Doctoralia: WhatsApp reminders and confirmation, and online booking
//   (pro.doctoralia.es). Its stats tick predates this pass; its page only
//   says "informes operativos", kept generously.
// - Quirocitas lives at quirocitas.es now (the .com no longer resolves). It
//   advertises facturas and bonos and table management ("gestión de
//   camillas", not automatic assignment), and shows no prices.
// Nobody but QuiroFlow advertises posture analysis.
//
// December 2026 (checked 20 Dec on pro.docfav.com and clinni.com, plus
// Clinni's tutorial site videos.clinni.com): DocFav and Clinni were added for
// their /alternativa-a-* pages only -- they are not columns of the comparison
// table. DocFav: export ("tus datos son tuyos"), automatic WhatsApp/SMS/email
// reminders, 24/7 booking in its patient portal, consents signed on a phone,
// bonos, statistics (appointments, revenue, performance), published price.
// Clinni: export of patients and invoices, WhatsApp Business reminders the
// patient can act on, consents, bonos, an Informes module, published price;
// its portal lets a patient "solicitar" an appointment, which is not booking,
// so no tick there. Neither shows a waitlist, room assignment, plan alerts,
// review requests, an AI receptionist or a home exercise library.
export const ROW_FLAGS: RowFlags[] = [
  // Full data export
  { quiroflow: true, practicehub: true, quirohiro: true, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: true, clinni: true },
  // Automatic room/table assignment
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // WhatsApp reminders and confirmation
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: true, doctoralia: true, quirocitas: false, docfav: true, clinni: true },
  // Patient chooses how many reminders
  { quiroflow: true, practicehub: false, quirohiro: false, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // 24/7 online booking
  { quiroflow: true, practicehub: true, quirohiro: true, cliniccloud: true, doctoralia: true, quirocitas: false, docfav: true, clinni: false },
  // Digital intake and consent forms
  { quiroflow: true, practicehub: true, quirohiro: true, cliniccloud: true, doctoralia: false, quirocitas: false, docfav: true, clinni: true },
  // Invoices for packages and memberships
  { quiroflow: true, practicehub: true, quirohiro: false, cliniccloud: true, doctoralia: true, quirocitas: true, docfav: true, clinni: true },
  // Retention, conversion and value-per-visit stats
  { quiroflow: true, practicehub: true, quirohiro: true, cliniccloud: false, doctoralia: true, quirocitas: false, docfav: true, clinni: true },
  // Waitlist re-offering cancelled slots
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: false, doctoralia: true, quirocitas: false, docfav: false, clinni: false },
  // Treatment plan adherence alert
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // Referral thank-you campaign
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // Automatic Google review request
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: false, doctoralia: true, quirocitas: false, docfav: false, clinni: false },
  // AI receptionist
  { quiroflow: true, practicehub: false, quirohiro: true, cliniccloud: true, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // Posture analysis
  { quiroflow: true, practicehub: false, quirohiro: false, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // Home exercise library for patients
  { quiroflow: true, practicehub: true, quirohiro: false, cliniccloud: false, doctoralia: false, quirocitas: false, docfav: false, clinni: false },
  // Published entry price, last row. Not a differentiator: practicehub.io,
  // quirohiro.io, clinic-cloud.com and pro.doctoralia.es all publish prices;
  // quirocitas.es does not. Kept because a buyer does want to know -- drop
  // this row and its label in the three dictionaries if the table should only
  // carry things QuiroFlow wins.
  { quiroflow: true, practicehub: true, quirohiro: true, cliniccloud: true, doctoralia: true, quirocitas: false, docfav: true, clinni: true },
]

export type CompetitorKey = (typeof COMPETITORS)[number]['key']
/** Everyone with flags: the table's columns plus the alternatives-only ones. */
export type FlaggedCompetitor = Exclude<keyof RowFlags, 'quiroflow'>

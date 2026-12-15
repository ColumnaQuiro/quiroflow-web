// English copy of the four specialty pages. Same shape as specialty/es.ts;
// what several pages say in the same words is written once at the top.
//
// vue-i18n reserves @ { } | in messages: none of these strings may use them.
const ALL = 'See all features'
const whatsapp = (big: string) => ({ label: 'WhatsApp', h3: 'WhatsApp reminders', big, text: 'The reminder carries buttons to confirm or change the appointment.', points: ['Reminders the patient confirms', 'A shared inbox for the team', 'An AI receptionist that books', 'Answers out of hours'], link: 'See automations' })
const invoicing = (h3: string, third: string) => ({ label: 'VeriFactu invoicing', h3, big: 'The invoice goes out by itself', text: 'You issue the invoice from the record, with its QR code, and the patient has it in their app.', points: ['An invoice with its QR in one click', 'Included in every plan', third, 'The patient downloads it in the app'], link: 'See all features' })
const team = (first: string) => [
  [first, 'And permissions per person: everyone sees what is theirs.'],
  ['The front desk does not pay', 'Only people who see patients count. Reception and admin come free.'],
  ['Several locations in one account', 'With one calendar that brings them together.'],
]
const PRICE = 'From €45 a month per practitioner, with unlimited patients and VeriFactu included. A 15-day trial with no card.'
const CTA_LINE = 'No card. If you stay, we migrate your data before you start paying.'
const VF = { q: 'Does it comply with VeriFactu?', a: 'Yes. Every invoice carries its QR code and goes to the AEAT, the Spanish tax agency, once you switch it on. It is included in every plan.' }
const MIGRATE = { q: 'Can I bring my patients from another program or a spreadsheet?', a: 'Yes. Migration is included: we import patients and appointments from your current program or from a CSV or Excel file.' }
const WHERE = { q: 'Where are the clinical records stored?', a: 'On servers inside the European Union, backed up daily.' }

export const specialtyEn = {
  common: {
    home: 'Home',
    crumbs: 'Breadcrumb',
    cta: 'Try it free for 15 days',
    note: 'No card · Migration included',
    priceLink: 'See plans and prices',
    others: 'Other specialties',
    homeLink: 'Practice management software',
    faqLead: 'If anything is still unclear, we will go through it in a 30-minute demo.',
    names: {
      fisio: 'Physiotherapy software',
      quiro: 'Software for chiropractors',
      osteo: 'Osteopathy software',
      podo: 'Podiatry software',
    },
    alts: {
      dia: 'The whole clinic’s day in the QuiroFlow calendar, one column per practitioner',
      semana: 'A full week of the calendar in QuiroFlow',
      nota: 'The clinical note of a visit, written on a template',
      bandeja: 'The WhatsApp inbox with a conversation handled by the AI receptionist',
      cobro: 'Charging a visit from the phone, with the option to add a product or sell a package',
      facturas: 'A patient’s invoices and charges in the app',
      ejercicios: 'The home exercises in the patient app, with the days they were done',
      plan: 'The patient app with the plan, the package and the history',
      paciente: 'The patient app with the next appointment and the package',
      ficha: 'A patient’s record with the care plan and the weeks she fell behind',
      progreso: 'A patient’s posture compared between two dates in the app',
    },
    data: [
      ['Data in the European Union', 'On European servers, backed up daily.'],
      ['Two-step sign-in', 'And a log of who opens or changes each record.'],
      ['Your data is yours', 'You take it with you as CSV and PDF whenever you like, at no cost.'],
    ],
  },

  fisio: {
    crumb: 'Physiotherapy software',
    h1: 'Physiotherapy software: calendar, session packages and invoices for your clinic',
    lead: 'Software for physiotherapists who work alone or with a team. From €45 a month.',
    checks: ['Packages that deduct themselves at each session', 'A room or table assigned on every appointment', 'Home exercises in the patient app'],
    problems: {
      h2: 'Do you spend more time running the clinic than treating patients?',
      items: [
        ['The calendar eats your day', 'Calls and WhatsApp messages to fit sessions in, and gaps nobody fills.'],
        ['Packages noted by hand', 'Sessions in a notebook or a spreadsheet that do not add up at month end.'],
        ['Patients who drop their treatment', 'They skip two sessions and nobody notices until they are gone.'],
      ],
    },
    benefits: {
      h2: 'What changes with software for your physiotherapy clinic',
      items: [
        ['Fewer no-shows', 'The patient confirms the session from the WhatsApp reminder.'],
        ['Packages that add up', 'Each session is deducted for you and you see how many are left.'],
        ['Every session with its room', 'The calendar assigns the free table when the appointment is made.'],
        ['Slots that fill again', 'The waitlist gets the cancelled slot with a link.'],
        ['Invoices in one click', 'With VeriFactu included, at no extra cost.'],
        ['Treatments that get finished', 'It tells you when a patient falls behind on their plan.'],
      ],
    },
    tabs: {
      h2: 'Everything you need to run your physiotherapy clinic',
      label: 'Features for physiotherapy',
      items: [
        { label: 'Online calendar', h3: 'A calendar for physiotherapists', big: 'Every session with its room', text: 'You see each physiotherapist’s day and who has arrived, on the same screen.', points: ['Room or table assigned for you', 'A waitlist that fills the gaps', 'Online booking with your brand', 'Day, week or every location'], link: ALL },
        { label: 'Clinical records', h3: 'Physiotherapy clinical records', big: 'Assessment and progress, no paper', text: 'The first assessment and the progress session by session, on your own templates.', points: ['A SOAP note ready to use', 'Intake form filled in on the phone', 'Signed consent in the record', 'Tests and photos attached'], link: ALL },
        { label: 'Packages and payments', h3: 'Physiotherapy session packages', big: 'Sessions that deduct themselves', text: 'You sell the package once and each session is deducted when the appointment is done.', points: ['Packages of as many sessions as you like', 'One package for the whole family', 'Flat fees that charge themselves', 'A daily till that adds up'], link: ALL },
        invoicing('Physiotherapy invoices with VeriFactu', 'Payments and invoices in the same record'),
        { label: 'Exercises and app', h3: 'An app for physiotherapists and patients', big: 'The treatment goes on at home', text: 'You send the exercises from the record and the patient follows them on their phone.', points: ['Exercises with your video or photo', 'The patient ticks off what they do', 'They confirm or change the appointment', 'They pay and download their invoices'], link: ALL },
        whatsapp('Fewer gaps from a forgotten visit'),
      ],
    },
    own: {
      h2: 'Two details for long treatments',
      items: [
        ['An alert when a patient falls behind', 'They were due twice a week and have gone days without an appointment: they show up in a list, while you can still call.'],
        ['Home exercises with a reminder', 'The patient sees them in the app and ticks off what they do. If they stop, you see that too.'],
      ],
    },
    team: { h2: 'Software for physiotherapy clinics with several practitioners', items: team('A calendar per physiotherapist') },
    data: { h2: 'Protecting your physiotherapy patients’ data' },
    price: { h2: 'What QuiroFlow costs for physiotherapists', text: PRICE },
    faq: {
      h2: 'Frequently asked questions about software for physiotherapists',
      items: [
        { q: 'What is the best software for physiotherapists?', a: 'It depends on whether you work alone or with a team. Check that it has a calendar with rooms, packages that deduct themselves, clinical records, WhatsApp reminders and invoicing, and compare the published prices.' },
        { q: 'Is there free physiotherapy software?', a: 'QuiroFlow has no free plan. You can try all of it for 15 days with no card.' },
        { q: 'Does it work if I practise alone?', a: 'Yes. The Solo plan is for one physiotherapist and one location.' },
        { q: 'How do session packages work?', a: 'You create packages of as many sessions as you like. Each session is deducted when the appointment is done, and a whole family can share one package.' },
        { q: 'Can I send exercises to my patients?', a: 'Yes. You assign them from the record, with your own video or photo. The patient sees them in the app and ticks off what they do.' },
        { q: 'How are tables or rooms assigned?', a: 'QuiroFlow assigns the free space when the appointment is made, by length and type of session. You can change it by hand whenever you need to.' },
        VF, MIGRATE, WHERE,
      ],
    },
    cta: { title: 'Try QuiroFlow for 15 days in your physiotherapy clinic', line: CTA_LINE },
  },

  quiro: {
    crumb: 'Software for chiropractors',
    h1: 'Software for chiropractors: calendar, care plans and invoices',
    lead: 'Built alongside a chiropractic clinic, for solo practices and for clinics with several locations. From €45 a month.',
    checks: ['Care plans with their cadence and a late alert', 'Listings by vertebra in the note of each adjustment', 'Many visits a day without losing sight of anyone'],
    problems: {
      h2: 'Does your chiropractic clinic go on keeping count?',
      items: [
        ['Many short visits', 'With a full room it is hard to know who has arrived, who is waiting and who is at the till.'],
        ['Plans left half done', 'The patient skips one week, then another, and nobody sees it until month end.'],
        ['Packages and fees by hand', 'Sessions noted on paper and monthly payments you have to chase.'],
      ],
    },
    benefits: {
      h2: 'What changes with software for chiropractic clinics',
      items: [
        ['You know who is where', 'Arrived, in the room, at the till: the status of every visit at a glance.'],
        ['Plans that get completed', 'It tells you when a patient falls off their cadence.'],
        ['The whole plan, booked', 'You book every visit of the plan in one go.'],
        ['Packages and fees without chasing', 'The session is deducted for you and the monthly fee charges itself.'],
        ['Slots that fill again', 'The waitlist gets the cancelled slot with a link.'],
        ['Re-assessments with photos', 'You compare the patient’s posture between two dates.'],
      ],
    },
    tabs: {
      h2: 'A program for chiropractors with everything the day needs',
      label: 'Features for chiropractic',
      items: [
        { label: 'Calendar', h3: 'A calendar for a chiropractic clinic', big: 'High volume, nobody lost', text: 'You see who has arrived, who is in the room and who is at the till.', points: ['Room assigned for you on every visit', 'Visit statuses at a glance', 'A waitlist that fills the gaps', 'Day, week or every location'], link: ALL },
        { label: 'Notes and listings', h3: 'Chiropractic clinical records', big: 'The adjustment, noted in seconds', text: 'The note of each adjustment, with the listings by vertebra beside it.', points: ['Listings by segment, left or right', 'Repeat those of the last visit', 'A SOAP note on your template', 'Forms signed on the phone'], link: ALL },
        { label: 'Care plans', h3: 'Chiropractic care plans', big: 'Each patient’s cadence', text: 'Twice a week, then once, then maintenance: QuiroFlow follows it for you.', points: ['N visits every M weeks', 'The whole plan booked in one go', 'Week by week, whether they are on track', 'An alert when someone falls behind'], link: ALL },
        { label: 'Packages and payments', h3: 'Adjustment packages and fees', big: 'Paid without chasing anyone', text: 'You sell adjustment packages or maintenance fees and they charge themselves.', points: ['The session is deducted at each visit', 'One package for the whole family', 'Monthly fees that charge themselves', 'VeriFactu invoices included'], link: ALL },
        whatsapp('The cancelled slot fills itself'),
        { label: 'Patient app', h3: 'An app for your patients', big: 'Their plan, on their phone', text: 'The patient sees the plan, the appointments and the package in the same app.', points: ['They confirm or change the appointment', 'They see where their plan stands', 'Their package in Apple and Google Wallet', 'They pay and download their invoices'], link: ALL },
      ],
    },
    own: {
      h2: 'What decides a chiropractic clinic’s year',
      items: [
        ['An alert before they drop the plan', 'If a patient on an active plan falls off their cadence, you see it while you can still call.'],
        ['Posture analysis and re-assessments', 'Photos from the front, the side and the back with their reference points, to compare at each re-assessment. They are estimates to document progress, not a diagnosis.'],
        ['The Google review asks for itself', 'After the visit, QuiroFlow can ask the patient for a rating.'],
      ],
    },
    team: { h2: 'For a solo chiropractor and for clinics with a team', items: team('A calendar per practitioner') },
    data: { h2: 'Protecting your patients’ data' },
    price: { h2: 'What QuiroFlow costs for chiropractors', text: PRICE },
    faq: {
      h2: 'Frequently asked questions about software for chiropractic clinics',
      items: [
        { q: 'Does it work if I am a solo chiropractor?', a: 'Yes. The Solo plan is for one practitioner and one location, and it works the same as in a clinic with several rooms.' },
        { q: 'Can I run care plans with different cadences?', a: 'Yes. Each plan is defined as N visits every M weeks, is booked whole in one go, and QuiroFlow tells you when a patient falls behind their cadence.' },
        { q: 'Can I record listings by vertebra?', a: 'Yes. In the visit note you mark each segment, left or right, and one tap repeats those of the last visit.' },
        { q: 'How are rooms assigned?', a: 'QuiroFlow assigns the free room when the appointment is made, by length and type of visit. You can change it by hand whenever you need to.' },
        { q: 'Can I sell adjustment packages and monthly fees?', a: 'Yes. Packages deduct one session at each visit and monthly fees charge themselves.' },
        VF,
        { q: 'Can I bring my patients from the program I use now?', a: MIGRATE.a },
        { q: 'Where is my patients’ data stored?', a: WHERE.a },
      ],
    },
    cta: { title: 'Try QuiroFlow for 15 days in your chiropractic clinic', line: CTA_LINE },
  },

  osteo: {
    crumb: 'Osteopathy software',
    h1: 'Osteopathy software: calendar, case history and invoices',
    lead: 'Software for osteopaths who work alone or in a clinic with a team. From €45 a month.',
    checks: ['Case history filled in on the phone before the visit', 'Check-ups that do not depend on memory', 'Packages and invoices from the same record'],
    problems: {
      h2: 'Does the first visit go on filling in paperwork?',
      items: [
        ['The case history, in the room', 'Ten minutes of questions the patient could have brought answered.'],
        ['Check-ups that get forgotten', 'The patient was due back in a few months and nobody writes.'],
        ['Payments and invoices elsewhere', 'The calendar in one place, the invoices in another and the packages in a notebook.'],
      ],
    },
    benefits: {
      h2: 'What changes with software for osteopaths',
      items: [
        ['The patient arrives with it done', 'Case history and consent, signed on their phone.'],
        ['They mark where it hurts', 'On the body chart you upload.'],
        ['Patients who come back', 'A list of who has gone a while without an appointment, so you can write.'],
        ['Fewer no-shows', 'The patient confirms the appointment from the WhatsApp reminder.'],
        ['Packages that add up', 'Each session is deducted for you and you see how many are left.'],
        ['Invoices in one click', 'With VeriFactu included, at no extra cost.'],
      ],
    },
    tabs: {
      h2: 'Everything your osteopathy practice needs',
      label: 'Features for osteopathy',
      items: [
        { label: 'Online calendar', h3: 'A calendar for osteopaths', big: 'Every visit with its length', text: 'A first visit does not last as long as a check-up: each type of session has its own.', points: ['Room or table assigned for you', 'A waitlist that fills the gaps', 'Online booking with your brand', 'Day, week or every location'], link: ALL },
        { label: 'Case history and notes', h3: 'Osteopathy clinical records', big: 'The case history, before they arrive', text: 'The patient fills in the first-visit form on their phone and marks where it hurts.', points: ['Forms with your questions', 'Your own body chart', 'Signed consent in the record', 'Reports and tests attached'], link: ALL },
        { label: 'Packages and payments', h3: 'Session packages and payments', big: 'Paid from the record', text: 'You sell packages that deduct themselves and take payment by card or at the till.', points: ['Packages of as many sessions as you like', 'One package for the whole family', 'A payment link on WhatsApp', 'A daily till that adds up'], link: ALL },
        invoicing('Osteopathy invoices with VeriFactu', 'Payments and invoices in the same record'),
        whatsapp('Fewer gaps from a forgotten visit'),
        { label: 'Patient app', h3: 'An app for your patients', big: 'Their practice, on their phone', text: 'The patient sees the appointments, the package and the documents in the same app.', points: ['They confirm or change the appointment', 'Home exercises with video', 'Their package in Apple and Google Wallet', 'They pay and download their invoices'], link: ALL },
      ],
    },
    own: {
      h2: 'Two things an osteopathy practice is glad of',
      items: [
        ['Posture analysis from photos', 'Photos from the front, the side and the back with their reference points, to compare at the re-assessment. They are estimates to document progress, not a diagnosis.'],
        ['Treatment plans with a late alert', 'If you propose several sessions, you book them in one go and it tells you when the patient falls off their cadence.'],
      ],
    },
    team: { h2: 'For the osteopath who works alone and for clinics with a team', items: team('A calendar per practitioner') },
    data: { h2: 'Protecting your osteopathy patients’ data' },
    price: { h2: 'What QuiroFlow costs for osteopaths', text: PRICE },
    faq: {
      h2: 'Frequently asked questions about software for osteopaths',
      items: [
        { q: 'Does it work if I am an osteopath working alone?', a: 'Yes. The Solo plan is for one practitioner and one location. Reception and admin do not pay.' },
        { q: 'Can I use my own body chart?', a: 'Yes. In the form editor you add an image to draw on and upload the chart you want. The patient marks it on their phone and it is saved in their record.' },
        { q: 'How do I follow patients who come back every few months?', a: 'A list shows the patients who have gone a while without an appointment. From there you contact them, snooze them until a date or dismiss them.' },
        { q: 'Can I sell session packages?', a: 'Yes. Each session is deducted when the appointment is done, and a whole family can share one package.' },
        VF, MIGRATE, WHERE,
      ],
    },
    cta: { title: 'Try QuiroFlow for 15 days in your osteopathy practice', line: CTA_LINE },
  },

  podo: {
    crumb: 'Podiatry software',
    h1: 'Podiatry software: calendar, progress photos and stock',
    lead: 'Podiatry software for a solo podiatrist and for clinics with several treatment rooms. From €45 a month.',
    checks: ['Short routine care and long assessments on the same day', 'Progress photos in the record', 'Product sales with their stock'],
    problems: {
      h2: 'Does your podiatry clinic live between the calendar, phone photos and a spreadsheet?',
      items: [
        ['Photos all over the place', 'The progress of each lesion, in the phone’s gallery and not in the record.'],
        ['Products with no control', 'Creams and insoles sold at the counter that do not match the shelf.'],
        ['Check-ups that get forgotten', 'The patient was due back in a few weeks and nobody tells them.'],
      ],
    },
    benefits: {
      h2: 'What changes with software for your podiatry clinic',
      items: [
        ['Every visit with its room', 'The calendar assigns the free treatment room when the appointment is made.'],
        ['Progress, with its photos', 'Photos and reports in the record, with their date.'],
        ['Stock that adds up', 'The product is deducted when it is sold, along with the session.'],
        ['Patients who come back', 'A list of who has gone a while without an appointment, so you can write.'],
        ['Fewer no-shows', 'The patient confirms the appointment from the WhatsApp reminder.'],
        ['Invoices in one click', 'With the session and the products together, and VeriFactu included.'],
      ],
    },
    tabs: {
      h2: 'Podiatry software with everything you need',
      label: 'Features for podiatry',
      items: [
        { label: 'Online calendar', h3: 'A calendar by treatment room', big: 'Every visit with its length', text: 'Twenty minutes of routine care and an hour-long assessment, on the same day.', points: ['Treatment room assigned for you', 'A waitlist that fills the gaps', 'Online booking with your brand', 'Day, week or every location'], link: ALL },
        { label: 'Clinical records', h3: 'Podiatry clinical records', big: 'The progress of each lesion', text: 'Your notes of each visit, with the photos and reports in the same record.', points: ['Photos and PDF reports attached', 'Intake form filled in on the phone', 'Your own foot chart', 'Signed consent in the record'], link: ALL },
        { label: 'Payments and products', h3: 'Payments, products and packages', big: 'The session and the cream, in one payment', text: 'You add the product when charging the visit and the stock is deducted for you.', points: ['Each product with its VAT and stock', 'A low-stock alert', 'Packages that deduct themselves', 'A daily till that adds up'], link: ALL },
        invoicing('Podiatry invoices with VeriFactu', 'Session and products on the same invoice'),
        whatsapp('Fewer gaps from a forgotten visit'),
        { label: 'Patient app', h3: 'An app for your patients', big: 'Their clinic, on their phone', text: 'The patient sees the appointments, the package and the documents in the same app.', points: ['They confirm or change the appointment', 'They book the next check-up', 'Their package in Apple and Google Wallet', 'They pay and download their invoices'], link: ALL },
      ],
    },
    own: {
      h2: 'Three things a podiatry clinic is glad of',
      items: [
        ['What you sell at the counter, with its stock', 'Stock only moves with a delivery, an adjustment with a reason or a sale, so the shelf matches the list.'],
        ['The check-up, without relying on memory', 'A list of the patients who have gone a while without an appointment, to contact them before they go elsewhere.'],
        ['The Google review asks for itself', 'After the visit, QuiroFlow can ask the patient for a rating.'],
      ],
    },
    team: { h2: 'For a solo podiatrist and for clinics with several treatment rooms', items: team('A calendar per podiatrist') },
    data: { h2: 'Protecting your podiatry patients’ data' },
    price: { h2: 'What QuiroFlow costs for podiatrists', text: PRICE },
    faq: {
      h2: 'Frequently asked questions about podiatry software',
      items: [
        { q: 'Does it work if I am a podiatrist working alone?', a: 'Yes. The Solo plan is for one practitioner and one location. Reception and admin do not pay.' },
        { q: 'Can I sell products and keep track of stock?', a: 'Yes. Each product has its VAT and its stock with a minimum. You sell it along with the session and the stock is deducted for you.' },
        { q: 'Can I keep photos in the podiatry clinical record?', a: 'Yes. You attach photos and PDF reports to the patient’s record and they are shown right there, with their date and who uploaded them.' },
        { q: 'Can I use a foot chart in my forms?', a: 'Yes. In the form editor you add an image to draw on and upload the chart you want. The patient marks it on their phone.' },
        { q: 'Can patients book online?', a: 'Yes. Your clinic has its own booking page, with each podiatrist’s real availability.' },
        VF, MIGRATE, WHERE,
      ],
    },
    cta: { title: 'Try QuiroFlow for 15 days in your podiatry clinic', line: CTA_LINE },
  },
}

// English copy of the feature pages; see ./es.ts for the shape and the rules.
export const featureEn = {
  common: {
    functions: 'Features',
    others: 'Other features',
    names: {
      agenda: 'Online calendar',
      recordatorios: 'WhatsApp reminders',
      recepcionista: 'AI receptionist',
      historia: 'Digital clinical records',
      bonos: 'Packages and memberships',
      app: 'Patient app',
      verifactu: 'Invoicing',
      automatizaciones: 'Automations',
    },
    see: {
      agenda: 'See the online calendar',
      recordatorios: 'See WhatsApp reminders',
      recepcionista: 'See the AI receptionist',
      historia: 'See clinical records',
      bonos: 'See packages and payments',
      app: 'See the patient app',
    },
    alts: {
      inicio: 'The home screen of the patient app, with the next appointment, the waitlist and the sessions left',
      citas: 'A patient’s appointments in the app, with the button to confirm she is coming',
      midia: 'A practitioner’s day in the team app',
      recepcionista: 'A WhatsApp conversation in which the AI receptionist changes an appointment and confirms it',
      automatizacion: 'The automation editor with a flow of messages and waits',
    },
  },

  agenda: {
    crumb: 'Online calendar',
    h1: 'Online scheduling for clinics, with rooms and a waitlist',
    lead: 'The whole clinic’s appointment calendar on one screen, with online booking for your patients. Included in every plan, from €45 a month.',
    checks: ['Every appointment with its room or table', 'A waitlist that offers the cancelled slot', 'Online booking with your brand, at any hour'],
    benefits: {
      h2: 'An online appointment calendar that saves you calls',
      items: [
        ['Fewer calls to fit appointments in', 'The patient books or changes their appointment without calling, against your real hours.'],
        ['Fewer empty slots', 'When someone cancels, the waitlist gets the slot with a link.'],
        ['You know who is where', 'Arrived, in the room, at checkout: the status of every visit at a glance.'],
      ],
    },
    features: {
      h2: 'What the online appointment software includes',
      items: [
        ['Rooms and tables', 'One column per room. In online booking, the free room is assigned for you.'],
        ['Waitlist', 'One by one with a deadline, or everyone at once: whoever asks first gets it.'],
        ['Online booking', 'Your booking page, with your logo, your colour and your appointment types.'],
        ['Day, week and month', 'And the day of every location together on one screen.'],
        ['Repeating appointments', 'Every day, week or month, or the whole care plan in one go.'],
        ['Several places and classes', 'More than one patient at the same time, and classes with their own waitlist.'],
      ],
    },
    how: {
      h2: 'How your clinic’s calendar works',
      steps: [
        ['You set hours, rooms and appointment types', 'Each practitioner with their hours per location, and your region’s public holidays already loaded.'],
        ['The patient books, or you book them in', 'From your booking page, from the app or at the front desk.'],
        ['They get the confirmation and the reminder', 'On WhatsApp or by email.'],
        ['If someone cancels, the slot is offered', 'The waitlist gets a link to take it.'],
      ],
    },
    specialties: {
      h2: 'A calendar for every kind of clinic',
      items: {
        fisio: 'A calendar for physiotherapists, with a room or table on every session.',
        quiro: 'Many short visits a day, with the status of each one.',
        osteo: 'Long sessions with their room, and check-ups on their date.',
        podo: 'A calendar by treatment room, with the regular check-ups.',
      },
    },
    price: { h2: 'What the online calendar costs', text: 'It is included in every plan, with online booking and the waitlist. From €45 a month, with a 15-day trial and no card.' },
    faq: {
      h2: 'Frequently asked questions about the online appointment calendar',
      items: [
        { q: 'Can patients book their appointment online?', a: 'Yes. Each clinic has its own booking page, with its logo and colour, in Spanish, English and French. The patient chooses the appointment type, the practitioner and the time, and the appointment goes into the calendar straight away.' },
        { q: 'Can I ask for payment at booking?', a: 'Yes. You can ask for the full payment or a deposit when someone books online. If it is not paid, the time becomes free again.' },
        { q: 'How are rooms or tables assigned?', a: 'In online booking and in the app, the appointment takes the first free room. At the front desk you create the appointment in the column of the room you want, and you can change it afterwards.' },
        { q: 'How does the waitlist work?', a: 'You add whoever wants to come sooner. If you switch it on, when an appointment is cancelled the slot is offered for you, on WhatsApp or by email, with a personal link to take it.' },
        { q: 'Does it work for a clinic with several locations?', a: 'Yes. Each location has its own hours and rooms, and you can see the day of all of them together.' },
        { q: 'Does it sync with Google Calendar?', a: 'No. The patient can add their appointment to their phone’s calendar, and the team keeps the calendar in the QuiroFlow app.' },
        { q: 'Can I bring my appointments from another program?', a: 'Yes. Migration is included: we import patients and appointments from your current program or from a CSV or Excel file.' },
      ],
    },
    cta: { title: 'Try the online calendar for 15 days in your clinic', line: 'No card. If you stay, we migrate your data before you start paying.' },
  },

  recordatorios: {
    crumb: 'WhatsApp reminders',
    h1: 'WhatsApp appointment reminders for clinics',
    lead: 'The reminder goes out by itself, from your clinic’s number, and the patient confirms by replying. Included in every plan.',
    checks: ['From your clinic’s WhatsApp', 'The confirmed appointment is marked in the calendar for you', 'By email too, for anyone who does not use WhatsApp'],
    benefits: {
      h2: 'WhatsApp appointment reminders that get answered',
      items: [
        ['Fewer no-shows from a forgotten visit', 'The reminder arrives where the patient already looks: their WhatsApp.'],
        ['Nobody calls to confirm', 'The patient replies and the appointment is confirmed in the calendar.'],
        ['Cancellations arrive in time', 'If they cancel, the time is freed and can be offered to the waitlist.'],
      ],
    },
    features: {
      h2: 'What each appointment reminder message does',
      items: [
        ['Confirm', 'The patient replies or taps the button and the appointment becomes confirmed.'],
        ['Change', 'The appointment is flagged in the calendar so the front desk can find another time.'],
        ['Cancel', 'The appointment is cancelled, the practitioner is notified and the slot is freed.'],
        ['Your templates', 'You edit the text and, if you like, add reply buttons.'],
        ['In their language', 'Each patient gets the template in the language set in their record.'],
        ['Shared inbox', 'Replies arrive in a team inbox, with notes and assignment.'],
      ],
    },
    how: {
      h2: 'How WhatsApp appointment reminders work',
      steps: [
        ['You connect your clinic’s number', 'With your clinic’s WhatsApp Business account. You can keep using the app on your phone.'],
        ['You choose when it goes out', 'From one to seven days before the appointment, at 10:00.'],
        ['You add as many as you like', 'The same day at 9:00 or a few hours before, with an automation.'],
        ['The patient replies', 'And the calendar shows whether they confirm, want to change or cancel.'],
      ],
    },
    specialties: {
      h2: 'Reminders for every kind of clinic',
      items: {
        fisio: 'Fewer missed sessions halfway through a treatment.',
        quiro: 'A reminder for every visit of the care plan.',
        osteo: 'A reminder of the check-up when it is time to come back.',
        podo: 'A reminder of the regular check-up.',
      },
    },
    price: { h2: 'What WhatsApp reminders cost', text: 'They are included in every plan, along with automations. From €45 a month, with a 15-day trial and no card.' },
    faq: {
      h2: 'Frequently asked questions about the appointment reminder message',
      items: [
        { q: 'Which number are the reminders sent from?', a: 'From your clinic’s WhatsApp number, connected with your WhatsApp Business account. You can keep using the WhatsApp Business app on your phone with the same number.' },
        { q: 'What happens when the patient confirms?', a: 'The appointment shows as confirmed in the calendar. If they ask to change it, it is flagged so the front desk can find another time. If they cancel, the appointment is cancelled and the practitioner is notified.' },
        { q: 'When is the reminder sent?', a: 'You choose between one and seven days before the appointment. You can add more reminders, such as one on the morning of the same day, with an automation.' },
        { q: 'What if the patient does not use WhatsApp?', a: 'The reminder can also go out by email. Each channel is switched on separately. We do not send SMS.' },
        { q: 'Can I change the text of the message?', a: 'Yes. You edit your templates, in Spanish and English, and you can add buttons to confirm, change or cancel.' },
        { q: 'What other messages can the clinic send by itself?', a: 'The booking confirmation comes as standard. With automations you add, among others, the message after a no-show, the reminder to someone who left without a next appointment, the birthday greeting and the review request.' },
      ],
    },
    cta: { title: 'Try WhatsApp reminders for 15 days in your clinic', line: 'No card. If you stay, we migrate your data before you start paying.' },
  },

  recepcionista: {
    crumb: 'AI receptionist',
    h1: 'AI receptionist for clinics: answers and books on WhatsApp',
    lead: 'A virtual receptionist that answers with your prices and your hours, checks the calendar and books the appointment. €19 a month, or included in Practice and Clinic.',
    checks: ['Books, changes and cancels appointments in your calendar', 'Answers out of hours', 'Hands anything sensitive to a person'],
    benefits: {
      h2: 'A virtual receptionist that leaves no message unanswered',
      items: [
        ['Night-time messages, answered', 'Anyone who writes out of hours gets a reply and, if they want one, an appointment.'],
        ['The front desk looks after whoever is in front of it', 'Questions about prices, hours and free slots answer themselves.'],
        ['You decide how much it does', 'It sends by itself, or leaves you the draft to approve.'],
      ],
    },
    features: {
      h2: 'What this AI for clinics does',
      items: [
        ['Answers with your data', 'The prices of your appointment types and packages, your hours and whatever you tell it about the clinic.'],
        ['Books in your calendar', 'It finds free slots, offers them and books. For new patients too.'],
        ['Changes and cancels', 'It moves the appointment or cancels it, and adds people to the waitlist.'],
        ['Hands over', 'It notifies the team according to your rules and stays quiet when you reply.'],
        ['Understands voice notes', 'It transcribes voice notes and answers them.'],
        ['WhatsApp and more', 'Also Instagram, Messenger and the chat on your website.'],
      ],
    },
    how: {
      h2: 'How the chatbot for clinics that books appointments works',
      steps: [
        ['You tell it what it needs to know', 'With an interview or by reading your website. It takes prices and hours from QuiroFlow.'],
        ['You choose when it answers by itself', 'Out of hours, during opening hours too, or drafts only for you to approve.'],
        ['It answers and books', 'It replies in the language people write in, among those you choose.'],
        ['You see what it has done', 'Every conversation in the inbox, and a report of its replies and its bookings.'],
      ],
    },
    specialties: {
      h2: 'An AI receptionist for every kind of clinic',
      items: {
        fisio: 'It gives a time for the first session and says what a package costs.',
        quiro: 'It books the first visit and moves those of the care plan.',
        osteo: 'It answers while you are in a long session.',
        podo: 'It gives a time for the check-up and answers about prices.',
      },
    },
    price: { h2: 'What the AI receptionist costs', text: '€19 a month (€17 on annual billing), with 1,000 replies a month. It is included in Growth, Practice and Clinic. Extra replies cost €19 per 1,000, only the ones you use, and you can set a limit. Prices exclude VAT.' },
    faq: {
      h2: 'Frequently asked questions about the virtual receptionist',
      items: [
        { q: 'What is an AI receptionist?', a: 'It is an assistant that answers your patients’ messages with your clinic’s data and can book, change or cancel appointments in your calendar. It does not replace your team: it hands over the conversations it should not handle alone.' },
        { q: 'Where does it answer?', a: 'On your clinic’s WhatsApp, and also on Instagram, Facebook Messenger and the chat on your website. It does not take phone calls.' },
        { q: 'Where does it get the prices and hours from?', a: 'From your QuiroFlow account: the appointment types, the packages and each practitioner’s hours. The rest you tell it yourself in a profile you can change whenever you like.' },
        { q: 'What happens if it cannot answer or the matter is sensitive?', a: 'It hands the conversation to a person according to the rules you set, with a notification to the team. When it sees a warning sign it gives no medical advice: it passes it to the practitioner. It does not diagnose or promise results.' },
        { q: 'Can I review what it writes before it sends it?', a: 'Yes. There is a mode in which it only prepares drafts for you to approve. And if you reply in a conversation yourself, it stays quiet in it for an hour.' },
        { q: 'Which languages does it answer in?', a: 'In the language of the patient’s last message, among those you switch on: Spanish, Catalan, Basque, Galician, English, French, Portuguese, German and Italian.' },
        { q: 'What does the AI receptionist cost?', a: '€19 a month (€17 on annual billing) with 1,000 replies, or included in Growth, Practice and Clinic. Extra ones cost €19 per 1,000, only the ones you use, and you can set a limit.' },
      ],
    },
    cta: { title: 'Try the AI receptionist for 15 days in your clinic', line: 'No card. The trial includes 200 replies from the receptionist.' },
  },

  historia: {
    crumb: 'Digital clinical records',
    h1: 'Digital clinical records for clinics: notes, forms and signatures',
    lead: 'Each patient’s clinical history in their record: notes on your templates, forms signed on the phone, and documents. Included in every plan.',
    checks: ['Note templates with your own fields', 'Forms and consents signed on the phone', 'Photos, tests and documents in the record'],
    benefits: {
      h2: 'Clinical records software with no paper',
      items: [
        ['Notes in less time', 'The note starts from your template, from what the patient answered or from the previous note.'],
        ['Nothing to scan', 'The patient fills in and signs before coming, and it stays in their record.'],
        ['Everything in the same record', 'The patient’s notes, forms, documents, plan and payments, together.'],
      ],
    },
    features: {
      h2: 'What the clinical records program includes',
      items: [
        ['Note templates', 'You create your own with the fields you use and link them to each appointment type.'],
        ['SOAP note', 'Ready to use when the visit has no template.'],
        ['Forms and consents', 'Sent on WhatsApp or by email and signed with a finger.'],
        ['Body chart', 'The patient draws on an image where it hurts.'],
        ['Documents and photos', 'X-rays, reports and photos, by dragging the file onto the record.'],
        ['Posture compared', 'Photos from the front, the side and the back, compared between two dates.'],
      ],
    },
    how: {
      h2: 'How digital clinical records work',
      steps: [
        ['You prepare your templates', 'For notes and for forms. For forms, the AI writes you a first draft.'],
        ['The patient fills in and signs', 'They get the form on WhatsApp or by email, or fill it in at the clinic.'],
        ['You write the note of the visit', 'One per visit, with what the patient has already answered.'],
        ['You share what is needed', 'The reports and documents the patient sees in their app.'],
      ],
    },
    specialties: {
      h2: 'Clinical records for every specialty',
      items: {
        fisio: 'Physiotherapy clinical records: first assessment and progress session by session.',
        quiro: 'Listings by vertebra in the note of each adjustment.',
        osteo: 'Case history and body chart before the first visit.',
        podo: 'Podiatry clinical records, with progress photos.',
      },
    },
    price: { h2: 'What digital clinical records cost', text: 'They are included in every plan, with unlimited patients. From €45 a month, with a 15-day trial and no card.' },
    faq: {
      h2: 'Frequently asked questions about digital clinical records',
      items: [
        { q: 'What is a digital clinical record?', a: 'It is the record of a patient’s care kept in a program instead of on paper: their details, the notes of each visit, the signed forms and consents, and their documents.' },
        { q: 'Can I create my own note templates?', a: 'Yes. You build them with the fields you use and link them to the appointment types you want. A field can come already filled in with the answer from a form or with the previous note.' },
        { q: 'How does the patient sign a consent?', a: 'With a finger, on their phone, from a link they get on WhatsApp or by email, or at the clinic. The signed form stays in their record, and you can give it an expiry date so that you are told.' },
        { q: 'Who can see a patient’s records?', a: 'Whoever you decide: each person on the team has their own permissions. There is a log of who opens or changes each record, and you can require two-step sign-in.' },
        { q: 'Where are the clinical records stored?', a: 'On servers inside the European Union, backed up daily.' },
        { q: 'Can I export a patient’s records?', a: 'Yes. You download a patient’s full clinical history as a PDF, and your patient and appointment data as CSV, at no cost.' },
        { q: 'Can notes be dictated?', a: 'QuiroFlow does not write or dictate notes for you. On a phone you can use the keyboard’s dictation.' },
      ],
    },
    cta: { title: 'Try digital clinical records for 15 days in your clinic', line: 'No card. If you stay, we migrate your data before you start paying.' },
  },

  bonos: {
    crumb: 'Packages and memberships',
    h1: 'Session packages and memberships, with each session deducted at checkout',
    lead: 'You sell the package once and each session is deducted when you charge the visit. For physiotherapy, chiropractic, osteopathy and podiatry. Included in every plan.',
    checks: ['Sessions left in plain sight, for the patient too', 'One package for the whole family', 'Memberships that charge themselves'],
    benefits: {
      h2: 'A session package program that adds up',
      items: [
        ['Packages without a notebook', 'Each session is deducted when you charge, and you see how many are left.'],
        ['Payments without chasing', 'The fee charges itself and what is owed is sent with a payment link.'],
        ['A till that adds up', 'You close the day with what was taken by each method.'],
      ],
    },
    features: {
      h2: 'Packages, memberships and payments for your clinic',
      items: [
        ['Session packages', 'Of as many sessions as you like, with an expiry date if you need one and payment in instalments.'],
        ['Shared package', 'The whole family uses it, each from their own record.'],
        ['Memberships', 'Recurring fees charged with your clinic’s Stripe account.'],
        ['SEPA direct debit', 'Bank collections, with your GoCardless account.'],
        ['Payment link', 'On WhatsApp or by email; the patient pays by card.'],
        ['Products with stock', 'You sell at the same checkout and it tells you when stock runs low.'],
      ],
    },
    how: {
      h2: 'How session packages work',
      steps: [
        ['You create your packages', 'With their sessions, their price and, if you like, their expiry date.'],
        ['You sell it at checkout', 'The payment stays in the record and the invoice goes out with it.'],
        ['Each visit deducts one session', 'When you charge, the patient’s package is already selected.'],
        ['The patient sees what they have left', 'In their app, and in Apple Wallet or Google Wallet.'],
      ],
    },
    specialties: {
      h2: 'Packages and payments for every kind of clinic',
      items: {
        fisio: 'Physiotherapy packages of as many sessions as you like.',
        quiro: 'Packages and monthly fees for long care plans.',
        osteo: 'Packages of a few sessions and payment per visit.',
        podo: 'Payment per visit and product sales with stock.',
      },
    },
    price: { h2: 'What packages and payments cost', text: 'They are included in every plan, and QuiroFlow takes no commission on what you charge. Stripe and GoCardless apply their own fees. From €45 a month.' },
    faq: {
      h2: 'Frequently asked questions about session packages and memberships',
      items: [
        { q: 'How do session packages work?', a: 'You create packages of as many sessions as you like. When you charge the visit, the patient’s package is already selected and one session is deducted. If the visit is cancelled, the session goes back to the package.' },
        { q: 'Can a whole family use one package?', a: 'Yes. A shared package is used by the family members you link, each from their own record.' },
        { q: 'Can packages expire?', a: 'If you want them to, yes. The expiry counts from the sale or from the first session, as you choose.' },
        { q: 'What is the difference between a package and a membership?', a: 'A package is a number of sessions paid in advance. A membership is a recurring fee that charges itself, by card through Stripe or by bank direct debit.' },
        { q: 'Can a package be refunded?', a: 'Yes. You refund it from the patient’s record and the corrective invoice is generated for you.' },
        { q: 'Can I take payment with a card terminal?', a: 'QuiroFlow does not connect to the card terminal: you charge with your own and record the payment with its method, such as card, cash or Bizum. Online payments go through Stripe.' },
        { q: 'Does QuiroFlow charge commission on payments?', a: 'No. Card payments go to your clinic’s Stripe account and direct debits to your GoCardless account, each with its own fees.' },
      ],
    },
    cta: { title: 'Try packages and memberships for 15 days in your clinic', line: 'No card. If you stay, we migrate your data before you start paying.' },
  },

  app: {
    crumb: 'Patient app',
    h1: 'Patient app: appointments, exercises and payments for your clinic',
    lead: 'The app your patients carry on their phone, for iPhone and Android. Included in every plan.',
    checks: ['They book or change their appointment without calling', 'Home exercises with video', 'Payments, invoices and their package in Wallet'],
    benefits: {
      h2: 'An app for your clinic’s patients',
      items: [
        ['Fewer calls', 'The patient checks their appointment, changes it or books another without calling.'],
        ['Treatments that get followed', 'They see their exercises and tick off what they do.'],
        ['Easier payments', 'They pay what is owed and download their invoices.'],
      ],
    },
    features: {
      h2: 'What the patient does from the app',
      items: [
        ['Their appointments', 'They book, change or cancel, depending on what you allow.'],
        ['Exercises and habits', 'With video or photo, and reminders on the phone.'],
        ['Payments and invoices', 'They pay by card and download each invoice as a PDF.'],
        ['Their package in Wallet', 'In Apple Wallet and Google Wallet, with the sessions they have left.'],
        ['Family', 'One sign-in for their children’s appointments.'],
        ['Documents and messages', 'The reports you share and the messages with the clinic.'],
      ],
    },
    how: {
      h2: 'How your patients start using the app',
      steps: [
        ['They download the app', 'It is called QuiroFlow and it is on the App Store and Google Play.'],
        ['They sign in with your clinic’s code', 'They type it or scan the QR code on the front desk sign.'],
        ['They see what is theirs', 'Their next appointment, their package, their exercises and their invoices.'],
        ['You decide what is shown', 'You switch each part of the app on or hide it.'],
      ],
    },
    specialties: {
      h2: 'The patient app in each specialty',
      items: {
        fisio: 'Home exercises between one session and the next.',
        quiro: 'Their care plan and their posture compared.',
        osteo: 'Their check-up appointments and their documents.',
        podo: 'Their check-ups and their invoices.',
      },
    },
    price: { h2: 'What the patient app costs', text: 'It is included in every plan. Adding your clinic’s logo and colour is an extra. From €45 a month, with a 15-day trial and no card.' },
    faq: {
      h2: 'Frequently asked questions about the patient app',
      items: [
        { q: 'Is it on iPhone and Android?', a: 'Yes. It is called QuiroFlow and it is on the App Store and on Google Play. The patient can also sign in from a browser.' },
        { q: 'How does a patient get into my clinic’s app?', a: 'With your clinic’s code, just once: they type it or scan the QR code on the sign you put at the front desk.' },
        { q: 'Can the patient book their appointment from the app?', a: 'Yes, and change or cancel it, if you allow it. Each option is switched on separately.' },
        { q: 'Does the app carry my clinic’s name?', a: 'In the stores the app is called QuiroFlow. Inside, it can carry your clinic’s logo, name and colour, as an extra.' },
        { q: 'Can parents manage their children’s appointments?', a: 'Yes. The front desk links the family’s records and the adult switches from one person to another with the same sign-in.' },
        { q: 'Which languages is the app in?', a: 'Spanish, English, Portuguese and German.' },
        { q: 'Can a video consultation be held from the app?', a: 'Yes. The patient joins the video consultation from the app or from a link, without installing anything else.' },
      ],
    },
    cta: { title: 'Try QuiroFlow for 15 days and put the app in your patients’ hands', line: 'No card. If you stay, we migrate your data before you start paying.' },
  },
}

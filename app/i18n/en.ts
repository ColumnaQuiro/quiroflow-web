import type { Messages } from './es'

export const en: Messages = {
  nav: {
    features: 'Features',
    pricing: 'Pricing',
    comparison: 'Compare',
    migrate: 'Switch systems',
    chiro: 'Chiropractic',
    physio: 'Physiotherapy',
    resources: 'Resources',
    contact: 'Contact',
    bookDemo: 'Book a demo',
    bookDemoShort: 'Demo',
    startTrial: 'Start free trial',
    startTrialShort: 'Try it',
  },

  hero: {
    badge: 'Practice management software for clinics',
    titleLine1: 'Your whole clinic in one app.',
    titleLine2: 'From the first message to the re-exam.',
    description: "The leads from your ads, the AI receptionist that answers and books, the calendar, posture analysis, care plans, packages, VeriFactu invoices and your patients' app. It all shares one patient record, so nothing needs syncing and nothing gets lost on the way. For chiropractic, physiotherapy, osteopathy and podiatry clinics.",
    ctaPrimary: 'Start 15-day trial',
    ctaSecondary: 'Book a demo',
    seeFeatures: 'See features',
    proof: ['15-day trial', 'No card required', 'Migration included'],
    // The five steps of a patient's journey, which name the One app section below.
    verbs: ['Attract', 'Respond', 'Treat', 'Get paid', 'Retain'],
  },



  video: {
    eyebrow: 'See the product',
    title: 'QuiroFlow running, in 90 seconds',
    description: 'A walk through the calendar, the packages and the reminders with real clinic data — no slides.',
  },











  whatsapp: {
    eyebrow: 'WhatsApp built in',
    title: 'Reminders confirmed in one tap',
    description: 'Automatic reminders with buttons to confirm or reschedule an appointment in one tap, recalls for inactive patients, and the messages your patients send you land directly in your QuiroFlow inbox — no switching apps, no relying on them opening an email.',
    short: 'WhatsApp reminders with a button to confirm or reschedule, and automatic recalls for patients you have not seen in a while.',
  },

  booking: {
    eyebrow: 'Online booking',
    title: 'A booking widget on your own subdomain',
    description: 'Every clinic gets its own public booking page, with your branding and real availability. Patients book without calling, and the appointment lands straight in your calendar.',
    short: 'Your own booking page, with your branding and real opening hours. The appointment lands straight in the calendar.',
  },

  receptionist: {
    eyebrow: 'New · AI receptionist',
    title: 'Answers your WhatsApp and books the visit, even at eleven at night',
    description: 'The AI receptionist replies on WhatsApp to your patients and to people writing for the first time, using what you tell it about the clinic: prices, hours, what you treat. It offers real free times from your calendar and, once the patient picks one, books or moves the visit itself. You decide when it answers on its own — outside clinic hours, or during them too — and when it only leaves a draft for you to approve. Anything that is not its to answer goes to a person with a note in the conversation.',
    visual: {
      header: 'WHATSAPP · 22:47',
      patient1: 'Hi, any space this week for a first visit? My back is killing me',
      ai1: 'Hi Laura. The first visit is €50 and includes the assessment and the first session. I have Thursday at 10:00 or Friday at 17:30. Does either suit you?',
      patient2: 'Thursday at 10',
      ai2: 'Done: your first visit is on Thursday at 10:00 with Marta. You will get the confirmation here.',
      booked: 'Booked by the AI receptionist',
      footer: 'Answered on its own, outside clinic hours',
    },
  },

  waitlist: {
    eyebrow: 'Waitlist & continuity',
    title: 'No empty slots, no patients lost mid-treatment',
    description: "When an appointment is cancelled, QuiroFlow automatically offers that slot to the first patient on the waitlist, with a link to book it instantly. And if a patient on an active treatment plan falls behind their own cadence, you're alerted before they stop coming in. Plans are set as N visits every M weeks, booked in full in one go, and show week by week whether the patient is on track.",
    short: 'The cancelled slot re-offers itself, and you get told when a patient falls behind their plan.',
    visual: {
      canceledHeader: 'CANCELLED APPOINTMENT → RE-OFFERED',
      slot: 'Thu 10:00 · Room 2',
      canceledBadge: 'Cancelled',
      offeredTo: 'Offered to María G.',
      bookedBadge: 'Booked',
      delayedHeader: 'TREATMENT PLAN BEHIND SCHEDULE',
      patient: 'Carlos R. · every 1 week',
      delayBadge: '12 days behind',
    },
  },





  data: {
    badge: 'Your data, and the way out',
    title: 'Your data stays yours, including the day you leave',
    description: 'We are asking you to keep your patients\' clinical records with us. The least we can do is tell you where they live, who answers for them, and how you take them with you if you ever decide to go.',
    items: [
      {
        title: 'Hosted in the European Union',
        body: 'Your clinic\'s and your patients\' data is hosted on servers inside the EU, with no international transfers for ordinary processing.',
      },
      {
        title: 'Daily backups',
        body: 'A daily backup with retention, and point-in-time restore if something is deleted by mistake from your own account.',
      },
      {
        title: 'Full export, whenever you want',
        body: 'Patients, appointments, clinical notes, forms and billing export in open formats (CSV and PDF) from your account — no emailing to ask, no charge. There is no locked exit.',
      },
      {
        title: 'Data processor, in writing',
        body: 'Your clinic remains the controller of its patients\' data. QuiroFlow acts as data processor and signs the corresponding agreement, in line with the GDPR and the Spanish LOPDGDD.',
      },
      {
        title: 'Two-factor sign-in',
        body: 'Each person can protect their access with a code from an authenticator app, and your clinic can require it for the whole team. A stolen password on its own opens no patient record.',
      },
      {
        title: 'Activity log',
        body: "Who opened or changed each record, and who signed in and when, is logged and you can check it from Settings. And if you send a report over WhatsApp, it goes as a PDF that only opens with the patient's ID number.",
      },
    ],
    note: 'Need the technical detail or the processor agreement before you decide? Write to us and we will send it without putting you through a demo.',
  },

  // Homepage IntegrationsSection: who moves the money and sends the
  // messages. See the component for the brand rules (no Meta logo,
  // never "partner" for Stripe).
  integrations: {
    badge: 'Payments and messaging',
    title: 'Your money and your messages go through official providers',
    description: 'QuiroFlow does not hold your patients’ money or send WhatsApp through shortcuts. Each job goes through a specialist provider, connected to your own clinic’s account.',
    items: [
      {
        key: 'stripe',
        title: 'Card payments',
        body: 'Payment links from the chat and invoices patients pay in the app. You connect your own Stripe account and the money goes straight to your bank.',
      },
      {
        key: 'gocardless',
        title: 'Direct Debit',
        body: 'Fees and recurring payments by SEPA Direct Debit. If you already collect with GoCardless, you connect the same account and your patients do not have to sign a new mandate.',
      },
      {
        key: 'whatsapp',
        title: 'Official WhatsApp Business API',
        body: 'Reminders, messages and the AI receptionist go out through the official WhatsApp Business API, from your clinic’s number. No browser extensions or automated WhatsApp Web that end with a banned number.',
      },
    ],
    note: 'Stripe, GoCardless and WhatsApp are trademarks of their respective owners. Each provider charges its own fees, separate from your QuiroFlow subscription.',
  },

  comparison: {
    badge: 'Compare',
    title: 'How QuiroFlow compares',
    subtitle: 'No exaggeration: this is what each platform shows publicly on its own website.',
    featureHeader: 'Feature',
    yes: 'Yes',
    notShown: 'Not shown publicly',
    rows: [
      'Full export of your data from your own account',
      'Assigns a free room or table automatically',
      'WhatsApp appointment reminders and confirmation',
      'Patients choose how many reminders they get',
      '24/7 online booking for your patients',
      'Digital intake and consent forms',
      'Automatic legal invoices for packages and memberships',
      'Retention, conversion, and value-per-visit stats',
      'Waitlist: automatic re-offer of cancelled slots',
      'Alert when a patient falls behind on their treatment plan',
      'Automatic thank-you campaign for referring patients',
      'Automatic Google review request after the visit',
      'AI receptionist that answers and books appointments',
      'Posture analysis from photos',
      'Exercise library with video for patients',
      'Entry price published on its own website',
    ],
    footnote: 'Comparison built from information published on each provider\'s own website, or confirmed by the provider itself (October 2026). A "—" means the provider doesn\'t show it publicly, not that it doesn\'t exist — confirm directly with each one before deciding.',
  },


  pricing: {
    badge: 'Pricing',
    title: 'Priced per practitioner, not per patient',
    description: 'Unlimited patients on every plan. You only pay for the practitioners seeing patients — front desk and admin users are free and unlimited.',
    monthly: 'Monthly',
    annual: 'Annual',
    annualSave: 'Save 10%',
    perMonth: '/mo',
    billedAnnually: 'billed annually',
    mostChosen: 'Recommended',
    extraPro: 'Extra practitioner: €19/mo',
    extraSite: 'Extra site: €29/mo',
    growthAddOn: 'Growth (Facebook and Instagram ad leads, AI receptionist and Google reviews): +€39/mo',
    receptionistAddOn: 'Just the AI receptionist: +€19/mo',
    cta: 'Start 15-day trial',
    ctaSecondary: 'Talk to the team',
    exVat: 'ex. VAT',
    vatNote: 'Prices exclude VAT. 21% is added on the invoice.',
    verifactuNote: 'VeriFactu: included in every plan at no cost, also once you send to the AEAT for real.',
    receptionistNote: 'AI receptionist: €19/mo (€17/mo billed annually) on its own, or included in Growth and in the Practice and Clinic plans. 1,000 replies a month included; past them, €19 per 1,000, only the ones used.',
    ctaNote: '15-day trial. No card required. Migration included.',
    anchor: {
      title: 'About what one lost slot a week costs you',
      body: 'A cancellation that never gets refilled, at €45 a session, is roughly €180 a month. The Practice plan is €99. The automatic slot re-offer and the behind-schedule alert exist precisely to close that gap.',
    },
    tiers: {
      solo: {
        name: 'Solo',
        for: '1 practitioner, 1 site',
        features: [
          'Unlimited patients',
          'Free, unlimited admin users',
          'Calendar with automatic room assignment',
          'Online booking on your own page',
          'WhatsApp inbox, reminders and templates',
          'Recalls and automated campaigns',
          'Waitlist and care-plan continuity alerts',
          'Invoicing, payments and packages',
          'App for your team and your patients',
        ],
      },
      practice: {
        name: 'Practice',
        for: 'Up to 4 practitioners, 1 site',
        features: [
          'Everything in Solo',
          'Custom roles and permissions',
          'Advanced reporting: PVA, retention, conversion',
          'Extra practitioners at €19/mo',
          'Growth included: leads from your Facebook and Instagram ads, AI receptionist and Google reviews',
        ],
      },
      clinic: {
        name: 'Clinic',
        for: '6 practitioners and 2 sites included',
        features: [
          'Everything in Practice',
          'Multi-site',
          'API access and webhooks',
          'Assisted migration and priority support',
          'Growth included: leads from your Facebook and Instagram ads, AI receptionist and Google reviews',
        ],
      },
    },
  },

  faq: {
    title: 'Frequently asked questions',
    description: 'The two most expensive ones — data protection and migration — first.',
    items: [
      {
        q: 'How is my patients\' data handled?',
        a: 'In line with the GDPR and the Spanish LOPDGDD. Your clinic remains the controller of its patients\' data and QuiroFlow acts as data processor, signing the corresponding agreement with each clinic. Data is hosted on servers inside the European Union.',
      },
      {
        q: 'Can I migrate from the system I use now?',
        a: 'Yes, and it usually happens over a weekend. Patients and appointments import from your current system\'s export; where the source system allows it, clinical notes, treatment plans, payments and forms sync via API. Coming from a spreadsheet or software with no standard export, you import by CSV mapping your own columns. Migration is included, not billed separately.',
      },
      {
        q: 'And if I want to leave one day — can I take my data with me?',
        a: 'Yes, and without asking permission. Patients, appointments, clinical notes, forms and billing export as CSV and PDF from your own account, whenever you want, at no charge. We would rather say it before you ask.',
      },
      {
        q: 'What does the AI receptionist do, and what does it cost?',
        a: 'It answers WhatsApp from your patients and from people writing for the first time, using what you tell it about the clinic and the real free times in your calendar, and books or moves the visit once the patient picks a time. You choose whether it answers on its own (outside clinic hours, or during them too) or leaves drafts for you to approve, and it hands anything that is not its to answer to a person. It costs €19/mo (€17/mo billed annually) and includes 1,000 replies a month; past them, €19 per 1,000, charged only for the ones used, and you can set a monthly limit. It is included in Growth and in the Practice and Clinic plans.',
      },
      {
        q: 'Is QuiroFlow ready for VeriFactu?',
        a: "Yes. Every invoice carries its QR code, is chained to the previous one and is sent to the AEAT automatically. You can send with your clinic's own certificate or authorise QuiroFlow to send on your behalf. You start in test mode and switch to real sending on the day you choose. It is included in every plan at no cost.",
      },
      {
        q: 'Is there a mobile app?',
        a: 'Yes, for iPhone, iPad and Android. Your team has the calendar, records, payments and inbox on their phone, and your patients use the same app to confirm their appointments, pay and do their exercises. It is included in every plan.',
      },
      {
        q: 'Does it work if I am not a chiropractor?',
        a: 'Yes. QuiroFlow is used in chiropractic, physiotherapy, osteopathy and podiatry clinics. You define the session types, the rooms, the forms and the treatment plans, so the tool adapts to how you work instead of imposing a flow on you.',
      },
      {
        q: 'What does the 15-day trial include?',
        a: 'The whole product, nothing held back and no card required. If you decide to stay during the trial, we migrate your data before you start paying.',
      },
      {
        q: 'How are practitioners counted for pricing?',
        a: 'Only practitioners seeing patients count. Front desk, admin and management are free, unlimited users on every plan, and patients are never counted.',
      },
    ],
  },

  capture: {
    title: 'Not ready for a demo yet?',
    description: 'We will email you pricing and a summary of what QuiroFlow does, so you can look at it in your own time. No calls, no strings attached.',
    emailLabel: 'Your email',
    clinicLabel: 'Your clinic name (optional)',
    consentBefore: 'I have read and accept the',
    consentLink: 'privacy policy',
    button: 'Send',
    sending: 'Sending...',
    success: 'Got it. We will be in touch within 24 hours.',
    error: 'That did not go through. Try again, or email us directly.',
  },



  resources: {
    badge: 'Resources',
    title: 'Resources for running a clinic',
    description: 'Practical guides on scheduling, retention, packages and data protection in manual therapy clinics. No filler.',
    empty: {
      title: 'Nothing published yet',
      body: 'We are writing the first guides. Leave us your email and we will tell you when the first one lands — same form we use to send you pricing.',
    },
    readMore: 'Read',
    backToList: 'Back to Resources',
    publishedOn: 'Published on',
    readingTime: 'min read',
  },





  // Campaign landing for the automation angle. The product sections reuse
  // receptionist/whatsapp/waitlist/booking instead of duplicating copy.
  automatizaciones: {
    badge: 'Automation',
    title: 'Your clinic answers, reminds and wins patients back on its own',
    description: 'The AI receptionist answers your WhatsApp and books the appointment, reminders are confirmed with one tap, a cancelled slot is re-offered by itself, and you get told when a patient falls behind their plan. You are at the table, not on your phone.',
    ctaPrimary: 'Start a 15-day trial',
    ctaSecondary: 'Book a demo',
    seeFeatures: 'See how it works',
    sectionTitle: 'The four things you stop doing by hand',
    edge: {
      title: 'What changes in a clinic week',
      description: 'Not "saving time" in the abstract. Four specific holes that close themselves.',
      items: [
        {
          title: 'The 11pm WhatsApp',
          body: 'Someone who writes after hours gets an answer, real slots from your calendar and a booked appointment. They do not wait until morning — and by morning they have not gone elsewhere.',
        },
        {
          title: 'The last-minute cancellation',
          body: 'One session that never gets refilled, at 45 € a session, is about 180 € a month. The slot is offered straight to the first person on the waiting list, with a link to take it there and then.',
        },
        {
          title: 'The patient who stops coming',
          body: 'If someone on an active treatment plan falls behind their own cadence, you hear about it before they disappear. Not two months later, when they are gone.',
        },
        {
          title: 'The confirmation calls',
          body: 'Reminders carry a button to confirm or move the appointment. Whatever the patient answers lands in the calendar without anyone typing it in.',
        },
      ],
    },
    faq: {
      title: 'Questions about the automations',
      items: [
        {
          q: 'Can the AI receptionist cancel an appointment?',
          a: 'Yes, if you let it manage appointments: it books, moves and cancels the appointment the patient asks about. Anything outside its remit goes to a person, with a note in the conversation so they can pick it up.',
        },
        {
          q: 'Does it always answer, or only after hours?',
          a: 'You decide. It can answer on its own all the time, only outside opening hours, or just leave a draft for you to approve before it goes out.',
        },
        {
          q: 'What does it know about my clinic?',
          a: 'Whatever you tell it: prices, hours, what you treat and what you do not. The slots it offers are the real ones in your calendar, not invented.',
        },
        {
          q: 'Is all of it included in the price?',
          a: 'WhatsApp reminders, the waiting list and treatment-plan alerts are in every plan. The AI receptionist is included in the Practice and Clinic plans; on Solo you add it with the Growth add-on, 39 €/month plus VAT, or on its own for 19 €/month plus VAT.',
        },
      ],
    },
    cta: {
      title: 'Try it against your own calendar',
      description: '15 days, no card, migration included. If it does not fit, you have lost nothing.',
      button: 'Start a 15-day trial',
      buttonSecondary: 'Book a demo',
    },
  },

  errorPage: {
    notFoundTitle: 'Page not found',
    notFoundHeading: 'This page does not exist',
    notFoundBody: 'The link may be mistyped or the page may have moved. Everything else is one click from the homepage.',
    genericTitle: 'Something went wrong',
    genericHeading: 'Something went wrong',
    genericBody: 'We could not load this page. Try again in a moment or go back to the homepage.',
    home: 'Go to the homepage',
  },

  footer: {
    productTitle: 'Product',
    sectorsTitle: 'By speciality',
    companyTitle: 'Company',
    features: 'Features',
    automations: 'Automation',
    pricing: 'Pricing',
    comparison: 'Compare',
    migrate: 'Switch systems',
    chiro: 'Chiropractic',
    physio: 'Physiotherapy',
    osteo: 'Osteopathy',
    podo: 'Podiatry',
    resources: 'Resources',
    copyright: '© 2026 QuiroFlow. All rights reserved.',
    privacy: 'Privacy policy',
    terms: 'Legal notice',
    verifactu: 'VERI*FACTU responsible declaration',
    // Only rendered on Spanish pages -- the guide it links to is Spanish only.
    verifactuGuide: 'VERI*FACTU for clinics',
    cookiePolicy: 'Cookie policy',
    cookies: 'Cookie preferences',
  },

  consent: {
    title: 'Cookies',
    body: 'We use cookies that are necessary for the site to work and, only if you allow it, Google cookies to measure whether our ads lead to a demo. Declining limits nothing on the site.',
    accept: 'Accept',
    reject: 'Decline',
    settings: 'Customise',
    save: 'Save preferences',
    always: 'Always on',
    necessaryTitle: 'Necessary',
    necessaryBody: 'Required for the site to work and to remember your cookie choice.',
    adsTitle: 'Advertising',
    adsBody: 'Google Ads. Lets us see which ads end in a demo or a pricing request.',
    analyticsTitle: 'Analytics',
    analyticsBody: 'Aggregate measurement of site usage, so we know which pages work and which do not.',
  },

  mockups: {
    calendar: {
      weekLabel: 'Working week',
      dateRange: 'Sep 1 – 5',
      days: ['MON', 'TUE', 'WED'],
      types: {
        ajuste: 'Session',
        primeraVisita: '1st visit',
        revision: 'Check-up',
        cancelada: 'Cancelled',
      },
    },
    whatsapp: {
      reminderHeader: 'AUTOMATIC REMINDER',
      reminderMessage: 'Hi Ana 👋 Just a reminder of your appointment tomorrow at 10:00 with Marta.',
      confirmBtn: '✅ Confirm attendance',
      rescheduleBtn: '🔁 Reschedule',
      confirmedReply: 'Confirmed ✅',
      inboundHeader: 'INCOMING MESSAGE → QUIROFLOW INBOX',
      inboundMessage: 'Can I bring my son to the same appointment?',
    },
    booking: {
      label: 'ONLINE BOOKING · yourclinic.quiroflow.com',
      practitioners: [
        { initials: 'AT', name: 'Ana Torres', avail: 'Available Monday to Friday' },
        { initials: 'MR', name: 'Marco Ruiz', avail: 'Available Tuesday and Thursday' },
      ],
    },
  },
}

import type { Messages } from './es'

export const fr: Messages = {
  nav: {
    features: 'Fonctionnalités',
    pricing: 'Tarifs',
    comparison: 'Comparer',
    migrate: 'Changer de logiciel',
    chiro: 'Chiropraxie',
    physio: 'Kinésithérapie',
    resources: 'Ressources',
    contact: 'Contact',
    bookDemo: 'Réserver une démo',
    bookDemoShort: 'Démo',
    startTrial: 'Essai gratuit',
    startTrialShort: 'Essayer',
  },

  hero: {
    badge: 'Logiciel de gestion pour cabinets',
    titleLine1: 'Tout votre cabinet dans une seule app.',
    titleLine2: 'Du premier message au bilan de suivi.',
    description: "Les prospects de vos publicités, la réceptionniste IA qui répond et réserve, l'agenda, l'analyse posturale, les plans de soins, les forfaits, les factures VeriFactu et l'app de vos patients. Tout partage le même dossier patient : rien à synchroniser, rien ne se perd en route. Pour les cabinets de chiropraxie, kinésithérapie, ostéopathie et podologie.",
    ctaPrimary: "Démarrer l'essai de 15 jours",
    ctaSecondary: 'Réserver une démo',
    seeFeatures: 'Voir les fonctionnalités',
    proof: ['15 jours d\'essai', 'Sans carte bancaire', 'Migration incluse'],
    // The five steps of a patient's journey, which name the One app section below.
    verbs: ['Attirer', 'Répondre', 'Soigner', 'Encaisser', 'Fidéliser'],
  },



  video: {
    eyebrow: 'Voir le produit',
    title: 'QuiroFlow en fonctionnement, en 90 secondes',
    description: "Un tour de l'agenda, des forfaits et des rappels avec de vraies données de cabinet — sans diapositives.",
  },











  whatsapp: {
    eyebrow: 'WhatsApp intégré',
    title: 'Des rappels confirmés en un geste',
    description: "Des rappels automatiques avec des boutons pour confirmer ou déplacer le rendez-vous en un geste, des réactivations pour les patients inactifs, et les messages que vos patients vous envoient arrivent directement dans votre boîte QuiroFlow — sans changer d'application ni compter sur l'ouverture d'un e-mail.",
    short: "Des rappels WhatsApp avec bouton pour confirmer ou déplacer le rendez-vous, et des relances automatiques pour les patients que vous n'avez pas vus depuis longtemps.",
  },

  booking: {
    eyebrow: 'Réservation en ligne',
    title: 'Un module de réservation sur votre propre sous-domaine',
    description: "Chaque cabinet reçoit sa propre page publique de réservation, à votre marque et avec vos horaires réels. Les patients réservent sans appeler, et le rendez-vous arrive directement dans votre agenda.",
    short: 'Votre propre page de réservation, à votre marque et avec vos horaires réels. Le rendez-vous arrive directement dans l\'agenda.',
  },

  receptionist: {
    eyebrow: 'Nouveau · Réceptionniste IA',
    title: 'Elle répond à votre WhatsApp et réserve le rendez-vous, même à vingt-trois heures',
    description: "La réceptionniste IA répond sur WhatsApp à vos patients et aux personnes qui vous écrivent pour la première fois, avec ce que vous lui dites de la clinique : tarifs, horaires, ce que vous traitez. Elle propose de vrais créneaux libres de votre agenda et, dès que le patient en choisit un, réserve ou déplace le rendez-vous elle-même. Vous décidez quand elle répond seule — en dehors des horaires, ou aussi pendant — et quand elle laisse seulement un brouillon à valider. Ce qui ne la concerne pas passe à une personne avec une note dans la conversation.",
    visual: {
      header: 'WHATSAPP · 22:47',
      patient1: 'Bonjour, vous avez de la place cette semaine pour une première visite ? Mon dos me fait souffrir',
      ai1: 'Bonjour Laura. La première visite coûte 50 € et comprend le bilan et la première séance. J\'ai jeudi à 10:00 ou vendredi à 17:30. L\'un des deux vous convient ?',
      patient2: 'Jeudi à 10h',
      ai2: 'C\'est fait : votre première visite est jeudi à 10:00 avec Marta. Vous recevrez la confirmation ici.',
      booked: 'Réservé par la réceptionniste IA',
      footer: 'Réponse seule, en dehors des horaires',
    },
  },

  waitlist: {
    eyebrow: "Liste d'attente et continuité",
    title: 'Aucun créneau vide, aucun patient perdu en cours de traitement',
    description: "Quand un rendez-vous est annulé, QuiroFlow propose automatiquement ce créneau au premier patient de la liste d'attente, avec un lien pour le réserver immédiatement. Et si un patient suivant un plan de traitement actif prend du retard sur sa propre cadence, vous êtes prévenu avant qu'il ne cesse de venir. Les plans se définissent en N séances toutes les M semaines, se réservent en entier d'un coup et montrent semaine après semaine si le patient est à jour.",
    short: "Le créneau annulé se repropose tout seul, et vous êtes prévenu quand un patient prend du retard sur son plan.",
    visual: {
      canceledHeader: 'RENDEZ-VOUS ANNULÉ → REPROPOSÉ',
      slot: 'Jeu 10:00 · Salle 2',
      canceledBadge: 'Annulé',
      offeredTo: 'Proposé à María G.',
      bookedBadge: 'Réservé',
      delayedHeader: 'PLAN DE TRAITEMENT EN RETARD',
      patient: 'Carlos R. · toutes les 1 semaine',
      delayBadge: '12 jours de retard',
    },
  },





  data: {
    badge: 'Vos données, et la sortie',
    title: 'Vos données restent les vôtres, y compris le jour où vous partez',
    description: "Nous vous demandons de nous confier le dossier clinique de vos patients. Le minimum est de vous dire où il est hébergé, qui en répond, et comment vous le récupérez si vous décidez un jour de partir.",
    items: [
      {
        title: "Hébergées dans l'Union européenne",
        body: "Les données de votre cabinet et de vos patients sont hébergées sur des serveurs situés dans l'UE, sans transfert international pour le traitement ordinaire.",
      },
      {
        title: 'Sauvegardes quotidiennes',
        body: "Une sauvegarde quotidienne avec rétention, et une restauration à un instant antérieur si quelque chose est supprimé par erreur depuis votre propre compte.",
      },
      {
        title: 'Export complet, quand vous voulez',
        body: "Patients, rendez-vous, notes cliniques, formulaires et facturation s'exportent dans des formats ouverts (CSV et PDF) depuis votre compte, sans le demander par e-mail et sans frais. Il n'y a pas de porte de sortie fermée.",
      },
      {
        title: 'Sous-traitant, par contrat',
        body: "Votre cabinet reste responsable des données de ses patients. QuiroFlow agit en tant que sous-traitant et signe le contrat correspondant, conformément au RGPD et à la LOPDGDD espagnole.",
      },
      {
        title: 'Double authentification',
        body: "Chaque personne peut protéger son accès avec un code d'une app d'authentification, et votre cabinet peut l'imposer à toute l'équipe. Un mot de passe volé, à lui seul, n'ouvre aucun dossier.",
      },
      {
        title: "Journal d'activité",
        body: "Qui a ouvert ou modifié chaque dossier, et qui s'est connecté et quand, est enregistré et consultable depuis les Réglages. Et si vous envoyez un compte rendu par WhatsApp, il part dans un PDF qui ne s'ouvre qu'avec le numéro d'identité du patient.",
      },
    ],
    note: "Vous avez besoin du détail technique ou du contrat de sous-traitance avant de décider ? Écrivez-nous et nous vous l'envoyons sans passer par une démo.",
  },

  // Homepage IntegrationsSection: who moves the money and sends the
  // messages. See the component for the brand rules (no Meta logo,
  // never "partner" for Stripe).
  integrations: {
    badge: 'Paiements et messages',
    title: 'Votre argent et vos messages passent par des prestataires officiels',
    description: 'QuiroFlow ne garde pas l’argent de vos patients et n’envoie pas de WhatsApp par des raccourcis. Chaque tâche passe par un prestataire spécialisé, connecté au compte de votre propre cabinet.',
    items: [
      {
        key: 'stripe',
        title: 'Paiement par carte',
        body: 'Liens de paiement depuis le chat et factures que le patient règle dans l’app. Vous connectez votre propre compte Stripe et l’argent arrive directement sur votre compte bancaire.',
      },
      {
        key: 'gocardless',
        title: 'Prélèvement bancaire',
        body: 'Cotisations et paiements récurrents par prélèvement SEPA. Si vous prélevez déjà avec GoCardless, vous connectez le même compte et vos patients n’ont pas à signer un nouveau mandat.',
      },
      {
        key: 'whatsapp',
        title: 'API officielle WhatsApp Business',
        body: 'Rappels, messages et réceptionniste IA passent par l’API officielle WhatsApp Business, depuis le numéro de votre cabinet. Pas d’extension ni de WhatsApp Web automatisé qui finissent par un numéro bloqué.',
      },
    ],
    note: 'Stripe, GoCardless et WhatsApp sont des marques de leurs propriétaires respectifs. Chaque prestataire facture ses propres frais, en plus de l’abonnement QuiroFlow.',
  },

  comparison: {
    badge: 'Comparer',
    title: 'Comment QuiroFlow se compare',
    subtitle: "Sans exagérer : voici ce que chaque plateforme affiche publiquement sur son propre site.",
    featureHeader: 'Fonctionnalité',
    yes: 'Oui',
    notShown: 'Non affiché publiquement',
    rows: [
      'Export complet de vos données depuis votre compte',
      'Attribue automatiquement une salle ou une table libre',
      'Rappels et confirmation de rendez-vous par WhatsApp',
      'Le patient choisit combien de rappels il reçoit',
      'Réservation en ligne 24h/24 pour vos patients',
      "Formulaires numériques d'admission et de consentement",
      'Factures légales automatiques pour forfaits et abonnements',
      'Statistiques de fidélisation, conversion et valeur par visite',
      "Liste d'attente : nouvelle proposition automatique des créneaux annulés",
      'Alerte quand un patient prend du retard sur son plan de traitement',
      'Campagne automatique de remerciement aux patients qui recommandent',
      'Demande automatique d\'avis Google après la visite',
      'Réceptionniste IA qui répond et prend les rendez-vous',
      'Analyse posturale à partir de photos',
      "Bibliothèque d'exercices en vidéo pour le patient",
      "Tarif d'entrée publié sur son propre site",
    ],
    footnote: "Comparatif établi à partir des informations publiées sur les sites officiels de chaque fournisseur, ou confirmées par le fournisseur lui-même (octobre 2026). Un « — » indique que le fournisseur ne l'affiche pas publiquement, pas que cela n'existe pas — vérifiez directement auprès de chacun avant de décider.",
  },


  pricing: {
    badge: 'Tarifs',
    title: 'Un tarif par praticien, pas par patient',
    description: "Patients illimités sur tous les forfaits. Vous ne payez que pour les praticiens qui consultent — accueil et administration sont gratuits et illimités.",
    monthly: 'Mensuel',
    annual: 'Annuel',
    annualSave: 'Économisez 10 %',
    perMonth: '/mois',
    billedAnnually: 'facturé annuellement',
    mostChosen: 'Recommandé',
    extraPro: 'Praticien supplémentaire : 19 €/mois',
    extraSite: 'Site supplémentaire : 29 €/mois',
    growthAddOn: 'Growth (leads Facebook et Instagram, réceptionniste IA et avis Google) : +39 €/mois',
    receptionistAddOn: 'Seulement la réceptionniste IA : +19 €/mois',
    cta: "Démarrer l'essai de 15 jours",
    ctaSecondary: "Parler à l'équipe",
    exVat: 'HT',
    vatNote: "Prix hors taxes. 21 % de TVA s'ajoutent sur la facture.",
    verifactuNote: "VeriFactu : inclus dans toutes les formules, sans frais, y compris pour l'envoi réel à l'AEAT.",
    receptionistNote: 'Réceptionniste IA : 19 €/mois (17 €/mois en annuel) seule, ou incluse dans Growth et dans les formules Practice et Clinic. 1 000 réponses par mois incluses ; au-delà, 19 € les 1 000, uniquement celles utilisées.',
    ctaNote: "15 jours d'essai. Sans carte bancaire. Migration incluse.",
    anchor: {
      title: "Le prix d'un créneau perdu par semaine",
      body: "Une annulation qui n'est jamais recomblée, à 45 € la séance, représente environ 180 € par mois. Le forfait Practice coûte 99 €. La nouvelle proposition automatique du créneau et l'alerte de retard existent précisément pour combler ce trou.",
    },
    tiers: {
      solo: {
        name: 'Solo',
        for: '1 praticien, 1 site',
        features: [
          'Patients illimités',
          "Utilisateurs d'administration gratuits et illimités",
          'Agenda avec attribution automatique des salles',
          'Réservation en ligne sur votre propre page',
          'WhatsApp : boîte de réception, rappels et modèles',
          'Rappels de contrôle et campagnes automatiques',
          "Liste d'attente et alertes de continuité",
          'Facturation, paiements et forfaits',
          'App pour votre équipe et vos patients',
        ],
      },
      practice: {
        name: 'Practice',
        for: "Jusqu'à 4 praticiens, 1 site",
        features: [
          'Tout ce que contient Solo',
          'Rôles et permissions personnalisés',
          'Rapports avancés : valeur par visite, fidélisation, conversion',
          'Praticiens supplémentaires à 19 €/mois',
          'Growth inclus : leads de vos publicités Facebook et Instagram, réceptionniste IA et avis Google',
        ],
      },
      clinic: {
        name: 'Clinic',
        for: '6 praticiens et 2 sites inclus',
        features: [
          'Tout ce que contient Practice',
          'Multi-sites',
          'API et webhooks',
          'Migration assistée et support prioritaire',
          'Growth inclus : leads de vos publicités Facebook et Instagram, réceptionniste IA et avis Google',
        ],
      },
    },
  },

  faq: {
    title: 'Questions fréquentes',
    description: "Les deux plus coûteuses — protection des données et migration — en premier.",
    items: [
      {
        q: 'Comment les données de mes patients sont-elles traitées ?',
        a: "Conformément au RGPD et à la LOPDGDD espagnole. Votre cabinet reste responsable des données de ses patients et QuiroFlow agit en tant que sous-traitant, en signant le contrat correspondant avec chaque cabinet. Les données sont hébergées sur des serveurs situés dans l'Union européenne.",
      },
      {
        q: 'Puis-je migrer depuis le logiciel que j\'utilise aujourd\'hui ?',
        a: "Oui, et cela se fait généralement en un week-end. Patients et rendez-vous sont importés depuis l'export de votre logiciel actuel ; quand le système d'origine le permet, notes cliniques, plans de traitement, paiements et formulaires se synchronisent via API. Si vous venez d'un tableur ou d'un logiciel sans export standard, vous importez par CSV en mappant vos propres colonnes. La migration est incluse, elle n'est pas facturée à part.",
      },
      {
        q: 'Et si un jour je veux partir ? Puis-je emporter mes données ?',
        a: "Oui, et sans demander la permission. Patients, rendez-vous, notes cliniques, formulaires et facturation s'exportent en CSV et PDF depuis votre propre compte, quand vous le souhaitez et sans frais. Nous préférons le dire avant que vous ne posiez la question.",
      },
      {
        q: 'Que fait la réceptionniste IA et combien coûte-t-elle ?',
        a: "Elle répond sur WhatsApp à vos patients et aux personnes qui écrivent pour la première fois, avec les informations que vous lui donnez sur la clinique et les vrais créneaux libres de votre agenda, et réserve ou déplace le rendez-vous quand le patient choisit une heure. Vous choisissez si elle répond seule (en dehors des horaires, ou aussi pendant) ou si elle laisse des brouillons à valider, et ce qui ne la concerne pas passe à une personne. Elle coûte 19 €/mois (17 €/mois en annuel) et inclut 1 000 réponses par mois ; au-delà, 19 € les 1 000, facturées uniquement si elles sont utilisées, et vous pouvez fixer une limite mensuelle. Elle est incluse dans Growth et dans les formules Practice et Clinic.",
      },
      {
        q: 'QuiroFlow est-il prêt pour VeriFactu ?',
        a: "Oui. Chaque facture porte son QR code, est chaînée à la précédente et est envoyée automatiquement à l'AEAT. Vous pouvez envoyer avec le certificat de votre cabinet ou autoriser QuiroFlow à envoyer pour vous. Vous commencez en mode test et passez à l'envoi réel le jour que vous choisissez. C'est inclus dans toutes les formules, sans frais.",
      },
      {
        q: 'Y a-t-il une app mobile ?',
        a: "Oui, pour iPhone, iPad et Android. Votre équipe a l'agenda, les dossiers, les encaissements et la messagerie sur son téléphone, et vos patients utilisent la même app pour confirmer leurs rendez-vous, payer et faire leurs exercices. Elle est incluse dans toutes les formules.",
      },
      {
        q: 'Est-ce utile si je ne suis pas chiropracteur ?',
        a: "Oui. QuiroFlow est utilisé dans des cabinets de chiropraxie, kinésithérapie, ostéopathie et podologie. Les types de séance, les salles, les formulaires et les plans de traitement, c'est vous qui les définissez : l'outil s'adapte à votre façon de travailler au lieu de vous imposer un flux.",
      },
      {
        q: "Que comprend l'essai de 15 jours ?",
        a: "Le produit entier, sans restriction et sans carte bancaire. Si vous décidez de rester pendant l'essai, nous migrons vos données avant que vous ne commenciez à payer.",
      },
      {
        q: 'Comment les praticiens sont-ils comptés dans le tarif ?',
        a: "Seuls les praticiens qui consultent sont comptés. Accueil, administration et direction sont des utilisateurs gratuits et illimités sur tous les forfaits, et les patients ne sont jamais comptés.",
      },
    ],
  },

  capture: {
    title: 'Pas encore prêt pour une démo ?',
    description: "Nous vous envoyons les tarifs et un résumé des fonctionnalités par e-mail, à consulter tranquillement. Sans appel et sans engagement.",
    emailLabel: 'Votre e-mail',
    clinicLabel: 'Nom de votre cabinet (facultatif)',
    consentBefore: "J'ai lu et j'accepte la",
    consentLink: 'politique de confidentialité',
    button: 'Envoyer',
    sending: 'Envoi...',
    success: 'Bien reçu. Nous vous répondons sous 24 heures.',
    error: "L'envoi a échoué. Réessayez, ou écrivez-nous directement.",
  },



  resources: {
    badge: 'Ressources',
    title: 'Ressources pour gérer un cabinet',
    description: "Des guides pratiques sur l'agenda, la fidélisation, les forfaits et la protection des données dans les cabinets de thérapie manuelle. Sans remplissage.",
    empty: {
      title: "Rien n'est encore publié",
      body: "Nous écrivons les premiers guides. Laissez-nous votre e-mail et nous vous prévenons dès que le premier sort — c'est le même formulaire que celui des tarifs.",
    },
    readMore: 'Lire',
    backToList: 'Retour aux Ressources',
    publishedOn: 'Publié le',
    readingTime: 'min de lecture',
  },





  // Landing de campagne pour l'angle automatisations. Les sections produit
  // réutilisent receptionist/whatsapp/waitlist/booking au lieu de dupliquer.
  automatizaciones: {
    badge: 'Automatisations',
    title: "Votre cabinet répond, rappelle et récupère les patients tout seul",
    description: "La réceptionniste IA répond à votre WhatsApp et réserve le rendez-vous, les rappels se confirment en un geste, un créneau annulé est reproposé tout seul, et vous êtes prévenu quand un patient prend du retard sur son plan. Vous êtes à la table, pas sur votre téléphone.",
    ctaPrimary: "Essai de 15 jours",
    ctaSecondary: "Réserver une démo",
    seeFeatures: "Voir comment ça marche",
    sectionTitle: "Les quatre choses que vous cessez de faire à la main",
    edge: {
      title: "Ce qui change dans une semaine de cabinet",
      description: "Pas du \"gain de temps\" en general. Quatre trous précis qui se bouchent tout seuls.",
      items: [
        {
          title: "Le WhatsApp de 23 h",
          body: "Celui qui écrit hors horaires reçoit une réponse, de vrais créneaux de votre agenda et un rendez-vous réservé. Il n'attend pas demain — et demain, il n'est pas parti ailleurs.",
        },
        {
          title: "L'annulation de dernière minute",
          body: "Une séance jamais remplacée, à 45 € la séance, représente environ 180 € par mois. Le créneau est proposé directement au premier de la liste d'attente, avec un lien pour le prendre tout de suite.",
        },
        {
          title: "Le patient qui ne revient plus",
          body: "Si quelqu'un avec un plan de traitement actif prend du retard sur sa propre cadence, vous êtes prévenu avant qu'il ne disparaisse. Pas deux mois plus tard, quand il est parti.",
        },
        {
          title: "Les appels de confirmation",
          body: "Les rappels comportent un bouton pour confirmer ou déplacer le rendez-vous. Ce que le patient répond arrive dans l'agenda sans que personne ne le saisisse.",
        },
      ],
    },
    faq: {
      title: "Questions sur les automatisations",
      items: [
        {
          q: "La réceptionniste IA peut-elle annuler un rendez-vous ?",
          a: "Oui, si vous la laissez gérer les rendez-vous : elle réserve, déplace et annule le rendez-vous que le patient demande. Ce qui sort de son périmètre passe à une personne, avec une note dans la conversation.",
        },
        {
          q: "Répond-elle toujours, ou seulement hors horaires ?",
          a: "C'est vous qui décidez. Elle peut répondre seule tout le temps, uniquement hors horaires, ou se contenter de préparer un brouillon que vous validez.",
        },
        {
          q: "Que sait-elle de mon cabinet ?",
          a: "Ce que vous lui dites : tarifs, horaires, ce que vous traitez et ce que vous ne traitez pas. Les créneaux proposés sont les vrais créneaux de votre agenda.",
        },
        {
          q: "Est-ce que tout est compris dans le prix ?",
          a: "Les rappels WhatsApp, la liste d'attente et les alertes de plan de traitement sont dans toutes les formules. La réceptionniste IA est incluse dans les formules Practice et Clinic ; avec Solo, vous l'ajoutez avec l'option Growth, 39 €/mois hors taxes, ou seule pour 19 €/mois hors taxes.",
        },
      ],
    },
    cta: {
      title: "Essayez-le sur votre propre agenda",
      description: "15 jours, sans carte, migration comprise. Si cela ne convient pas, vous n'avez rien perdu.",
      button: "Essai de 15 jours",
      buttonSecondary: "Réserver une démo",
    },
  },

  errorPage: {
    notFoundTitle: 'Page introuvable',
    notFoundHeading: "Cette page n'existe pas",
    notFoundBody: "Le lien est peut-être mal saisi ou la page a été déplacée. Tout le reste est à un clic depuis l'accueil.",
    genericTitle: "Une erreur s'est produite",
    genericHeading: "Une erreur s'est produite",
    genericBody: "Nous n'avons pas pu charger cette page. Réessayez dans un instant ou revenez à l'accueil.",
    home: "Aller à l'accueil",
  },

  footer: {
    productTitle: 'Produit',
    sectorsTitle: 'Par spécialité',
    companyTitle: 'Entreprise',
    features: 'Fonctionnalités',
    automations: 'Automatisations',
    pricing: 'Tarifs',
    comparison: 'Comparer',
    migrate: 'Changer de logiciel',
    chiro: 'Chiropraxie',
    physio: 'Kinésithérapie',
    osteo: 'Ostéopathie',
    podo: 'Podologie',
    resources: 'Ressources',
    copyright: '© 2026 QuiroFlow. Tous droits réservés.',
    privacy: 'Politique de confidentialité',
    terms: 'Mentions légales',
    verifactu: 'Déclaration responsable VERI*FACTU',
    // Only rendered on Spanish pages -- the guide it links to is Spanish only.
    verifactuGuide: 'VERI*FACTU pour les cabinets',
    cookiePolicy: 'Politique de cookies',
    cookies: 'Préférences de cookies',
  },

  consent: {
    title: 'Cookies',
    body: "Nous utilisons des cookies nécessaires au fonctionnement du site et, uniquement avec votre accord, des cookies Google pour mesurer si nos annonces débouchent sur une démo. Refuser ne limite rien sur le site.",
    accept: 'Accepter',
    reject: 'Refuser',
    settings: 'Personnaliser',
    save: 'Enregistrer mes préférences',
    always: 'Toujours actifs',
    necessaryTitle: 'Nécessaires',
    necessaryBody: 'Indispensables au fonctionnement du site et à la mémorisation de votre choix de cookies.',
    adsTitle: 'Publicité',
    adsBody: "Google Ads. Nous permet de savoir quelles annonces aboutissent à une démo ou à une demande de tarifs.",
    analyticsTitle: "Mesure d'audience",
    analyticsBody: "Mesure agrégée de l'utilisation du site, pour savoir quelles pages fonctionnent.",
  },

  mockups: {
    calendar: {
      weekLabel: 'Semaine de travail',
      dateRange: '1 – 5 sept.',
      days: ['LUN', 'MAR', 'MER'],
      types: {
        ajuste: 'Séance',
        primeraVisita: '1re visite',
        revision: 'Contrôle',
        cancelada: 'Annulé',
      },
    },
    whatsapp: {
      reminderHeader: 'RAPPEL AUTOMATIQUE',
      reminderMessage: 'Bonjour Ana 👋 Petit rappel de votre rendez-vous demain à 10h00 avec Marta.',
      confirmBtn: '✅ Confirmer ma présence',
      rescheduleBtn: '🔁 Reporter',
      confirmedReply: 'Confirmé ✅',
      inboundHeader: 'MESSAGE REÇU → BOÎTE QUIROFLOW',
      inboundMessage: 'Puis-je amener mon fils au même rendez-vous ?',
    },
    booking: {
      label: 'RÉSERVATION EN LIGNE · votrecabinet.quiroflow.com',
      practitioners: [
        { initials: 'AT', name: 'Ana Torres', avail: 'Disponible du lundi au vendredi' },
        { initials: 'MR', name: 'Marco Ruiz', avail: 'Disponible mardi et jeudi' },
      ],
    },
  },
}

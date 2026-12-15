// French copy of the four specialty pages. Same shape as specialty/es.ts;
// what several pages say in the same words is written once at the top.
//
// vue-i18n reserves @ { } | in messages: none of these strings may use them.
const ALL = 'Voir toutes les fonctions'
const whatsapp = (big: string) => ({ label: 'WhatsApp', h3: 'Rappels WhatsApp', big, text: 'Le rappel porte des boutons pour confirmer ou déplacer le rendez-vous.', points: ['Des rappels que le patient confirme', 'Une messagerie partagée par l’équipe', 'Une réceptionniste IA qui réserve', 'Répond en dehors des horaires'], link: 'Voir les automatisations' })
const invoicing = (h3: string, third: string) => ({ label: 'Facturation VeriFactu', h3, big: 'La facture part toute seule', text: 'Vous émettez la facture depuis le dossier, avec son QR, et le patient l’a dans son app.', points: ['Une facture avec son QR en un clic', 'Inclus dans toutes les formules', third, 'Le patient la télécharge dans l’app'], link: ALL })
const team = (first: string) => [
  [first, 'Et des droits par personne : chacun voit ce qui le concerne.'],
  ['L’accueil ne paie pas', 'Seuls comptent ceux qui consultent. Accueil et administration sont gratuits.'],
  ['Plusieurs sites dans un compte', 'Avec un agenda qui les réunit tous.'],
]
const PRICE = 'À partir de 45 € par mois et par praticien, avec patients illimités et VeriFactu inclus. 15 jours d’essai sans carte bancaire.'
const CTA_LINE = 'Sans carte bancaire. Si vous restez, nous migrons vos données avant le premier paiement.'
const VF = { q: 'Est-il conforme à VeriFactu ?', a: 'Oui. Chaque facture porte son QR et part à l’AEAT, le fisc espagnol, dès que vous l’activez. C’est inclus dans toutes les formules.' }
const MIGRATE = { q: 'Puis-je reprendre mes patients depuis un autre logiciel ou un tableur ?', a: 'Oui. La migration est incluse : nous importons patients et rendez-vous depuis votre logiciel actuel ou depuis un fichier CSV ou Excel.' }
const WHERE = { q: 'Où sont conservés les dossiers patients ?', a: 'Sur des serveurs dans l’Union européenne, sauvegardés chaque jour.' }

export const specialtyFr = {
  common: {
    home: 'Accueil',
    crumbs: 'Fil d’Ariane',
    cta: 'Essayer gratuitement 15 jours',
    note: 'Sans carte bancaire · Migration incluse',
    priceLink: 'Voir les formules et les tarifs',
    others: 'Autres spécialités',
    homeLink: 'Logiciel de gestion de cabinet',
    faqLead: 'S’il vous reste une question, nous y répondons lors d’une démo de 30 minutes.',
    names: {
      fisio: 'Logiciel de kinésithérapie',
      quiro: 'Logiciel pour chiropracteurs',
      osteo: 'Logiciel d’ostéopathie',
      podo: 'Logiciel de podologie',
    },
    alts: {
      dia: 'La journée de tout le cabinet dans l’agenda QuiroFlow, une colonne par praticien',
      semana: 'La semaine complète de l’agenda dans QuiroFlow',
      nota: 'La note clinique d’une séance, rédigée sur un modèle',
      bandeja: 'La messagerie WhatsApp avec une conversation menée par la réceptionniste IA',
      cobro: 'L’encaissement d’une séance depuis le téléphone, avec la possibilité d’ajouter un produit ou de vendre un forfait',
      facturas: 'Les factures et les montants d’un patient dans l’app',
      ejercicios: 'Les exercices à faire à la maison dans l’app patient, avec les jours où ils ont été faits',
      plan: 'L’app patient avec le plan, le forfait et l’historique',
      paciente: 'L’app patient avec le prochain rendez-vous et le forfait',
      ficha: 'Le dossier d’une patiente avec son plan de soins et les semaines de retard',
      progreso: 'La posture d’une patiente comparée entre deux dates dans l’app',
    },
    data: [
      ['Données dans l’Union européenne', 'Sur des serveurs européens, sauvegardés chaque jour.'],
      ['Connexion en deux étapes', 'Et un journal de qui ouvre ou modifie chaque dossier.'],
      ['Vos données sont à vous', 'Vous les emportez en CSV et PDF quand vous voulez, sans frais.'],
    ],
  },

  fisio: {
    crumb: 'Logiciel de kinésithérapie',
    h1: 'Logiciel de kinésithérapie : agenda, forfaits de séances et factures pour votre cabinet',
    lead: 'Le logiciel pour les kinésithérapeutes qui exercent seuls ou en équipe. À partir de 45 € par mois.',
    checks: ['Des forfaits qui se déduisent seuls à chaque séance', 'Une salle ou une table attribuée à chaque rendez-vous', 'Des exercices à la maison dans l’app patient'],
    problems: {
      h2: 'Vous passez plus de temps à gérer le cabinet qu’à soigner ?',
      items: [
        ['L’agenda vous prend la journée', 'Appels et messages WhatsApp pour caser les séances, et des créneaux que personne ne remplit.'],
        ['Des forfaits notés à la main', 'Des séances dans un carnet ou un tableur qui ne tombent pas juste en fin de mois.'],
        ['Des patients qui arrêtent le traitement', 'Ils sautent deux séances et personne ne le voit avant qu’ils ne reviennent plus.'],
      ],
    },
    benefits: {
      h2: 'Ce qui change avec un logiciel pour votre cabinet de kinésithérapie',
      items: [
        ['Moins d’absences', 'Le patient confirme la séance depuis le rappel WhatsApp.'],
        ['Des forfaits sans écarts', 'Chaque séance se déduit seule et vous voyez combien il en reste.'],
        ['Chaque séance avec sa table', 'L’agenda attribue la table libre à la création du rendez-vous.'],
        ['Des créneaux qui se remplissent', 'La liste d’attente reçoit le créneau annulé avec un lien.'],
        ['Des factures en un clic', 'Avec VeriFactu inclus, sans supplément.'],
        ['Des traitements menés au bout', 'Il vous prévient quand un patient prend du retard sur son plan.'],
      ],
    },
    tabs: {
      h2: 'Tout ce qu’il faut pour gérer votre cabinet de kinésithérapie',
      label: 'Fonctions pour la kinésithérapie',
      items: [
        { label: 'Agenda en ligne', h3: 'Agenda pour kinésithérapeutes', big: 'Chaque séance avec sa table', text: 'Vous voyez la journée de chaque kinésithérapeute et qui est arrivé, sur le même écran.', points: ['Salle ou table attribuée seule', 'Une liste d’attente qui remplit les créneaux', 'Réservation en ligne à vos couleurs', 'Jour, semaine ou tous les sites'], link: ALL },
        { label: 'Dossier patient', h3: 'Dossier patient de kinésithérapie', big: 'Bilan et évolution, sans papier', text: 'Le bilan initial et l’évolution séance après séance, sur vos propres modèles.', points: ['Une note S/O/A/P prête à l’emploi', 'Anamnèse remplie sur le téléphone', 'Consentement signé dans le dossier', 'Examens et photos joints'], link: ALL },
        { label: 'Forfaits et paiements', h3: 'Forfaits de séances de kinésithérapie', big: 'Des séances qui se déduisent seules', text: 'Vous vendez le forfait une fois et chaque séance se déduit au passage du rendez-vous.', points: ['Des forfaits du nombre de séances voulu', 'Un forfait pour toute la famille', 'Des abonnements prélevés seuls', 'Une caisse du jour qui tombe juste'], link: ALL },
        invoicing('Factures de kinésithérapie avec VeriFactu', 'Paiements et factures dans le même dossier'),
        { label: 'Exercices et app', h3: 'Une app pour kinésithérapeutes et patients', big: 'Le traitement continue à la maison', text: 'Vous envoyez les exercices depuis le dossier et le patient les suit sur son téléphone.', points: ['Des exercices avec votre vidéo ou votre photo', 'Le patient coche ceux qu’il fait', 'Il confirme ou déplace son rendez-vous', 'Il paie et télécharge ses factures'], link: ALL },
        whatsapp('Moins de créneaux perdus par oubli'),
      ],
    },
    own: {
      h2: 'Deux détails pour les traitements longs',
      items: [
        ['Une alerte quand un patient prend du retard', 'Il devait venir deux fois par semaine et n’a plus de rendez-vous depuis des jours : il apparaît dans une liste, tant que vous pouvez encore l’appeler.'],
        ['Des exercices à la maison avec rappel', 'Le patient les voit dans son app et coche ceux qu’il fait. S’il arrête, vous le voyez aussi.'],
      ],
    },
    team: { h2: 'Un logiciel pour les cabinets de kinésithérapie à plusieurs praticiens', items: team('Un agenda par kinésithérapeute') },
    data: { h2: 'Protection des données de vos patients de kinésithérapie' },
    price: { h2: 'Combien coûte QuiroFlow pour les kinésithérapeutes', text: PRICE },
    faq: {
      h2: 'Questions fréquentes sur le logiciel pour kinésithérapeutes',
      items: [
        { q: 'Quel est le meilleur logiciel pour kinésithérapeutes ?', a: 'Cela dépend si vous exercez seul ou en équipe. Vérifiez qu’il propose un agenda avec salles, des forfaits qui se déduisent seuls, un dossier patient, des rappels WhatsApp et la facturation, et comparez les tarifs publiés.' },
        { q: 'Existe-t-il un logiciel de kinésithérapie gratuit ?', a: 'QuiroFlow n’a pas de formule gratuite. Vous pouvez l’essayer en entier pendant 15 jours, sans carte bancaire.' },
        { q: 'Convient-il si j’exerce seul ?', a: 'Oui. La formule Solo est pour un kinésithérapeute et un site.' },
        { q: 'Comment fonctionnent les forfaits de séances ?', a: 'Vous créez des forfaits du nombre de séances voulu. Chaque séance se déduit au passage du rendez-vous et toute la famille peut partager un forfait.' },
        { q: 'Puis-je envoyer des exercices à mes patients ?', a: 'Oui. Vous les attribuez depuis le dossier, avec votre propre vidéo ou photo. Le patient les voit dans l’app et coche ceux qu’il fait.' },
        { q: 'Comment les tables ou les salles sont-elles attribuées ?', a: 'QuiroFlow attribue l’espace libre à la création du rendez-vous, selon la durée et le type de séance. Vous pouvez le changer à la main à tout moment.' },
        VF, MIGRATE, WHERE,
      ],
    },
    cta: { title: 'Essayez QuiroFlow 15 jours dans votre cabinet de kinésithérapie', line: CTA_LINE },
  },

  quiro: {
    crumb: 'Logiciel pour chiropracteurs',
    h1: 'Logiciel pour chiropracteurs : agenda, plans de soins et factures',
    lead: 'Conçu avec un cabinet de chiropraxie, pour les praticiens seuls et pour les cabinets à plusieurs sites. À partir de 45 € par mois.',
    checks: ['Des plans de soins avec leur cadence et une alerte de retard', 'Les listings par vertèbre dans la note de chaque ajustement', 'Beaucoup de séances par jour sans perdre personne de vue'],
    problems: {
      h2: 'Votre cabinet de chiropraxie passe son temps à tenir les comptes ?',
      items: [
        ['Beaucoup de séances courtes', 'Salle pleine, il devient difficile de savoir qui est arrivé, qui attend et qui est en caisse.'],
        ['Des plans laissés en route', 'Le patient saute une semaine, puis une autre, et personne ne le voit avant la fin du mois.'],
        ['Forfaits et abonnements à la main', 'Des séances notées sur papier et des paiements mensuels à relancer.'],
      ],
    },
    benefits: {
      h2: 'Ce qui change avec un logiciel pour cabinets de chiropraxie',
      items: [
        ['Vous savez qui est où', 'Arrivé, en salle, en caisse : le statut de chaque séance d’un coup d’œil.'],
        ['Des plans menés au bout', 'Il vous prévient quand un patient sort de sa cadence.'],
        ['Tout le plan, réservé', 'Vous réservez toutes les séances du plan en une fois.'],
        ['Forfaits et abonnements sans relance', 'La séance se déduit seule et l’abonnement mensuel se prélève seul.'],
        ['Des créneaux qui se remplissent', 'La liste d’attente reçoit le créneau annulé avec un lien.'],
        ['Des bilans avec photos', 'Vous comparez la posture du patient entre deux dates.'],
      ],
    },
    tabs: {
      h2: 'Un logiciel pour chiropracteurs avec tout le quotidien',
      label: 'Fonctions pour la chiropraxie',
      items: [
        { label: 'Agenda', h3: 'Agenda pour un cabinet de chiropraxie', big: 'Gros volume, personne d’oublié', text: 'Vous voyez qui est arrivé, qui est en salle et qui est en caisse.', points: ['Salle attribuée seule à chaque séance', 'Les statuts de la séance d’un coup d’œil', 'Une liste d’attente qui remplit les créneaux', 'Jour, semaine ou tous les sites'], link: ALL },
        { label: 'Notes et listings', h3: 'Dossier patient de chiropraxie', big: 'L’ajustement, noté en quelques secondes', text: 'La note de chaque ajustement, avec les listings par vertèbre à côté.', points: ['Listings par segment, gauche ou droite', 'Reprend ceux de la dernière séance', 'Une note S/O/A/P sur votre modèle', 'Formulaires signés sur le téléphone'], link: ALL },
        { label: 'Plans de soins', h3: 'Plans de soins chiropratiques', big: 'La cadence de chaque patient', text: 'Deux fois par semaine, puis une, puis l’entretien : QuiroFlow le suit pour vous.', points: ['N séances toutes les M semaines', 'Tout le plan réservé en une fois', 'Semaine après semaine, s’il est à jour', 'Une alerte quand quelqu’un prend du retard'], link: ALL },
        { label: 'Forfaits et paiements', h3: 'Forfaits d’ajustements et abonnements', big: 'Encaissé sans relancer personne', text: 'Vous vendez des forfaits d’ajustements ou des abonnements d’entretien et ils se prélèvent seuls.', points: ['La séance se déduit à chaque visite', 'Un forfait pour toute la famille', 'Des abonnements mensuels prélevés seuls', 'Factures VeriFactu incluses'], link: ALL },
        whatsapp('Le créneau annulé se remplit seul'),
        { label: 'App patient', h3: 'Une app pour vos patients', big: 'Leur plan, sur leur téléphone', text: 'Le patient voit son plan, ses rendez-vous et son forfait dans la même app.', points: ['Il confirme ou déplace son rendez-vous', 'Il voit où en est son plan', 'Son forfait dans Apple et Google Wallet', 'Il paie et télécharge ses factures'], link: ALL },
      ],
    },
    own: {
      h2: 'Ce qui décide de l’année d’un cabinet de chiropraxie',
      items: [
        ['Une alerte avant qu’il n’abandonne le plan', 'Si un patient avec un plan actif sort de sa cadence, vous le voyez tant que vous pouvez encore l’appeler.'],
        ['Analyse posturale et bilans', 'Des photos de face, de profil et de dos avec leurs points de repère, à comparer à chaque bilan. Ce sont des estimations pour documenter l’évolution, pas un diagnostic.'],
        ['L’avis Google se demande tout seul', 'Après la séance, QuiroFlow peut demander son avis au patient.'],
      ],
    },
    team: { h2: 'Pour un chiropracteur seul et pour les cabinets en équipe', items: team('Un agenda par praticien') },
    data: { h2: 'Protection des données de vos patients' },
    price: { h2: 'Combien coûte QuiroFlow pour les chiropracteurs', text: PRICE },
    faq: {
      h2: 'Questions fréquentes sur le logiciel pour cabinets de chiropraxie',
      items: [
        { q: 'Convient-il si je suis un chiropracteur seul ?', a: 'Oui. La formule Solo est pour un praticien et un site, et elle fonctionne comme dans un cabinet à plusieurs salles.' },
        { q: 'Puis-je gérer des plans de soins à cadences différentes ?', a: 'Oui. Chaque plan se définit comme N séances toutes les M semaines, se réserve en entier en une fois, et QuiroFlow vous prévient quand un patient prend du retard sur sa cadence.' },
        { q: 'Puis-je noter les listings par vertèbre ?', a: 'Oui. Dans la note de la séance, vous marquez chaque segment, à gauche ou à droite, et d’un geste vous reprenez ceux de la dernière séance.' },
        { q: 'Comment les salles sont-elles attribuées ?', a: 'QuiroFlow attribue la salle libre à la création du rendez-vous, selon la durée et le type de séance. Vous pouvez la changer à la main à tout moment.' },
        { q: 'Puis-je vendre des forfaits d’ajustements et des abonnements mensuels ?', a: 'Oui. Les forfaits déduisent une séance à chaque visite et les abonnements mensuels se prélèvent seuls.' },
        VF,
        { q: 'Puis-je reprendre mes patients depuis le logiciel que j’utilise ?', a: MIGRATE.a },
        { q: 'Où sont conservées les données de mes patients ?', a: WHERE.a },
      ],
    },
    cta: { title: 'Essayez QuiroFlow 15 jours dans votre cabinet de chiropraxie', line: CTA_LINE },
  },

  osteo: {
    crumb: 'Logiciel d’ostéopathie',
    h1: 'Logiciel d’ostéopathie : agenda, anamnèse et factures',
    lead: 'Le logiciel pour les ostéopathes qui exercent seuls ou dans un cabinet en équipe. À partir de 45 € par mois.',
    checks: ['L’anamnèse remplie sur le téléphone avant de venir', 'Des suivis qui ne dépendent pas de la mémoire', 'Forfaits et factures depuis le même dossier'],
    problems: {
      h2: 'La première consultation passe à remplir des papiers ?',
      items: [
        ['L’anamnèse, en consultation', 'Dix minutes de questions que le patient pouvait apporter déjà remplies.'],
        ['Des suivis qu’on oublie', 'Le patient devait revenir dans quelques mois et personne ne lui écrit.'],
        ['Paiements et factures à part', 'L’agenda d’un côté, les factures de l’autre et les forfaits dans un carnet.'],
      ],
    },
    benefits: {
      h2: 'Ce qui change avec un logiciel pour ostéopathes',
      items: [
        ['Le patient arrive avec tout fait', 'Anamnèse et consentement, signés sur son téléphone.'],
        ['Il indique où il a mal', 'Sur le schéma corporel que vous importez.'],
        ['Des patients qui reviennent', 'Une liste de ceux qui n’ont plus de rendez-vous depuis longtemps, pour leur écrire.'],
        ['Moins d’absences', 'Le patient confirme le rendez-vous depuis le rappel WhatsApp.'],
        ['Des forfaits sans écarts', 'Chaque séance se déduit seule et vous voyez combien il en reste.'],
        ['Des factures en un clic', 'Avec VeriFactu inclus, sans supplément.'],
      ],
    },
    tabs: {
      h2: 'Tout ce qu’il faut à votre cabinet d’ostéopathie',
      label: 'Fonctions pour l’ostéopathie',
      items: [
        { label: 'Agenda en ligne', h3: 'Agenda pour ostéopathes', big: 'Chaque consultation avec sa durée', text: 'Une première consultation ne dure pas autant qu’un suivi : chaque type de séance a la sienne.', points: ['Salle ou table attribuée seule', 'Une liste d’attente qui remplit les créneaux', 'Réservation en ligne à vos couleurs', 'Jour, semaine ou tous les sites'], link: ALL },
        { label: 'Anamnèse et notes', h3: 'Dossier patient d’ostéopathie', big: 'L’anamnèse, avant qu’il n’arrive', text: 'Le patient remplit le formulaire de première consultation sur son téléphone et indique où il a mal.', points: ['Des formulaires avec vos questions', 'Votre propre schéma corporel', 'Consentement signé dans le dossier', 'Comptes rendus et examens joints'], link: ALL },
        { label: 'Forfaits et paiements', h3: 'Forfaits de séances et paiements', big: 'Encaissé depuis le dossier', text: 'Vous vendez des forfaits qui se déduisent seuls et encaissez par carte ou en caisse.', points: ['Des forfaits du nombre de séances voulu', 'Un forfait pour toute la famille', 'Un lien de paiement par WhatsApp', 'Une caisse du jour qui tombe juste'], link: ALL },
        invoicing('Factures d’ostéopathie avec VeriFactu', 'Paiements et factures dans le même dossier'),
        whatsapp('Moins de créneaux perdus par oubli'),
        { label: 'App patient', h3: 'Une app pour vos patients', big: 'Leur cabinet, sur leur téléphone', text: 'Le patient voit ses rendez-vous, son forfait et ses documents dans la même app.', points: ['Il confirme ou déplace son rendez-vous', 'Des exercices à la maison en vidéo', 'Son forfait dans Apple et Google Wallet', 'Il paie et télécharge ses factures'], link: ALL },
      ],
    },
    own: {
      h2: 'Deux choses qu’un cabinet d’ostéopathie apprécie',
      items: [
        ['Une analyse posturale à partir de photos', 'Des photos de face, de profil et de dos avec leurs points de repère, à comparer lors du bilan. Ce sont des estimations pour documenter l’évolution, pas un diagnostic.'],
        ['Des plans de traitement avec alerte de retard', 'Si vous proposez plusieurs séances, vous les réservez en une fois et il vous prévient quand le patient sort de sa cadence.'],
      ],
    },
    team: { h2: 'Pour l’ostéopathe qui exerce seul et pour les cabinets en équipe', items: team('Un agenda par praticien') },
    data: { h2: 'Protection des données de vos patients d’ostéopathie' },
    price: { h2: 'Combien coûte QuiroFlow pour les ostéopathes', text: PRICE },
    faq: {
      h2: 'Questions fréquentes sur le logiciel pour ostéopathes',
      items: [
        { q: 'Convient-il si je suis un ostéopathe qui exerce seul ?', a: 'Oui. La formule Solo est pour un praticien et un site. L’accueil et l’administration ne paient pas.' },
        { q: 'Puis-je utiliser mon propre schéma corporel ?', a: 'Oui. Dans l’éditeur de formulaires, vous ajoutez une image à annoter et importez le schéma de votre choix. Le patient le marque depuis son téléphone et cela reste dans son dossier.' },
        { q: 'Comment suivre les patients qui reviennent tous les quelques mois ?', a: 'Une liste montre les patients sans rendez-vous depuis longtemps. De là, vous les contactez, les reportez à une date ou les écartez.' },
        { q: 'Puis-je vendre des forfaits de séances ?', a: 'Oui. Chaque séance se déduit au passage du rendez-vous et toute la famille peut partager un forfait.' },
        VF, MIGRATE, WHERE,
      ],
    },
    cta: { title: 'Essayez QuiroFlow 15 jours dans votre cabinet d’ostéopathie', line: CTA_LINE },
  },

  podo: {
    crumb: 'Logiciel de podologie',
    h1: 'Logiciel de podologie : agenda, photos d’évolution et stock',
    lead: 'Le logiciel de podologie pour un podologue seul et pour les cabinets à plusieurs salles de soins. À partir de 45 € par mois.',
    checks: ['Soins courts et bilans longs dans la même journée', 'Les photos de l’évolution dans le dossier', 'La vente de produits avec leur stock'],
    problems: {
      h2: 'Votre cabinet de podologie vit entre l’agenda, les photos du téléphone et un tableur ?',
      items: [
        ['Des photos éparpillées', 'L’évolution de chaque lésion, dans la galerie du téléphone et pas dans le dossier.'],
        ['Des produits sans suivi', 'Des crèmes et des semelles vendues au comptoir qui ne correspondent pas à l’étagère.'],
        ['Des suivis qu’on oublie', 'Le patient devait revenir dans quelques semaines et personne ne le prévient.'],
      ],
    },
    benefits: {
      h2: 'Ce qui change avec un logiciel pour votre cabinet de podologie',
      items: [
        ['Chaque soin avec sa salle', 'L’agenda attribue la salle de soins libre à la création du rendez-vous.'],
        ['L’évolution, avec ses photos', 'Photos et comptes rendus dans le dossier, avec leur date.'],
        ['Un stock qui tombe juste', 'Le produit se déduit à la vente, avec la séance.'],
        ['Des patients qui reviennent', 'Une liste de ceux qui n’ont plus de rendez-vous depuis longtemps, pour leur écrire.'],
        ['Moins d’absences', 'Le patient confirme le rendez-vous depuis le rappel WhatsApp.'],
        ['Des factures en un clic', 'Avec la séance et les produits ensemble, et VeriFactu inclus.'],
      ],
    },
    tabs: {
      h2: 'Un logiciel de podologie avec tout ce qu’il vous faut',
      label: 'Fonctions pour la podologie',
      items: [
        { label: 'Agenda en ligne', h3: 'Agenda par salle de soins', big: 'Chaque soin avec sa durée', text: 'Un soin de vingt minutes et un bilan d’une heure, dans la même journée.', points: ['Salle de soins attribuée seule', 'Une liste d’attente qui remplit les créneaux', 'Réservation en ligne à vos couleurs', 'Jour, semaine ou tous les sites'], link: ALL },
        { label: 'Dossier patient', h3: 'Dossier patient de podologie', big: 'L’évolution de chaque lésion', text: 'Vos notes de chaque séance, avec les photos et les comptes rendus dans le même dossier.', points: ['Photos et comptes rendus PDF joints', 'Anamnèse remplie sur le téléphone', 'Votre propre schéma du pied', 'Consentement signé dans le dossier'], link: ALL },
        { label: 'Paiements et produits', h3: 'Paiements, produits et forfaits', big: 'Le soin et la crème, en un paiement', text: 'Vous ajoutez le produit à l’encaissement et le stock se déduit seul.', points: ['Chaque produit avec sa TVA et son stock', 'Une alerte de stock minimum', 'Des forfaits qui se déduisent seuls', 'Une caisse du jour qui tombe juste'], link: ALL },
        invoicing('Factures de podologie avec VeriFactu', 'Soin et produits sur la même facture'),
        whatsapp('Moins de créneaux perdus par oubli'),
        { label: 'App patient', h3: 'Une app pour vos patients', big: 'Leur cabinet, sur leur téléphone', text: 'Le patient voit ses rendez-vous, son forfait et ses documents dans la même app.', points: ['Il confirme ou déplace son rendez-vous', 'Il réserve le prochain suivi', 'Son forfait dans Apple et Google Wallet', 'Il paie et télécharge ses factures'], link: ALL },
      ],
    },
    own: {
      h2: 'Trois choses qu’un cabinet de podologie apprécie',
      items: [
        ['Ce que vous vendez au comptoir, avec son stock', 'Le stock ne bouge qu’avec une entrée, un ajustement motivé ou une vente : l’étagère correspond à la liste.'],
        ['Le suivi, sans compter sur la mémoire', 'Une liste des patients sans rendez-vous depuis longtemps, pour les contacter avant qu’ils n’aillent ailleurs.'],
        ['L’avis Google se demande tout seul', 'Après la séance, QuiroFlow peut demander son avis au patient.'],
      ],
    },
    team: { h2: 'Pour un podologue seul et pour les cabinets à plusieurs salles de soins', items: team('Un agenda par podologue') },
    data: { h2: 'Protection des données de vos patients de podologie' },
    price: { h2: 'Combien coûte QuiroFlow pour les podologues', text: PRICE },
    faq: {
      h2: 'Questions fréquentes sur le logiciel de podologie',
      items: [
        { q: 'Convient-il si je suis un podologue qui exerce seul ?', a: 'Oui. La formule Solo est pour un praticien et un site. L’accueil et l’administration ne paient pas.' },
        { q: 'Puis-je vendre des produits et suivre le stock ?', a: 'Oui. Chaque produit a sa TVA et son stock avec un minimum. Vous le vendez avec la séance et le stock se déduit seul.' },
        { q: 'Puis-je garder des photos dans le dossier patient de podologie ?', a: 'Oui. Vous joignez photos et comptes rendus PDF au dossier du patient et ils s’y affichent, avec leur date et la personne qui les a ajoutés.' },
        { q: 'Puis-je utiliser un schéma du pied dans mes formulaires ?', a: 'Oui. Dans l’éditeur de formulaires, vous ajoutez une image à annoter et importez le schéma de votre choix. Le patient le marque depuis son téléphone.' },
        { q: 'Les patients peuvent-ils réserver en ligne ?', a: 'Oui. Votre cabinet a sa propre page de réservation, avec les disponibilités réelles de chaque podologue.' },
        VF, MIGRATE, WHERE,
      ],
    },
    cta: { title: 'Essayez QuiroFlow 15 jours dans votre cabinet de podologie', line: CTA_LINE },
  },
}

// French copy of the feature pages; see ./es.ts for the shape and the rules.
export const featureFr = {
  common: {
    functions: 'Fonctions',
    others: 'Autres fonctions',
    names: {
      agenda: 'Agenda en ligne',
      recordatorios: 'Rappels par WhatsApp',
      recepcionista: 'Réceptionniste IA',
      historia: 'Dossier patient numérique',
      bonos: 'Forfaits et abonnements',
      app: 'App patient',
      verifactu: 'Facturation',
      automatizaciones: 'Automatisations',
    },
    see: {
      agenda: 'Voir l’agenda en ligne',
      recordatorios: 'Voir les rappels par WhatsApp',
      recepcionista: 'Voir la réceptionniste IA',
      historia: 'Voir le dossier patient',
      bonos: 'Voir les forfaits et les paiements',
      app: 'Voir l’app patient',
    },
    alts: {
      inicio: 'L’accueil de l’app patient, avec le prochain rendez-vous, la liste d’attente et les séances restantes',
      citas: 'Les rendez-vous d’une patiente dans l’app, avec le bouton pour confirmer sa présence',
      midia: 'La journée d’un praticien dans l’app de l’équipe',
      recepcionista: 'Une conversation WhatsApp dans laquelle la réceptionniste IA déplace un rendez-vous et le confirme',
      automatizacion: 'L’éditeur d’automatisations avec un enchaînement de messages et d’attentes',
    },
  },

  agenda: {
    crumb: 'Agenda en ligne',
    h1: 'Agenda en ligne pour cabinets, avec salles et liste d’attente',
    lead: 'L’agenda de rendez-vous de tout le cabinet sur un écran, avec la réservation en ligne pour vos patients. Inclus dans toutes les formules, à partir de 45 € par mois.',
    checks: ['Chaque rendez-vous, avec sa salle ou sa table', 'Une liste d’attente qui propose le créneau annulé', 'Réservation en ligne à vos couleurs, à toute heure'],
    benefits: {
      h2: 'Un agenda de rendez-vous en ligne qui vous épargne des appels',
      items: [
        ['Moins d’appels pour caser les rendez-vous', 'Le patient réserve ou déplace son rendez-vous sans appeler, avec vos horaires réels.'],
        ['Moins de créneaux vides', 'Quand quelqu’un annule, la liste d’attente reçoit le créneau avec un lien.'],
        ['Vous savez qui est où', 'Arrivé, en salle, en caisse : le statut de chaque séance, d’un coup d’œil.'],
      ],
    },
    features: {
      h2: 'Ce que comprend le logiciel de rendez-vous en ligne',
      items: [
        ['Salles et tables', 'Une colonne par salle. À la réservation en ligne, la salle libre s’attribue seule.'],
        ['Liste d’attente', 'Un par un avec un délai, ou à tous à la fois : le premier qui le demande l’obtient.'],
        ['Réservation en ligne', 'Votre page de réservation, avec votre logo, votre couleur et vos types de rendez-vous.'],
        ['Jour, semaine et mois', 'Et la journée de tous les sites réunis sur un écran.'],
        ['Rendez-vous récurrents', 'Chaque jour, semaine ou mois, ou tout le plan de soins en une fois.'],
        ['Plusieurs places et cours', 'Plus d’un patient à la même heure, et des cours avec leur liste d’attente.'],
      ],
    },
    how: {
      h2: 'Comment fonctionne l’agenda de votre cabinet',
      steps: [
        ['Vous définissez horaires, salles et types de rendez-vous', 'Chaque praticien avec son horaire par site, et les jours fériés de votre région déjà chargés.'],
        ['Le patient réserve ou vous l’inscrivez', 'Depuis votre page de réservation, depuis l’app ou à l’accueil.'],
        ['Il reçoit la confirmation et le rappel', 'Par WhatsApp ou par e-mail.'],
        ['Si quelqu’un annule, le créneau est proposé', 'La liste d’attente reçoit un lien pour le prendre.'],
      ],
    },
    specialties: {
      h2: 'Un agenda pour chaque type de cabinet',
      items: {
        fisio: 'Agenda pour kinésithérapeutes, avec un box ou une table à chaque séance.',
        quiro: 'Beaucoup de séances courtes par jour, avec le statut de chacune.',
        osteo: 'Des séances longues avec leur salle et les suivis à leur date.',
        podo: 'Un agenda par salle de soins, avec les suivis périodiques.',
      },
    },
    price: { h2: 'Combien coûte l’agenda en ligne', text: 'Il est inclus dans toutes les formules, avec la réservation en ligne et la liste d’attente. À partir de 45 € par mois, avec 15 jours d’essai sans carte bancaire.' },
    faq: {
      h2: 'Questions fréquentes sur l’agenda de rendez-vous en ligne',
      items: [
        { q: 'Les patients peuvent-ils réserver leur rendez-vous en ligne ?', a: 'Oui. Chaque cabinet a sa page de réservation, avec son logo et sa couleur, en espagnol, en anglais et en français. Le patient choisit le type de rendez-vous, le praticien et l’heure, et le rendez-vous entre aussitôt dans l’agenda.' },
        { q: 'Puis-je demander un paiement à la réservation ?', a: 'Oui. Vous pouvez demander le paiement complet ou un acompte à la réservation en ligne. S’il n’est pas payé, l’heure redevient libre.' },
        { q: 'Comment les salles ou les tables sont-elles attribuées ?', a: 'À la réservation en ligne et dans l’app, le rendez-vous prend la première salle libre. À l’accueil, vous créez le rendez-vous dans la colonne de la salle de votre choix, et vous pouvez la changer ensuite.' },
        { q: 'Comment fonctionne la liste d’attente ?', a: 'Vous y inscrivez ceux qui veulent venir plus tôt. Si vous l’activez, quand un rendez-vous est annulé le créneau est proposé tout seul, par WhatsApp ou par e-mail, avec un lien personnel pour le prendre.' },
        { q: 'Convient-il à un cabinet à plusieurs sites ?', a: 'Oui. Chaque site a ses horaires et ses salles, et vous pouvez voir la journée de tous les sites ensemble.' },
        { q: 'Se synchronise-t-il avec Google Calendar ?', a: 'Non. Le patient peut ajouter son rendez-vous au calendrier de son téléphone, et l’équipe tient l’agenda dans l’app QuiroFlow.' },
        { q: 'Puis-je reprendre mes rendez-vous depuis un autre logiciel ?', a: 'Oui. La migration est incluse : nous importons patients et rendez-vous depuis votre logiciel actuel ou depuis un fichier CSV ou Excel.' },
      ],
    },
    cta: { title: 'Essayez l’agenda en ligne 15 jours dans votre cabinet', line: 'Sans carte bancaire. Si vous restez, nous migrons vos données avant le premier paiement.' },
  },

  recordatorios: {
    crumb: 'Rappels par WhatsApp',
    h1: 'Rappel de rendez-vous par WhatsApp pour cabinets',
    lead: 'Le rappel part tout seul, depuis le numéro de votre cabinet, et le patient confirme en répondant. Inclus dans toutes les formules.',
    checks: ['Depuis le WhatsApp de votre cabinet', 'Le rendez-vous confirmé se marque seul dans l’agenda', 'Aussi par e-mail, pour ceux qui n’utilisent pas WhatsApp'],
    benefits: {
      h2: 'Des rappels de rendez-vous par WhatsApp auxquels on répond',
      items: [
        ['Moins d’absences par oubli', 'Le rappel arrive là où le patient regarde déjà : son WhatsApp.'],
        ['Personne n’appelle pour confirmer', 'Le patient répond et le rendez-vous est confirmé dans l’agenda.'],
        ['Les annulations arrivent à temps', 'S’il annule, l’heure se libère et peut être proposée à la liste d’attente.'],
      ],
    },
    features: {
      h2: 'Ce que fait chaque message de rappel de rendez-vous',
      items: [
        ['Confirmer', 'Le patient répond ou appuie sur le bouton et le rendez-vous passe à confirmé.'],
        ['Déplacer', 'Le rendez-vous est marqué dans l’agenda pour que l’accueil lui trouve une autre heure.'],
        ['Annuler', 'Le rendez-vous est annulé, le praticien est prévenu et le créneau se libère.'],
        ['Vos modèles', 'Vous modifiez le texte et, si vous voulez, vous y ajoutez des boutons de réponse.'],
        ['Dans sa langue', 'Chaque patient reçoit le modèle de la langue indiquée dans son dossier.'],
        ['Messagerie partagée', 'Les réponses arrivent dans une messagerie de l’équipe, avec notes et attribution.'],
      ],
    },
    how: {
      h2: 'Comment fonctionne le rappel de rendez-vous par WhatsApp',
      steps: [
        ['Vous connectez le numéro de votre cabinet', 'Avec le compte WhatsApp Business de votre cabinet. Vous pouvez continuer à utiliser l’app sur le téléphone.'],
        ['Vous choisissez quand il part', 'De un à sept jours avant le rendez-vous, à 10:00.'],
        ['Vous en ajoutez autant que vous voulez', 'Le jour même à 9:00 ou quelques heures avant, avec une automatisation.'],
        ['Le patient répond', 'Et l’agenda montre s’il confirme, veut déplacer ou annule.'],
      ],
    },
    specialties: {
      h2: 'Des rappels pour chaque type de cabinet',
      items: {
        fisio: 'Moins de séances perdues au milieu d’un traitement.',
        quiro: 'Un rappel pour chaque séance du plan de soins.',
        osteo: 'Un message pour le suivi quand il est temps de revenir.',
        podo: 'Un rappel du suivi périodique.',
      },
    },
    price: { h2: 'Combien coûtent les rappels par WhatsApp', text: 'Ils sont inclus dans toutes les formules, avec les automatisations. À partir de 45 € par mois, avec 15 jours d’essai sans carte bancaire.' },
    faq: {
      h2: 'Questions fréquentes sur le message de rappel de rendez-vous',
      items: [
        { q: 'Depuis quel numéro les rappels sont-ils envoyés ?', a: 'Depuis le numéro WhatsApp de votre cabinet, connecté à votre compte WhatsApp Business. Vous pouvez continuer à utiliser l’app WhatsApp Business sur le téléphone avec le même numéro.' },
        { q: 'Que se passe-t-il quand le patient confirme ?', a: 'Le rendez-vous apparaît comme confirmé dans l’agenda. S’il demande à le déplacer, il est marqué pour que l’accueil lui trouve une autre heure. S’il annule, le rendez-vous est annulé et le praticien est prévenu.' },
        { q: 'Quand le rappel est-il envoyé ?', a: 'Vous choisissez entre un et sept jours avant le rendez-vous. Vous pouvez ajouter d’autres rappels, par exemple le matin même, avec une automatisation.' },
        { q: 'Et si le patient n’utilise pas WhatsApp ?', a: 'Le rappel peut aussi partir par e-mail. Chaque canal s’active séparément. Nous n’envoyons pas de SMS.' },
        { q: 'Puis-je modifier le texte du message ?', a: 'Oui. Vous modifiez vos modèles, en espagnol et en anglais, et vous pouvez y ajouter des boutons pour confirmer, déplacer ou annuler.' },
        { q: 'Quels autres messages le cabinet peut-il envoyer tout seul ?', a: 'La confirmation à la réservation est fournie d’origine. Avec les automatisations, vous ajoutez entre autres le message après une absence, le message à celui qui est parti sans prochain rendez-vous, le message d’anniversaire et la demande d’avis.' },
      ],
    },
    cta: { title: 'Essayez les rappels par WhatsApp 15 jours dans votre cabinet', line: 'Sans carte bancaire. Si vous restez, nous migrons vos données avant le premier paiement.' },
  },

  recepcionista: {
    crumb: 'Réceptionniste IA',
    h1: 'Réceptionniste IA pour cabinets : elle répond et réserve par WhatsApp',
    lead: 'Une réceptionniste virtuelle qui répond avec vos tarifs et vos horaires, consulte l’agenda et réserve le rendez-vous. 19 € par mois, ou incluse dans Practice et Clinic.',
    checks: ['Réserve, déplace et annule des rendez-vous dans votre agenda', 'Répond en dehors des horaires', 'Passe ce qui est délicat à une personne'],
    benefits: {
      h2: 'Une réceptionniste virtuelle qui ne laisse aucun message sans réponse',
      items: [
        ['Les messages de la nuit, avec une réponse', 'Celui qui écrit en dehors des horaires a une réponse et, s’il le veut, un rendez-vous.'],
        ['L’accueil s’occupe de la personne en face', 'Les questions sur les tarifs, les horaires et les créneaux trouvent leur réponse seules.'],
        ['Vous décidez de ce qu’elle fait', 'Elle envoie seule, ou elle vous laisse le brouillon à approuver.'],
      ],
    },
    features: {
      h2: 'Ce que fait cette IA pour cabinets',
      items: [
        ['Répond avec vos données', 'Les tarifs de vos types de rendez-vous et de vos forfaits, les horaires et ce que vous lui dites du cabinet.'],
        ['Réserve dans votre agenda', 'Elle cherche les créneaux libres, les propose et réserve. Aussi pour les nouveaux patients.'],
        ['Déplace et annule', 'Elle déplace le rendez-vous ou l’annule, et inscrit sur la liste d’attente.'],
        ['Passe le relais', 'Elle prévient l’équipe selon vos règles et se tait quand vous répondez.'],
        ['Comprend les messages vocaux', 'Elle transcrit les notes vocales et y répond.'],
        ['WhatsApp et plus', 'Aussi Instagram, Messenger et le chat de votre site.'],
      ],
    },
    how: {
      h2: 'Comment fonctionne le chatbot pour cabinets qui réserve les rendez-vous',
      steps: [
        ['Vous lui dites ce qu’elle doit savoir', 'Par un entretien ou en lisant votre site. Tarifs et horaires viennent de QuiroFlow.'],
        ['Vous choisissez quand elle répond seule', 'En dehors des horaires, aussi pendant les horaires, ou seulement des brouillons à approuver.'],
        ['Elle répond et réserve', 'Elle répond dans la langue dans laquelle on lui écrit, parmi celles que vous choisissez.'],
        ['Vous voyez ce qu’elle a fait', 'Chaque conversation dans la messagerie, et un rapport avec ses réponses et ses réservations.'],
      ],
    },
    specialties: {
      h2: 'Une réceptionniste IA pour chaque type de cabinet',
      items: {
        fisio: 'Donne une heure pour la première séance et indique le prix d’un forfait.',
        quiro: 'Réserve la première visite et déplace les séances du plan de soins.',
        osteo: 'Répond pendant que vous êtes dans une séance longue.',
        podo: 'Donne une heure pour le suivi et répond sur les tarifs.',
      },
    },
    price: { h2: 'Combien coûte la réceptionniste IA', text: '19 € par mois (17 € en formule annuelle), avec 1 000 réponses par mois. Elle est incluse dans Growth, Practice et Clinic. Les réponses en plus, à 19 € les 1 000, seulement celles que vous utilisez, et vous pouvez fixer une limite. Prix hors TVA.' },
    faq: {
      h2: 'Questions fréquentes sur la réceptionniste virtuelle',
      items: [
        { q: 'Qu’est-ce qu’une réceptionniste IA ?', a: 'C’est un assistant qui répond aux messages de vos patients avec les données de votre cabinet et qui peut réserver, déplacer ou annuler des rendez-vous dans votre agenda. Elle ne remplace pas votre équipe : elle lui passe les conversations qu’elle ne doit pas mener seule.' },
        { q: 'Par où répond-elle ?', a: 'Par le WhatsApp de votre cabinet, et aussi par Instagram, Facebook Messenger et le chat de votre site. Elle ne prend pas les appels téléphoniques.' },
        { q: 'D’où tire-t-elle les tarifs et les horaires ?', a: 'De votre compte QuiroFlow : les types de rendez-vous, les forfaits et l’horaire de chaque praticien. Le reste, vous le lui indiquez dans une fiche que vous pouvez modifier quand vous voulez.' },
        { q: 'Que se passe-t-il si elle ne sait pas répondre ou si c’est délicat ?', a: 'Elle passe la conversation à une personne selon les règles que vous fixez, en prévenant l’équipe. Devant un signe d’alerte, elle ne donne pas de conseil médical : elle le passe au praticien. Elle ne pose pas de diagnostic et ne promet pas de résultats.' },
        { q: 'Puis-je relire ce qu’elle écrit avant l’envoi ?', a: 'Oui. Il existe un mode où elle prépare seulement des brouillons à approuver. Et si vous répondez vous-même dans une conversation, elle s’y tait pendant une heure.' },
        { q: 'Dans quelles langues répond-elle ?', a: 'Dans la langue du dernier message du patient, parmi celles que vous activez : espagnol, catalan, basque, galicien, anglais, français, portugais, allemand et italien.' },
        { q: 'Combien coûte la réceptionniste IA ?', a: '19 € par mois (17 € en formule annuelle) avec 1 000 réponses, ou incluse dans Growth, Practice et Clinic. Les réponses en plus, à 19 € les 1 000, seulement celles que vous utilisez, et vous pouvez fixer une limite.' },
      ],
    },
    cta: { title: 'Essayez la réceptionniste IA 15 jours dans votre cabinet', line: 'Sans carte bancaire. L’essai comprend 200 réponses de la réceptionniste.' },
  },

  historia: {
    crumb: 'Dossier patient numérique',
    h1: 'Dossier patient numérique pour cabinets : notes, formulaires et signature',
    lead: 'Le dossier clinique de chaque patient dans sa fiche : des notes sur vos modèles, des formulaires signés sur le téléphone et des documents. Inclus dans toutes les formules.',
    checks: ['Des modèles de note avec vos propres champs', 'Formulaires et consentements signés sur le téléphone', 'Photos, examens et documents dans le dossier'],
    benefits: {
      h2: 'Un logiciel de dossier patient sans papier',
      items: [
        ['Des notes en moins de temps', 'La note part de votre modèle, de ce que le patient a répondu ou de la note précédente.'],
        ['Rien à scanner', 'Le patient remplit et signe avant de venir, et cela reste dans son dossier.'],
        ['Tout dans le même dossier', 'Notes, formulaires, documents, plan et paiements du patient, ensemble.'],
      ],
    },
    features: {
      h2: 'Ce que comprend le logiciel de dossiers patients',
      items: [
        ['Modèles de note', 'Vous créez les vôtres avec les champs que vous utilisez et vous les liez à chaque type de rendez-vous.'],
        ['Note S/O/A/P', 'Prête à l’emploi quand la séance n’a pas de modèle.'],
        ['Formulaires et consentements', 'Ils s’envoient par WhatsApp ou par e-mail et se signent du doigt.'],
        ['Schéma corporel', 'Le patient dessine sur une image là où il a mal.'],
        ['Documents et photos', 'Radiographies, comptes rendus et photos, en glissant le fichier dans le dossier.'],
        ['Posture comparée', 'Des photos de face, de profil et de dos, comparées entre deux dates.'],
      ],
    },
    how: {
      h2: 'Comment fonctionne le dossier patient numérique',
      steps: [
        ['Vous préparez vos modèles', 'Ceux de note et ceux de formulaire. Pour les formulaires, l’IA vous fait un premier brouillon.'],
        ['Le patient remplit et signe', 'Il reçoit le formulaire par WhatsApp ou par e-mail, ou il le remplit au cabinet.'],
        ['Vous rédigez la note de la séance', 'Une par séance, avec ce que le patient a déjà répondu.'],
        ['Vous partagez ce qu’il faut', 'Les comptes rendus et les documents que le patient voit dans son app.'],
      ],
    },
    specialties: {
      h2: 'Un dossier patient pour chaque spécialité',
      items: {
        fisio: 'Dossier patient de kinésithérapie : bilan initial et évolution séance après séance.',
        quiro: 'Les listings par vertèbre dans la note de chaque ajustement.',
        osteo: 'Anamnèse et schéma corporel avant la première consultation.',
        podo: 'Dossier patient de podologie, avec les photos de l’évolution.',
      },
    },
    price: { h2: 'Combien coûte le dossier patient numérique', text: 'Il est inclus dans toutes les formules, avec patients illimités. À partir de 45 € par mois, avec 15 jours d’essai sans carte bancaire.' },
    faq: {
      h2: 'Questions fréquentes sur le dossier patient numérique',
      items: [
        { q: 'Qu’est-ce qu’un dossier patient numérique ?', a: 'C’est le registre des soins donnés à un patient, conservé dans un logiciel plutôt que sur papier : ses données, les notes de chaque séance, les formulaires et consentements signés et ses documents.' },
        { q: 'Puis-je créer mes propres modèles de note ?', a: 'Oui. Vous les composez avec les champs que vous utilisez et vous les liez aux types de rendez-vous de votre choix. Un champ peut arriver déjà rempli avec la réponse d’un formulaire ou avec la note précédente.' },
        { q: 'Comment le patient signe-t-il un consentement ?', a: 'Du doigt, sur son téléphone, depuis un lien qu’il reçoit par WhatsApp ou par e-mail, ou au cabinet. Le formulaire signé reste dans son dossier, et vous pouvez lui donner une date d’expiration pour être prévenu.' },
        { q: 'Qui peut voir le dossier d’un patient ?', a: 'Ceux que vous décidez : chaque membre de l’équipe a ses droits. Un journal garde la trace de qui ouvre ou modifie chaque dossier, et vous pouvez exiger la connexion en deux étapes.' },
        { q: 'Où sont conservés les dossiers patients ?', a: 'Sur des serveurs dans l’Union européenne, sauvegardés chaque jour.' },
        { q: 'Puis-je exporter le dossier d’un patient ?', a: 'Oui. Vous téléchargez le dossier clinique complet d’un patient en PDF, et les données de vos patients et de vos rendez-vous en CSV, sans frais.' },
        { q: 'Peut-on dicter les notes ?', a: 'QuiroFlow n’écrit pas et ne dicte pas les notes à votre place. Sur le téléphone, vous pouvez utiliser la dictée du clavier.' },
      ],
    },
    cta: { title: 'Essayez le dossier patient numérique 15 jours dans votre cabinet', line: 'Sans carte bancaire. Si vous restez, nous migrons vos données avant le premier paiement.' },
  },

  bonos: {
    crumb: 'Forfaits et abonnements',
    h1: 'Forfaits de séances et abonnements, avec chaque séance déduite en caisse',
    lead: 'Vous vendez le forfait une fois et chaque séance se déduit à l’encaissement de la visite. Pour la kinésithérapie, la chiropraxie, l’ostéopathie et la podologie. Inclus dans toutes les formules.',
    checks: ['Les séances restantes bien visibles, pour le patient aussi', 'Un forfait pour toute la famille', 'Des abonnements prélevés seuls'],
    benefits: {
      h2: 'Un logiciel de forfaits de séances qui tombe juste',
      items: [
        ['Des forfaits sans carnet', 'Chaque séance est déduite à l’encaissement, et vous voyez combien il en reste.'],
        ['Des paiements sans relance', 'L’abonnement se prélève seul et le reste dû s’envoie avec un lien de paiement.'],
        ['Une caisse qui tombe juste', 'Vous clôturez la journée avec l’encaissé par moyen de paiement.'],
      ],
    },
    features: {
      h2: 'Forfaits de séances, abonnements et paiements pour votre cabinet',
      items: [
        ['Forfaits de séances', 'Du nombre de séances voulu, avec une expiration si vous en avez besoin et un paiement en plusieurs fois.'],
        ['Forfait partagé', 'Toute la famille l’utilise, chacun depuis son dossier.'],
        ['Abonnements', 'Des paiements périodiques encaissés avec le compte Stripe de votre cabinet.'],
        ['Prélèvement SEPA', 'Des prélèvements bancaires, avec votre compte GoCardless.'],
        ['Lien de paiement', 'Par WhatsApp ou par e-mail ; le patient paie par carte.'],
        ['Produits avec stock', 'Vous vendez dans la même caisse et il vous prévient quand il en reste peu.'],
      ],
    },
    how: {
      h2: 'Comment fonctionnent les forfaits de séances',
      steps: [
        ['Vous créez vos forfaits', 'Avec leurs séances, leur prix et, si vous voulez, leur expiration.'],
        ['Vous le vendez en caisse', 'Le paiement reste dans le dossier et la facture sort avec lui.'],
        ['Chaque visite déduit une séance', 'À l’encaissement, le forfait du patient est déjà sélectionné.'],
        ['Le patient voit ce qu’il lui reste', 'Dans son app, et dans Apple Wallet ou Google Wallet.'],
      ],
    },
    specialties: {
      h2: 'Forfaits de séances et paiements pour chaque type de cabinet',
      items: {
        fisio: 'Des forfaits de kinésithérapie du nombre de séances voulu.',
        quiro: 'Des forfaits et des abonnements mensuels pour les plans de soins longs.',
        osteo: 'Des forfaits de quelques séances et le paiement à la visite.',
        podo: 'Le paiement à la visite et la vente de produits avec stock.',
      },
    },
    price: { h2: 'Combien coûtent les forfaits de séances et les paiements', text: 'Ils sont inclus dans toutes les formules, et QuiroFlow ne prend aucune commission sur ce que vous encaissez. Stripe et GoCardless appliquent leurs propres tarifs. À partir de 45 € par mois.' },
    faq: {
      h2: 'Questions fréquentes sur les forfaits de séances et les abonnements',
      items: [
        { q: 'Comment fonctionnent les forfaits de séances ?', a: 'Vous créez des forfaits du nombre de séances voulu. À l’encaissement de la visite, le forfait du patient est déjà sélectionné et une séance est déduite. Si la visite est annulée, la séance revient dans le forfait.' },
        { q: 'Toute la famille peut-elle utiliser un forfait ?', a: 'Oui. Un forfait partagé est utilisé par les personnes de la famille que vous reliez, chacune depuis son dossier.' },
        { q: 'Les forfaits peuvent-ils expirer ?', a: 'Si vous le voulez, oui. L’expiration compte à partir de la vente ou de la première séance, à votre choix.' },
        { q: 'Quelle différence entre un forfait et un abonnement ?', a: 'Le forfait est un nombre de séances payées d’avance. L’abonnement est un paiement périodique qui se prélève seul, par carte via Stripe ou par prélèvement bancaire.' },
        { q: 'Peut-on rembourser un forfait ?', a: 'Oui. Vous le remboursez depuis le dossier du patient et la facture rectificative se génère seule.' },
        { q: 'Puis-je encaisser avec un terminal de paiement ?', a: 'QuiroFlow ne se connecte pas au terminal de paiement : vous encaissez avec le vôtre et vous notez le paiement avec son moyen, comme carte, espèces ou Bizum. Les paiements en ligne passent par Stripe.' },
        { q: 'QuiroFlow prend-il une commission sur les paiements ?', a: 'Non. Les paiements par carte vont sur le compte Stripe de votre cabinet et les prélèvements sur votre compte GoCardless, chacun avec ses tarifs.' },
      ],
    },
    cta: { title: 'Essayez les forfaits et les abonnements 15 jours dans votre cabinet', line: 'Sans carte bancaire. Si vous restez, nous migrons vos données avant le premier paiement.' },
  },

  app: {
    crumb: 'App patient',
    h1: 'Application patients : rendez-vous, exercices et paiements de votre cabinet',
    lead: 'L’app que vos patients ont sur leur téléphone, pour iPhone et Android. Incluse dans toutes les formules.',
    checks: ['Ils réservent ou déplacent leur rendez-vous sans appeler', 'Des exercices à la maison en vidéo', 'Paiements, factures et leur forfait dans Wallet'],
    benefits: {
      h2: 'Une application pour les patients de votre cabinet',
      items: [
        ['Moins d’appels', 'Le patient consulte son rendez-vous, le déplace ou en réserve un autre sans appeler.'],
        ['Des traitements suivis', 'Il voit ses exercices et coche ceux qu’il fait.'],
        ['Des paiements plus simples', 'Il paie ce qu’il doit et télécharge ses factures.'],
      ],
    },
    features: {
      h2: 'Ce que le patient fait depuis l’app',
      items: [
        ['Ses rendez-vous', 'Il réserve, déplace ou annule, selon ce que vous autorisez.'],
        ['Exercices et habitudes', 'En vidéo ou en photo, avec des rappels sur le téléphone.'],
        ['Paiements et factures', 'Il paie par carte et télécharge chaque facture en PDF.'],
        ['Son forfait dans Wallet', 'Dans Apple Wallet et Google Wallet, avec les séances qu’il lui reste.'],
        ['Famille', 'Un même accès pour les rendez-vous de ses enfants.'],
        ['Documents et messages', 'Les comptes rendus que vous partagez et les messages avec le cabinet.'],
      ],
    },
    how: {
      h2: 'Comment vos patients commencent à utiliser l’app',
      steps: [
        ['Ils téléchargent l’app', 'Elle s’appelle QuiroFlow et se trouve sur l’App Store et Google Play.'],
        ['Ils entrent avec le code de votre cabinet', 'Ils le saisissent ou scannent le QR de l’affiche de l’accueil.'],
        ['Ils voient ce qui les concerne', 'Leur prochain rendez-vous, leur forfait, leurs exercices et leurs factures.'],
        ['Vous décidez de ce qui s’affiche', 'Vous activez ou masquez chaque partie de l’app.'],
      ],
    },
    specialties: {
      h2: 'L’app patient dans chaque spécialité',
      items: {
        fisio: 'Des exercices à la maison entre deux séances.',
        quiro: 'Son plan de soins et sa posture comparée.',
        osteo: 'Ses rendez-vous de suivi et ses documents.',
        podo: 'Ses suivis et ses factures.',
      },
    },
    price: { h2: 'Combien coûte l’app patient', text: 'Elle est incluse dans toutes les formules. Y mettre le logo et la couleur de votre cabinet est une option en supplément. À partir de 45 € par mois, avec 15 jours d’essai sans carte bancaire.' },
    faq: {
      h2: 'Questions fréquentes sur l’application patients',
      items: [
        { q: 'Existe-t-elle sur iPhone et sur Android ?', a: 'Oui. Elle s’appelle QuiroFlow et se trouve sur l’App Store et sur Google Play. Le patient peut aussi y accéder depuis le navigateur.' },
        { q: 'Comment un patient entre-t-il dans l’app de mon cabinet ?', a: 'Avec le code de votre cabinet, une seule fois : il le saisit ou scanne le QR de l’affiche que vous placez à l’accueil.' },
        { q: 'Le patient peut-il réserver son rendez-vous depuis l’app ?', a: 'Oui, et le déplacer ou l’annuler, si vous l’autorisez. Chaque option s’active séparément.' },
        { q: 'L’app porte-t-elle le nom de mon cabinet ?', a: 'Dans les stores, l’app s’appelle QuiroFlow. À l’intérieur, elle peut porter le logo, le nom et la couleur de votre cabinet, en supplément.' },
        { q: 'Les parents peuvent-ils gérer les rendez-vous de leurs enfants ?', a: 'Oui. L’accueil relie les dossiers de la famille et l’adulte passe d’une personne à l’autre avec le même accès.' },
        { q: 'Dans quelles langues est l’app ?', a: 'En espagnol, en anglais, en portugais et en allemand.' },
        { q: 'Peut-on faire une téléconsultation depuis l’app ?', a: 'Oui. Le patient rejoint la téléconsultation depuis l’app ou depuis un lien, sans rien installer d’autre.' },
      ],
    },
    cta: { title: 'Essayez QuiroFlow 15 jours et mettez l’app entre les mains de vos patients', line: 'Sans carte bancaire. Si vous restez, nous migrons vos données avant le premier paiement.' },
  },
}

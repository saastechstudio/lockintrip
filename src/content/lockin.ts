/**
 * LOCKIN TRIP — textes de la page d'accueil.
 * Tout le contenu de la page est ici : aucun composant à toucher pour modifier un texte.
 * Chaque information vient du programme réel (offre, FAQ, session) : n'ajoute rien d'invérifiable.
 */

export const lockin = {
  price: 3500,
  durationDays: 10,
  bookingHref: "/reserver",
  cta: "Réserver ma place",

  hero: {
    badge: "Session unique · 5 → 15 avril 2027 · 20 places",
    title: ["10 jours à Koh Samui", "pour perdre du poids et retrouver une vie saine."],
    subtitle:
      "Une immersion encadrée en petit groupe : du sport chaque jour, des masterclass le matin, un suivi personnalisé et un plan d'action pour tenir en rentrant.",
    ctaSecondary: { label: "Voir comment ça marche", href: "#programme" },
    reassurance: ["3 500 € · vols non inclus", "Hébergement, transferts et 2 repas par jour inclus", "Paiement en 3 ou 4 fois possible"],
    card: {
      image: "/images/koh-samui/ang-thong.jpg",
      imageAlt: "Parc marin d'Ang Thong, au large de Koh Samui : des îles couvertes de jungle dans une mer turquoise",
      place: "Koh Samui, Thaïlande",
      label: "Première expérience",
      title: "Perte de poids & retour à une vie saine",
      points: [
        { icon: "move", text: "Bouger plus" },
        { icon: "food", text: "Manger mieux sans frustration" },
        { icon: "habits", text: "Créer des habitudes durables" },
        { icon: "energy", text: "Retrouver énergie et confiance" },
      ],
    },
  },

  how: {
    eyebrow: "Comment ça marche",
    title: "Trois étapes. Tu n'as rien d'autre à organiser.",
    steps: [
      {
        title: "Tu réserves ta place",
        text: "Deux minutes en ligne, paiement sécurisé. Un entretien d'entrée fixe ensuite ton objectif et adapte ton parcours.",
        detail: "Carte, Apple Pay, Google Pay ou 3 à 4 fois avec Klarna",
      },
      {
        title: "Tu vis 10 jours encadrés à Koh Samui",
        text: "On vient te chercher à l'aéroport. Masterclass le matin, sport l'après-midi, une excursion, et la soirée de clôture en catamaran.",
        detail: "Hôtel partagé avec le groupe · 9 nuits",
      },
      {
        title: "Tu repars avec un plan",
        text: "Un entretien de sortie, ton plan d'action personnalisé et la communauté privée pour tenir dans la durée.",
        detail: "La suite est écrite avant ton départ",
      },
    ],
  },

  why: {
    eyebrow: "Pourquoi ça marche",
    title: "Seul, tu recommences lundi. Ici, tu avances dès le premier jour.",
    benefits: [
      {
        title: "Un environnement qui t'aide",
        text: "Loin de ton quotidien et de ses tentations, ta journée est construite pour bouger, bien manger et tenir tes objectifs.",
      },
      {
        title: "Un groupe qui te tire vers le haut",
        text: "20 personnes qui veulent avancer, et un encadrement qui suit chacun. Difficile de lâcher quand tout le monde autour de toi tient.",
      },
      {
        title: "Des habitudes qui tiennent",
        text: "Tu ne repars pas avec un souvenir de vacances, mais avec un plan concret et un groupe qui continue de te suivre.",
      },
    ],
    proof: {
      value: "+57 %",
      text: "de risque de devenir obèse quand un ami proche le devient. Nos habitudes se propagent dans notre entourage : autant s'entourer des bonnes.",
      source: "Christakis & Fowler, New England Journal of Medicine, 2007 · 12 067 personnes suivies pendant 32 ans",
    },
  },

  place: {
    eyebrow: "Le lieu et la journée",
    title: ["Koh Samui.", "Voilà à quoi ressemblent tes 10 jours."],
    intro: "Mer turquoise, jungle et golfe de Thaïlande : un cadre qui te sort de ton quotidien dès l'arrivée.",
    slides: [
      { image: "/images/koh-samui/ang-thong.jpg", ratio: 1124 / 1285, title: "Parc marin d'Ang Thong", place: "Au large de Koh Samui", text: "Un archipel de 42 îles et une mer turquoise : le décor de ton séjour." },
      { image: "/images/koh-samui/salle-sport-plage.jpg", ratio: 1200 / 800, title: "La salle de sport sur la plage", place: "Activité de l'après-midi", text: "Entraînement les pieds dans le sable, face à la mer. Tous niveaux, même grand débutant." },
      { image: "/images/koh-samui/overlap-stone.jpg", ratio: 1120 / 1365, title: "Overlap Stone", place: "Randonnée", text: "Le rocher en équilibre au-dessus de la baie. Une des activités au choix." },
      { image: "/images/koh-samui/salle-seminaire.jpg", ratio: 516 / 387, title: "La salle de séminaire", place: "Masterclass du matin", text: "Lumière naturelle et vue sur les palmiers, pour les masterclass et le travail en groupe." },
      { image: "/images/koh-samui/pavillon-coucher.jpg", ratio: 1536 / 1024, title: "Le pavillon face à l'océan", place: "Travail en groupe", text: "Des espaces ouverts sur la mer pour avancer ensemble." },
    ],
    dayTitle: "Une journée type",
    day: [
      { time: "7 h – 9 h", label: "Petit-déjeuner à l'hôtel" },
      { time: "10 h – 12 h", label: "Masterclass et travail en groupe" },
      { time: "12 h", label: "Déjeuner au restaurant" },
      { time: "15 h – 17 h", label: "Sport au choix" },
      { time: "Dès 17 h", label: "Temps libre" },
    ],
    activities: "Au choix l'après-midi : fitness, yoga, pilates, padel, pickleball, football, golf, randonnée ou muay thaï.",
  },

  offer: {
    eyebrow: "L'offre",
    title: "Un seul prix. Tout est prévu sur place.",
    meta: "10 jours / 9 nuits · 5 → 15 avril 2027 · Koh Samui",
    includes: [
      "Hébergement 9 nuits, en chambre partagée",
      "Petit-déjeuner et déjeuner chaque jour",
      "Transfert aéroport ↔ hôtel et tous les déplacements",
      "Masterclass et travail en groupe",
      "Une activité sportive au choix chaque après-midi",
      "Une excursion et la soirée de clôture en catamaran",
      "Entretiens individuels d'entrée et de sortie",
      "Plan d'action personnalisé et communauté privée",
      "Assurance voyage",
    ],
    excluded: "Non inclus : les vols et les dîners.",
    payment: "Paiement sécurisé par Stripe : carte, Apple Pay, Google Pay ou 3 à 4 fois avec Klarna.",
    faqTitle: "Tes questions",
    faq: [
      { q: "Puis-je venir seul ?", a: "Oui. Les masterclass, le travail en groupe et les activités de l'après-midi permettent de faire connaissance avec le groupe dès les premiers jours." },
      { q: "Faut-il être sportif ?", a: "Non. Chaque après-midi, de 15 h à 17 h, tu choisis ton activité. Elles sont ouvertes à tous les niveaux, même grand débutant." },
      { q: "Comment je viens jusqu'à Koh Samui ?", a: "Tu réserves ton vol jusqu'à l'aéroport de Koh Samui (USM, en général via Bangkok). On s'occupe du reste dès ton arrivée : transfert, hôtel et déplacements." },
      { q: "Mon entreprise peut-elle payer ?", a: "Oui. Au moment du paiement, indique le nom et le numéro de TVA de ta société : la facture est établie à son nom." },
      { q: "Et si je dois annuler ?", a: "Un report sur une édition suivante est possible selon les disponibilités. Les conditions détaillées sont dans les CGV ; une assurance annulation est recommandée." },
    ],
  },

  final: {
    eyebrow: "Paris → Koh Samui",
    from: { name: "Paris", lat: 48.86, lon: 2.35 },
    destinations: [{ id: "koh-samui", name: "Koh Samui", place: "Koh Samui, Thaïlande", lat: 9.51, lon: 100.01 }],
    title: "20 places. Une seule session.",
    text: "Du 5 au 15 avril 2027. Réserve ta place maintenant : tu reçois ta confirmation et ta facture immédiatement.",
    contact: "Une question avant de réserver ?",
    contactCta: "Écris-nous sur WhatsApp",
  },
} as const;

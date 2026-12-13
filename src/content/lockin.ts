/**
 * LOCKIN TRIP — textes de l'expérience immersive (page d'accueil).
 * Tout le contenu de la page est ici : aucun composant à toucher pour modifier un texte.
 */

export const lockin = {
  price: 3500,
  durationDays: 10,
  bookingHref: "/reserver",

  hero: {
    quote: "Dans 10 ans, ta vie sera le résultat des décisions que tu prends aujourd'hui.",
    title: "LOCKIN TRIP",
    subtitle: "10 jours pour changer de trajectoire",
    cta: "Je me LOCK IN",
    scrollHint: "Fais défiler. Ta vie actuelle t'attend.",
  },

  problem: {
    eyebrow: "Chapitre I · Le problème",
    title: "Tu connais déjà ce tunnel.",
    walls: [
      { word: "Routine", line: "Les mêmes journées. En boucle. Depuis des années." },
      { word: "Stress", line: "Toujours en retard sur une vie que tu n'as pas choisie." },
      { word: "Fatigue", line: "Épuisé avant même d'avoir commencé." },
      { word: "Aucune direction", line: "Tu avances vite. Mais vers où ?" },
      { word: "Ton téléphone", line: "Tu le déverrouilles avant même d'ouvrir les yeux." },
    ],
    outro: "Plus tu avances, plus les murs se rapprochent.",
  },

  reset: {
    eyebrow: "Chapitre II · Le reset",
    line: "Et si tu disparaissais 10 jours pour reconstruire les 10 prochaines années ?",
    sub: "Pas un voyage. Pas un séminaire. Un reset de vie.",
  },

  pillars: [
    {
      id: "sante",
      name: "Santé",
      tagline: "Ton corps est ton premier capital.",
      text: "Sommeil, nutrition, énergie. Tu réapprends à fonctionner à pleine puissance — et tu repars avec un protocole que tu peux tenir.",
      gains: ["Protocole sommeil & énergie", "Nutrition simple et durable", "Bilan de départ et d'arrivée"],
      color: "#9fe3c4",
    },
    {
      id: "mindset",
      name: "Mindset",
      tagline: "Tout commence entre tes deux oreilles.",
      text: "Croyances limitantes, peur de l'échec, syndrome de l'imposteur. Tu les nommes, tu les démontes, tu les remplaces.",
      gains: ["Ateliers identité & vision", "Journaling guidé chaque matin", "Coaching en petit groupe"],
      color: "#b7a6ff",
    },
    {
      id: "discipline",
      name: "Discipline",
      tagline: "La motivation part. Le système reste.",
      text: "Routines, habitudes, environnement. Tu construis un système qui te fait avancer même les jours sans envie.",
      gains: ["Routine matinale verrouillée", "Système d'habitudes sur 90 jours", "Engagements tenus en public"],
      color: "#ffffff",
    },
    {
      id: "sport",
      name: "Sport",
      tagline: "Chaque matin, tu bats la version d'hier.",
      text: "Entraînements au lever du soleil, défis physiques, dépassement. Le corps ouvre la voie, l'esprit suit.",
      gains: ["Séance chaque matin", "Défis physiques progressifs", "Programme à poursuivre chez toi"],
      color: "#ff8a4c",
    },
    {
      id: "business",
      name: "Business",
      tagline: "Une idée sans exécution reste un rêve.",
      text: "Offre, acquisition, vente. Tu travailles sur ton vrai projet avec des entrepreneurs qui l'ont déjà fait.",
      gains: ["Masterclass entrepreneurs", "Plan d'action à 90 jours", "Mastermind sur ton projet"],
      color: "#d4af37",
    },
    {
      id: "finance",
      name: "Finance",
      tagline: "L'argent amplifie qui tu es.",
      text: "Budget, investissement, revenus multiples. Tu comprends enfin comment l'argent travaille — et tu le fais travailler pour toi.",
      gains: ["Audit de tes finances", "Bases de l'investissement", "Stratégie de revenus"],
      color: "#f3d27a",
    },
    {
      id: "liberte",
      name: "Liberté",
      tagline: "Le but n'a jamais été l'argent.",
      text: "Temps, lieu, choix. Tu définis la vie que tu veux vraiment — et le chemin précis pour la construire.",
      gains: ["Vision de vie à 10 ans", "Plan de liberté géographique", "Communauté à vie"],
      color: "#8fd3ff",
    },
  ],

  experience: {
    eyebrow: "Chapitre IV · L'expérience",
    title: "10 jours. Chaque minute compte.",
    intro: "Une journée type commence avant le soleil et se termine quand tu as tenu ta parole.",
    day: [
      { time: "05:30", label: "Réveil" },
      { time: "06:00", label: "Sport" },
      { time: "08:30", label: "Coaching" },
      { time: "11:00", label: "Business" },
      { time: "17:00", label: "Défi" },
      { time: "20:00", label: "Mastermind" },
    ],
    days: [
      { n: 1, image: "/images/phuket/nai-harn-silhouettes.jpg", title: "Déconnexion", text: "Téléphone sous scellé. Bilan de départ. Tu poses ton point zéro." },
      { n: 2, image: "/images/phuket/promthep.jpg", title: "Vérité", text: "Où en est vraiment ta vie ? Santé, argent, relations : sans filtre." },
      { n: 3, image: "/images/phuket/phang-nga-rocher.jpg", title: "Vision", text: "Tu dessines la version de toi dans 10 ans. Précisément." },
      { n: 4, image: "/images/activites/fitness.jpg", title: "Corps", text: "Le premier vrai défi physique. Tu découvres où sont tes limites." },
      { n: 5, image: "/images/hotel/salle-masterclass.jpg", title: "Business", text: "Masterclass, offre, acquisition. Ton projet passe sur la table." },
      { n: 6, image: "/images/phuket/rawai-bateaux.jpg", title: "Argent", text: "Finances personnelles, investissement, revenus. Tu reprends le contrôle." },
      { n: 7, image: "/images/phuket/phang-nga-james-bond.jpg", title: "Le mur", text: "Le jour le plus dur. Celui que tu raconteras dans 10 ans." },
      { n: 8, image: "/images/hotel/piscine-jardin.jpg", title: "Mastermind", text: "Le groupe passe ton plan au crible. Tu l'affûtes." },
      { n: 9, image: "/images/phuket/nai-harn-coucher.jpg", title: "Engagement", text: "Tu signes ton contrat avec toi-même. Devant tout le monde." },
      { n: 10, image: "/images/activites/catamaran.jpg", title: "Renaissance", text: "Tu repars avec un plan, un système et une tribu." },
    ],
  },

  transformation: {
    eyebrow: "Chapitre V · Transformation",
    title: "Deux versions. Une seule décision.",
    hint: "Glisse pour révéler",
    before: {
      label: "Version actuelle",
      items: ["« Je commencerai lundi »", "Réveil en scrollant", "Énergie à plat dès 15 h", "Revenus qui stagnent", "Objectifs flous", "Vie en pilote automatique"],
    },
    after: {
      label: "Version LOCK IN",
      items: ["Tu commences aujourd'hui", "Routine matinale verrouillée", "Énergie stable toute la journée", "Plan de revenus à 90 jours", "Vision claire à 10 ans", "Chaque journée choisie"],
    },
  },

  stories: {
    eyebrow: "Chapitre VI · Les épisodes",
    title: "Quel épisode es-tu en train de vivre ?",
    intro:
      "Chaque participant arrive avec son histoire. Les témoignages vidéo de la première édition arriveront ici. En attendant : les profils pour qui LOCKIN TRIP a été conçu.",
    /**
     * Pour publier un vrai témoignage : renseigner `video` (chemin dans public/videos/) et `person`
     * (prénom et activité, avec l'accord écrit de la personne). Sans vidéo, la carte reste un profil type.
     */
    items: [
      { episode: "E01", title: "Le salarié qui étouffe", logline: "Un bon salaire, une cage dorée. Il sait qu'il vaut plus que ça.", tag: "Liberté", video: undefined as string | undefined, person: undefined as string | undefined },
      { episode: "E02", title: "L'entrepreneur plafonné", logline: "Son business tourne. Lui, il tourne en rond.", tag: "Business", video: undefined as string | undefined, person: undefined as string | undefined },
      { episode: "E03", title: "La freelance épuisée", logline: "Libre sur le papier. Esclave de son agenda.", tag: "Discipline", video: undefined as string | undefined, person: undefined as string | undefined },
      { episode: "E04", title: "Le fondateur qui a perdu le feu", logline: "Il a tout construit. Il ne sait plus pourquoi.", tag: "Mindset", video: undefined as string | undefined, person: undefined as string | undefined },
      { episode: "E05", title: "L'ambitieux de 22 ans", logline: "Mille idées, zéro système. Il veut prendre 10 ans d'avance.", tag: "Finance", video: undefined as string | undefined, person: undefined as string | undefined },
      { episode: "E06", title: "Celle qui recommence à zéro", logline: "Une rupture, une page blanche. Cette fois, elle l'écrit elle-même.", tag: "Santé", video: undefined as string | undefined, person: undefined as string | undefined },
    ],
  },

  destinations: {
    eyebrow: "Chapitre VII · Destinations",
    title: "Quatre terrains de jeu. Une seule mission.",
    from: { name: "Paris", lat: 48.86, lon: 2.35 },
    items: [
      { id: "thailande", name: "Thaïlande", place: "Phuket", image: undefined as string | undefined, lat: 7.88, lon: 98.39, mood: "Falaises, mer d'Andaman et entraînements à l'aube." },
      { id: "bali", image: undefined as string | undefined, name: "Bali", place: "Uluwatu", lat: -8.83, lon: 115.09, mood: "Temples, rizières et silence intérieur." },
      { id: "vietnam", image: undefined as string | undefined, name: "Vietnam", place: "Da Nang", lat: 16.05, lon: 108.2, mood: "Montagnes, énergie brute et villes qui ne dorment jamais." },
      { id: "malaisie", image: undefined as string | undefined, name: "Malaisie", place: "Langkawi", lat: 6.35, lon: 99.8, mood: "Jungle, îles et horizons à perte de vue." },
    ],
  },

  pricing: {
    eyebrow: "Chapitre VIII · L'investissement",
    title: "Le vrai prix, c'est de ne rien changer.",
    stuck: {
      label: "10 ans à rester bloqué",
      lines: [
        { value: 3650, suffix: "", text: "jours de plus dans la même vie" },
        { value: 520, suffix: "", text: "lundis à te dire « cette fois, c'est la bonne »" },
        { value: 0, suffix: "", text: "plan concret pour en sortir" },
      ],
    },
    lockin: {
      label: "10 jours LOCKIN",
      includes: [
        "10 jours d'immersion encadrée",
        "Hébergement pendant tout le séjour",
        "Coaching santé, sport, mindset et business",
        "Masterclass et mastermind en petit groupe",
        "Défis, sorties et expériences sur place",
        "Plan d'action personnalisé à 90 jours",
        "Communauté privée à vie",
      ],
      note: "Paiement en plusieurs fois possible.",
    },
  },

  final: {
    lines: ["Le futur toi existe déjà.", "Il attend simplement que tu prennes la décision."],
    cta: "JE ME LOCK IN",
  },
} as const;

export type Pillar = (typeof lockin.pillars)[number];

/**
 * LOCKIN TRIP — textes de l'expérience immersive (page d'accueil).
 * Tout le contenu de la page est ici : aucun composant à toucher pour modifier un texte.
 */

export const lockin = {
  price: 3500,
  durationDays: 10,
  bookingHref: "/reserver",

  intro: {
    skip: "Passer l'intro",
    count: "jours",
    lines: ["Même environnement.", "Mêmes habitudes.", "Même vie."],
    switchLine: "Change d'environnement.",
    lock: "LOCK IN",
  },

  hero: {
    eyebrow: "LOCKIN TRIP · Immersions transformationnelles",
    title: ["Passe à l'action.", "Obtiens des résultats."],
    subtitle:
      "Lockin Trip organise des immersions intensives conçues pour t'aider à atteindre un objectif concret. Que ce soit perdre du poids, retrouver une routine saine ou transformer tes habitudes, nous créons l'environnement idéal pour rester concentré sur ce qui compte vraiment.",
    featured: {
      label: "Première expérience",
      badge: "Session Avril • Asie • 10 jours",
      title: "Perte de poids & retour à une vie saine",
      points: [
        { icon: "move", text: "Bouger plus" },
        { icon: "food", text: "Manger mieux sans frustration" },
        { icon: "habits", text: "Créer des habitudes durables" },
        { icon: "energy", text: "Retrouver énergie et confiance" },
      ],
    },
    price: "3 500 € · vols non inclus",
    cta: "Réserver ma place",
    ctaSecondary: { label: "Découvrir le programme", href: "#dix-jours" },
    promise: "Pendant 10 jours, ton seul objectif est d'avancer.",
    scrollHint: "Fais défiler. Ta vie actuelle t'attend.",
  },

  trap: {
    eyebrow: "Chapitre I · Le piège",
    title: "Tu sais déjà quoi faire.",
    lead: "Alors pourquoi tu ne le fais pas ?",
    walls: [
      { word: "Procrastination", line: "« Je commence lundi. » Ça fait trois ans." },
      { word: "Routine", line: "Les mêmes journées. En boucle." },
      { word: "Distractions", line: "Une notification de plus. Ton cerveau ne finit plus rien." },
      { word: "Zéro focus", line: "Occupé toute la journée. Rien d'important n'avance." },
      { word: "Hygiène de vie", line: "Mal dormir. Mal manger. Se demander pourquoi on est fatigué." },
      { word: "Solitude", line: "Personne autour de toi ne vise plus haut. Alors toi non plus." },
    ],
    notifications: [
      "47 mails non lus",
      "Réunion dans 5 min",
      "Ton écran : 6 h 12 aujourd'hui",
      "« On sort ce soir ? »",
      "Nouvelle story",
      "Prélèvement effectué",
      "Rappel : salle de sport",
      "12 messages dans « Famille »",
      "Offre flash -70 %",
      "Tu as été mentionné",
    ],
    outro: "Et tu reviens toujours à tes anciennes habitudes.",
  },

  revelation: {
    eyebrow: "Chapitre II · La révélation",
    giant: "Le problème n'est pas toi",
    lines: ["Le problème, c'est ton environnement.", "Les habitudes sont contagieuses.", "L'ambition aussi."],
  },

  science: {
    eyebrow: "Chapitre III · La science de l'environnement",
    title: "Ton entourage décide plus que ta motivation.",
    intro:
      "Les chercheurs Nicholas Christakis et James Fowler ont suivi plus de 12 000 personnes pendant 32 ans. Leur conclusion : nos comportements se propagent dans nos réseaux, jusqu'à trois degrés de séparation — les amis des amis de nos amis.",
    vizHint: "Touche une personne du réseau pour voir son influence se propager.",
    modes: { drag: "Un entourage qui freine", lift: "Un entourage qui pousse" },
    stats: [
      { value: 57, prefix: "+", suffix: " %", text: "de risque de devenir obèse quand un ami proche le devient.", source: "New England Journal of Medicine, 2007" },
      { value: 67, prefix: "−", suffix: " %", text: "de probabilité de fumer quand ton conjoint arrête.", source: "New England Journal of Medicine, 2008" },
      { value: 25, prefix: "+", suffix: " %", text: "de probabilité d'être heureux quand un ami proche qui vit près de toi le devient.", source: "British Medical Journal, 2008" },
    ],
    quote: "Tu deviens la moyenne des cinq personnes avec qui tu passes le plus de temps.",
    quoteAuthor: "Jim Rohn",
  },

  method: {
    eyebrow: "Chapitre IV · La méthode LOCKIN",
    title: "7 piliers. Une seule trajectoire.",
    intro:
      "Chaque journée du séjour travaille les sept en même temps. Pas de module à cocher : un environnement où chaque pilier tire les autres vers le haut.",
    pillars: [
      {
        id: "mental",
        name: "Mental",
        promise: "Reprendre le contrôle de ta tête.",
        text: "Clarté, confiance, gestion du stress. Tu identifies les histoires qui te freinent et tu repars avec des routines mentales simples à tenir.",
        practices: ["Journal du matin", "Coaching individuel", "Défis d'inconfort"],
      },
      {
        id: "sante",
        name: "Santé",
        promise: "Ton corps, ton premier capital.",
        text: "Sommeil, nutrition, mouvement. Dix jours pour sentir la différence, et un protocole réaliste pour la garder en rentrant.",
        practices: ["Sport chaque matin", "Repas pensés pour l'énergie", "Sommeil réglé"],
      },
      {
        id: "discipline",
        name: "Discipline",
        promise: "Faire ce que tu as dit. Même sans envie.",
        text: "La discipline n'est pas un trait de caractère, c'est un cadre. Pendant dix jours, le cadre est là, et tu apprends à le reconstruire chez toi.",
        practices: ["Réveil à heure fixe", "Engagements tenus devant le groupe", "Suivi quotidien"],
      },
      {
        id: "productivite",
        name: "Productivité",
        promise: "Moins d'agitation, plus de résultats.",
        text: "Priorités, blocs de concentration, téléphone à sa place. Tu avances sur ton vrai projet pendant le séjour, pas sur une to-do list.",
        practices: ["Blocs de deep work", "Méthode de priorisation", "Zéro notification"],
      },
      {
        id: "business",
        name: "Business",
        promise: "Passer de l'idée à l'exécution.",
        text: "Ton projet sur la table, avec des entrepreneurs qui l'ont déjà fait. Offre, clients, vente : tu repars avec les prochaines actions écrites.",
        practices: ["Masterclass", "Ateliers en petit groupe", "Pitch devant le groupe"],
      },
      {
        id: "finance",
        name: "Finance",
        promise: "Comprendre l'argent pour arrêter de le subir.",
        text: "Budget, épargne, revenus, investissement : les bases que l'école n'enseigne pas, appliquées à ta situation.",
        practices: ["Bilan de ta situation", "Plan d'épargne et d'investissement", "Leviers de revenus"],
      },
      {
        id: "liberte",
        name: "Liberté",
        promise: "Construire la vie que tu choisis.",
        text: "Le pilier qui relie tous les autres : où tu veux vivre, travailler, avec qui. Ta vision à 10 ans, découpée en 90 jours.",
        practices: ["Vision à 10 ans", "Plan d'action 90 jours", "La communauté après le séjour"],
      },
    ],
  },

  experiences: {
    eyebrow: "Chapitre V · Les expériences LOCKIN",
    pillars: ["Mental", "Santé", "Discipline", "Productivité", "Business", "Finance", "Liberté"],
    items: [
      {
        id: "health",
        name: "Health",
        tagline: "Transformation physique.",
        text: "Ton corps est ton premier capital. Tu réapprends à fonctionner à pleine puissance — et tu repars avec un protocole que tu peux tenir.",
        gains: ["Sommeil", "Nutrition", "Sport", "Énergie"],
        color: "#f4e8d4",
      },
      {
        id: "focus",
        name: "Focus",
        tagline: "Élimination des distractions.",
        text: "Téléphone sous scellé, environnement sans bruit. Tu retrouves ce que tu avais perdu : la capacité de travailler profondément.",
        gains: ["Concentration", "Discipline", "Deep work"],
        color: "#0e2117",
      },
      {
        id: "business",
        name: "Business",
        tagline: "Création et croissance.",
        text: "Ton vrai projet, sur la table, avec des entrepreneurs qui l'ont déjà fait. Tu repars avec une stratégie — et la pression saine du groupe pour l'exécuter.",
        gains: ["Stratégie", "Exécution", "Réseau"],
        color: "#f9c9a8",
      },
      {
        id: "freedom",
        name: "Freedom",
        tagline: "Construction de liberté.",
        text: "Budget, investissement, revenus. Tu comprends comment l'argent travaille — et tu construis ce qui te rendra libre de ton temps et de ton lieu.",
        gains: ["Finance", "Investissement", "Patrimoine"],
        color: "#fff6e8",
      },
      {
        id: "elite",
        name: "Elite",
        tagline: "Transformation 360°.",
        text: "Les quatre univers réunis, en petit groupe, avec un suivi individuel. L'expérience ultime pour celles et ceux qui veulent tout reconstruire.",
        gains: ["Health", "Focus", "Business", "Freedom", "Suivi individuel"],
        color: "#1a3326",
      },
    ],
  },

  days: {
    eyebrow: "Chapitre VI · Les 10 jours",
    title: "Tu ne lis pas le programme. Tu le vis.",
    intro: "Une journée type commence avant le soleil et se termine quand tu as tenu ta parole.",
    schedule: [
      { time: "05:30", label: "Réveil" },
      { time: "06:00", label: "Sport" },
      { time: "07:30", label: "Nutrition" },
      { time: "09:00", label: "Masterclass" },
      { time: "15:00", label: "Défi" },
      { time: "18:00", label: "Coaching" },
      { time: "20:00", label: "Networking" },
    ],
    list: [
      { n: 1, image: "/images/phuket/nai-harn-silhouettes.jpg", title: "Déconnexion", text: "Téléphone sous scellé. Bilan de départ. Tu poses ton point zéro." },
      { n: 2, image: "/images/activites/fitness.jpg", title: "Corps", text: "Sport à l'aube, nutrition, sommeil : ton énergie devient une priorité." },
      { n: 3, image: "/images/phuket/promthep.jpg", title: "Vérité", text: "Où en est vraiment ta vie ? Santé, argent, entourage : sans filtre." },
      { n: 4, image: "/images/hotel/salle-masterclass.jpg", title: "Masterclass", text: "Des entrepreneurs qui l'ont fait. Pas de théorie : leurs méthodes." },
      { n: 5, image: "/images/phuket/phang-nga-james-bond.jpg", title: "Défi", text: "Le jour où tu découvres que tes limites étaient ailleurs." },
      { n: 6, image: "/images/hotel/piscine-jardin.jpg", title: "Networking", text: "Les autres membres ne sont plus des inconnus. Ce sont tes alliés." },
      { n: 7, image: "/images/phuket/rawai-bateaux.jpg", title: "Passage à l'action", text: "Tu lances ce que tu repousses depuis des mois. Aujourd'hui." },
      { n: 8, image: "/images/phuket/phang-nga-rocher.jpg", title: "Coaching", text: "Un regard extérieur sur tes angles morts. Individuel et en groupe." },
      { n: 9, image: "/images/phuket/nai-harn-coucher.jpg", title: "Plan de vie", text: "Ta vision à 10 ans, découpée en 90 jours. Signée devant le groupe." },
      { n: 10, image: "/images/activites/catamaran.jpg", title: "Nouvelle trajectoire", text: "Tu repars avec un plan, un système et un cercle qui te tire vers le haut." },
    ],
  },

  network: {
    eyebrow: "Chapitre VII · Le réseau",
    title: "Tu ne seras plus jamais seul.",
    lines: ["Les opportunités viennent des personnes.", "Les personnes viennent du réseau.", "Le réseau est la base de tout."],
    /** Profils d'illustration (rôles types, sans nom) qui apparaissent autour du globe. */
    profiles: [
      "Fondatrice e-commerce · Lyon",
      "Développeur freelance · Bordeaux",
      "Coach sportif · Genève",
      "Investisseur immobilier · Bruxelles",
      "Créatrice de contenu · Paris",
      "Consultant · Montréal",
      "Étudiant entrepreneur · Lille",
      "Directrice commerciale · Nantes",
      "Infirmière en reconversion · Marseille",
      "Fondateur SaaS · Toulouse",
      "Avocate · Casablanca",
      "Photographe · Nice",
    ],
  },

  movement: {
    eyebrow: "Chapitre VIII · Le mouvement",
    title: "Tu ne rejoins pas un programme.",
    subtitle: "Tu rejoins une génération de personnes qui refusent la médiocrité.",
    manifesto: [
      "Nous nous levons avant les excuses.",
      "Nous choisissons nos journées au lieu de les subir.",
      "Nous tirons les autres vers le haut.",
      "Nous préférons l'inconfort qui fait grandir au confort qui endort.",
      "Nous ne cherchons pas la motivation. Nous construisons l'environnement.",
    ],
    marquee: "REFUSER LA MÉDIOCRITÉ",
    card: {
      label: "Membre fondateur",
      edition: "Génération 2027",
      placeholder: "Ton prénom",
      hint: "Écris ton prénom : voici la carte qui t'attend.",
    },
  },

  transformation: {
    eyebrow: "Chapitre IX · Transformation",
    title: "Deux versions. Une seule décision.",
    hint: "Glisse pour révéler",
    rows: [
      { area: "Santé", before: "Fatigué dès 15 h", after: "Énergie stable toute la journée" },
      { area: "Mental", before: "Dispersé, anxieux", after: "Calme, clair, concentré" },
      { area: "Confiance", before: "« Ce n'est pas pour moi »", after: "« Je l'ai déjà fait une fois »" },
      { area: "Réseau", before: "Seul face à ses doutes", after: "Un cercle qui pousse vers le haut" },
      { area: "Business", before: "Des idées, pas d'exécution", after: "Un plan à 90 jours, en cours" },
      { area: "Vision", before: "Pilote automatique", after: "Une trajectoire choisie à 10 ans" },
    ],
  },

  offer: {
    eyebrow: "Chapitre X · L'offre",
    question: "Que vaut une décennie de ta vie ?",
    calculatorLabel: "Ce que tu gagnes en un an",
    calculatorDefault: 40000,
    stuck: {
      label: "10 ans à repousser le changement",
      lines: [
        { value: 3650, text: "jours de plus dans la même vie" },
        { value: 520, text: "lundis à te dire « cette fois, c'est la bonne »" },
      ],
    },
    lockin: {
      label: "10 jours LOCKIN · hors vols",
      includes: [
        "10 jours d'immersion encadrée",
        "Hébergement pendant tout le séjour",
        "Coaching santé, focus, business et finance",
        "Masterclass, défis et networking",
        "Plan de vie à 10 ans, découpé en 90 jours",
        "Accès à vie à la communauté des membres",
      ],
      excluded: "Vols non inclus : tu réserves ton billet, on s'occupe du reste dès ton arrivée.",
      note: "Paiement en plusieurs fois possible.",
    },
  },

  final: {
    eyebrow: "Épilogue",
    from: { name: "Paris", lat: 48.86, lon: 2.35 },
    destinations: [
      { id: "thailande", name: "Thaïlande", place: "Phuket", lat: 7.88, lon: 98.39 },
      { id: "vietnam", name: "Vietnam", place: "Da Nang", lat: 16.05, lon: 108.2 },
      { id: "bali", name: "Bali", place: "Uluwatu", lat: -8.83, lon: 115.09 },
      { id: "malaisie", name: "Malaisie", place: "Langkawi", lat: 6.35, lon: 99.8 },
    ],
    lines: ["Le futur toi existe déjà.", "La seule question est :", "Quand décides-tu de le rencontrer ?"],
    cta: "JE ME LOCK IN",
  },
} as const;

export type ExperienceItem = (typeof lockin.experiences.items)[number];

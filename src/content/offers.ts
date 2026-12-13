/** Offre unique. L'identifiant « explorer » est conservé : il est enregistré dans les réservations et Stripe. */
export type OfferId = "explorer";

export type Offer = {
  id: OfferId;
  name: string;
  price: number;
  pitch: string;
  includes: string[];
  excludes?: string[];
  cta: string;
  featured?: boolean;
  badge?: string;
};

export const offers: Offer[] = [
  {
    id: "explorer",
    name: "LOCKIN TRIP",
    price: 3500,
    pitch: "Le programme complet sur place. Tu organises ton vol.",
    includes: [
      "Hôtel 6 nuits (séjour de 7 jours)",
      "Assurance voyage incluse",
      "Encadrement à chaque étape du séjour (hors temps libre)",
      "Suivi personnalisé en groupe de 20 personnes",
      "Chambre partagée",
      "Petit-déjeuner à l'hôtel",
      "Déjeuner au restaurant",
      "Transfert aéroport ↔ hôtel",
      "Transport pour tous les déplacements",
      "Masterclass et travail en groupe",
      "Activité au choix chaque après-midi",
      "Excursion pendant la semaine",
      "Soirée de clôture à bord d'un catamaran",
      "Entretien individuel d'entrée",
      "Entretien individuel de sortie",
      "Communauté privée",
      "Plan d'action personnalisé",
      "D'autres surprises",
    ],
    excludes: ["Vol non inclus"],
    cta: "Réserver ma place",
  },
];

export const startingPrice = Math.min(...offers.map((o) => o.price));
/** Une ancienne réservation peut porter une offre qui n'existe plus : renvoie alors undefined. */
export const getOffer = (id: string) => offers.find((o) => o.id === id);

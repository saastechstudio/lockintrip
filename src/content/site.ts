export const site = {
  name: "LOCKIN TRIP",
  shortName: "Lockin Trip",
  tagline: "10 jours pour changer de trajectoire.",
  description:
    "Une immersion de 10 jours en Thaïlande, à Bali, au Vietnam ou en Malaisie pour reconstruire ta santé, ta discipline, ton mindset, ton business, tes finances et ta liberté. Un reset de vie.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lockintrip.com",
  locale: "fr_FR",
  email: "contact@lockintrip.com",
  whatsapp: { display: "+33 6 52 57 76 96", href: "https://wa.me/33652577696" },
  edition: "Édition fondatrice · Phuket 2027",
  social: {
    instagram: "https://www.instagram.com/lockintrip",
    linkedin: "https://www.linkedin.com/company/lockintrip",
  },
  nav: [
    { label: "La révélation", href: "/#revelation" },
    { label: "Les expériences", href: "/#experiences" },
    { label: "Les 10 jours", href: "/#dix-jours" },
    { label: "Le réseau", href: "/#reseau" },
    { label: "L'offre", href: "/#offre" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "CGV", href: "/cgv" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
    { label: "Crédits photos", href: "/credits-photos" },
  ],
} as const;

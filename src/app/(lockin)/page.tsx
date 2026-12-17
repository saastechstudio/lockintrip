import type { Metadata } from "next";
import { lockin } from "@/content/lockin";
import { site } from "@/content/site";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { LockinExperience } from "@/components/lockin/experience";

const title = `${site.name} — Passe à l'action. Obtiens des résultats.`;
const description =
  "Lockin Trip organise des immersions intensives de 10 jours / 9 nuits pour atteindre un objectif concret : perdre du poids, retrouver une routine saine, transformer tes habitudes. Session unique du 5 au 15 avril 2027 à Koh Samui, en Thaïlande.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: site.url, type: "website", siteName: site.name, locale: site.locale },
  twitter: { card: "summary_large_image", title, description },
};

function productJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${site.name} — immersion de ${lockin.durationDays} jours`,
    description,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: lockin.price,
      priceCurrency: "EUR",
      url: `${site.url}${lockin.bookingHref}`,
      availability: "https://schema.org/InStock",
    },
  };
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), productJsonLd()]} />
      <LockinExperience />
    </>
  );
}

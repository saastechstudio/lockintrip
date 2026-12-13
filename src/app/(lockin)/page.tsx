import type { Metadata } from "next";
import { lockin } from "@/content/lockin";
import { site } from "@/content/site";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { LockinExperience } from "@/components/lockin/experience";

const title = `${site.name} — 10 jours pour changer de trajectoire`;
const description =
  "Une immersion de 10 jours en Thaïlande, à Bali, au Vietnam ou en Malaisie pour reconstruire ta santé, ta discipline, ton mindset, ton business, tes finances et ta liberté. Pas un voyage. Un reset de vie.";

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

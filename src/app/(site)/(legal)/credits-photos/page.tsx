import type { Metadata } from "next";
import { lockin } from "@/content/lockin";
import { photoCredits } from "@/content/photo-credits";

// Seules les photos encore affichées sur le site sont créditées.
const used = new Set<string>(lockin.days.list.map((d) => d.image));
const credits = photoCredits.filter((c) => used.has(c.file));

export const metadata: Metadata = { title: "Crédits photos", alternates: { canonical: "/credits-photos" } };

export default function CreditsPhotos() {
  return (
    <>
      <p className="eyebrow text-accent">Informations légales</p>
      <h1 className="mt-6">Crédits photos</h1>
      <p>
        Les photos de Koh Samui et de l&apos;hôtel sont fournies par LOCKIN TRIP.
        {credits.length > 0 && " Les autres photos sont utilisées selon leur licence :"}
      </p>
      <ul>
        {credits.map((c) => (
          <li key={c.file}>
            <a href={c.source} target="_blank" rel="noopener noreferrer">{c.title}</a>, par{" "}
            {c.authorUrl ? (
              <a href={c.authorUrl} target="_blank" rel="noopener noreferrer">{c.author}</a>
            ) : (
              c.author || "auteur inconnu"
            )}{" "}
            ·{" "}
            {c.licenseUrl ? (
              <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a>
            ) : (
              c.license
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

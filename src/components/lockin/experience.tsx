"use client";

import dynamic from "next/dynamic";
import { LockinSmoothScroll } from "./scroll/smooth-scroll";
import { LockinHeader } from "./ui/header";
import { LockinFooter } from "./ui/footer";
import { Hero } from "./sections/hero";
import { How } from "./sections/how";
import { Why } from "./sections/why";
import { Place } from "./sections/place";
import { Offer } from "./sections/offer";
import { FinalCta } from "./sections/final-cta";

// La scène WebGL n'est chargée que dans le navigateur, après le texte : le contenu s'affiche sans l'attendre.
const WorldCanvas = dynamic(() => import("./world/world-canvas"), { ssr: false });

/**
 * Page d'accueil LOCKIN TRIP, en six temps : comprendre (accueil), comment ça marche,
 * pourquoi ça marche, le lieu et la journée, l'offre, réserver.
 */
export function LockinExperience() {
  return (
    <div className="lk-root">
      <a href="#programme" className="lk-skip">
        Aller au contenu
      </a>
      <WorldCanvas />
      <LockinHeader />
      <main>
        <Hero />
        <How />
        <Why />
        <Place />
        <Offer />
        <FinalCta />
      </main>
      <LockinFooter />
      <LockinSmoothScroll />
    </div>
  );
}

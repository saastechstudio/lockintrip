"use client";

import dynamic from "next/dynamic";
import { LockinSmoothScroll } from "./scroll/smooth-scroll";
import { LockinHeader } from "./ui/header";
import { LockinFooter } from "./ui/footer";
import { Cursor } from "./ui/cursor";
import { Hero } from "./sections/hero";
import { Trap } from "./sections/trap";
import { Revelation } from "./sections/revelation";
import { Science } from "./sections/science";
import { Experiences } from "./sections/experiences";
import { Days } from "./sections/days";
import { Network } from "./sections/network";
import { Movement } from "./sections/movement";
import { Transformation } from "./sections/transformation";
import { Offer } from "./sections/offer";
import { FinalCta } from "./sections/final-cta";

// La scène WebGL n'est chargée que dans le navigateur, après le texte : le contenu s'affiche sans l'attendre.
const WorldCanvas = dynamic(() => import("./world/world-canvas"), { ssr: false });

/** L'expérience LOCKIN TRIP : une scène 3D unique derrière onze chapitres racontés au scroll. */
export function LockinExperience() {
  return (
    <div className="lk-root">
      <a href="#piege" className="lk-skip">
        Aller au contenu
      </a>
      <WorldCanvas />
      <div className="lk-grain" aria-hidden />
      <LockinHeader />
      <main>
        <Hero />
        <Trap />
        <Revelation />
        <Science />
        <Experiences />
        <Days />
        <Network />
        <Movement />
        <Transformation />
        <Offer />
        <FinalCta />
      </main>
      <LockinFooter />
      <Cursor />
      <LockinSmoothScroll />
    </div>
  );
}

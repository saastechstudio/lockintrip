"use client";

import dynamic from "next/dynamic";
import { LockinSmoothScroll } from "./scroll/smooth-scroll";
import { LockinHeader } from "./ui/header";
import { LockinFooter } from "./ui/footer";
import { Cursor } from "./ui/cursor";
import { Hero } from "./sections/hero";
import { Problem } from "./sections/problem";
import { Reset } from "./sections/reset";
import { Pillars } from "./sections/pillars";
import { Experience } from "./sections/experience";
import { Transformation } from "./sections/transformation";
import { Stories } from "./sections/stories";
import { Destinations } from "./sections/destinations";
import { Pricing } from "./sections/pricing";
import { FinalCta } from "./sections/final-cta";

// La scène WebGL n'est chargée que dans le navigateur, après le texte : le contenu s'affiche sans l'attendre.
const WorldCanvas = dynamic(() => import("./world/world-canvas"), { ssr: false });

/** L'expérience LOCKIN TRIP : une scène 3D unique derrière dix chapitres racontés au scroll. */
export function LockinExperience() {
  return (
    <div className="lk-root">
      <a href="#probleme" className="lk-skip">
        Aller au contenu
      </a>
      <WorldCanvas />
      <div className="lk-grain" aria-hidden />
      <LockinHeader />
      <main>
        <Hero />
        <Problem />
        <Reset />
        <Pillars />
        <Experience />
        <Transformation />
        <Stories />
        <Destinations />
        <Pricing />
        <FinalCta />
      </main>
      <LockinFooter />
      <Cursor />
      <LockinSmoothScroll />
    </div>
  );
}

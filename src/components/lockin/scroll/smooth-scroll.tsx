"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

/** Accès au défilement fluide (l'intro le bloque tant qu'elle joue). */
export const scroller: { lenis: Lenis | null; locked: boolean } = { lenis: null, locked: false };

/** Lenis piloté par le ticker GSAP : un seul rAF, ScrollTrigger toujours synchronisé. */
export function LockinSmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    scroller.lenis = lenis;
    if (scroller.locked) lenis.stop();
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);
  return null;
}

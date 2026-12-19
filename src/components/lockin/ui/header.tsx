"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap, ScrollTrigger } from "../scroll/gsap";

const chapters: Record<string, string> = {
  hero: "Koh Samui · 5 → 15 avril 2027",
  how: "01 · Comment ça marche",
  why: "02 · Pourquoi ça marche",
  place: "03 · Le lieu et la journée",
  offer: "04 · L'offre",
  final: "05 · Réserver",
};

export function LockinHeader() {
  const bar = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState("hero");

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
    });
    const mo = new MutationObserver(() => setChapter(document.documentElement.dataset.chapter ?? "hero"));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-chapter"] });
    return () => {
      st.kill();
      mo.disconnect();
    };
  }, []);

  return (
    <header className="lk-header">
      <div ref={bar} className="lk-progress" aria-hidden />
      <Link href="/" className="lk-logo" aria-label="LOCKIN TRIP, accueil">
        LOCKIN<span>●</span>TRIP
      </Link>
      <p className="lk-chapter" aria-live="polite">
        <span key={chapter}>{chapters[chapter] ?? chapters.hero}</span>
      </p>
      <Link href={lockin.bookingHref} className="lk-header-cta" data-cursor="lock">
        <span className="hidden sm:inline">{lockin.cta}</span>
        <span className="sm:hidden">Réserver</span>
      </Link>
    </header>
  );
}

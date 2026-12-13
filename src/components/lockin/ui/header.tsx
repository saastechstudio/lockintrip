"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap, ScrollTrigger } from "../scroll/gsap";
import { SoundToggle } from "./sound-toggle";

const chapters: Record<string, string> = {
  hero: "00 · Prologue",
  problem: "01 · Le problème",
  reset: "02 · Le reset",
  pillars: "03 · Les 7 piliers",
  experience: "04 · L'expérience",
  transformation: "05 · Transformation",
  stories: "06 · Les épisodes",
  destinations: "07 · Destinations",
  pricing: "08 · L'investissement",
  final: "09 · La décision",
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
        <span key={chapter}>{chapters[chapter]}</span>
      </p>
      <div className="flex items-center gap-2 sm:gap-4">
        <SoundToggle />
        <Link href={lockin.bookingHref} className="lk-header-cta" data-cursor="lock">
          Réserver
        </Link>
      </div>
    </header>
  );
}

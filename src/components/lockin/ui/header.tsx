"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap, ScrollTrigger } from "../scroll/gsap";
import { SoundToggle } from "./sound-toggle";

const chapters: Record<string, string> = {
  hero: "00 · Prologue",
  trap: "01 · Le piège",
  revelation: "02 · La révélation",
  science: "03 · La science",
  method: "04 · La méthode",
  experiences: "05 · Les expériences",
  place: "06 · Koh Samui",
  days: "07 · Les 10 jours",
  network: "08 · Le réseau",
  movement: "09 · Le mouvement",
  transformation: "10 · Transformation",
  offer: "11 · L'offre",
  final: "12 · La décision",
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

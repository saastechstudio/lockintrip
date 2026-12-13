"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";
import { Split } from "../ui/split";

const { final } = lockin;

/** Chapitre IX : les particules forment un soleil. Le futur toi. La décision. */
export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "final", undefined, { start: "top bottom", end: "bottom bottom" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 55%" } });
      tl.from(".lk-final__line .lk-word", { yPercent: 120, opacity: 0, duration: 1.3, stagger: 0.07, ease: "expo.out" })
        .from(".lk-final__cta", { opacity: 0, scale: 0.8, duration: 1.4, ease: "expo.out" }, "-=0.6");
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="decision" className="lk-final relative flex min-h-[110svh] items-center justify-center overflow-hidden py-32" aria-labelledby="decision-titre">
      <div className="lk-final__glow" aria-hidden />
      <div className="relative z-10 px-6 text-center">
        <h2 id="decision-titre" className="lk-display max-w-5xl text-4xl leading-[1.05] md:text-7xl lg:text-8xl">
          <Split text={final.lines[0]} className="lk-final__line block" />
          <Split text={final.lines[1]} className="lk-final__line lk-final__sub mt-6 block" />
        </h2>
        <div className="lk-final__cta mt-16">
          <span className="lk-final__rings" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <MagneticButton href={lockin.bookingHref} size="xl">
            <LockIcon className="h-6 w-6" />
            {final.cta}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

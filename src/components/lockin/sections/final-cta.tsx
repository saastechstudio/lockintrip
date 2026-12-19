"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { lockin } from "@/content/lockin";
import { site } from "@/content/site";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { world } from "../world/store";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";

const { final } = lockin;

/** Dernier écran : le globe se tourne vers Koh Samui, et une seule action possible. */
export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  // Le globe plonge vers Koh Samui pendant que la section défile, puis recule.
  useChapter(root, "final", () => (world.destination = 0), { start: "top bottom", end: "bottom bottom" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(gsap.utils.toArray("[data-reveal]", el), {
        autoAlpha: 0,
        y: 28,
        stagger: 0.1,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 55%" },
      });
    }, el);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="decision" className="lk-final relative flex min-h-[100svh] items-end pb-20 pt-40 md:pb-28" aria-labelledby="decision-titre">
      <div className="lk-final__vignette is-wide" aria-hidden />
      <div className="lk-container relative z-10 text-center">
        <p data-reveal className="lk-eyebrow justify-center">
          {final.eyebrow}
        </p>
        <h2 id="decision-titre" data-reveal className="lk-display mx-auto mt-5 max-w-4xl text-5xl leading-[1.02] md:text-8xl">
          {final.title}
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
          {final.text}
        </p>
        <div data-reveal className="mt-10 flex justify-center">
          <MagneticButton href={lockin.bookingHref} size="xl">
            <LockIcon className="h-6 w-6" />
            {lockin.cta}
          </MagneticButton>
        </div>
        <p data-reveal className="mt-8 text-sm text-white/75">
          {final.contact}{" "}
          <a href={site.whatsapp.href} target="_blank" rel="noreferrer" className="lk-final__contact">
            <MessageCircle className="h-4 w-4" aria-hidden />
            {final.contactCta}
          </a>
        </p>
      </div>
    </section>
  );
}

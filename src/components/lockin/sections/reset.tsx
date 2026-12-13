"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { Split } from "../ui/split";

const { reset } = lockin;

/** Chapitre II : le tunnel explose. Flash, rayons de lumière, la question qui change tout. */
export function Reset() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "reset");

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo(q(".lk-reset__flash"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power4.in" }, 0.15)
        .to(q(".lk-reset__flash"), { opacity: 0, duration: 1.2, ease: "power2.out" }, 0.5)
        .fromTo(q(".lk-reset__rays"), { opacity: 0, scale: 0.4, rotate: -20 }, { opacity: 1, scale: 1.4, rotate: 10, duration: 3 }, 0.35)
        .fromTo(q(".lk-reset__ring"), { scale: 0, opacity: 1 }, { scale: 6, opacity: 0, duration: 1.4, stagger: 0.2, ease: "power2.out" }, 0.3)
        .fromTo(q(".lk-reset__eyebrow"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 1.1)
        .fromTo(q(".lk-reset__line .lk-word"), { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 1.2)
        .fromTo(q(".lk-reset__sub"), { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.6 }, 2.9)
        .to({}, { duration: 0.8 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="reset" className="lk-reset relative h-[320vh]" aria-labelledby="reset-titre">
      <div className="lk-sticky flex items-center justify-center overflow-hidden px-6">
        <div className="lk-reset__rays" aria-hidden />
        {[0, 1, 2].map((i) => (
          <span key={i} className="lk-reset__ring" aria-hidden />
        ))}
        <div className="relative z-10 max-w-5xl text-center">
          <p className="lk-eyebrow lk-reset__eyebrow">{reset.eyebrow}</p>
          <h2 id="reset-titre" className="lk-reset__line lk-display mt-8 text-4xl leading-[1.05] md:text-7xl lg:text-8xl">
            <Split text={reset.line} />
          </h2>
          <p className="lk-reset__sub mt-10 text-lg tracking-wide text-white/70 md:text-2xl">{reset.sub}</p>
        </div>
        <div className="lk-reset__flash" aria-hidden />
      </div>
    </section>
  );
}

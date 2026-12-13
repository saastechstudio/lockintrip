"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { soundBus } from "../ui/sound-bus";
import { Split } from "../ui/split";

const { revelation } = lockin;

/**
 * Chapitre II : la révélation. Tout s'arrête — le tunnel se fige, le son se coupe.
 * Puis le texte géant, le flash, et la lumière qui explose.
 */
export function Revelation() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "revelation", (p) => soundBus.duck(p > 0.02 && p < 0.42));

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      // 0 → 1.2 : silence. Écran noir, un point de lumière.
      tl.fromTo(q(".lk-rev__dot"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6 }, 0.2)
        .fromTo(q(".lk-rev__silence"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.3)
        .to(q(".lk-rev__silence"), { opacity: 0, duration: 0.3 }, 1.1)
        // 1.4 → 3.6 : « LE PROBLÈME N'EST PAS TOI », lettre par lettre.
        .fromTo(q(".lk-rev__giant .lk-char"), { yPercent: 120, opacity: 0, rotateX: -70 }, { yPercent: 0, opacity: 1, rotateX: 0, stagger: 0.035, duration: 0.8, ease: "power3.out" }, 1.4)
        .to(q(".lk-rev__dot"), { scale: 80, opacity: 0, duration: 1.2, ease: "power2.in" }, 3.6)
        // 4 : le flash, les rayons, les anneaux.
        .fromTo(q(".lk-reset__flash"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power4.in" }, 4)
        .to(q(".lk-reset__flash"), { opacity: 0, duration: 1.2, ease: "power2.out" }, 4.3)
        .to(q(".lk-rev__giant"), { scale: 0.55, yPercent: -55, opacity: 0.9, duration: 1.2, ease: "power2.inOut" }, 4.1)
        .fromTo(q(".lk-reset__rays"), { opacity: 0, scale: 0.4, rotate: -20 }, { opacity: 1, scale: 1.4, rotate: 10, duration: 3 }, 4.1)
        .fromTo(q(".lk-reset__ring"), { scale: 0, opacity: 1 }, { scale: 6, opacity: 0, duration: 1.4, stagger: 0.2, ease: "power2.out" }, 4.05);
      q(".lk-rev__line").forEach((line, i) => {
        tl.fromTo(line, { opacity: 0, y: 40, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }, 5.2 + i * 0.7);
      });
      tl.to({}, { duration: 1 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="revelation" className="lk-reset lk-rev relative h-[420vh]" aria-labelledby="revelation-titre">
      <div className="lk-sticky flex items-center justify-center overflow-hidden px-6">
        <div className="lk-reset__rays" aria-hidden />
        {[0, 1, 2].map((i) => (
          <span key={i} className="lk-reset__ring" aria-hidden />
        ))}
        <span className="lk-rev__dot" aria-hidden />
        <p className="lk-rev__silence" aria-hidden>
          Silence.
        </p>

        <div className="relative z-10 w-full max-w-6xl text-center">
          <p className="sr-only">{revelation.eyebrow}</p>
          <h2 id="revelation-titre" className="lk-rev__giant" style={{ perspective: "900px" }}>
            <Split text={revelation.giant} by="char" />
          </h2>
          <div className="lk-rev__lines mt-6 md:mt-2">
            {revelation.lines.map((l, i) => (
              <p key={l} className={`lk-rev__line lk-display ${i === 0 ? "lk-metal" : "text-white/85"}`}>
                {l}
              </p>
            ))}
          </div>
        </div>
        <div className="lk-reset__flash" aria-hidden />
      </div>
    </section>
  );
}

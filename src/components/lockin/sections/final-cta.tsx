"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { FINAL_ZOOM_END, world } from "../world/store";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";
import { Split } from "../ui/split";

const { final } = lockin;
const n = final.destinations.length;

/**
 * Épilogue : la planète vue de l'espace. La caméra plonge vers la destination,
 * puis recule pour le plan large — et la question finale.
 */
export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  const [dest, setDest] = useState(0);
  const [zoom, setZoom] = useState(true);

  useChapter(root, "final", (p) => {
    const i = Math.min(Math.floor((p / FINAL_ZOOM_END) * n), n - 1);
    world.destination = i;
    setDest(i);
    setZoom(p < FINAL_ZOOM_END);
  });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.set(q(".lk-final__end"), { autoAlpha: 0 }, 0)
        .to(q(".lk-final__end"), { autoAlpha: 1, duration: 0.01 }, FINAL_ZOOM_END)
        .fromTo(q(".lk-final__line .lk-word"), { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.012, duration: 0.08, ease: "power3.out" }, FINAL_ZOOM_END + 0.02)
        .fromTo(q(".lk-final__cta"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.08, ease: "power3.out" }, FINAL_ZOOM_END + 0.16)
        .to({}, { duration: 1 - FINAL_ZOOM_END - 0.24 });
    });
    return () => mm.revert();
  }, []);

  const d = final.destinations[dest];

  return (
    <section ref={root} id="decision" className="lk-final relative h-[520vh]" aria-labelledby="decision-titre">
      <div className="lk-sticky overflow-hidden">
        <div className={`lk-final__vignette ${zoom ? "" : "is-wide"}`} aria-hidden />

        {/* Plongée sur chaque destination. */}
        <div className={`lk-final__dest ${zoom ? "" : "is-hidden"}`} aria-live="polite">
          <p className="lk-eyebrow justify-center">{final.eyebrow}</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={d.id}
              initial={{ opacity: 0, scale: 1.2, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.85, filter: "blur(14px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-center"
            >
              <p className="text-xs uppercase tracking-[0.5em] text-white/60">
                {final.from.name} → {d.place}
              </p>
              <p className="lk-display lk-metal mt-3 text-6xl md:text-9xl">{d.name}</p>
            </motion.div>
          </AnimatePresence>
          {n > 1 && (
          <ol className="lk-dest-dots mt-8" aria-hidden>
            {final.destinations.map((x, i) => (
              <li key={x.id} className={i === dest ? "is-active" : undefined} />
            ))}
          </ol>
          )}
        </div>

        {/* Plan large : la question. */}
        <div className="lk-final__end absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pb-[18vh] text-center">
          <h2 id="decision-titre" className="lk-display max-w-5xl text-4xl leading-[1.05] md:text-7xl">
            <Split text={final.lines[0]} className="lk-final__line block" />
            <Split text={final.lines[1]} className="lk-final__line lk-final__sub mt-6 block" />
            <Split text={final.lines[2]} className="lk-final__line lk-metal mt-3 block" />
          </h2>
          <div className="lk-final__cta mt-12">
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

        <p className="sr-only">Destinations : {final.destinations.map((x) => `${x.name} (${x.place})`).join(", ")}.</p>
      </div>
    </section>
  );
}

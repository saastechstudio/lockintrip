"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { how } = lockin;

/** Comment ça marche : trois étapes, de la réservation au retour. */
export function How() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "how", undefined, { start: "top bottom", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(gsap.utils.toArray(".lk-step", el), {
        autoAlpha: 0,
        y: 32,
        stagger: 0.12,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector(".lk-steps"), start: "top 80%" },
      });
      // La ligne qui relie les étapes se trace au défilement.
      gsap.fromTo(".lk-steps__line i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el.querySelector(".lk-steps"), start: "top 75%", end: "bottom 60%", scrub: true } });
    }, el);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="programme" className="lk-section relative py-24 md:py-36" aria-labelledby="programme-titre">
      <div className="lk-container">
        <p className="lk-eyebrow">{how.eyebrow}</p>
        <h2 id="programme-titre" className="lk-display mt-5 max-w-3xl text-4xl md:text-6xl">
          {how.title}
        </h2>

        <div className="lk-steps mt-14 md:mt-20">
          <div className="lk-steps__line" aria-hidden>
            <i />
          </div>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {how.steps.map((s, i) => (
              <li key={s.title} className="lk-step">
                <span className="lk-step__n" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="lk-display mt-6 text-2xl md:text-3xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{s.text}</p>
                <p className="lk-step__detail mt-5">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

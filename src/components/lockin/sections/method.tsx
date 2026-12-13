"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { method } = lockin;
const total = method.pillars.length;
const two = (n: number) => String(n).padStart(2, "0");

/**
 * La méthode : d'abord le sommaire des 7 piliers, puis un panneau plein écran par pilier.
 * Les panneaux sont collants : chacun recouvre le précédent, qui recule légèrement.
 */
export function Method() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "method");

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      gsap.from(q(".lk-method__row"), {
        yPercent: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".lk-method__index")[0], start: "top 75%" },
      });

      const panels = q<HTMLElement>(".lk-pillar-panel");
      panels.forEach((panel, i) => {
        // Le contenu entre quand le panneau arrive.
        gsap.from(panel.querySelectorAll("[data-in]"), {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "expo.out",
          scrollTrigger: { trigger: panel, start: "top 60%" },
        });
        gsap.from(panel.querySelector(".lk-pillar-panel__name"), {
          xPercent: -12,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: panel, start: "top 70%" },
        });
        // Le panneau recule quand le suivant le recouvre.
        const next = panels[i + 1];
        if (next) {
          gsap.to(panel.querySelector(".lk-pillar-panel__inner"), {
            scale: 0.9,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
        }
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="methode" className="lk-method relative" aria-labelledby="methode-titre">
      <div className="lk-container lk-method__head pt-28 pb-16 md:pt-40 md:pb-24">
        <p className="lk-eyebrow">{method.eyebrow}</p>
        <h2 id="methode-titre" className="lk-display mt-5 max-w-5xl text-5xl md:text-8xl">
          {method.title}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">{method.intro}</p>

        <ol className="lk-method__index mt-14 md:mt-20">
          {method.pillars.map((p, i) => (
            <li key={p.id} className="lk-method__row">
              <a href={`#pilier-${p.id}`}>
                <span className="lk-method__n">{two(i + 1)}</span>
                <span className="lk-method__name">{p.name}</span>
                <span className="lk-method__promise">{p.promise}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="lk-method__stack">
        {method.pillars.map((p, i) => (
          <article
            key={p.id}
            id={`pilier-${p.id}`}
            className={`lk-pillar-panel lk-pillar-panel--${i % 3}`}
            aria-labelledby={`pilier-${p.id}-titre`}
          >
            <div className="lk-pillar-panel__inner">
              <div className="lk-pillar-panel__top" data-in>
                <span>
                  Pilier {two(i + 1)} / {two(total)}
                </span>
                <span>LOCKIN · Méthode</span>
              </div>

              <h3 id={`pilier-${p.id}-titre`} className="lk-pillar-panel__name">
                {p.name}
              </h3>

              <div className="lk-pillar-panel__body">
                <p className="lk-pillar-panel__promise" data-in>
                  {p.promise}
                </p>
                <div>
                  <p className="lk-pillar-panel__text" data-in>
                    {p.text}
                  </p>
                  <ul className="lk-pillar-panel__practices" aria-label={`Pendant le séjour : ${p.name}`}>
                    {p.practices.map((x) => (
                      <li key={x} data-in>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ol className="lk-pillar-panel__rail" aria-hidden>
                {method.pillars.map((o, k) => (
                  <li key={o.id} className={k === i ? "is-active" : k < i ? "is-done" : undefined}>
                    {o.name}
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

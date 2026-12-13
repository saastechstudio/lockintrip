"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { InfluenceNetwork, type Mode } from "./influence-network";

const { science } = lockin;

/** Chapitre III : la science de l'environnement. Infographie interactive et chiffres sourcés. */
export function Science() {
  const root = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("drag");
  const [you, setYou] = useState(0);
  const manual = useRef(false);

  // Au défilement, l'entourage bascule de « freine » à « pousse » — sauf si le visiteur a choisi.
  useChapter(
    root,
    "science",
    (p) => {
      if (!manual.current) setMode(p > 0.48 ? "lift" : "drag");
    },
    { start: "top bottom", end: "bottom top" },
  );

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-stat]", el).forEach((node) => {
        const to = Number(node.dataset.stat);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
          onUpdate: () => (node.textContent = String(Math.round(obj.v))),
        });
      });
      gsap.from(".lk-science__quote .lk-word", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".lk-science__quote", start: "top 80%" },
      });
    });
    return () => mm.revert();
  }, []);

  const pick = (m: Mode) => {
    manual.current = true;
    setMode(m);
  };
  const trajectory = Math.round(((you + 1) / 2) * 100);

  return (
    <section ref={root} id="science" className="lk-science relative py-28 md:py-44" aria-labelledby="science-titre">
      <div className="lk-container">
        <p className="lk-eyebrow">{science.eyebrow}</p>
        <h2 id="science-titre" className="lk-display mt-4 max-w-5xl text-4xl md:text-7xl">
          {science.title}
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-white/60">{science.intro}</p>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <figure className="lk-viz lg:col-span-7">
            <div className="lk-viz__toggle" role="group" aria-label="Type d'entourage">
              {(["drag", "lift"] as const).map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => pick(m)} className={mode === m ? "is-active" : undefined}>
                  {science.modes[m]}
                </button>
              ))}
            </div>
            <div className="lk-viz__canvas">
              <InfluenceNetwork mode={mode} onYou={setYou} />
              <ul className="lk-viz__legend" aria-hidden>
                <li>Toi</li>
                <li>Tes proches</li>
                <li>Leurs proches</li>
                <li>3ᵉ degré</li>
              </ul>
            </div>
            <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm text-white/50">
              <span>{science.vizHint}</span>
              <span className="lk-viz__meter">
                Ta trajectoire
                <span className="lk-viz__bar">
                  <i style={{ transform: `scaleX(${trajectory / 100})` }} />
                </span>
                <strong className={you > 0 ? "text-[color:var(--lk-gold)]" : "text-white/60"}>{you > 0.15 ? "↑ monte" : you < -0.15 ? "↓ stagne" : "→ hésite"}</strong>
              </span>
            </figcaption>
          </figure>

          <ul className="grid content-center gap-5 lg:col-span-5">
            {science.stats.map((s) => (
              <li key={s.text} className="lk-stat">
                <p className="lk-stat__n lk-metal">
                  {s.prefix}
                  <span data-stat={s.value}>{s.value}</span>
                  {s.suffix}
                </p>
                <p className="mt-2 text-white/80">{s.text}</p>
                <p className="mt-3 text-[0.65rem] uppercase tracking-[0.25em] text-white/35">Christakis &amp; Fowler · {s.source}</p>
              </li>
            ))}
          </ul>
        </div>

        <blockquote className="lk-science__quote mx-auto mt-24 max-w-5xl text-center md:mt-36">
          <p className="lk-display text-3xl leading-tight md:text-6xl">
            {science.quote.split(" ").map((w, i) => (
              <Fragment key={i}>
                <span className="lk-mask">
                  <span className="lk-word">{w}</span>
                </span>{" "}
              </Fragment>
            ))}
          </p>
          <footer className="mt-6 text-xs uppercase tracking-[0.4em] text-[color:var(--lk-gold)]">— {science.quoteAuthor}</footer>
        </blockquote>
      </div>
    </section>
  );
}

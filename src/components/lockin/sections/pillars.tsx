"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lockin } from "@/content/lockin";
import { useChapter } from "../scroll/use-chapter";
import { steppedIndex } from "../world/targets";

const { pillars } = lockin;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Chapitre III : 7 univers. Chaque pilier a sa forme 3D (cœur, nœud, réseau, gyroscope,
 * skyline, spirale d'or, ailes), sa couleur de lumière et son ambiance.
 */
export function Pillars() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);

  useChapter(root, "pillars", (p) => {
    setActive(Math.round(steppedIndex(p, pillars.length)));
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });

  const pillar = pillars[active];

  return (
    <section
      ref={root}
      id="piliers"
      className="lk-pillars relative"
      style={{ height: `${pillars.length * 100 + 60}vh`, "--pillar": pillar.color } as React.CSSProperties}
      aria-labelledby="piliers-titre"
    >
      <div className="lk-sticky overflow-hidden">
        <div className="lk-pillars__ambient" aria-hidden />
        <div className="lk-container relative z-10 flex h-full flex-col justify-end pb-14 md:justify-center md:pb-0">
          <div className="lk-eyebrow">Chapitre III · Les 7 piliers</div>
          <h2 id="piliers-titre" className="sr-only">
            Les 7 piliers : {pillars.map((p) => p.name).join(", ")}
          </h2>

          <div className="relative mt-4 min-h-[330px] max-w-xl md:mt-10 md:min-h-[440px]">
            <AnimatePresence mode="wait">
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
                transition={{ duration: 0.7, ease }}
              >
                <div className="flex items-baseline gap-5">
                  <span className="lk-pillar-num">{String(active + 1).padStart(2, "0")}</span>
                  <span className="text-xs uppercase tracking-[0.4em] text-white/50">/ 07</span>
                </div>
                <h3 className="lk-display lk-pillar-name mt-2 text-6xl md:text-8xl">{pillar.name}</h3>
                <p className="mt-4 text-xl text-white/90 md:text-2xl" style={{ color: pillar.color }}>
                  {pillar.tagline}
                </p>
                <p className="mt-5 max-w-md leading-relaxed text-white/65">{pillar.text}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {pillar.gains.map((g, i) => (
                    <motion.li
                      key={g}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.25 + i * 0.08, duration: 0.5, ease }}
                      className="lk-chip"
                    >
                      {g}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            </AnimatePresence>
          </div>

          <ol className="lk-pillar-rail mt-10" aria-label="Progression des piliers">
            {pillars.map((p, i) => (
              <li key={p.id} className={i === active ? "is-active" : i < active ? "is-done" : undefined}>
                <span>{p.name}</span>
              </li>
            ))}
          </ol>
          <div className="lk-pillar-bar" aria-hidden>
            <span ref={bar} />
          </div>
        </div>
      </div>

      {/* Contenu complet pour les moteurs de recherche et les lecteurs d'écran. */}
      <div className="sr-only">
        {pillars.map((p) => (
          <div key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.tagline}</p>
            <p>{p.text}</p>
            <ul>
              {p.gains.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

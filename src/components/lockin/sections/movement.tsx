"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { movement } = lockin;

/** Carte de membre en métal brossé, personnalisée avec le prénom tapé par le visiteur. */
function MemberCard() {
  const [name, setName] = useState("");
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-14, 14]), { stiffness: 160, damping: 20 });
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 160, damping: 20 });
  const gx = useTransform(px, [0, 1], ["0%", "100%"]);
  const gy = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(55% 65% at ${gx} ${gy}, rgba(255,246,214,0.45), transparent 60%)`;

  return (
    <div className="flex flex-col items-center gap-8">
      <motion.div
        className="lk-card"
        style={{ rotateX, rotateY }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
      >
        <motion.div className="lk-card__glare" style={{ background: glare }} aria-hidden />
        <div className="flex items-start justify-between">
          <span className="lk-logo text-[0.7rem]">
            LOCKIN<span>●</span>TRIP
          </span>
          <span className="lk-card__chip" aria-hidden />
        </div>
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-black/55">{movement.card.label}</p>
          <p className="lk-card__name">{name.trim() || movement.card.placeholder}</p>
          <div className="mt-3 flex justify-between text-[0.6rem] uppercase tracking-[0.3em] text-black/55">
            <span>{movement.card.edition}</span>
            <span>Locked in</span>
          </div>
        </div>
      </motion.div>
      <label className="w-full max-w-xs text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-white/45">{movement.card.hint}</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 22))}
          placeholder={movement.card.placeholder}
          autoComplete="given-name"
          className="lk-input mt-3"
        />
      </label>
    </div>
  );
}

/** Chapitre VII : le mouvement. Un manifeste, une génération, ta carte de membre. */
export function Movement() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "movement", undefined, { start: "top bottom", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Le manifeste s'allume mot à mot au fil du scroll.
      gsap.fromTo(
        ".lk-manifesto .lk-mword",
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".lk-manifesto", start: "top 75%", end: "bottom 45%", scrub: true } },
      );
      gsap.to(".lk-marquee__track", { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
      gsap.fromTo(".lk-marquee__track", { skewX: 0 }, { skewX: -8, ease: "none", scrollTrigger: { trigger: ".lk-marquee", start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="mouvement" className="lk-movement relative overflow-hidden py-28 md:py-44" aria-labelledby="mouvement-titre">
      <div className="lk-container text-center">
        <p className="lk-eyebrow">{movement.eyebrow}</p>
        <h2 id="mouvement-titre" className="lk-display mx-auto mt-5 max-w-5xl text-4xl md:text-7xl">
          {movement.title}
        </h2>
        <p className="lk-metal lk-display mx-auto mt-4 max-w-4xl text-2xl md:text-5xl">{movement.subtitle}</p>
      </div>

      <div className="lk-marquee mt-20 md:mt-28" aria-hidden>
        <div className="lk-marquee__track">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i}>
              {movement.marquee} <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <div className="lk-container mt-20 grid items-center gap-16 md:mt-28 lg:grid-cols-2">
        <ol className="lk-manifesto">
          {movement.manifesto.map((line, i) => (
            <li key={line}>
              <span className="lk-manifesto__n">{String(i + 1).padStart(2, "0")}</span>
              <p>
                {line.split(" ").map((w, j) => (
                  <span key={j} className="lk-mword">
                    {w}{" "}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
        <MemberCard />
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { Split } from "../ui/split";

const { network } = lockin;

/** Emplacements des profils autour du globe (en %), loin du centre pour ne pas masquer le réseau. */
const slots = [
  [6, 22], [78, 18], [4, 58], [82, 54], [16, 82], [70, 84], [24, 10], [60, 8], [2, 40], [86, 36], [36, 90], [50, 14],
];

/**
 * Chapitre VI : le réseau. Le globe se couvre de liens, des profils apparaissent,
 * et la phrase la plus importante du site : tu ne seras plus jamais seul.
 */
export function Network() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "network");

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7 },
      });
      tl.fromTo(q(".lk-net__title .lk-word"), { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out" }, 0.2)
        .to(q(".lk-net__head"), { yPercent: -18, scale: 0.8, opacity: 0.22, duration: 1.2 }, 2.4);
      q(".lk-profile").forEach((p, i) => {
        tl.fromTo(p, { opacity: 0, scale: 0.6, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.35, ease: "back.out(2)" }, 0.8 + i * 0.28);
      });
      q(".lk-net__line").forEach((l, i) => {
        tl.fromTo(l, { opacity: 0, y: 40, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6 }, 3 + i * 0.9)
          .to(l, { opacity: i === network.lines.length - 1 ? 1 : 0.3, duration: 0.4 }, 3.7 + i * 0.9);
      });
      tl.to({}, { duration: 0.8 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="reseau" className="lk-net relative h-[420vh]" aria-labelledby="reseau-titre">
      <div className="lk-sticky overflow-hidden">
        <div className="lk-net__glow" aria-hidden />
        <div className="lk-net__head absolute inset-x-0 top-[16%] z-10 px-6 text-center md:top-[12%]">
          <p className="lk-eyebrow">{network.eyebrow}</p>
          <h2 id="reseau-titre" className="lk-net__title lk-display mt-5 text-5xl md:text-8xl">
            <Split text={network.title} />
          </h2>
        </div>

        <ul className="lk-profiles" aria-label="Exemples de profils de membres">
          {network.profiles.map((p, i) => {
            const [x, y] = slots[i % slots.length];
            const [role, city] = p.split(" · ");
            return (
              <li key={p} className={`lk-profile lk-profile--${i}`} style={x > 55 ? { right: `${100 - x - 12}%`, top: `${y}%` } : { left: `${x}%`, top: `${y}%` }}>
                <span className="lk-profile__avatar" aria-hidden>
                  {role.charAt(0)}
                </span>
                <span>
                  <span className="block text-white/90">{role}</span>
                  <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/40">{city}</span>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="absolute inset-x-0 bottom-[10%] z-10 px-6 text-center">
          {network.lines.map((l, i) => (
            <p key={l} className={`lk-net__line lk-display text-2xl md:text-5xl ${i === network.lines.length - 1 ? "lk-metal" : ""}`}>
              {l}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

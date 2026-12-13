"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { trap } = lockin;

/** Positions des notifications : dispersées sur tout l'écran, pour saturer le champ de vision. */
const spots = [
  [6, 14], [70, 10], [12, 76], [74, 82], [2, 46], [78, 52], [30, 8], [48, 88], [86, 30], [20, 30],
];

function notifPosition(i: number): React.CSSProperties {
  const [x, y] = spots[i % spots.length];
  // À droite de l'écran, on ancre par la droite pour ne jamais déborder.
  return x > 55 ? { right: `${100 - x - 14}%`, top: `${y}%` } : { left: `${x}%`, top: `${y}%` };
}

/** Chapitre I : le piège. Un tunnel qui accélère, des murs qui se rapprochent, des notifications partout. */
export function Trap() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "trap");

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const walls = q(".lk-wall");
      const step = 1.5;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      const total = 1.6 + walls.length * step + 1.6;
      tl.fromTo(el, { "--close": 0 }, { "--close": 1, duration: total }, 0);
      tl.fromTo(q(".lk-trap__intro"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6 }, 0)
        .to(q(".lk-trap__intro"), { opacity: 0, scale: 1.6, filter: "blur(10px)", duration: 0.8 }, 1);
      walls.forEach((wall, i) => {
        const at = 1.4 + i * step;
        tl.fromTo(wall, { opacity: 0, scale: 0.25, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.65, ease: "power2.out" }, at)
          .to(wall, { opacity: 0, scale: 3.2, filter: "blur(18px)", duration: 0.75, ease: "power2.in" }, at + 0.95);
      });
      // Les notifications s'accumulent de plus en plus vite : le bruit, le chaos.
      q(".lk-notif").forEach((n, i) => {
        const at = 2 + Math.pow(i / 10, 0.7) * walls.length * step * 0.9;
        tl.fromTo(n, { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.35 }, at);
      });
      tl.to(q(".lk-notif"), { opacity: 0, scale: 1.3, filter: "blur(8px)", stagger: 0.03, duration: 0.4 }, total - 1.7);
      tl.to(q(".lk-trap__noise"), { opacity: 0.22, duration: total - 2 }, 1)
        .to(q(".lk-trap__noise"), { opacity: 0, duration: 0.5 }, total - 1.2);
      tl.fromTo(q(".lk-trap__outro"), { opacity: 0, letterSpacing: "0.3em" }, { opacity: 1, letterSpacing: "0em", duration: 0.8 }, total - 1.2);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="piege" className="lk-problem relative h-[700vh]" aria-labelledby="piege-titre">
      <div className="lk-sticky lk-problem__stage">
        <div className="lk-problem__walls" aria-hidden />
        <div className="lk-trap__noise" aria-hidden />
        <div className="lk-trap__intro lk-problem__intro text-center">
          <p className="lk-eyebrow">{trap.eyebrow}</p>
          <h2 id="piege-titre" className="lk-display mt-6 text-5xl md:text-8xl">
            {trap.title}
          </h2>
          <p className="mt-6 font-[family-name:var(--font-fraunces)] text-xl italic text-white/60 md:text-3xl">{trap.lead}</p>
        </div>

        <ul className="lk-problem__list">
          {trap.walls.map((w, i) => (
            <li key={w.word} className={`lk-wall lk-wall--${i}`}>
              <span className="lk-wall__word" data-text={w.word}>
                {w.word}
              </span>
              <span className="lk-wall__line">{w.line}</span>
            </li>
          ))}
        </ul>

        <div className="lk-notifs" aria-hidden>
          {trap.notifications.map((n, i) => (
            <div key={n} className={`lk-notif lk-notif--${i}`} style={notifPosition(i)}>
              <span className="lk-notif__dot" />
              {n}
            </div>
          ))}
        </div>

        <p className="lk-trap__outro lk-problem__outro lk-display text-3xl md:text-6xl">{trap.outro}</p>
        <div className="lk-problem__vignette" aria-hidden />
      </div>
    </section>
  );
}

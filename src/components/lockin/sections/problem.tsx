"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { problem } = lockin;

const notifications = ["12 nouveaux messages", "Rappel : réunion 8 h", "Tu as 47 mails non lus", "Ton écran : 6 h 12 aujourd'hui", "Story de Max", "Paiement prélevé"];

/** Chapitre I : le tunnel de la vie actuelle. Plus on avance, plus il se referme. */
export function Problem() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "problem");

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      tl.fromTo(el, { "--close": 0 }, { "--close": 1, duration: 10 }, 0);
      tl.fromTo(q(".lk-problem__intro"), { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6 }, 0)
        .to(q(".lk-problem__intro"), { opacity: 0, scale: 1.6, filter: "blur(10px)", duration: 0.8 }, 1);
      q(".lk-wall").forEach((wall, i) => {
        const at = 1.4 + i * 1.6;
        tl.fromTo(wall, { opacity: 0, scale: 0.25, filter: "blur(14px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" }, at)
          .to(wall, { opacity: 0, scale: 3.2, filter: "blur(18px)", duration: 0.8, ease: "power2.in" }, at + 1);
      });
      tl.fromTo(q(".lk-notif"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.4 }, 1.4 + 4 * 1.6)
        .to(q(".lk-notif"), { opacity: 0, scale: 1.4, stagger: 0.05, duration: 0.5 }, 1.4 + 4 * 1.6 + 1);
      tl.fromTo(q(".lk-problem__outro"), { opacity: 0, letterSpacing: "0.3em" }, { opacity: 1, letterSpacing: "0em", duration: 0.8 }, 9.2);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="probleme" className="lk-problem relative h-[600vh]" aria-labelledby="probleme-titre">
      <div className="lk-sticky lk-problem__stage">
        <div className="lk-problem__walls" aria-hidden />
        <div className="lk-problem__intro text-center">
          <p className="lk-eyebrow">{problem.eyebrow}</p>
          <h2 id="probleme-titre" className="lk-display mt-6 text-5xl md:text-8xl">
            {problem.title}
          </h2>
        </div>

        <ul className="lk-problem__list">
          {problem.walls.map((w, i) => (
            <li key={w.word} className={`lk-wall lk-wall--${i}`}>
              <span className="lk-wall__word" data-text={w.word}>
                {w.word}
              </span>
              <span className="lk-wall__line">{w.line}</span>
            </li>
          ))}
        </ul>

        <div className="lk-notifs" aria-hidden>
          {notifications.map((n, i) => (
            <div key={n} className={`lk-notif lk-notif--${i}`}>
              <span className="lk-notif__dot" />
              {n}
            </div>
          ))}
        </div>

        <p className="lk-problem__outro lk-display text-3xl md:text-6xl">{problem.outro}</p>
        <div className="lk-problem__vignette" aria-hidden />
      </div>
    </section>
  );
}

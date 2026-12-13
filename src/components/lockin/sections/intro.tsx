"use client";

import { useEffect, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { scroller } from "../scroll/smooth-scroll";
import { finishIntro } from "../world/store";

const { intro } = lockin;
const pillars = lockin.method.pillars.map((p) => p.name);
const flashColors = [
  ["var(--lk-cream)", "var(--lk-red)"],
  ["var(--lk-green)", "var(--lk-cream)"],
  ["var(--lk-red)", "var(--lk-cream)"],
] as const;

/**
 * Introduction plein écran, avant le prologue :
 * compteur 0 → 10 jours, le constat, les 7 piliers en rafale, le cadenas qui se ferme,
 * puis trois rideaux (rouge, vert, crème) qui se lèvent sur le site.
 * Toute action (défilement, touche, clic sur « Passer ») saute directement au rideau.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const html = document.documentElement;
    const end = () => {
      html.classList.remove("lk-intro-on");
      scroller.locked = false;
      scroller.lenis?.start();
      setGone(true);
      finishIntro();
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      end();
      return;
    }

    scroller.locked = true;
    scroller.lenis?.stop();
    html.classList.add("lk-intro-on");
    window.scrollTo(0, 0);

    const q = gsap.utils.selector(el);
    const count = q("[data-count]")[0] as HTMLElement;
    const stage = q(".lk-intro__stage")[0] as HTMLElement;
    const counter = { v: 0 };

    const tl = gsap.timeline({ delay: 0.25, onComplete: end, defaults: { ease: "expo.out" } });

    // Compteur et barre : toute la durée de l'intro.
    tl.to(counter, { v: 10, duration: 6.2, ease: "power1.inOut", onUpdate: () => (count.textContent = String(Math.round(counter.v)).padStart(2, "0")) }, 0)
      .fromTo(q(".lk-intro__bar i"), { scaleX: 0 }, { scaleX: 1, duration: 6.2, ease: "power1.inOut" }, 0)
      .from(q(".lk-intro__meta > *"), { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, 0);

    // 1. Le constat : trois lignes qui s'empilent, puis tombent ensemble.
    tl.from(q(".lk-intro__line"), { yPercent: 110, duration: 0.9, stagger: 0.45 }, 0.2)
      .to(q(".lk-intro__lines"), { yPercent: 30, opacity: 0, duration: 0.5, ease: "power3.in" }, 2.05);

    // 2. Le déclic : le fond passe au vert.
    tl.set(stage, { backgroundColor: "var(--lk-green)" }, 2.55)
      .fromTo(q(".lk-intro__switch"), { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 }, 2.55)
      .to(q(".lk-intro__switch"), { opacity: 0, duration: 0.2, ease: "none" }, 3.3);

    // 3. Les 7 piliers en rafale, chacun sur son aplat.
    const t0 = 3.5;
    const step = 0.2;
    q(".lk-intro__pillar").forEach((word, i) => {
      const [bg, fg] = flashColors[i % flashColors.length];
      tl.set(stage, { backgroundColor: bg }, t0 + i * step)
        .set(word, { autoAlpha: 1, color: fg }, t0 + i * step)
        .fromTo(word, { scale: 1.12 }, { scale: 1, duration: step, ease: "power2.out" }, t0 + i * step)
        .set(word, { autoAlpha: 0 }, t0 + (i + 1) * step);
    });

    // 4. Le cadenas se ferme : LOCK IN.
    const tLock = t0 + pillars.length * step;
    tl.set(stage, { backgroundColor: "var(--lk-red)" }, tLock)
      .fromTo(q(".lk-intro__lock"), { autoAlpha: 0, scale: 0.6, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.6 }, tLock)
      .fromTo(q(".lk-intro__shackle"), { y: -7 }, { y: 0, duration: 0.18, ease: "power4.in" }, tLock + 0.75)
      .fromTo(q(".lk-intro__lock"), { x: 0 }, { keyframes: { x: [-6, 5, -3, 0] }, duration: 0.3, ease: "none" }, tLock + 0.93)
      .fromTo(q(".lk-intro__word"), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power4.out" }, tLock + 0.93)
      .addLabel("out", tLock + 1.75);

    // 5. Les rideaux se lèvent l'un après l'autre.
    tl.to(q(".lk-intro__meta, .lk-intro__skip"), { opacity: 0, duration: 0.3, ease: "none" }, "out")
      .to(q(".lk-intro__layer").reverse(), { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut", stagger: 0.12 }, "out");

    // Défiler, appuyer sur une touche ou « Passer » : on saute au rideau.
    let skipped = false;
    const skip = () => {
      if (skipped || tl.time() >= tl.labels.out) return;
      skipped = true;
      tl.seek("out");
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" && e.key !== "Shift") skip();
    };
    addEventListener("wheel", skip, { passive: true });
    addEventListener("touchmove", skip, { passive: true });
    addEventListener("keydown", onKey);
    q(".lk-intro__skip")[0]?.addEventListener("click", skip);

    return () => {
      removeEventListener("wheel", skip);
      removeEventListener("touchmove", skip);
      removeEventListener("keydown", onKey);
      tl.kill();
      html.classList.remove("lk-intro-on");
      scroller.locked = false;
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className="lk-intro">
      <div className="lk-intro__layer lk-intro__layer--cream" aria-hidden />
      <div className="lk-intro__layer lk-intro__layer--green" aria-hidden />
      <div className="lk-intro__layer lk-intro__stage">
        <div className="lk-intro__center" aria-hidden>
          <div className="lk-intro__lines">
            {intro.lines.map((l) => (
              <span key={l} className="lk-mask block">
                <span className="lk-intro__line block">{l}</span>
              </span>
            ))}
          </div>
          <p className="lk-intro__switch">{intro.switchLine}</p>
          {pillars.map((p) => (
            <p key={p} className="lk-intro__pillar">
              {p}
            </p>
          ))}
          <div className="lk-intro__lockup">
            <svg className="lk-intro__lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="currentColor" />
              <path className="lk-intro__shackle" d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
            <p className="lk-intro__word">{intro.lock}</p>
          </div>
        </div>

        <div className="lk-intro__meta" aria-hidden>
          <p className="lk-intro__count">
            <span data-count>00</span>
            <small>{intro.count}</small>
          </p>
          <p className="lk-intro__brand">LOCKIN · TRIP</p>
        </div>
        <div className="lk-intro__bar" aria-hidden>
          <i />
        </div>
        <button type="button" className="lk-intro__skip">
          {intro.skip}
        </button>
      </div>
    </div>
  );
}

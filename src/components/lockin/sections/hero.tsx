"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Footprints, Repeat, Salad, Zap, type LucideIcon } from "lucide-react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { onIntroDone, world } from "../world/store";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";
import { Split } from "../ui/split";
import { SessionStrip } from "@/components/ui/session-strip";

const { hero } = lockin;

const icons: Record<(typeof hero.featured.points)[number]["icon"], LucideIcon> = {
  move: Footprints,
  food: Salad,
  habits: Repeat,
  energy: Zap,
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useChapter(root, "hero", undefined, { start: "top top", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stopWaiting = () => {};
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);

      if (reduce) {
        world.intro = 1;
        document.documentElement.classList.add("lk-ready");
        return;
      }

      gsap.set(q("[data-intro]"), { autoAlpha: 0 });
      gsap.set(q(".lk-hero__title .lk-word"), { yPercent: 110 });
      document.documentElement.classList.add("lk-ready");

      // Démarre quand l'introduction a levé ses rideaux.
      const tl = gsap.timeline({ paused: true, delay: 0.1, defaults: { ease: "expo.out" } });
      stopWaiting = onIntroDone(() => tl.play());
      tl.to(world, { intro: 1, duration: 4.2, ease: "power2.inOut" }, 0)
        .fromTo(q(".lk-hero__eyebrow"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.1)
        .set(q(".lk-hero__title"), { autoAlpha: 1 }, 0.2)
        .to(q(".lk-hero__title .lk-word"), { yPercent: 0, duration: 1.3, stagger: 0.07 }, 0.2)
        .fromTo(q(".lk-hero__lead"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.8)
        .fromTo(q(".lk-hero__card"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4 }, 1)
        .fromTo(q(".lk-hero__point"), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.1 }, 1.4)
        .fromTo(q(".lk-hero__cta"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 1.2)
        .fromTo(q(".lk-hero__promise"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 1.7)
        .fromTo(q(".lk-hero__hint"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 2.2);

      // En quittant le prologue : le contenu s'éloigne et se dissout (seulement en fin de section,
      // pour que la carte reste nette sur mobile où le hero dépasse l'écran).
      gsap.to(content.current, {
        scale: 1.12,
        yPercent: -6,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "bottom 65%", end: "bottom top", scrub: true },
      });
    }, el);
    return () => {
      stopWaiting();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-titre"
      className="lk-hero relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 md:pb-28 md:pt-32"
    >
      <div className="lk-hero__horizon" aria-hidden />

      <div
        ref={content}
        className="relative z-10 mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 will-change-transform md:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16"
      >
        <div className="flex flex-col items-start text-left">
          <p data-intro className="lk-hero__eyebrow">
            {hero.eyebrow}
          </p>

          <h1 id="hero-titre" data-intro className="lk-hero__title mt-6">
            {hero.title.map((line) => (
              <Split key={line} text={line} className="block" />
            ))}
          </h1>

          <p data-intro className="lk-hero__lead mt-7">
            {hero.subtitle}
          </p>

          <div data-intro className="lk-hero__cta mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <MagneticButton href={lockin.bookingHref} size="lg">
              <LockIcon className="h-4 w-4" />
              <span>{hero.cta}</span>
            </MagneticButton>
            <Link href={hero.ctaSecondary.href} className="lk-hero__secondary">
              {hero.ctaSecondary.label}
              <span aria-hidden>→</span>
            </Link>
          </div>

          <p data-intro className="lk-hero__promise mt-7">
            {hero.promise}
          </p>
        </div>

        <article data-intro className="lk-hero__card" aria-labelledby="hero-experience">
          <p className="lk-hero__card-label">{hero.featured.label}</p>
          <p className="lk-hero__badge mt-4">{hero.featured.badge}</p>
          <h2 id="hero-experience" className="lk-hero__card-title mt-5">
            {hero.featured.title}
          </h2>
          <SessionStrip className="lk-hero__strip mt-6" />
          <ul className="mt-7 grid gap-3">
            {hero.featured.points.map((p) => {
              const Icon = icons[p.icon];
              return (
                <li key={p.text} className="lk-hero__point">
                  <span className="lk-hero__point-icon" aria-hidden>
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                  </span>
                  {p.text}
                </li>
              );
            })}
          </ul>
          <p className="lk-hero__price mt-7">{hero.price}</p>
        </article>
      </div>

      <p data-intro className="lk-hero__hint">
        <span className="lk-hero__hint-line" aria-hidden />
        {hero.scrollHint}
      </p>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { onIntroDone, world } from "../world/store";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";
import { Split } from "../ui/split";

const { hero } = lockin;

/** Barres de l'égaliseur : hauteurs et rythmes figés pour un rendu identique serveur / client. */
const bars = Array.from({ length: 48 }, (_, i) => ({
  h: 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)) * 0.75,
  d: -((i * 137) % 1000) / 1000,
  s: 0.9 + ((i * 53) % 7) / 10,
}));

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
      const quote = q("[data-quote]")[0] as HTMLElement;

      if (reduce) {
        world.intro = 1;
        document.documentElement.classList.add("lk-ready");
        return;
      }

      // Pour l'intro, la citation part du centre exact de l'écran.
      const r = quote.getBoundingClientRect();
      const toCenter = innerHeight / 2 - (r.top + r.height / 2);
      gsap.set(q("[data-intro]"), { autoAlpha: 0 });
      gsap.set(quote, { autoAlpha: 1, y: toCenter, scale: 1.18 });
      gsap.set(q("[data-quote] .lk-word"), { yPercent: 110, opacity: 0, filter: "blur(10px)" });
      document.documentElement.classList.add("lk-ready");

      // Démarre quand l'introduction a levé ses rideaux.
      const tl = gsap.timeline({ paused: true, delay: 0.15, defaults: { ease: "expo.out" } });
      stopWaiting = onIntroDone(() => tl.play());
      tl.to(world, { intro: 1, duration: 5.2, ease: "power2.inOut" }, 0)
        .to(q("[data-quote] .lk-word"), { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 1.4, stagger: 0.11 }, 0.2)
        .to(quote, { y: 0, scale: 1, duration: 1.6, ease: "expo.inOut" }, 2.9)
        .fromTo(
          q(".lk-hero__title"),
          { autoAlpha: 0, y: 70, clipPath: "inset(0% 0% 100% 0%)", letterSpacing: "0.14em", filter: "blur(16px)" },
          { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% -15% 0%)", letterSpacing: "-0.055em", filter: "blur(0px)", duration: 2.2, ease: "expo.out" },
          3.2,
        )
        .fromTo(q(".lk-hero__sub"), { autoAlpha: 0, letterSpacing: "0.9em" }, { autoAlpha: 1, letterSpacing: "0.32em", duration: 2 }, 3.9)
        .fromTo(q(".lk-hero__insight span"), { autoAlpha: 0, y: 18, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.2, stagger: 0.5 }, 4.3)
        .fromTo(q(".lk-hero__cta"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.4 }, 5.2)
        .fromTo(q(".lk-hero__wave, .lk-hero__hint"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, stagger: 0.2 }, 5.6);

      // En quittant le prologue : le titre fonce vers le spectateur et se dissout.
      gsap.to(content.current, {
        scale: 1.35,
        yPercent: -8,
        opacity: 0,
        filter: "blur(12px)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => {
      stopWaiting();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="top" className="lk-hero relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden">
      <div className="lk-hero__beams" aria-hidden />
      <div className="lk-hero__horizon" aria-hidden />

      <div ref={content} className="relative z-10 flex flex-col items-center px-6 text-center will-change-transform">
        <p data-quote data-intro className="lk-hero__quote">
          <Split text={hero.quote} />
        </p>

        <h1 className="mt-8 md:mt-12">
          <span data-intro className="lk-hero__title lk-metal">
            {hero.title}
          </span>
          <span data-intro className="lk-hero__sub mt-5 block md:mt-7">
            {hero.subtitle}
          </span>
        </h1>

        <p className="lk-hero__insight mt-8 md:mt-10">
          <span data-intro>{hero.insight[0]}</span>
          <span data-intro className="text-white">
            {hero.insight[1]}
          </span>
        </p>

        <div data-intro className="lk-hero__cta mt-9 md:mt-11">
          <MagneticButton href={lockin.bookingHref} size="xl">
            <LockIcon className="h-5 w-5" />
            <span>
              Je me <strong className="font-black">LOCK IN</strong>
            </span>
          </MagneticButton>
        </div>
      </div>

      <div data-intro className="lk-hero__wave" aria-hidden>
        {bars.map((b, i) => (
          <i key={i} style={{ "--h": b.h, animationDelay: `${b.d * 1.6}s`, animationDuration: `${1.6 * b.s}s` } as React.CSSProperties} />
        ))}
      </div>
      <p data-intro className="lk-hero__hint">
        <span className="lk-hero__hint-line" aria-hidden />
        {hero.scrollHint}
      </p>
    </section>
  );
}

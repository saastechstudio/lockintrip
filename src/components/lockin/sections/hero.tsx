"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Footprints, MapPin, Repeat, Salad, Zap, type LucideIcon } from "lucide-react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { finishIntro, world } from "../world/store";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";
import { SessionStrip } from "@/components/ui/session-strip";

const { hero } = lockin;

const icons: Record<(typeof hero.card.points)[number]["icon"], LucideIcon> = {
  move: Footprints,
  food: Salad,
  habits: Repeat,
  energy: Zap,
};

/**
 * Accueil : en un écran, ce qu'est Lockin Trip, où, quand, combien, et le bouton pour réserver.
 * Le titre est affiché sans attendre l'animation (lisible tout de suite, bon pour le LCP).
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useChapter(root, "hero", undefined, { start: "top top", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    document.documentElement.classList.add("lk-ready");
    finishIntro();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      world.intro = 1;
      return;
    }
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      // Le globe se forme derrière le texte ; le texte, lui, apparaît vite.
      gsap.to(world, { intro: 1, duration: 2.4, ease: "power2.inOut" });
      gsap
        .timeline({ defaults: { ease: "expo.out", duration: 0.8 } })
        .from(q(".lk-hero__title > span"), { y: 18, stagger: 0.08 }, 0)
        .from(q("[data-reveal]"), { autoAlpha: 0, y: 16, stagger: 0.07 }, 0.1)
        .from(q(".lk-hero__card"), { autoAlpha: 0, y: 28, duration: 1 }, 0.2);

      // En quittant l'accueil, le contenu s'efface doucement.
      gsap.to(content.current, {
        yPercent: -4,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "bottom 60%", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-titre"
      className="lk-hero relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 md:pb-20 md:pt-28"
    >
      <div className="lk-hero__horizon" aria-hidden />

      <div
        ref={content}
        className="relative z-10 mx-auto grid w-full max-w-[1240px] items-center gap-10 px-6 md:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14"
      >
        <div className="flex flex-col items-start text-left">
          <p data-reveal className="lk-hero__badge2">
            <span className="lk-hero__dot" aria-hidden />
            {hero.badge}
          </p>

          <h1 id="hero-titre" className="lk-hero__title mt-6">
            <span className="block">{hero.title[0]}</span>
            <span className="block">{hero.title[1]}</span>
          </h1>

          <p data-reveal className="lk-hero__lead mt-6">
            {hero.subtitle}
          </p>

          <div data-reveal className="lk-hero__cta mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <MagneticButton href={lockin.bookingHref} size="lg">
              <LockIcon className="h-4 w-4" />
              <span>{lockin.cta}</span>
            </MagneticButton>
            <Link href={hero.ctaSecondary.href} className="lk-hero__secondary">
              {hero.ctaSecondary.label}
              <span aria-hidden>↓</span>
            </Link>
          </div>

          <ul data-reveal className="lk-hero__reassure mt-6" aria-label="L'essentiel">
            {hero.reassurance.map((r) => (
              <li key={r}>
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <article className="lk-hero__card" aria-labelledby="hero-experience">
          <div className="lk-hero__photo">
            <Image src={hero.card.image} alt={hero.card.imageAlt} fill priority sizes="(max-width: 1024px) 92vw, 460px" className="object-cover" />
            <p className="lk-hero__place">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {hero.card.place}
            </p>
          </div>
          <div className="lk-hero__card-body">
            <p className="lk-hero__card-label">{hero.card.label}</p>
            <h2 id="hero-experience" className="lk-hero__card-title mt-2">
              {hero.card.title}
            </h2>
            <ul className="lk-hero__points mt-5">
              {hero.card.points.map((p) => {
                const Icon = icons[p.icon];
                return (
                  <li key={p.text} className="lk-hero__point">
                    <span className="lk-hero__point-icon" aria-hidden>
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                    {p.text}
                  </li>
                );
              })}
            </ul>
            <SessionStrip className="lk-hero__strip mt-5" />
          </div>
        </article>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";

const { pricing, price, durationDays } = lockin;
const euro = (v: number) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(v);
const perDay = Math.round(price / durationDays);
const perDayOverTenYears = (price / 3650).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Chapitre VIII : 10 jours LOCKIN face à 10 ans sans rien changer. */
export function Pricing() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  useChapter(root, "pricing", undefined, { start: "top bottom", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-count]", el).forEach((node) => {
        const to = Number(node.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
          onUpdate: () => (node.textContent = euro(obj.v)),
        });
      });
      gsap.from(".lk-vs > *", { opacity: 0, y: 80, stagger: 0.15, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".lk-vs", start: "top 75%" } });
    });
    return () => mm.revert();
  }, []);

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const c = card.current!;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
    c.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    c.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
    c.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section ref={root} id="prix" className="lk-pricing relative py-32 md:py-48" aria-labelledby="prix-titre">
      <div className="lk-container">
        <div className="text-center">
          <p className="lk-eyebrow">{pricing.eyebrow}</p>
          <h2 id="prix-titre" className="lk-display mx-auto mt-4 max-w-4xl text-4xl md:text-7xl">
            {pricing.title}
          </h2>
        </div>

        <div className="lk-vs mt-16 md:mt-24">
          <div className="lk-stuck">
            <p className="lk-vs__label">{pricing.stuck.label}</p>
            <ul className="mt-8 space-y-8">
              {pricing.stuck.lines.map((l) => (
                <li key={l.text}>
                  <span className="lk-stuck__n" data-count={l.value}>
                    {euro(l.value)}
                  </span>
                  <span className="mt-1 block text-white/50">{l.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm uppercase tracking-[0.3em] text-white/30">Coût réel : incalculable.</p>
          </div>

          <div className="lk-vs__sep" aria-hidden>
            <span>VS</span>
          </div>

          <div ref={card} className="lk-price-card" onPointerMove={tilt}>
            <div className="lk-price-card__glare" aria-hidden />
            <p className="lk-vs__label lk-metal">{pricing.lockin.label}</p>
            <p className="mt-6 flex items-start gap-1">
              <span className="lk-price lk-metal" data-count={price}>
                {euro(price)}
              </span>
              <span className="lk-metal mt-3 text-3xl font-light md:text-5xl">€</span>
            </p>
            <p className="mt-3 text-white/70">
              Soit <strong className="text-white">{perDay} € par jour</strong> pendant 10 jours — et {perDayOverTenYears} € par jour sur les 10 ans qu&apos;ils vont changer.
            </p>
            <ul className="mt-8 grid gap-3 text-sm text-white/80">
              {pricing.lockin.includes.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="lk-check" aria-hidden>
                    ✦
                  </span>
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <MagneticButton href={lockin.bookingHref} size="lg">
                <LockIcon className="h-5 w-5" />
                Je me LOCK IN
              </MagneticButton>
            </div>
            <p className="mt-5 text-xs text-white/40">{pricing.lockin.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

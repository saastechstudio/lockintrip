"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";

const { offer, price, durationDays } = lockin;
const euro = (v: number) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(v);
const pct = (v: number) => v.toLocaleString("fr-FR", { maximumFractionDigits: v < 1 ? 2 : 1 });

/** Chapitre IX : l'offre. Le prix ramené à ce qu'il pèse face à une décennie de vie. */
export function Offer() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const [income, setIncome] = useState<number>(offer.calculatorDefault);
  useChapter(root, "offer", undefined, { start: "top bottom", end: "bottom top" });

  const decade = income * 10;
  const share = (price / decade) * 100;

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
      gsap.from(".lk-offer__q .lk-word", { yPercent: 115, opacity: 0, stagger: 0.07, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".lk-offer__q", start: "top 80%" } });
      gsap.from(".lk-vs > *", { opacity: 0, y: 80, stagger: 0.15, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".lk-vs", start: "top 75%" } });
    }, el);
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
    <section ref={root} id="offre" className="lk-pricing relative py-28 md:py-44" aria-labelledby="offre-titre">
      <div className="lk-container">
        <div className="text-center">
          <p className="lk-eyebrow">{offer.eyebrow}</p>
          <h2 id="offre-titre" className="lk-offer__q lk-display mx-auto mt-5 max-w-5xl text-5xl md:text-8xl">
            {offer.question.split(" ").map((w, i) => (
              <Fragment key={i}>
                <span className="lk-mask">
                  <span className="lk-word">{w}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h2>
        </div>

        {/* Calculateur : ce que pèse LOCKIN face à 10 ans de revenus. */}
        <div className="lk-calc mx-auto mt-16 max-w-4xl md:mt-20">
          <label htmlFor={inputId} className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">{offer.calculatorLabel}</span>
            <span className="text-2xl font-bold tabular-nums">{euro(income)} €</span>
          </label>
          <input
            id={inputId}
            type="range"
            min={15000}
            max={200000}
            step={5000}
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="lk-range mt-5 w-full"
            style={{ "--fill": `${((income - 15000) / 185000) * 100}%` } as React.CSSProperties}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Ta prochaine décennie</p>
              <p className="lk-display mt-2 text-5xl tabular-nums md:text-6xl">{euro(decade)} €</p>
            </div>
            <div className="md:text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Part de LOCKIN</p>
              <p className="lk-display lk-metal mt-2 text-5xl tabular-nums md:text-6xl">{pct(share)} %</p>
            </div>
          </div>
          <div className="lk-decade mt-6" aria-hidden>
            <i style={{ width: `${Math.max(share, 0.4)}%` }} />
          </div>
          <p className="mt-4 text-sm text-white/50">
            {durationDays} jours pour décider de la direction des {euro(decade)} € suivants. Soit {euro(Math.round(price / durationDays))} € par jour de séjour.
          </p>
        </div>

        <div className="lk-vs mt-24 md:mt-32">
          <div className="lk-stuck">
            <p className="lk-vs__label">{offer.stuck.label}</p>
            <ul className="mt-8 space-y-8">
              {offer.stuck.lines.map((l) => (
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
            <p className="lk-vs__label lk-metal">{offer.lockin.label}</p>
            <p className="mt-6 flex items-start gap-1">
              <span className="lk-price lk-metal" data-count={price}>
                {euro(price)}
              </span>
              <span className="lk-metal mt-3 text-3xl font-light md:text-5xl">€</span>
            </p>
            <p className="lk-price-card__excluded mt-3">{offer.lockin.excluded}</p>
            <ul className="mt-8 grid gap-3 text-sm text-white/80">
              {offer.lockin.includes.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="lk-check" aria-hidden>
                    —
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
            <p className="mt-5 text-xs text-white/40">{offer.lockin.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

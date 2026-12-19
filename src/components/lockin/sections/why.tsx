"use client";

import { useEffect, useRef } from "react";
import { Leaf, Users, Route, type LucideIcon } from "lucide-react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { why } = lockin;
const icons: LucideIcon[] = [Leaf, Users, Route];

/** Pourquoi ça marche : trois bénéfices, et une étude publiée qui les appuie. */
export function Why() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "why", undefined, { start: "top bottom", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(gsap.utils.toArray(".lk-benefit", el), {
        autoAlpha: 0,
        y: 32,
        stagger: 0.1,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector(".lk-benefits"), start: "top 80%" },
      });
      gsap.from(".lk-proof", { autoAlpha: 0, y: 24, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: el.querySelector(".lk-proof"), start: "top 85%" } });
    }, el);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="pourquoi" className="lk-section relative py-24 md:py-36" aria-labelledby="pourquoi-titre">
      <div className="lk-container">
        <p className="lk-eyebrow">{why.eyebrow}</p>
        <h2 id="pourquoi-titre" className="lk-display mt-5 max-w-4xl text-4xl md:text-6xl">
          {why.title}
        </h2>

        <ul className="lk-benefits mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
          {why.benefits.map((b, i) => {
            const Icon = icons[i];
            return (
              <li key={b.title} className="lk-benefit">
                <span className="lk-benefit__icon" aria-hidden>
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="lk-display mt-6 text-2xl md:text-[1.75rem]">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{b.text}</p>
              </li>
            );
          })}
        </ul>

        <figure className="lk-proof mt-6">
          <p className="lk-proof__value">{why.proof.value}</p>
          <div>
            <blockquote className="text-lg leading-snug md:text-xl">{why.proof.text}</blockquote>
            <figcaption className="lk-proof__source mt-3">{why.proof.source}</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

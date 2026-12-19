"use client";

import { useEffect, useRef } from "react";
import { Check, Plus } from "lucide-react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";
import { MagneticButton } from "../ui/magnetic-button";
import { LockIcon } from "../ui/lock-icon";

const { offer, price } = lockin;
const euro = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(price);

/** L'offre : le prix, ce qui est inclus, ce qui ne l'est pas, et les réponses aux questions qui freinent. */
export function Offer() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "offer", undefined, { start: "top bottom", end: "bottom top" });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from([el.querySelector(".lk-ticket"), el.querySelector(".lk-faq")], {
        autoAlpha: 0,
        y: 32,
        stagger: 0.12,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: el.querySelector(".lk-ticket"), start: "top 85%" },
      });
    }, el);
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="offre" className="lk-section relative py-24 md:py-36" aria-labelledby="offre-titre">
      <div className="lk-container">
        <p className="lk-eyebrow">{offer.eyebrow}</p>
        <h2 id="offre-titre" className="lk-display mt-5 max-w-3xl text-4xl md:text-6xl">
          {offer.title}
        </h2>

        <div className="mt-14 grid items-start gap-6 md:mt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="lk-ticket">
            <p className="lk-ticket__meta">{offer.meta}</p>
            <p className="lk-ticket__price mt-4">
              {euro}
              <span>€</span>
            </p>
            <p className="lk-ticket__excluded mt-2">{offer.excluded}</p>
            <ul className="lk-ticket__list mt-8">
              {offer.includes.map((i) => (
                <li key={i}>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <MagneticButton href={lockin.bookingHref} size="lg">
                <LockIcon className="h-5 w-5" />
                {lockin.cta}
              </MagneticButton>
            </div>
            <p className="lk-ticket__pay mt-5">{offer.payment}</p>
          </div>

          <div className="lk-faq">
            <h3 className="lk-display text-2xl md:text-3xl">{offer.faqTitle}</h3>
            <div className="mt-5">
              {offer.faq.map((f) => (
                <details key={f.q} className="lk-faq__item">
                  <summary>
                    {f.q}
                    <Plus className="lk-faq__icon h-4 w-4" strokeWidth={2.5} aria-hidden />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

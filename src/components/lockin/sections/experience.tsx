"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { lockin } from "@/content/lockin";
import { gsap } from "../scroll/gsap";
import { useChapter } from "../scroll/use-chapter";

const { experience } = lockin;

/** Chapitre IV : les 10 jours défilent à l'horizontale, comme une pellicule. */
export function Experience() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(0);

  useChapter(root, "experience", (p) => {
    const x = Math.min(p * experience.days.length, experience.days.length - 0.001);
    setDay(Math.floor(x));
    // La journée type défile à l'intérieur de chaque jour.
    setSlot(Math.min(Math.floor((x % 1) * experience.day.length), experience.day.length - 1));
  });

  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      gsap.to(t, {
        x: () => -(t.scrollWidth - innerWidth + (innerWidth < 768 ? 24 : 80)),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".lk-day__media img", el).forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="experience" className="lk-experience relative h-[620vh]" aria-labelledby="experience-titre">
      <div className="lk-sticky flex flex-col justify-center overflow-hidden pt-20 md:pt-16">
        <div className="lk-container flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="lk-eyebrow">{experience.eyebrow}</p>
            <h2 id="experience-titre" className="lk-display mt-4 text-4xl md:text-6xl">
              {experience.title}
            </h2>
          </div>
          <div className="lk-daycount" aria-hidden>
            <span className="text-xs uppercase tracking-[0.4em] text-white/50">Jour</span>
            <span className="lk-daycount__n lk-metal">{String(day + 1).padStart(2, "0")}</span>
          </div>
        </div>

        <ol ref={track} className="lk-days mt-8 md:mt-10">
          {experience.days.map((d, i) => (
            <li key={d.n} className={i === day ? "lk-day is-active" : "lk-day"}>
              <div className="lk-day__media">
                <Image src={d.image} alt="" fill sizes="(max-width: 768px) 80vw, 420px" className="object-cover" />
              </div>
              <div className="lk-day__body">
                <span className="lk-day__n">{String(d.n).padStart(2, "0")}</span>
                <h3 className="lk-display text-3xl md:text-4xl">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">{d.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="lk-container mt-8 md:mt-10">
          <p className="mb-4 text-sm text-white/50">{experience.intro}</p>
          <ol className="lk-schedule">
            {experience.day.map((s, i) => (
              <li key={s.label} className={i === slot ? "is-active" : i < slot ? "is-done" : undefined}>
                <span className="lk-schedule__time">{s.time}</span>
                <span className="lk-schedule__label">{s.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { lockin } from "@/content/lockin";
import { useChapter } from "../scroll/use-chapter";

const { place } = lockin;
const slides = place.slides;
const n = slides.length;

/** Échelle et écart (en hauteurs de scène) des photos selon leur distance à la photo active. */
const SCALE = [1, 0.76, 0.58];
const GAP = 0.05;

/** Distance la plus courte de i à active, sur une boucle de n photos (−2 … 2 pour 5 photos). */
function offset(i: number, active: number) {
  let d = (i - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

/** Position horizontale du centre de chaque photo, en multiples de la hauteur de scène. */
function layout(active: number) {
  const x = new Map<number, number>([[active, 0]]);
  for (const dir of [1, -1]) {
    let prev = active;
    let pos = 0;
    for (let k = 1; k <= Math.floor(n / 2); k++) {
      const i = (active + dir * k + n) % n;
      const half = (r: number, s: number) => (r * s) / 2;
      pos += half(slides[prev].ratio, SCALE[k - 1]) + GAP + half(slides[i].ratio, SCALE[Math.min(k, SCALE.length - 1)]);
      x.set(i, dir * pos);
      prev = i;
    }
  }
  return x;
}

/** Le lieu et la journée : Koh Samui en carrousel 3D (glisser, flèches, boutons), puis la journée type. */
export function Place() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const drag = useRef<{ x: number; id: number } | null>(null);

  useChapter(root, "place", undefined, { start: "top bottom", end: "bottom top" });

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), []);
  const playing = inView && !hover && !paused && !reduced;
  const x = layout(active);
  const s = slides[active];

  return (
    <section
      ref={root}
      id="koh-samui"
      className="lk-place relative overflow-clip py-24 md:py-32"
      aria-labelledby="lieu-titre"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {/* Halo : la photo active, floutée, colore toute la section. */}
      <div className="lk-place__ambient" aria-hidden>
        {slides.map((sl, i) => (
          <Image key={sl.image} src={sl.image} alt="" fill sizes="160px" quality={40} className={i === active ? "is-active" : undefined} />
        ))}
      </div>

      <div className="lk-container relative">
        <p className="lk-eyebrow">{place.eyebrow}</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 id="lieu-titre" className="lk-display text-4xl md:text-6xl">
            {place.title[0]}
            <span className="lk-place__title2 block">{place.title[1]}</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/70 md:text-base">{place.intro}</p>
        </div>
      </div>

      <div
        className="lk-place__stage"
        role="region"
        aria-roledescription="carrousel"
        aria-label="Photos de Koh Samui"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, id: e.pointerId };
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (drag.current = null)}
      >
        {slides.map((sl, i) => {
          const d = offset(i, active);
          const k = Math.abs(d);
          const style = {
            "--r": sl.ratio,
            "--x": x.get(i) ?? 0,
            "--s": SCALE[Math.min(k, SCALE.length - 1)],
            "--ry": `${d === 0 ? 0 : d < 0 ? 16 : -16}deg`,
            zIndex: 10 - k,
          } as CSSProperties;
          return (
            <figure
              key={sl.image}
              className={d === 0 ? "lk-place__slide is-active" : "lk-place__slide"}
              style={style}
              data-depth={k}
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${n} : ${sl.title}`}
              aria-hidden={d !== 0}
              onClick={() => d !== 0 && go(i)}
            >
              <div className="lk-place__frame">
                <Image
                  src={sl.image}
                  alt={sl.title}
                  fill
                  quality={90}
                  priority={i === 0}
                  sizes="(max-width: 768px) 90vw, 720px"
                  className="object-cover"
                  draggable={false}
                />
              </div>
            </figure>
          );
        })}
      </div>

      <div className="lk-container relative">
        <div className="lk-place__caption" aria-live={playing ? "off" : "polite"}>
          <div key={active} className="lk-place__captionInner">
            <p className="lk-place__meta">
              <span>{String(active + 1).padStart(2, "0")}</span>
              <span className="lk-place__sep" aria-hidden />
              <span>{s.place}</span>
            </p>
            <h3 className="lk-display mt-3 text-3xl md:text-4xl">{s.title}</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70 md:text-base">{s.text}</p>
          </div>
        </div>

        <div className="lk-place__controls">
          <button type="button" className="lk-place__btn" onClick={() => go(active - 1)} aria-label="Photo précédente">
            <ArrowLeft size={18} />
          </button>
          <ol className="lk-place__dots" aria-label="Choisir une photo">
            {slides.map((sl, i) => (
              <li key={sl.image}>
                <button
                  type="button"
                  className={i === active ? "is-active" : undefined}
                  onClick={() => go(i)}
                  aria-label={`${sl.title} (${i + 1} sur ${n})`}
                  aria-current={i === active}
                >
                  {/* La barre se remplit ; quand elle est pleine, on passe à la photo suivante. */}
                  <span
                    className="lk-place__fill"
                    style={{ animationPlayState: playing ? "running" : "paused" }}
                    onAnimationEnd={() => go(active + 1)}
                  />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="lk-place__btn" onClick={() => go(active + 1)} aria-label="Photo suivante">
            <ArrowRight size={18} />
          </button>
          {!reduced && (
            <button
              type="button"
              className="lk-place__btn lk-place__btn--ghost"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Reprendre le défilement" : "Mettre en pause le défilement"}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </div>

        {/* La journée type, telle qu'elle se déroule vraiment sur place. */}
        <div className="lk-day-plan mt-16 md:mt-24">
          <h3 className="lk-display text-2xl md:text-3xl">{place.dayTitle}</h3>
          <ol className="lk-day-plan__list mt-6">
            {place.day.map((d) => (
              <li key={d.label}>
                <span className="lk-day-plan__time">{d.time}</span>
                <span className="lk-day-plan__label">{d.label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-white/65">{place.activities}</p>
        </div>
      </div>
    </section>
  );
}

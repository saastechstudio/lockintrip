"use client";

import { useCallback, useEffect, useRef } from "react";
import { lockin } from "@/content/lockin";
import { useChapter } from "../scroll/use-chapter";

const { transformation: tr } = lockin;

/**
 * Chapitre VIII : avant / après, sur six dimensions de la vie. Le scroll fait glisser le rideau ; on peut aussi le saisir
 * (souris, doigt ou flèches du clavier) pour comparer librement.
 */
export function Transformation() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  const value = useRef(0.5);

  const apply = useCallback((v: number) => {
    value.current = Math.min(Math.max(v, 0), 1);
    stage.current?.style.setProperty("--split", `${value.current * 100}%`);
    handle.current?.setAttribute("aria-valuenow", String(Math.round(value.current * 100)));
  }, []);

  useChapter(root, "transformation", (p) => {
    if (manual.current) return;
    // Le rideau reste fermé, s'ouvre au milieu de la section, puis révèle toute la version LOCK IN.
    const t = Math.min(Math.max((p - 0.15) / 0.65, 0), 1);
    apply(1 - t * t * (3 - 2 * t));
  });

  useEffect(() => apply(1), [apply]);

  const drag = (e: React.PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    manual.current = true;
    apply((e.clientX - r.left) / r.width);
  };

  return (
    <section ref={root} id="transformation" className="lk-transformation relative h-[300vh]" aria-labelledby="transformation-titre">
      <div className="lk-sticky flex flex-col justify-center">
        <div className="lk-container text-center">
          <p className="lk-eyebrow">{tr.eyebrow}</p>
          <h2 id="transformation-titre" className="lk-display mt-4 text-4xl md:text-7xl">
            {tr.title}
          </h2>
        </div>

        <div
          ref={stage}
          className="lk-compare lk-container mt-10 md:mt-14"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            drag(e);
          }}
          onPointerMove={(e) => e.buttons === 1 && drag(e)}
          data-cursor="drag"
        >
          <div className="lk-compare__panel lk-compare__panel--before">
            <p className="lk-compare__label">Version actuelle</p>
            <ul>
              {tr.rows.map((r) => (
                <li key={r.area}>
                  <span className="lk-compare__area">{r.area}</span>
                  <span className="lk-compare__text">{r.before}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lk-compare__panel lk-compare__panel--after" aria-hidden={false}>
            <p className="lk-compare__label lk-metal">Version LOCKIN</p>
            <ul>
              {tr.rows.map((r) => (
                <li key={r.area}>
                  <span className="lk-compare__area">{r.area}</span>
                  <span className="lk-compare__text">{r.after}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            ref={handle}
            className="lk-compare__handle"
            role="slider"
            tabIndex={0}
            aria-label="Comparer la version actuelle et la version LOCK IN"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              manual.current = true;
              apply(value.current + (e.key === "ArrowRight" ? 0.05 : -0.05));
              e.preventDefault();
            }}
          >
            <span>⟷</span>
          </div>
        </div>
        <p className="mt-6 text-center text-xs uppercase tracking-[0.4em] text-white/40">{tr.hint}</p>
      </div>
    </section>
  );
}

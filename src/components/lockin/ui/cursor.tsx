"use client";

import { useEffect, useRef } from "react";

/** Curseur sur mesure (souris uniquement) : un point et un anneau qui s'agrandit sur les éléments interactifs. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("lk-has-cursor");
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      const hot = t?.closest("a, button, [data-cursor]");
      ring.current?.classList.toggle("is-hot", !!hot);
      ring.current?.classList.toggle("is-lock", hot?.getAttribute("data-cursor") === "lock");
      ring.current?.classList.toggle("is-drag", hot?.getAttribute("data-cursor") === "drag");
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("lk-has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="lk-cursor-ring" aria-hidden>
        <span />
      </div>
      <div ref={dot} className="lk-cursor-dot" aria-hidden />
    </>
  );
}

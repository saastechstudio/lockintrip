"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Particles } from "./particles";
import { FlightArcs } from "./flight-arcs";
import { NetworkArcs } from "./network-arcs";
import { world } from "./store";

function particleBudget() {
  const w = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (w < 768 || cores <= 4) return 5000;
  if (w < 1280) return 8000;
  return 11000;
}

/**
 * Le « monde » : une seule toile WebGL fixe derrière toute la page.
 * Un seul système de particules raconte toute l'histoire en changeant de forme au fil du scroll.
 */
export default function WorldCanvas() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    world.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCount(particleBudget());
    const onMove = (e: PointerEvent) => {
      world.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      world.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!count) return null;

  return (
    <Canvas
      className="!fixed inset-0 !h-[100lvh] !w-full"
      style={{ pointerEvents: "none" }}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false, depth: false }}
      aria-hidden
    >
      <Particles count={count} />
      <FlightArcs />
      <NetworkArcs />
    </Canvas>
  );
}

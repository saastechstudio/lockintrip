"use client";

import { useEffect, useRef, useState } from "react";
import { createAmbient } from "./ambient-sound";

/** Active / coupe la nappe sonore. L'égaliseur danse quand le son est actif. */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const engine = useRef<ReturnType<typeof createAmbient> | null>(null);

  useEffect(() => () => engine.current?.dispose(), []);

  const toggle = () => {
    if (!engine.current) engine.current = createAmbient();
    engine.current.fadeTo(on ? 0 : 0.5);
    setOn(!on);
  };

  return (
    <button type="button" onClick={toggle} className="lk-sound" aria-pressed={on} aria-label={on ? "Couper le son" : "Activer le son d'ambiance"}>
      <span className={on ? "lk-eq is-on" : "lk-eq"} aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <i key={i} style={{ animationDelay: `${i * -0.23}s` }} />
        ))}
      </span>
      <span className="hidden sm:inline">{on ? "Son" : "Son off"}</span>
    </button>
  );
}

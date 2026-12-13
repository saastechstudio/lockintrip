"use client";

import { useEffect, useState } from "react";
import { soundBus } from "./sound-bus";

/** Active / coupe la nappe sonore. L'égaliseur danse quand le son est actif. */
export function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => () => soundBus.dispose(), []);

  return (
    <button type="button" onClick={() => setOn(soundBus.toggle())} className="lk-sound" aria-pressed={on} aria-label={on ? "Couper le son" : "Activer le son d'ambiance"}>
      <span className={on ? "lk-eq is-on" : "lk-eq"} aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <i key={i} style={{ animationDelay: `${i * -0.23}s` }} />
        ))}
      </span>
      <span className="hidden sm:inline">{on ? "Son" : "Son off"}</span>
    </button>
  );
}

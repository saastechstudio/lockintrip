"use client";

import { useEffect, useRef, type RefObject } from "react";
import { ScrollTrigger } from "./gsap";
import { setSection, type SectionId } from "../world/store";

type Options = { start?: string; end?: string };

/**
 * Déclare un chapitre : quand il occupe le centre de l'écran, la scène 3D bascule sur lui
 * et reçoit son avancement (0 → 1). Par défaut, l'avancement couvre la hauteur de défilement
 * d'une section « collante » (sticky) : du haut de la section en haut de l'écran à son bas en bas.
 */
export function useChapter(ref: RefObject<HTMLElement | null>, id: SectionId, onProgress?: (p: number) => void, options: Options = {}) {
  const cb = useRef(onProgress);
  cb.current = onProgress;
  const { start = "top top", end = "bottom bottom" } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let active = false;
    let value = 0;
    const progress = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      onUpdate: (self) => {
        value = self.progress;
        if (active) setSection(id, value);
        cb.current?.(value);
      },
    });
    value = progress.progress;
    cb.current?.(value);
    const presence = ScrollTrigger.create({
      trigger: el,
      start: "top center",
      end: "bottom center",
      onToggle: (self) => {
        active = self.isActive;
        if (active) {
          setSection(id, value);
          document.documentElement.dataset.chapter = id;
        }
      },
    });
    return () => {
      progress.kill();
      presence.kill();
    };
  }, [ref, id, start, end]);
}

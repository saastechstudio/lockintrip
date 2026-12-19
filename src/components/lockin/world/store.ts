import type { Euler, Vector3 } from "three";

/**
 * État partagé entre le DOM (ScrollTrigger) et la scène WebGL.
 * Volontairement un simple objet mutable : lu à chaque image par la scène, sans re-rendu React.
 */

export type SectionId =
  | "hero"
  | "how"
  | "why"
  | "trap"
  | "revelation"
  | "science"
  | "method"
  | "experiences"
  | "place"
  | "days"
  | "network"
  | "movement"
  | "transformation"
  | "offer"
  | "final";

export const world = {
  /** Section actuellement au centre de l'écran. */
  section: "hero" as SectionId,
  /** Avancement (0 → 1) de chaque section, mis à jour par ScrollTrigger. */
  progress: {} as Partial<Record<SectionId, number>>,
  /** Reconstruction du monde à l'arrivée (0 = poussière, 1 = planète). */
  intro: 0,
  /** Destination visée par le zoom final (index dans lockin.final.destinations). */
  destination: 0,
  /** Pointeur normalisé (-1 → 1), pour la parallaxe caméra. */
  pointer: { x: 0, y: 0 },
  reducedMotion: false,
  /** Pose courante du globe, partagée entre les particules, le réseau et les arcs de vol. */
  globe: null as null | { euler: Euler; offset: Vector3; scale: number; weight: number },
};

export function setSection(id: SectionId, progress: number) {
  world.section = id;
  world.progress[id] = progress;
}

/** Phase « zoom sur les destinations » de l'épilogue (avant le plan large final). */
export const FINAL_ZOOM_END = 0.72;

/** Fin de l'introduction animée : le prologue attend ce signal pour démarrer. */
const introListeners = new Set<() => void>();
export const introGate = { done: false };
export function onIntroDone(cb: () => void) {
  if (introGate.done) {
    cb();
    return () => {};
  }
  introListeners.add(cb);
  return () => void introListeners.delete(cb);
}
export function finishIntro() {
  if (introGate.done) return;
  introGate.done = true;
  introListeners.forEach((cb) => cb());
  introListeners.clear();
}

import type { Euler, Vector3 } from "three";

/**
 * État partagé entre le DOM (ScrollTrigger) et la scène WebGL.
 * Volontairement un simple objet mutable : lu à chaque image par la scène, sans re-rendu React.
 */

export type SectionId =
  | "hero"
  | "problem"
  | "reset"
  | "pillars"
  | "experience"
  | "transformation"
  | "stories"
  | "destinations"
  | "pricing"
  | "final";

export const world = {
  /** Section actuellement au centre de l'écran. */
  section: "hero" as SectionId,
  /** Avancement (0 → 1) de chaque section, mis à jour par ScrollTrigger. */
  progress: {} as Partial<Record<SectionId, number>>,
  /** Reconstruction du monde à l'arrivée (0 = poussière, 1 = planète). */
  intro: 0,
  /** Index de destination actif (0 → 3). */
  destination: 0,
  /** Pointeur normalisé (-1 → 1), pour la parallaxe caméra. */
  pointer: { x: 0, y: 0 },
  reducedMotion: false,
  /** Pose courante du globe, partagée entre les particules et les arcs de vol. */
  globe: null as null | { euler: Euler; offset: Vector3; scale: number; weight: number },
};

export function setSection(id: SectionId, progress: number) {
  world.section = id;
  world.progress[id] = progress;
}

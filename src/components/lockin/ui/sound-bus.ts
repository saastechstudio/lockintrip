import { createAmbient } from "./ambient-sound";

/**
 * Bus son partagé : le bouton « Son » l'allume, la révélation le fait taire (« Silence. »).
 * Rien ne joue tant que l'utilisateur n'a pas cliqué.
 */
const LEVEL = 0.5;
let engine: ReturnType<typeof createAmbient> | null = null;
let on = false;
let ducked = false;

function apply() {
  engine?.fadeTo(on && !ducked ? LEVEL : 0);
}

export const soundBus = {
  toggle() {
    if (!engine) engine = createAmbient();
    on = !on;
    apply();
    return on;
  },
  /** Coupe temporairement la nappe (sans changer le choix de l'utilisateur). */
  duck(value: boolean) {
    if (value === ducked) return;
    ducked = value;
    apply();
  },
  dispose() {
    engine?.dispose();
    engine = null;
    on = false;
  },
};

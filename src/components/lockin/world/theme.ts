import type { SectionId } from "./store";

/** Couleurs des particules par chapitre (miroir de la palette de lockin.css). */
export const palette = {
  red: "#d2401c",
  cream: "#f4e8d4",
  green: "#1a3326",
  greenInk: "#0e2117",
  apricot: "#f08a5d",
};

type Inks = { base: string; accent: string };

const onRed: Inks = { base: palette.cream, accent: palette.greenInk };
const onGreen: Inks = { base: palette.cream, accent: palette.apricot };
const onCream: Inks = { base: palette.greenInk, accent: palette.red };

export const chapterInks: Record<SectionId, Inks> = {
  hero: onRed,
  trap: onGreen,
  revelation: onCream,
  science: onGreen,
  method: onRed,
  experiences: onRed,
  days: onRed,
  network: onGreen,
  movement: onRed,
  transformation: onRed,
  offer: onGreen,
  final: onRed,
};

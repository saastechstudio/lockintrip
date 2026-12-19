import type { SectionId } from "./store";

/** Couleurs des particules par chapitre (miroir de la palette de lockin.css). */
export const palette = {
  red: "#e2582b",
  cream: "#f6efe2",
  green: "#1b4332",
  greenInk: "#0f2a1d",
  apricot: "#f4a261",
};

type Inks = { base: string; accent: string };

const onRed: Inks = { base: palette.cream, accent: palette.greenInk };
const onGreen: Inks = { base: palette.cream, accent: palette.apricot };
const onCream: Inks = { base: palette.greenInk, accent: palette.red };
/** Hero : particules plus discrètes pour garder le texte parfaitement lisible. */
const onCreamSoft: Inks = { base: "#cdbb9c", accent: palette.apricot };

export const chapterInks: Record<SectionId, Inks> = {
  hero: onCreamSoft,
  how: onGreen,
  why: onCream,
  trap: onGreen,
  revelation: onRed,
  science: onCream,
  method: onGreen,
  experiences: onRed,
  place: onGreen,
  days: onCream,
  network: onGreen,
  movement: onRed,
  transformation: onCream,
  offer: onCream,
  final: onRed,
};

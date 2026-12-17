/**
 * Session de l'édition. Mettez à jour `taken` à chaque réservation confirmée :
 * le compteur du site se met à jour automatiquement.
 * Dès que les dates sont fixées, renseignez `start` / `end` (ISO yyyy-mm-dd) :
 * le site et la frise d'avril les afficheront automatiquement.
 */
import { formatDay } from "@/lib/utils";

export type SessionId = "s1";

export type Session = {
  id: SessionId;
  label: string;
  /** Période annoncée tant que les dates exactes ne sont pas fixées. */
  period: string;
  start?: string; // ISO yyyy-mm-dd
  end?: string;
  capacity: number;
  /** Inscriptions réelles (paiements confirmés). */
  taken: number;
  /** Nombre minimum d'inscrits affiché tant que les inscriptions réelles sont en dessous. */
  displayFloor: number;
};

export const editionYear = 2027;

export const sessions: Session[] = [
  { id: "s1", label: "Session Avril", period: "Avril 2027", start: "2027-04-05", end: "2027-04-15", capacity: 20, taken: 0, displayFloor: 8 },
];

/** « 5 avril → 15 avril » si les dates sont fixées, sinon « Avril 2027 · dates à venir ». */
export function sessionDates(s: Pick<Session, "period" | "start" | "end">) {
  return s.start && s.end ? `${formatDay(s.start)} → ${formatDay(s.end)}` : `${s.period} · dates à venir`;
}

export const totalCapacity = sessions.reduce((n, s) => n + s.capacity, 0);
export const totalTaken = sessions.reduce((n, s) => n + s.taken, 0);

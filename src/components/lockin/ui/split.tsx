import { Fragment } from "react";

/**
 * Découpe un texte en mots (et lettres si demandé) enveloppés de masques, pour les révélations GSAP.
 * Le texte reste lisible tel quel par les lecteurs d'écran et les moteurs de recherche.
 */
export function Split({ text, by = "word", className }: { text: string; by?: "word" | "char"; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="lk-mask" aria-hidden>
            {by === "word" ? (
              <span className="lk-word">{w}</span>
            ) : (
              [...w].map((c, j) => (
                <span key={j} className="lk-char">
                  {c}
                </span>
              ))
            )}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

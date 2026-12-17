import { cn } from "@/lib/utils";
import { sessions } from "@/content/sessions";

const days = Array.from({ length: 30 }, (_, i) => i + 1);

/**
 * Frise d'avril : 30 jours, et un bloc de 10 jours qui avance jour par jour
 * tant que les dates exactes ne sont pas fixées. Une fois `start` renseigné, le bloc se fige.
 */
export function SessionStrip({ className }: { className?: string }) {
  const s = sessions[0];
  const fixed = s.start ? Number(s.start.slice(8, 10)) : null;
  const last = s.end ? Number(s.end.slice(8, 10)) : null;
  const range = fixed && last ? `du ${fixed} au ${last} avril` : null;
  return (
    <div
      className={cn("lk-strip", className)}
      role="img"
      aria-label={range ? `Session de 10 jours et 9 nuits, ${range} 2027` : `Session de 10 jours en ${s.period.toLowerCase()}, dates exactes à venir`}
    >
      <div className="lk-strip__head">
        <span>{s.period}</span>
        <span>{range ? `10 j / 9 nuits · ${range}` : "10 jours · dates à venir"}</span>
      </div>
      <div className="lk-strip__track">
        {days.map((d) => (
          <span key={d} className="lk-strip__day">
            {d}
          </span>
        ))}
        <span
          className={cn("lk-strip__band", fixed && "lk-strip__band--fixed")}
          style={fixed ? ({ "--from": fixed - 1, "--len": last ? last - fixed + 1 : 10 } as React.CSSProperties) : undefined}
          aria-hidden
        >
          <span>10 J</span>
        </span>
      </div>
    </div>
  );
}

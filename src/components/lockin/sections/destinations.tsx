"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lockin } from "@/content/lockin";
import { useChapter } from "../scroll/use-chapter";
import { world } from "../world/store";

const { destinations } = lockin;
const ease = [0.22, 1, 0.36, 1] as const;

/** Chapitre VII : le globe pivote vers chaque destination, un arc de vol part de Paris. */
export function Destinations() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const n = destinations.items.length;

  useChapter(root, "destinations", (p) => {
    const i = Math.min(Math.floor(p * n), n - 1);
    world.destination = i;
    setActive(i);
  });

  const d = destinations.items[active];

  return (
    <section ref={root} id="destinations" className="lk-destinations relative" style={{ height: `${n * 90 + 40}vh` }} aria-labelledby="destinations-titre">
      <div className="lk-sticky overflow-hidden">
        <div className="lk-container relative z-10 flex h-full flex-col justify-end pb-16 md:justify-center md:pb-0">
          <p className="lk-eyebrow">{destinations.eyebrow}</p>
          <h2 id="destinations-titre" className="lk-display mt-4 max-w-xl text-3xl md:text-6xl">
            {destinations.title}
          </h2>

          <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/50">
            <span>{destinations.from.name}</span>
            <span className="lk-flightline" aria-hidden>
              <i key={active} />
            </span>
            <span className="text-[color:var(--lk-gold)]">{d.place}</span>
          </div>

          <div className="relative mt-6 min-h-[190px] max-w-md md:min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.6, ease }}
              >
                <h3 className="lk-display lk-metal text-6xl md:text-8xl">{d.name}</h3>
                <p className="mt-4 text-lg text-white/70">{d.mood}</p>
                {d.image ? (
                  <div className="lk-dest-photo mt-6">
                    <Image src={d.image} alt={`${d.place}, ${d.name}`} fill sizes="320px" className="object-cover" />
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>

          <ol className="lk-dest-list mt-8">
            {destinations.items.map((x, i) => (
              <li key={x.id} className={i === active ? "is-active" : undefined}>
                <span className="lk-dest-list__n">{String(i + 1).padStart(2, "0")}</span>
                {x.name}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

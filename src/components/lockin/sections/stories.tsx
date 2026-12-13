"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { lockin } from "@/content/lockin";
import { useChapter } from "../scroll/use-chapter";

const { stories } = lockin;
type Story = (typeof stories.items)[number];

function StoryCard({ story, index }: { story: Story; index: number }) {
  const card = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = card.current!.getBoundingClientRect();
    card.current!.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
    card.current!.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    card.current!.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
  };
  const reset = () => {
    card.current!.style.setProperty("--rx", "0deg");
    card.current!.style.setProperty("--ry", "0deg");
    video.current?.pause();
  };

  return (
    <motion.article
      ref={card}
      onPointerMove={tilt}
      onPointerEnter={() => void video.current?.play().catch(() => {})}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="lk-story"
      style={{ "--hue": `${(index % 3) * 6 - 6}deg` } as React.CSSProperties}
    >
      <div className="lk-story__poster" aria-hidden>
        {story.video ? <video ref={video} src={story.video} muted loop playsInline preload="none" /> : <div className="lk-story__art" />}
        <span className="lk-story__ep">S01 · {story.episode}</span>
        <span className="lk-story__play">▶</span>
      </div>
      <div className="lk-story__body">
        <span className="lk-story__tag">{story.tag}</span>
        <h3 className="lk-display mt-2 text-2xl">{story.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{story.logline}</p>
        {story.person ? <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/40">{story.person}</p> : null}
      </div>
    </motion.article>
  );
}

/** Chapitre VI : une rangée façon plateforme de streaming. Chaque profil est un épisode. */
export function Stories() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, "stories", undefined, { start: "top bottom", end: "bottom top" });

  return (
    <section ref={root} id="episodes" className="lk-stories relative py-32 md:py-48" aria-labelledby="episodes-titre">
      <div className="lk-container">
        <p className="lk-eyebrow">{stories.eyebrow}</p>
        <h2 id="episodes-titre" className="lk-display mt-4 max-w-5xl text-4xl md:text-7xl">
          {stories.title}
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-white/60">{stories.intro}</p>
      </div>
      <div className="lk-stories__row mt-14" data-lenis-prevent-horizontal>
        {stories.items.map((s, i) => (
          <StoryCard key={s.episode} story={s} index={i} />
        ))}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  size?: "md" | "lg" | "xl";
  variant?: "gold" | "glass";
  className?: string;
};

/** Bouton magnétique : il est attiré par le pointeur, un reflet métallique balaie sa surface. */
export function MagneticButton({ href, children, size = "lg", variant = "gold", className }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const tx = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const ty = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * 0.35);
    y.set(dy * 0.45);
    tx.set(dx * 0.12);
    ty.set(dy * 0.15);
    ref.current!.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
    tx.set(0);
    ty.set(0);
  };

  return (
    <motion.span style={{ x: sx, y: sy }} className={cn("inline-block", className)}>
      <Link
        ref={ref}
        href={href}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        data-cursor="lock"
        className={cn("lk-btn", `lk-btn--${variant}`, `lk-btn--${size}`)}
      >
        <span className="lk-btn__shine" aria-hidden />
        <motion.span style={{ x: tx, y: ty }} className="relative z-10 flex items-center gap-3">
          {children}
        </motion.span>
      </Link>
    </motion.span>
  );
}

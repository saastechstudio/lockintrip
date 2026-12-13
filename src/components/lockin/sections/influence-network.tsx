"use client";

import { useEffect, useRef } from "react";
import { mulberry32 } from "../world/shapes";

export type Mode = "drag" | "lift";

type Node = { x: number; y: number; ring: number; v: number; seed: number; pin: number; pulse: number };

/**
 * Infographie interactive : un réseau social en cercles concentriques (toi, tes proches,
 * leurs proches, les proches de leurs proches). L'influence se propage de proche en proche,
 * jusqu'à trois degrés. Un clic sur une personne lance une vague depuis elle.
 */
function buildNetwork() {
  const rng = mulberry32(42);
  const nodes: Node[] = [];
  const edges: [number, number][] = [];
  const rings = [1, 5, 12, 22, 30];
  const radius = [0, 0.2, 0.42, 0.66, 0.9];
  const byRing: number[][] = [];
  rings.forEach((count, r) => {
    byRing[r] = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + r * 0.7 + (rng() - 0.5) * 0.25;
      const rad = radius[r] * (1 + (rng() - 0.5) * 0.12);
      byRing[r].push(nodes.length);
      nodes.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad * 0.82, ring: r, v: 0, seed: 0, pin: 0, pulse: 0 });
    }
  });
  const nearest = (from: number, ring: number, k: number) =>
    byRing[ring]
      .map((j) => [j, Math.hypot(nodes[j].x - nodes[from].x, nodes[j].y - nodes[from].y)] as const)
      .sort((a, b) => a[1] - b[1])
      .slice(0, k)
      .map(([j]) => j);
  for (let r = 1; r < rings.length; r++) {
    for (const i of byRing[r]) {
      for (const j of nearest(i, r - 1, r === 1 ? 1 : 2)) edges.push([i, j]);
      const [peer] = nearest(i, r, 2).filter((j) => j !== i);
      if (peer !== undefined && rng() < 0.6) edges.push([i, peer]);
    }
  }
  const neighbors = nodes.map(() => [] as number[]);
  for (const [a, b] of edges) {
    neighbors[a].push(b);
    neighbors[b].push(a);
  }
  return { nodes, edges, neighbors };
}

const GOLD = [212, 175, 55];
const COLD = [96, 108, 126];
const mixColor = (v: number, alpha: number) => {
  const t = (v + 1) / 2;
  const c = COLD.map((c0, i) => Math.round(c0 + (GOLD[i] - c0) * t));
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
};

export function InfluenceNetwork({ mode, onYou }: { mode: Mode; onYou?: (v: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const youRef = useRef(onYou);
  youRef.current = onYou;

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const net = buildNetwork();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let reported = 0;

    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 2);
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(c);

    const toScreen = (n: Node) => {
      const s = Math.min(w, h * 1.15) * 0.5;
      return [w / 2 + n.x * s, h / 2 + n.y * s] as const;
    };

    const onClick = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      let best = -1;
      let bestD = 28;
      net.nodes.forEach((n, i) => {
        const [x, y] = toScreen(n);
        const d = Math.hypot(x - px, y - py);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (best >= 0) {
        const n = net.nodes[best];
        n.v = 1;
        n.pin = 2.2;
        n.pulse = 1;
      }
    };
    c.addEventListener("pointerdown", onClick);

    function step(dt: number) {
      const lift = modeRef.current === "lift";
      // L'environnement extérieur (3e cercle et au-delà) donne le ton.
      for (const n of net.nodes) {
        n.seed = n.ring >= 3 ? (lift ? 1 : -1) : 0;
        if (n.pin > 0) n.pin -= dt;
      }
      const next = net.nodes.map((n, i) => {
        if (n.pin > 0) return 1;
        const nb = net.neighbors[i];
        const avg = nb.reduce((s, j) => s + net.nodes[j].v, 0) / Math.max(nb.length, 1);
        const target = n.ring >= 3 ? n.seed * 0.7 + avg * 0.3 : avg;
        return n.v + (target - n.v) * Math.min(dt * 1.6, 1);
      });
      next.forEach((v, i) => {
        const n = net.nodes[i];
        if (Math.abs(v - n.v) > 0.12 && n.pulse <= 0) n.pulse = 1;
        n.v = v;
        n.pulse = Math.max(0, n.pulse - dt * 1.2);
      });
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, w, h);
      for (const [a, b] of net.edges) {
        const na = net.nodes[a];
        const nb = net.nodes[b];
        const [x1, y1] = toScreen(na);
        const [x2, y2] = toScreen(nb);
        const v = (na.v + nb.v) / 2;
        ctx.strokeStyle = mixColor(v, 0.12 + Math.max(v, 0) * 0.35);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      net.nodes.forEach((n, i) => {
        const [x, y] = toScreen(n);
        const you = i === 0;
        const r = you ? 11 : n.ring === 1 ? 6 : n.ring === 2 ? 4.5 : 3.2;
        if (n.pulse > 0) {
          ctx.strokeStyle = mixColor(n.v, n.pulse * 0.6);
          ctx.beginPath();
          ctx.arc(x, y, r + (1 - n.pulse) * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
        const glow = Math.max(n.v, 0);
        if (glow > 0.2) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
          g.addColorStop(0, `rgba(212,175,55,${0.35 * glow})`);
          g.addColorStop(1, "rgba(212,175,55,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = mixColor(n.v, you ? 1 : 0.9);
        ctx.beginPath();
        ctx.arc(x, y, r * (you ? 1 + 0.06 * Math.sin(time / 300) : 1), 0, Math.PI * 2);
        ctx.fill();
        if (you) {
          ctx.fillStyle = "#000";
          ctx.font = "600 8px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("TOI", x, y + 0.5);
        }
      });
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      step(reduce ? 0.05 : dt);
      draw(now);
      const you = net.nodes[0].v;
      if (Math.abs(you - reported) > 0.02) {
        reported = you;
        youRef.current?.(you);
      }
      if (visible) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      c.removeEventListener("pointerdown", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      className="h-full w-full touch-manipulation"
      data-cursor="lock"
      role="img"
      aria-label="Réseau social en cercles concentriques : l'influence de l'entourage se propage jusqu'à toi, sur trois degrés de séparation."
    />
  );
}

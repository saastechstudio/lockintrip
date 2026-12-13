import { LAND_H, LAND_MASK, LAND_W } from "./land-mask";

/**
 * Formes cibles des particules. Chaque fonction remplit un Float32Array de `n` positions (x, y, z).
 * Les particules morphent d'une forme à l'autre dans le shader : poussière → planète → tunnel
 * → explosion → 7 piliers → galaxie → globe → soleil.
 */

type Rng = () => number;

/** Générateur déterministe : mêmes formes à chaque visite, pas d'écart serveur/client. */
export function mulberry32(seed: number): Rng {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;
const gauss = (r: Rng) => (r() + r() + r() - 1.5) / 1.5;

export function latLonToVec3(lat: number, lon: number, radius: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)];
}

/** Poussière cosmique : une coquille épaisse autour de la caméra. */
export function scatter(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1;
    const t = r() * TAU;
    const rad = 3 + Math.pow(r(), 0.6) * 9;
    const s = Math.sqrt(1 - u * u);
    out.set([rad * s * Math.cos(t), rad * u * 0.7, rad * s * Math.sin(t) - 4], i * 3);
  }
  return out;
}

/** Soleil final : sphère pleine, dense au cœur. */
export function sun(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1;
    const t = r() * TAU;
    const rad = 1.25 * Math.pow(r(), 0.35);
    const s = Math.sqrt(1 - u * u);
    out.set([rad * s * Math.cos(t), rad * u, rad * s * Math.sin(t)], i * 3);
  }
  return out;
}

/**
 * Tunnel : moitié en rails longitudinaux (les lignes de fuite), moitié en anneaux réguliers.
 * Les particules foncent vers la caméra dans le shader.
 */
export function tunnel(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  const rails = 28;
  const rings = 44;
  for (let i = 0; i < n; i++) {
    let t: number;
    let z: number;
    if (i % 2 === 0) {
      t = ((i / 2) % rails) / rails * TAU;
      z = -30 + r() * 35;
    } else {
      const ring = Math.floor(r() * rings);
      const perRing = Math.max(1, Math.floor(n / 2 / rings));
      t = (((i - 1) / 2) % perRing) / perRing * TAU;
      z = -30 + (ring / rings) * 35;
    }
    const rad = 1.45 + gauss(r) * 0.02;
    out.set([Math.cos(t) * rad * 1.35, Math.sin(t) * rad, z], i * 3);
  }
  return out;
}

/** Galaxie : disque spiralé, la course du soleil sur 10 jours. */
export function galaxy(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  const arms = 4;
  for (let i = 0; i < n; i++) {
    const arm = i % arms;
    const d = Math.pow(r(), 1.6) * 4.2;
    const a = (arm / arms) * TAU + d * 1.1 + gauss(r) * (0.35 / (d + 0.6));
    const y = gauss(r) * 0.15 * (1.2 - d / 4.2);
    out.set([Math.cos(a) * d, y, Math.sin(a) * d], i * 3);
  }
  return out;
}

function landCells() {
  const raw = typeof atob === "function" ? atob(LAND_MASK) : Buffer.from(LAND_MASK, "base64").toString("binary");
  const isLand = (x: number, y: number) => {
    const i = y * LAND_W + x;
    return (raw.charCodeAt(i >> 3) >> (i & 7)) & 1;
  };
  return isLand;
}

/** Globe : uniquement les terres émergées, réparties en spirale de Fibonacci. */
export function globe(n: number, r: Rng, radius = 1.7) {
  const isLand = landCells();
  const pts: number[] = [];
  const samples = 26000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = ((((i * golden) % TAU) / TAU) * 360) - 180;
    const gx = Math.min(LAND_W - 1, Math.floor(((lon + 180) / 360) * LAND_W));
    const gy = Math.min(LAND_H - 1, Math.floor(((90 - lat) / 180) * LAND_H));
    if (isLand(gx, gy)) pts.push(lat, lon);
  }
  const out = new Float32Array(n * 3);
  const land = pts.length / 2;
  for (let i = 0; i < n; i++) {
    if (i < n * 0.82) {
      const k = i % land;
      const [x, y, z] = latLonToVec3(pts[k * 2] + gauss(r) * 0.4, pts[k * 2 + 1] + gauss(r) * 0.4, radius);
      out.set([x, y, z], i * 3);
    } else {
      // Atmosphère : un halo diffus autour de la planète.
      const u = r() * 2 - 1;
      const t = r() * TAU;
      const s = Math.sqrt(1 - u * u);
      const rad = radius * (1.02 + r() * 0.1);
      out.set([rad * s * Math.cos(t), rad * u, rad * s * Math.sin(t)], i * 3);
    }
  }
  return out;
}

/* ───────────── Les 7 piliers ───────────── */

/** Santé : un cœur en volume. */
function heart(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = r() * TAU;
    const fill = Math.pow(r(), 0.3);
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const k = 0.085 * fill;
    out.set([x * k, y * k + 0.25, gauss(r) * 0.45 * fill], i * 3);
  }
  return out;
}

/** Mindset : un nœud torique, la pensée qui boucle et se dénoue. */
function torusKnot(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  const p = 2;
  const q = 3;
  for (let i = 0; i < n; i++) {
    const t = r() * TAU;
    const rad = 1 + 0.45 * Math.cos(q * t);
    const cx = rad * Math.cos(p * t);
    const cy = rad * Math.sin(p * t);
    const cz = 0.45 * Math.sin(q * t);
    const j = 0.16;
    out.set([cx * 1.25 + gauss(r) * j, cy * 1.25 + gauss(r) * j, cz * 1.25 + gauss(r) * j], i * 3);
  }
  return out;
}

/** Discipline : un réseau cubique parfait. L'ordre. */
function lattice(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  const g = 9;
  const size = 2.2;
  for (let i = 0; i < n; i++) {
    const axis = i % 3;
    const a = Math.floor(r() * g) / (g - 1);
    const b = Math.floor(r() * g) / (g - 1);
    const c = r();
    const v = [a, b, c];
    const pos = [v[(axis + 0) % 3], v[(axis + 1) % 3], v[(axis + 2) % 3]].map((x) => (x - 0.5) * size);
    out.set(pos, i * 3);
  }
  return out;
}

/** Sport : trois anneaux en gyroscope. L'énergie en mouvement. */
function gyroscope(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const ring = i % 3;
    const t = r() * TAU;
    const rad = 1.55 + gauss(r) * 0.05;
    const a = Math.cos(t) * rad;
    const b = Math.sin(t) * rad;
    const w = gauss(r) * 0.05;
    const c = Math.SQRT1_2;
    // Anneau 0 : plan xy · anneau 1 : plan xz · anneau 2 : plan incliné à 45°.
    const pos = ring === 0 ? [a, b, w] : ring === 1 ? [a, w, b] : [a * c - w * c, b, a * c + w * c];
    out.set(pos, i * 3);
  }
  return out;
}

/** Business : une skyline de colonnes qui montent. */
function skyline(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  const cols = 7;
  const rows = 4;
  for (let i = 0; i < n; i++) {
    const c = Math.floor(r() * cols);
    const d = Math.floor(r() * rows);
    const h = 0.4 + Math.pow((c + 1) / cols, 1.6) * 2.4 + ((c * 7 + d * 3) % 5) * 0.06;
    const x = (c - (cols - 1) / 2) * 0.42 + (r() - 0.5) * 0.22;
    const z = (d - (rows - 1) / 2) * 0.42 + (r() - 0.5) * 0.22;
    const onEdge = r() < 0.7;
    const y = onEdge ? r() * h : h;
    out.set([x, y - 1.3, z], i * 3);
  }
  return out;
}

/** Finance : la spirale d'or. Les intérêts composés. */
function goldenSpiral(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  const phi = (1 + Math.sqrt(5)) / 2;
  const b = Math.log(phi) / (Math.PI / 2);
  for (let i = 0; i < n; i++) {
    const t = Math.pow(r(), 0.7) * TAU * 2.2;
    const rad = 0.06 * Math.exp(b * t);
    const spread = 0.04 + rad * 0.06;
    out.set([Math.cos(t) * rad - 0.6 + gauss(r) * spread, Math.sin(t) * rad + 0.2 + gauss(r) * spread, (t / (TAU * 2.2) - 0.5) * 0.8 + gauss(r) * spread], i * 3);
  }
  return out;
}

/** Liberté : un horizon ouvert, deux grandes ailes de lumière. */
function wings(n: number, r: Rng) {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    const u = Math.pow(r(), 0.8);
    const v = r();
    const x = side * u * 3.4;
    const y = Math.sin(u * Math.PI * 0.9) * 0.9 - v * (1 - u) * 0.9 + u * u * 0.6 - 0.2;
    const z = (v - 0.5) * 0.7 * (1 - u * 0.6);
    out.set([x, y + gauss(r) * 0.04, z], i * 3);
  }
  return out;
}

export const pillarShapes = [heart, torusKnot, lattice, gyroscope, skyline, goldenSpiral, wings];

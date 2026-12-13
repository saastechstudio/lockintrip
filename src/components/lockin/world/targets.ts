import { Vector3 } from "three";
import { latLonToVec3 } from "./shapes";
import type { SectionId } from "./store";

/**
 * Le « scénario » de la scène : pour chaque chapitre du scroll, l'état visé par les particules.
 * Les particules y glissent ensuite avec un amortissement exponentiel.
 */

export type Targets = {
  scatter: number;
  sun: number;
  tunnel: number;
  galaxy: number;
  globe: number;
  pillarW: number;
  pillar: number;
  explode: number;
  squeeze: number;
  speed: number;
  intensity: number;
  tint: string;
  tintAmt: number;
  pillarTint?: number;
  globeOffset: Vector3;
  globeScale: number;
  pillarOffset: Vector3;
  pillarScale: number;
};

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const v = {
  heroGlobe: new Vector3(0, -1.75, 0),
  heroGlobeMobile: new Vector3(0, -1.2, 0),
  destGlobe: new Vector3(1.35, 0, 0),
  destGlobeMobile: new Vector3(0, 1.05, 0),
  pillar: new Vector3(1.55, 0, 0),
  pillarMobile: new Vector3(0, 1.4, 0),
  zero: new Vector3(),
};

/** Index de pilier « par paliers » : chaque forme tient, puis bascule vers la suivante. */
export function steppedIndex(progress: number, steps: number) {
  const x = clamp01(progress) * steps;
  const i = Math.min(Math.floor(x), steps - 1);
  return Math.min(i + smooth(0.72, 1, x - i), steps - 1);
}

export function sceneTargets(section: SectionId, p: number, intro: number, mobile: boolean): Targets {
  const T: Targets = {
    scatter: 0, sun: 0, tunnel: 0, galaxy: 0, globe: 0, pillarW: 0, pillar: 0,
    explode: 0, squeeze: 0, speed: 2.5, intensity: 1, tint: "#d4af37", tintAmt: 0,
    globeOffset: mobile ? v.heroGlobeMobile : v.heroGlobe, globeScale: mobile ? 1.05 : 1.45,
    pillarOffset: mobile ? v.pillarMobile : v.pillar, pillarScale: mobile ? 0.5 : 1,
  };

  switch (section) {
    case "hero":
      T.globe = intro;
      T.scatter = 1 - intro + 0.0001;
      T.intensity = 0.35 + intro * 0.75;
      T.tintAmt = 0.15;
      break;
    case "problem":
      T.tunnel = 1;
      T.squeeze = smooth(0.05, 0.95, p);
      T.speed = 2.5 + p * 5;
      T.intensity = 1.25 - p * 0.45;
      T.tint = "#8fa3b8";
      T.tintAmt = 0.65;
      break;
    case "reset":
      T.tunnel = 1;
      T.squeeze = 1 - smooth(0.02, 0.2, p);
      T.explode = smooth(0.02, 0.32, p);
      T.speed = 1;
      T.intensity = 1.5;
      T.tintAmt = 0.55;
      break;
    case "pillars": {
      T.pillarW = 1;
      T.pillar = steppedIndex(p, 7);
      T.pillarTint = Math.round(T.pillar);
      T.tintAmt = 0.75;
      T.intensity = 1.15;
      break;
    }
    case "experience":
      T.galaxy = 1;
      T.tintAmt = 0.35;
      T.intensity = 0.9;
      break;
    case "transformation":
      T.galaxy = 1;
      T.intensity = 0.4;
      break;
    case "stories":
      T.galaxy = 0.4;
      T.scatter = 0.6;
      T.intensity = 0.35;
      break;
    case "destinations":
      T.globe = 1;
      T.globeOffset = mobile ? v.destGlobeMobile : v.destGlobe;
      T.globeScale = mobile ? 0.62 : 1.05;
      T.intensity = 1.05;
      T.tintAmt = 0.2;
      break;
    case "pricing":
      T.scatter = 1;
      T.intensity = 0.55;
      T.tintAmt = 0.4;
      break;
    case "final":
      T.sun = 1;
      T.intensity = 1.25;
      T.tintAmt = 0.8;
      T.tint = "#e9c45a";
      break;
  }
  return T;
}

/** Exponentiel, indépendant du framerate. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function wrapAngle(a: number) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

/** Rotation (Euler XYZ) qui amène un point du globe face à la caméra. */
export function globeAngles(lat: number, lon: number) {
  const [x, y, z] = latLonToVec3(lat, lon, 1);
  const yaw = -Math.atan2(x, z);
  const zr = -x * Math.sin(yaw) + z * Math.cos(yaw);
  const pitch = Math.atan2(y, zr);
  return { yaw, pitch };
}

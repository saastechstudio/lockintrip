import { Vector3 } from "three";
import { latLonToVec3 } from "./shapes";
import { FINAL_ZOOM_END, type SectionId } from "./store";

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
  shapeW: number;
  shape: number;
  explode: number;
  squeeze: number;
  speed: number;
  chaos: number;
  intensity: number;
  tint: string;
  tintAmt: number;
  shapeTint?: number;
  globeOffset: Vector3;
  globeScale: number;
  /** true : le globe se tourne vers la destination active au lieu de tourner seul. */
  globeFacing: boolean;
  shapeOffset: Vector3;
  shapeScale: number;
};

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const v = {
  heroGlobe: new Vector3(0, -1.75, 0),
  heroGlobeMobile: new Vector3(0, -1.2, 0),
  center: new Vector3(0, 0, 0),
  networkMobile: new Vector3(0, 0.35, 0),
  finalZoom: new Vector3(0, 0.45, 0),
  finalZoomMobile: new Vector3(0, 0.55, 0),
  finalWide: new Vector3(0, -2.1, 0),
  finalWideMobile: new Vector3(0, -1.5, 0),
  shape: new Vector3(1.55, 0, 0),
  shapeMobile: new Vector3(0, 1.4, 0),
};

/** Index « par paliers » : chaque forme tient, puis bascule vers la suivante. */
export function steppedIndex(progress: number, steps: number) {
  const x = clamp01(progress) * steps;
  const i = Math.min(Math.floor(x), steps - 1);
  return Math.min(i + smooth(0.72, 1, x - i), steps - 1);
}

export function sceneTargets(section: SectionId, p: number, intro: number, mobile: boolean, shapes: number): Targets {
  const T: Targets = {
    scatter: 0, sun: 0, tunnel: 0, galaxy: 0, globe: 0, shapeW: 0, shape: 0,
    explode: 0, squeeze: 0, speed: 2.5, chaos: 0, intensity: 1, tint: "#d4af37", tintAmt: 0,
    globeOffset: mobile ? v.heroGlobeMobile : v.heroGlobe, globeScale: mobile ? 1.05 : 1.45, globeFacing: false,
    shapeOffset: mobile ? v.shapeMobile : v.shape, shapeScale: mobile ? 0.5 : 1,
  };

  switch (section) {
    case "hero":
      T.globe = intro;
      T.scatter = 1 - intro + 0.0001;
      // Discret : le globe habille l'accueil sans gêner la lecture du titre.
      T.intensity = mobile ? 0.15 + intro * 0.25 : 0.3 + intro * 0.45;
      T.tintAmt = 0.15;
      break;
    case "trap":
      // Le tunnel accélère, se resserre, devient chaotique.
      T.tunnel = 1;
      T.squeeze = smooth(0.05, 0.95, p);
      T.speed = 2.5 + p * 7;
      T.chaos = smooth(0.3, 1, p) * 0.5;
      T.intensity = 1.25 - p * 0.45;
      T.tint = "#8fa3b8";
      T.tintAmt = 0.65;
      break;
    case "revelation": {
      // Tout s'arrête. Silence. Puis la lumière.
      const burst = smooth(0.42, 0.62, p);
      T.tunnel = 1;
      T.squeeze = 1 - burst;
      T.speed = 0;
      T.explode = burst;
      T.intensity = 0.12 + burst * 1.4;
      T.tintAmt = 0.3 + burst * 0.3;
      break;
    }
    case "how":
      T.scatter = 1;
      T.intensity = 0.35;
      T.tintAmt = 0.3;
      break;
    case "why":
      T.galaxy = 1;
      T.intensity = 0.3;
      T.tintAmt = 0.3;
      break;
    case "place":
      // Les photos occupent la scène : une poussière lumineuse, à peine visible.
      T.scatter = 1;
      T.intensity = 0.3;
      T.tintAmt = 0.4;
      break;
    case "science":
      T.galaxy = 1;
      T.intensity = 0.3;
      T.tintAmt = 0.3;
      break;
    case "method":
      // Les panneaux des piliers couvrent l'écran : une poussière discrète suffit.
      T.scatter = 1;
      T.intensity = 0.35;
      break;
    case "experiences":
      T.shapeW = 1;
      T.shape = steppedIndex(p, shapes);
      T.shapeTint = Math.round(T.shape);
      T.tintAmt = 0.75;
      T.intensity = 1.15;
      break;
    case "days":
      T.galaxy = 1;
      T.tintAmt = 0.35;
      T.intensity = 0.9;
      break;
    case "network":
      T.globe = 1;
      T.globeOffset = mobile ? v.networkMobile : v.center;
      T.globeScale = mobile ? 0.72 : 1.2;
      T.intensity = 0.75;
      T.tintAmt = 0.2;
      break;
    case "movement":
      T.sun = 1;
      T.intensity = 0.55;
      T.tintAmt = 0.8;
      T.tint = "#e9c45a";
      break;
    case "transformation":
      T.galaxy = 1;
      T.intensity = 0.4;
      break;
    case "offer":
      T.scatter = 1;
      T.intensity = 0.3;
      T.tintAmt = 0.4;
      break;
    case "final": {
      // Zoom sur chaque destination, puis plan large : la planète vue de l'espace.
      T.globe = 1;
      T.intensity = 1.05;
      T.tintAmt = 0.2;
      if (p < FINAL_ZOOM_END) {
        T.globeFacing = true;
        T.globeOffset = mobile ? v.finalZoomMobile : v.finalZoom;
        T.globeScale = mobile ? 0.95 : 1.3;
      } else {
        T.globeOffset = mobile ? v.finalWideMobile : v.finalWide;
        T.globeScale = mobile ? 1.1 : 1.55;
      }
      break;
    }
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

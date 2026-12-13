"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GLOBE_RADIUS, landLatLon, latLonToVec3, mulberry32 } from "./shapes";
import { world } from "./store";
import { damp } from "./targets";

const ARCS = 320;
const SEGMENTS = 22;

const lineVertex = /* glsl */ `
attribute float aOrder;
attribute float aT;
uniform float uReveal;
varying float vDraw;
varying float vT;
void main() {
  // Chaque lien apparaît à son tour, puis se dessine d'un bout à l'autre.
  float local = clamp((uReveal * 1.15 - aOrder) * 7., 0., 1.);
  vDraw = step(aT, local) * local;
  vT = aT;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`;
const lineFragment = /* glsl */ `
uniform float uOpacity;
varying float vDraw;
varying float vT;
void main() {
  float a = vDraw * uOpacity * (.25 + .35 * sin(vT * 3.1416));
  if (a < .003) discard;
  gl_FragColor = vec4(vec3(.957, .91, .83) * a, a);
}
`;
const nodeVertex = /* glsl */ `
attribute float aOrder;
uniform float uReveal;
uniform float uPixelRatio;
uniform float uTime;
varying float vOn;
void main() {
  vOn = clamp((uReveal * 1.15 - aOrder) * 10., 0., 1.);
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  float pulse = 1. + .3 * sin(uTime * 2. + aOrder * 40.);
  gl_PointSize = (3. + 5. * vOn) * pulse * uPixelRatio * (6. / -mv.z);
}
`;
const nodeFragment = /* glsl */ `
uniform float uOpacity;
varying float vOn;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = smoothstep(.5, .0, d) * vOn * uOpacity;
  if (a < .003) discard;
  gl_FragColor = vec4(vec3(.94, .54, .36) * a, a);
}
`;

/**
 * Le réseau : des centaines de liens qui se tissent entre les continents à mesure que l'on défile.
 * Posé sur le globe de particules (même rotation, même position).
 */
export function NetworkArcs() {
  const group = useRef<THREE.Group>(null);
  const opacity = useRef(0);

  const { lines, nodes, lineMat, nodeMat } = useMemo(() => {
    const rng = mulberry32(777);
    const land = landLatLon();
    const count = land.length / 2;
    const pick = () => {
      const k = Math.floor(rng() * count);
      return [land[k * 2], land[k * 2 + 1]] as const;
    };
    const pos: number[] = [];
    const order: number[] = [];
    const along: number[] = [];
    const nodePos: number[] = [];
    const nodeOrder: number[] = [];
    // Quelques « hubs » : le réseau se densifie autour d'eux, comme un vrai réseau social.
    const hubs = Array.from({ length: 14 }, pick);
    for (let i = 0; i < ARCS; i++) {
      const a = rng() < 0.6 ? hubs[Math.floor(rng() * hubs.length)] : pick();
      const b = pick();
      const va = new THREE.Vector3(...latLonToVec3(a[0], a[1], 1));
      const vb = new THREE.Vector3(...latLonToVec3(b[0], b[1], 1));
      const angle = Math.max(va.angleTo(vb), 0.001);
      const lift = 0.06 + angle * 0.12;
      const o = i / ARCS;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= SEGMENTS; s++) {
        const t = s / SEGMENTS;
        const p = va
          .clone()
          .multiplyScalar(Math.sin((1 - t) * angle))
          .add(vb.clone().multiplyScalar(Math.sin(t * angle)))
          .divideScalar(Math.sin(angle))
          .normalize()
          .multiplyScalar(GLOBE_RADIUS * (1.005 + lift * Math.sin(Math.PI * t)));
        pts.push(p);
      }
      for (let s = 0; s < SEGMENTS; s++) {
        pos.push(pts[s].x, pts[s].y, pts[s].z, pts[s + 1].x, pts[s + 1].y, pts[s + 1].z);
        order.push(o, o);
        along.push(s / SEGMENTS, (s + 1) / SEGMENTS);
      }
      nodePos.push(pts[0].x, pts[0].y, pts[0].z, pts[SEGMENTS].x, pts[SEGMENTS].y, pts[SEGMENTS].z);
      nodeOrder.push(o, o + 0.6 / ARCS);
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    lg.setAttribute("aOrder", new THREE.Float32BufferAttribute(order, 1));
    lg.setAttribute("aT", new THREE.Float32BufferAttribute(along, 1));
    const ng = new THREE.BufferGeometry();
    ng.setAttribute("position", new THREE.Float32BufferAttribute(nodePos, 3));
    ng.setAttribute("aOrder", new THREE.Float32BufferAttribute(nodeOrder, 1));
    const common = { transparent: true, depthWrite: false, blending: THREE.NormalBlending, premultipliedAlpha: true };
    return {
      lines: lg,
      nodes: ng,
      lineMat: new THREE.ShaderMaterial({ vertexShader: lineVertex, fragmentShader: lineFragment, uniforms: { uReveal: { value: 0 }, uOpacity: { value: 0 } }, ...common }),
      nodeMat: new THREE.ShaderMaterial({
        vertexShader: nodeVertex,
        fragmentShader: nodeFragment,
        uniforms: { uReveal: { value: 0 }, uOpacity: { value: 0 }, uPixelRatio: { value: 1 }, uTime: { value: 0 } },
        ...common,
      }),
    };
  }, []);

  useFrame((state, rawDt) => {
    const g = group.current;
    const pose = world.globe;
    if (!g || !pose) return;
    const dt = Math.min(rawDt, 1 / 20);
    const active = world.section === "network";
    opacity.current = damp(opacity.current, active ? pose.weight : 0, 3, dt);
    g.visible = opacity.current > 0.01;
    if (!g.visible) return;
    g.rotation.copy(pose.euler);
    g.position.copy(pose.offset);
    g.scale.setScalar(pose.scale);
    const reveal = world.reducedMotion ? 1 : Math.min((world.progress.network ?? 0) * 1.25, 1);
    lineMat.uniforms.uReveal.value = reveal;
    lineMat.uniforms.uOpacity.value = opacity.current;
    nodeMat.uniforms.uReveal.value = reveal;
    nodeMat.uniforms.uOpacity.value = opacity.current;
    nodeMat.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    nodeMat.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group ref={group} visible={false}>
      <lineSegments geometry={lines} material={lineMat} frustumCulled={false} />
      <points geometry={nodes} material={nodeMat} frustumCulled={false} />
    </group>
  );
}

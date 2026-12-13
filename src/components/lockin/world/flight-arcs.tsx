"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { lockin } from "@/content/lockin";
import { GLOBE_RADIUS, latLonToVec3 } from "./shapes";
import { FINAL_ZOOM_END, world } from "./store";
import { damp } from "./targets";

const RADIUS = GLOBE_RADIUS;
const { from, destinations: items } = lockin.final;

const arcVertex = /* glsl */ `
varying float vT;
void main() {
  vT = uv.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`;
const arcFragment = /* glsl */ `
uniform float uProgress;
uniform float uOpacity;
uniform vec3 uColor;
varying float vT;
void main() {
  float drawn = step(vT, uProgress);
  float head = smoothstep(uProgress - .12, uProgress, vT) * drawn;
  float a = drawn * (.35 + head * .9) * uOpacity;
  gl_FragColor = vec4(uColor * a * 1.6, a);
}
`;

function arcCurve(lat: number, lon: number) {
  const a = new THREE.Vector3(...latLonToVec3(from.lat, from.lon, 1));
  const b = new THREE.Vector3(...latLonToVec3(lat, lon, 1));
  const pts: THREE.Vector3[] = [];
  const angle = a.angleTo(b);
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    // Interpolation sphérique, soulevée au milieu du trajet : la trajectoire d'un vol.
    const p = new THREE.Vector3()
      .copy(a)
      .multiplyScalar(Math.sin((1 - t) * angle))
      .add(b.clone().multiplyScalar(Math.sin(t * angle)))
      .divideScalar(Math.sin(angle));
    p.normalize().multiplyScalar(RADIUS * (1 + 0.32 * Math.sin(Math.PI * t)));
    pts.push(p);
  }
  return new THREE.CatmullRomCurve3(pts);
}

/** Épilogue : arcs de vol Paris → destination et balises lumineuses, posés sur le globe de particules. */
export function FlightArcs() {
  const group = useRef<THREE.Group>(null);
  const markers = useRef<THREE.Mesh[]>([]);
  const progress = useRef(items.map(() => 0));

  const arcs = useMemo(
    () =>
      items.map((d) => {
        const curve = arcCurve(d.lat, d.lon);
        return {
          curve,
          geometry: new THREE.TubeGeometry(curve, 96, 0.007, 6, false),
          material: new THREE.ShaderMaterial({
            vertexShader: arcVertex,
            fragmentShader: arcFragment,
            uniforms: { uProgress: { value: 0 }, uOpacity: { value: 0 }, uColor: { value: new THREE.Color("#f3d27a") } },
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
          position: new THREE.Vector3(...latLonToVec3(d.lat, d.lon, RADIUS)),
        };
      }),
    [],
  );
  const origin = useMemo(() => new THREE.Vector3(...latLonToVec3(from.lat, from.lon, RADIUS)), []);
  const markerMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#f6e7a8", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), []);
  const ringGeo = useMemo(() => new THREE.RingGeometry(0.04, 0.052, 40), []);
  const head = useRef<THREE.Mesh>(null);

  useFrame((state, rawDt) => {
    const g = group.current;
    const pose = world.globe;
    if (!g || !pose) return;
    const dt = Math.min(rawDt, 1 / 20);
    const inFinal = world.section === "final";
    const active = inFinal && (world.progress.final ?? 0) < FINAL_ZOOM_END;
    const visible = inFinal ? pose.weight : 0;
    g.visible = visible > 0.02;
    g.rotation.copy(pose.euler);
    g.position.copy(pose.offset);
    g.scale.setScalar(pose.scale);
    markerMat.opacity = visible;

    arcs.forEach((arc, i) => {
      const target = active && world.destination === i ? 1 : 0;
      progress.current[i] = damp(progress.current[i], target, target ? 1.6 : 4, dt);
      arc.material.uniforms.uProgress.value = progress.current[i];
      arc.material.uniforms.uOpacity.value = visible;
    });

    const i = world.destination;
    if (head.current) {
      const t = Math.min(progress.current[i], 1);
      head.current.position.copy(arcs[i].curve.getPointAt(t));
      head.current.visible = t > 0.02 && t < 0.985;
    }

    const pulse = (state.clock.elapsedTime * 0.8) % 1;
    markers.current.forEach((m, k) => {
      if (!m) return;
      const isActive = k === world.destination;
      m.scale.setScalar(isActive ? 1 + pulse * 2.2 : 0.9);
      (m.material as THREE.MeshBasicMaterial).opacity = visible * (isActive ? 1 - pulse : 0.5);
    });
  });

  return (
    <group ref={group} visible={false}>
      {arcs.map((arc, i) => (
        <mesh key={items[i].id} geometry={arc.geometry} material={arc.material} />
      ))}
      <mesh position={origin} material={markerMat}>
        <sphereGeometry args={[0.022, 12, 12]} />
      </mesh>
      {arcs.map((arc, i) => (
        <group key={`m-${items[i].id}`} position={arc.position} onUpdate={(o) => o.lookAt(arc.position.clone().multiplyScalar(2))}>
          <mesh material={markerMat}>
            <sphereGeometry args={[0.026, 12, 12]} />
          </mesh>
          <mesh
            ref={(m) => {
              if (m) markers.current[i] = m;
            }}
            geometry={ringGeo}
          >
            <meshBasicMaterial color="#d4af37" transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      <mesh ref={head} material={markerMat}>
        <sphereGeometry args={[0.03, 12, 12]} />
      </mesh>
    </group>
  );
}

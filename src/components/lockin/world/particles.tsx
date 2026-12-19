"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lockin } from "@/content/lockin";
import { experienceShapes, galaxy, globe, mulberry32, scatter, sun, tunnel } from "./shapes";
import { chapterInks, palette } from "./theme";
import { world } from "./store";
import { damp, globeAngles, sceneTargets, wrapAngle } from "./targets";

const vertex = /* glsl */ `
uniform float uTime;
uniform float uScatter, uSun, uTunnel, uGalaxy, uGlobe, uShapeW;
uniform float uShape, uExplode, uSqueeze, uTravel, uChaos, uDust, uSize, uPixelRatio;
uniform mat3 uGlobeRot;
uniform vec3 uGlobeOffset;
uniform float uGlobeScale;
uniform vec3 uShapeOffset;
uniform float uShapeScale;

attribute vec3 aSun, aTunnel, aGalaxy, aGlobe;
attribute vec3 aP0, aP1, aP2, aP3, aP4;
attribute vec4 aRand;

varying float vAlpha;
varying float vGold;
varying float vHeat;

vec3 shapeAt(int i) {
  if (i == 0) return aP0;
  if (i == 1) return aP1;
  if (i == 2) return aP2;
  if (i == 3) return aP3;
  return aP4;
}

mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }

void main() {
  float t = uTime;
  vec3 phase = aRand.xyz * 6.2831;

  // Poussière cosmique : dérive lente.
  vec3 sc = position + vec3(sin(t * .11 + phase.x), cos(t * .09 + phase.y), sin(t * .07 + phase.z)) * .35;

  // Soleil final : respiration.
  vec3 su = aSun * (1. + .05 * sin(t * 1.6 + phase.x * .2)) + vec3(sin(t + phase.y), cos(t * 1.3 + phase.z), 0.) * .02;

  // Tunnel : les anneaux foncent vers la caméra, les murs se resserrent.
  vec3 tu = aTunnel;
  tu.z = mod(tu.z + 30. + uTravel, 35.) - 30.;
  float squeeze = mix(1., .5, uSqueeze);
  tu.xy *= squeeze * (1. + .05 * sin(tu.z * .5 + t * 1.5));
  // Explosion : tout part vers l'extérieur.
  vec3 dir = normalize(vec3(tu.xy, .35) + (aRand.xyz - .5) * .8);
  tu += dir * uExplode * (5. + aRand.w * 16.);
  // Chaos : le tunnel tremble, comme un esprit saturé.
  tu.xy += vec2(sin(t * 23. + phase.x * 9.), cos(t * 19. + phase.y * 7.)) * uChaos * .25;

  // Galaxie : rotation différentielle, inclinée.
  vec3 ga = aGalaxy;
  ga = rotY(t * .06 * (1. + 1.2 / (length(ga.xz) + .6))) * ga;
  ga = rotX(.55) * ga;

  // Globe.
  vec3 gl = uGlobeRot * aGlobe * uGlobeScale + uGlobeOffset;

  // Expérience active : morph entre deux formes, rotation lente et pulsation.
  float idx = clamp(uShape, 0., 4.);
  int i0 = int(floor(idx));
  int i1 = min(i0 + 1, 4);
  float f = smoothstep(.0, 1., fract(idx));
  vec3 pi = mix(shapeAt(i0), shapeAt(i1), f);
  float beat = i0 == 0 ? pow(abs(sin(t * 2.4)), 12.) * .07 : .02 * sin(t * 1.7);
  pi = rotY(sin(t * .25) * .6 + t * .12) * pi * (1. + beat);
  pi = pi * uShapeScale + uShapeOffset;

  float wsum = uScatter + uSun + uTunnel + uGalaxy + uGlobe + uShapeW + 1e-4;
  vec3 p = (sc * uScatter + su * uSun + tu * uTunnel + ga * uGalaxy + gl * uGlobe + pi * uShapeW) / wsum;

  // Pendant une transition, les particules tourbillonnent au lieu de glisser en ligne droite.
  float dominant = max(max(max(uScatter, uSun), max(uTunnel, uGalaxy)), max(uGlobe, uShapeW)) / wsum;
  float morph = (1. - dominant) * 2.;
  p += vec3(sin(p.y * 1.7 + t + phase.x), cos(p.z * 1.3 + t * .8 + phase.y), sin(p.x * 1.5 + t * .6 + phase.z)) * morph * .9;

  // Une fraction reste en poussière ambiante pour la profondeur.
  p = mix(p, sc, step(aRand.w, uDust));

  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;

  float depth = -mv.z;
  float size = uSize * (.45 + aRand.w * .9) * uPixelRatio;
  gl_PointSize = clamp(size * (10. / max(depth, .1)), 1.2, 64.);

  vAlpha = smoothstep(.3, 1.8, depth) * (1. - smoothstep(26., 36., depth));
  vGold = step(.84, aRand.y);
  vHeat = morph + uExplode * .8;
}
`;

const fragment = /* glsl */ `
uniform vec3 uWhite;
uniform vec3 uGold;
uniform vec3 uTint;
uniform float uTintAmt;
uniform float uIntensity;

varying float vAlpha;
varying float vGold;
varying float vHeat;

void main() {
  // Point net, sans halo : un aplat rond, comme une trame d'impression.
  float d = length(gl_PointCoord - .5);
  float disc = 1. - smoothstep(.26, .36, d);
  vec3 base = mix(uWhite, uGold, vGold);
  vec3 col = mix(base, uTint, uTintAmt * (.55 + .45 * vGold));
  float a = disc * min(vAlpha * uIntensity * (.75 + vHeat * .25), 1.);
  if (a < .01) discard;
  gl_FragColor = vec4(col * a, a);
}
`;

// Teintes des formes (palette de la marque).
const shapeColors = ["#f6efe2", "#0f2a1d", "#f9c9a8", "#fff6e8", "#1b4332"].map((c) => new THREE.Color(c));
const destinations = lockin.final.destinations;

export function Particles({ count }: { count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const anim = useRef({
    scatter: 1, sun: 0, tunnel: 0, galaxy: 0, globe: 0, shapeW: 0,
    shape: 0, explode: 0, squeeze: 0, speed: 2, travel: 0, chaos: 0, intensity: 0, tintAmt: 0,
    yaw: 0, pitch: 0.35, autoYaw: -1.2,
    gOffset: new THREE.Vector3(0, -1.6, 0), gScale: 1.4,
    sOffset: new THREE.Vector3(), sScale: 1,
    tint: new THREE.Color(palette.greenInk),
    base: new THREE.Color(palette.cream),
    accent: new THREE.Color(palette.greenInk),
  });
  const tmp = useMemo(() => ({ euler: new THREE.Euler(0, 0, 0, "XYZ"), m4: new THREE.Matrix4(), color: new THREE.Color() }), []);

  const geometry = useMemo(() => {
    const rng = mulberry32(20271);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(scatter(count, rng), 3));
    g.setAttribute("aSun", new THREE.BufferAttribute(sun(count, rng), 3));
    g.setAttribute("aTunnel", new THREE.BufferAttribute(tunnel(count, rng), 3));
    g.setAttribute("aGalaxy", new THREE.BufferAttribute(galaxy(count, rng), 3));
    g.setAttribute("aGlobe", new THREE.BufferAttribute(globe(count, rng), 3));
    experienceShapes.forEach((shape, i) => g.setAttribute(`aP${i}`, new THREE.BufferAttribute(shape(count, rng), 3)));
    const rand = new Float32Array(count * 4);
    for (let i = 0; i < rand.length; i++) rand[i] = rng();
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 60);
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScatter: { value: 1 }, uSun: { value: 0 }, uTunnel: { value: 0 }, uGalaxy: { value: 0 }, uGlobe: { value: 0 }, uShapeW: { value: 0 },
      uShape: { value: 0 }, uExplode: { value: 0 }, uSqueeze: { value: 0 }, uTravel: { value: 0 }, uChaos: { value: 0 }, uDust: { value: 0.1 },
      uSize: { value: 2.2 }, uPixelRatio: { value: 1 },
      uGlobeRot: { value: new THREE.Matrix3() }, uGlobeOffset: { value: new THREE.Vector3() }, uGlobeScale: { value: 1 },
      uShapeOffset: { value: new THREE.Vector3() }, uShapeScale: { value: 1 },
      uWhite: { value: new THREE.Color(palette.cream) }, uGold: { value: new THREE.Color(palette.greenInk) },
      uTint: { value: new THREE.Color(palette.greenInk) }, uTintAmt: { value: 0 }, uIntensity: { value: 0 },
    }),
    [],
  );

  useFrame((state, rawDt) => {
    const m = material.current;
    if (!m) return;
    const dt = Math.min(rawDt, 1 / 20);
    const a = anim.current;
    const mobile = size.width < 768;
    const T = sceneTargets(world.section, world.progress[world.section] ?? 0, world.intro, mobile, experienceShapes.length);
    const k = world.reducedMotion ? 12 : 2.4;

    a.scatter = damp(a.scatter, T.scatter, k, dt);
    a.sun = damp(a.sun, T.sun, k, dt);
    a.tunnel = damp(a.tunnel, T.tunnel, k * 1.3, dt);
    a.galaxy = damp(a.galaxy, T.galaxy, k, dt);
    a.globe = damp(a.globe, T.globe, k, dt);
    a.shapeW = damp(a.shapeW, T.shapeW, k, dt);
    a.shape = damp(a.shape, T.shape, 3.2, dt);
    a.explode = damp(a.explode, T.explode, 3.5, dt);
    a.squeeze = damp(a.squeeze, T.squeeze, 4, dt);
    a.speed = damp(a.speed, T.speed, world.section === "revelation" ? 5 : 2, dt);
    if (!world.reducedMotion) a.travel += a.speed * dt;
    a.chaos = damp(a.chaos, T.chaos, 3, dt);
    a.intensity = damp(a.intensity, T.intensity, 2, dt);
    a.tintAmt = damp(a.tintAmt, T.tintAmt, 2.5, dt);
    a.gScale = damp(a.gScale, T.globeScale, 2, dt);
    a.gOffset.lerp(T.globeOffset, 1 - Math.exp(-2 * dt));
    a.sOffset.lerp(T.shapeOffset, 1 - Math.exp(-3 * dt));
    a.sScale = damp(a.sScale, T.shapeScale, 3, dt);

    // Les couleurs suivent le fond du chapitre (rouge, vert ou crème).
    const inks = chapterInks[world.section];
    const fade = 1 - Math.exp(-4 * dt);
    a.base.lerp(tmp.color.set(inks.base), fade);
    a.accent.lerp(tmp.color.set(inks.accent), fade);
    const tint = T.shapeTint !== undefined ? shapeColors[T.shapeTint] : a.accent;
    a.tint.lerp(tint, 1 - Math.exp(-3 * dt));

    // Globe : rotation automatique, puis cap sur la destination active.
    if (T.globeFacing) {
      const dest = destinations[world.destination];
      const { yaw, pitch } = globeAngles(dest.lat, dest.lon);
      a.yaw = damp(a.yaw, a.yaw + wrapAngle(yaw - a.yaw), 2.2, dt);
      a.pitch = damp(a.pitch, pitch, 2.2, dt);
      a.autoYaw = a.yaw;
    } else {
      if (!world.reducedMotion) a.autoYaw += dt * 0.07;
      a.yaw = damp(a.yaw, a.yaw + wrapAngle(a.autoYaw - a.yaw), 1.5, dt);
      a.pitch = damp(a.pitch, 0.35, 1.5, dt);
    }
    tmp.euler.set(a.pitch, a.yaw, 0, "XYZ");
    tmp.m4.makeRotationFromEuler(tmp.euler);

    const u = m.uniforms;
    u.uTime.value = world.reducedMotion ? 0 : state.clock.elapsedTime;
    u.uScatter.value = a.scatter;
    u.uSun.value = a.sun;
    u.uTunnel.value = a.tunnel;
    u.uGalaxy.value = a.galaxy;
    u.uGlobe.value = a.globe;
    u.uShapeW.value = a.shapeW;
    u.uShape.value = a.shape;
    u.uExplode.value = a.explode;
    u.uSqueeze.value = a.squeeze;
    u.uTravel.value = a.travel;
    u.uChaos.value = a.chaos;
    u.uIntensity.value = a.intensity;
    u.uTintAmt.value = a.tintAmt;
    u.uTint.value.copy(a.tint);
    u.uWhite.value.copy(a.base);
    u.uGold.value.copy(a.accent);
    u.uGlobeRot.value.setFromMatrix4(tmp.m4);
    u.uGlobeOffset.value.copy(a.gOffset);
    u.uGlobeScale.value = a.gScale;
    u.uShapeOffset.value.copy(a.sOffset);
    u.uShapeScale.value = a.sScale;
    u.uPixelRatio.value = state.gl.getPixelRatio();
    u.uSize.value = mobile ? 2.6 : 2.2;

    // Partagé avec les arcs de vol (même rotation, même position que le globe).
    world.globe = { euler: tmp.euler, offset: a.gOffset, scale: a.gScale, weight: a.globe };

    // Parallaxe caméra au pointeur.
    const cam = state.camera;
    const amp = world.section === "trap" ? 0.6 : 0.3;
    cam.position.x = damp(cam.position.x, world.pointer.x * amp, 2, dt);
    cam.position.y = damp(cam.position.y, world.pointer.y * amp * 0.6, 2, dt);
    cam.lookAt(0, 0, 0);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        premultipliedAlpha
      />
    </points>
  );
}

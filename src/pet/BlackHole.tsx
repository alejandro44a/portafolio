import { useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { ShaderMaterial } from 'three';

/** Screen-space black hole: event horizon, photon ring, tilted accretion disc and infall streaks. */

const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const frag = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uPull;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<4;i++){ v += a*noise(p); p = p*2.03+7.1; a *= 0.5; } return v; }
// noise on a spiral; uses the unit direction instead of the angle, so there is no seam
float swirl(vec2 q, float spin, float f){
  float r = length(q) + 1e-4;
  float a = spin * uTime / (0.25 + r) + 3.0 * log(r);
  vec2 d = mat2(cos(a), -sin(a), sin(a), cos(a)) * (q / r);
  return fbm(d * f + vec2(log(r) * 5.0, 0.0));
}
void main(){
  vec2 p = (vUv - 0.5) * 2.0;
  float tilt = -0.35;
  p = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt)) * p;
  float r = length(p);
  float rh = 0.23;
  float edge = smoothstep(1.0, 0.6, r);
  vec3 hot = vec3(1.0, 0.93, 0.82), clay = vec3(0.95, 0.46, 0.25), violet = vec3(0.45, 0.30, 0.95);
  vec3 col = vec3(0.0);

  // tilted disc
  vec2 q = vec2(p.x, p.y / 0.30);
  float rd = length(q);
  float band = smoothstep(0.27, 0.36, rd) * smoothstep(0.95, 0.42, rd);
  float disc = band * pow(swirl(q, 0.9, 2.6), 1.6) * 3.4;
  disc *= 1.0 - 0.55 * p.x / max(rd, 0.01);           // doppler beaming
  float front = step(p.y, 0.0);
  float outside = smoothstep(rh - 0.01, rh + 0.015, r);

  // back of the disc, lensed into an arc around the horizon
  float arc = smoothstep(rh, rh + 0.03, r) * smoothstep(rh + 0.17, rh + 0.03, r) * (0.5 + swirl(p, 0.6, 3.0));
  col += mix(clay, hot, arc * 0.5) * arc * 0.9 * outside;
  col += mix(clay, hot, clamp(disc * 0.45, 0.0, 1.0)) * disc * mix(outside, 1.0, front);

  // photon ring + glow
  float ring = (r - rh - 0.012) / 0.012;
  col += hot * exp(-ring * ring) * 1.3;
  col += clay * exp(-max(r - rh, 0.0) * 7.0) * 0.35 * outside;

  // infalling streaks
  float st = pow(swirl(p, 1.6, 5.0), 3.5) * smoothstep(rh, 0.45, r);
  col += mix(violet, clay, smoothstep(0.9, 0.3, r)) * st * 2.6 * uPull;

  col = (1.0 - exp(-col * 1.35)) * edge;
  float shade = smoothstep(0.85, rh, r) * 0.8;         // darkens what is behind it
  float hole = 1.0 - smoothstep(rh - 0.015, rh + 0.01, r);
  float alpha = max(max(hole, shade * edge), max(col.r, max(col.g, col.b)));
  gl_FragColor = vec4(col, alpha);                      // premultiplied
}`;

function Quad({ pull }: { pull: RefObject<number> }) {
  const mat = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPull: { value: 0 } }), []);
  useFrame((_, dt) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value += Math.min(dt, 0.05);
    mat.current.uniforms.uPull.value = pull.current;
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent premultipliedAlpha depthTest={false} depthWrite={false} />
    </mesh>
  );
}

export default function BlackHole({ active, pull }: { active: boolean; pull: RefObject<number> }) {
  return (
    // offsetSize: the wrapper is CSS-scaled, so bounding boxes would report the wrong size
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      flat
      linear
      gl={{ alpha: true, premultipliedAlpha: true, antialias: false }}
      resize={{ offsetSize: true, scroll: false }}
      style={{ pointerEvents: 'none' }}
    >
      <Quad pull={pull} />
    </Canvas>
  );
}

import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

const STUDIO_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Volumetric obsidian luxury studio cyclorama with bass-reactive champagne & platinum light rays
const OBSIDIAN_STUDIO_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uBass;
  uniform vec3 uGold;
  uniform vec3 uSilver;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.45;

    // Deep architectural obsidian charcoal base
    vec3 col = vec3(0.025, 0.027, 0.034);

    // Sweeping diagonal volumetric champagne spotlight beam
    float beam1 = exp(-pow((uv.x * 0.85 + uv.y * 0.52 - (0.72 + 0.12 * sin(t))) * 4.8, 2.0));
    // Counter-angled cool platinum architectural rim beam
    float beam2 = exp(-pow((uv.x * 0.92 - uv.y * 0.42 - (0.28 + 0.10 * cos(t * 0.85))) * 5.6, 2.0));

    // Soft atmospheric studio haze
    float haze = noise(uv * 3.5 + vec2(t * 0.35, -t * 0.2)) * 0.6
               + noise(uv * 7.0 - vec2(t * 0.2, t * 0.3)) * 0.4;

    float bassLift = 0.55 + uBass * 0.65;
    col += uGold * beam1 * (0.17 + 0.09 * haze) * bassLift;
    col += uSilver * beam2 * (0.13 + 0.08 * haze) * bassLift;

    // Subtle glowing architectural floor horizon reflection
    float floorGlow = exp(-pow((uv.y - 0.14) * 9.0, 2.0)) * (0.09 + 0.08 * uBass);
    col += mix(uGold, uSilver, uv.x) * floorGlow;

    // Luxury optical vignette
    float dist = length((uv - 0.5) * vec2(1.1, 1.0));
    col *= 1.06 - 0.52 * smoothstep(0.25, 0.92, dist);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Real-time GLSL liquid-chrome prismatic caustic wave shader for Act 4 Drop
const PRISM_WAVE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uBass;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float a = atan(p.y, p.x);

    float wave1 = sin(r * 10.0 - uTime * 3.2 + sin(a * 3.0 + uTime) * 1.4);
    float wave2 = cos(r * 14.0 - uTime * 2.4 - cos(a * 5.0 - uTime * 1.3) * 1.1);
    float caustic = pow(max(0.0, 0.5 + 0.5 * wave1 * wave2), 3.0);

    // Subtle chromatic dispersion across R, G, B channels
    float shift = 0.03 + uBass * 0.05;
    float cr = pow(max(0.0, 0.5 + 0.5 * sin((r + shift) * 10.0 - uTime * 3.2)), 3.2);
    float cg = caustic;
    float cb = pow(max(0.0, 0.5 + 0.5 * sin((r - shift) * 10.0 - uTime * 3.2)), 3.2);

    vec3 base = vec3(0.02, 0.022, 0.028);
    vec3 prism = vec3(cr * 0.95, cg * 0.85, cb * 1.05) * vec3(0.92, 0.80, 0.70);
    float ringMask = smoothstep(0.18, 0.65, r) * (1.0 - smoothstep(0.82, 1.25, r));

    vec3 col = base + prism * ringMask * (0.28 + uBass * 0.55);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const FullscreenShaderMesh: React.FC<{
  width: number;
  height: number;
  fragmentShader: string;
  time: number;
  bass: number;
  gold?: string;
  silver?: string;
}> = ({
  width,
  height,
  fragmentShader,
  time,
  bass,
  gold = "#E2C39B",
  silver = "#C8D6E8",
}) => {
  const uniforms = useMemo(
    () => ({
      uTime: { value: time },
      uBass: { value: bass },
      uGold: { value: new THREE.Color(gold) },
      uSilver: { value: new THREE.Color(silver) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [gold, silver]
  );

  uniforms.uTime.value = time;
  uniforms.uBass.value = bass;

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        vertexShader={STUDIO_VERTEX}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

/**
 * Full-bleed Three.js WebGL Volumetric Obsidian Cyclorama Shader
 */
export const ObsidianStudioWebGL: React.FC<{
  bass: number;
  gold?: string;
  silver?: string;
  timeOffset?: number;
}> = ({ bass, gold = "#E2C39B", silver = "#C8D6E8", timeOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      orthographic
      camera={{ zoom: 1, position: [0, 0, 5] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <FullscreenShaderMesh
        width={width}
        height={height}
        fragmentShader={OBSIDIAN_STUDIO_FRAGMENT}
        time={frame / fps + timeOffset}
        bass={bass}
        gold={gold}
        silver={silver}
      />
    </ThreeCanvas>
  );
};

/**
 * Real 3D Three.js Orbiting Crystal Shards + Metallic Architectural Rings
 * (Renders true 3D perspective WebGL geometry synchronized to audio bass!)
 */
const FloatingCrystalArchitecture: React.FC<{
  time: number;
  bass: number;
  gold: string;
  silver: string;
  mode: "monolith" | "carousel";
}> = ({ time, bass, gold, silver, mode }) => {
  const shards = useMemo(() => {
    return Array.from({ length: mode === "monolith" ? 14 : 20 }).map((_, i) => {
      const a = i * 2.39996;
      const rad = mode === "monolith" ? 2.1 + (i % 4) * 0.55 : 2.5 + (i % 3) * 0.65;
      const y = ((i % 7) - 3) * 0.85;
      const scale = 0.09 + (i % 4) * 0.055;
      return { a, rad, y, scale, speed: 0.35 + (i % 5) * 0.14 };
    });
  }, [mode]);

  const pulse = 1 + bass * 0.16;

  return (
    <group>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color={gold} />
      <directionalLight position={[-5, -3, 4]} intensity={1.8} color={silver} />
      <pointLight position={[0, 0, 3.5]} intensity={1.6 + bass * 2.2} color="#FFFFFF" />

      {/* Sleek 3D Metallic Chrome Orbital Rings */}
      <group rotation={[0.42 + time * 0.16, time * 0.28, 0.22]}>
        <mesh scale={[pulse, pulse, 1]}>
          <torusGeometry args={[2.35, 0.014, 16, 128]} />
          <meshStandardMaterial
            color={gold}
            metalness={0.95}
            roughness={0.14}
            emissive={gold}
            emissiveIntensity={0.22 + bass * 0.35}
          />
        </mesh>
      </group>

      <group rotation={[-0.65 - time * 0.12, -time * 0.22, -0.35]}>
        <mesh scale={[1.18 * pulse, 1.18 * pulse, 1]}>
          <torusGeometry args={[2.65, 0.01, 16, 128]} />
          <meshStandardMaterial
            color={silver}
            metalness={0.95}
            roughness={0.12}
            emissive={silver}
            emissiveIntensity={0.16 + bass * 0.28}
          />
        </mesh>
      </group>

      {/* Orbiting Faceted 3D Crystal Octahedron Shards */}
      {shards.map((s, idx) => {
        const ang = s.a + time * s.speed;
        const x = Math.cos(ang) * s.rad;
        const z = Math.sin(ang) * s.rad - 1.4;
        const y = s.y + Math.sin(time * 0.9 + idx) * 0.18;
        return (
          <mesh
            key={idx}
            position={[x, y, z]}
            rotation={[time * 0.8 + idx, time * 1.1 + idx * 0.5, 0]}
            scale={s.scale * (1 + bass * 0.28)}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? silver : gold}
              metalness={0.85}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.05}
              transparent
              opacity={0.78}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const Crystal3DStageWebGL: React.FC<{
  bass: number;
  gold?: string;
  silver?: string;
  mode?: "monolith" | "carousel";
}> = ({ bass, gold = "#E2C39B", silver = "#D6E0EC", mode = "monolith" }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <FloatingCrystalArchitecture
        time={frame / fps}
        bass={bass}
        gold={gold}
        silver={silver}
        mode={mode}
      />
    </ThreeCanvas>
  );
};

/**
 * Full-bleed Three.js GLSL Prismatic Caustic Wave Backdrop for Act 4 Drop
 */
export const PrismWaveWebGL: React.FC<{ bass: number }> = ({ bass }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      orthographic
      camera={{ zoom: 1, position: [0, 0, 5] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <FullscreenShaderMesh
        width={width}
        height={height}
        fragmentShader={PRISM_WAVE_FRAGMENT}
        time={frame / fps}
        bass={bass}
      />
    </ThreeCanvas>
  );
};

/**
 * Luxury 35mm Optical Finish: Subtle Cinema Grain + Vignette + Bass-Reactive Edge Halation
 */
export const NoirOpticalFinish: React.FC<{
  U: number;
  bass: number;
  enableGrain?: boolean;
}> = ({ U, bass, enableGrain = true }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 12;
  const shiftX = ((seed * 67) % 90) - 45;
  const shiftY = ((seed * 37) % 90) - 45;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {enableGrain && (
        <div
          style={{
            position: "absolute",
            inset: -90 * U,
            opacity: 0.042,
            transform: `translate3d(${shiftX * U}px, ${shiftY * U}px, 0)`,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: `${220 * U}px ${220 * U}px`,
            mixBlendMode: "overlay",
          }}
        />
      )}
      {/* Subtle architectural vignette breathing with bass */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 84% 84% at 50% 48%, transparent 52%, rgba(0, 0, 0, ${(0.34 - bass * 0.08).toFixed(3)}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

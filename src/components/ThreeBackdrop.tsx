import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

const MESH_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const APPLE_MUSIC_MESH_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uColorD;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.65;

    vec2 p1 = vec2(0.25 + 0.22 * sin(t * 0.9), 0.72 + 0.18 * cos(t * 0.7));
    vec2 p2 = vec2(0.78 + 0.18 * cos(t * 0.8), 0.65 + 0.22 * sin(t * 1.1));
    vec2 p3 = vec2(0.32 + 0.24 * cos(t * 1.05), 0.22 + 0.16 * sin(t * 0.85));
    vec2 p4 = vec2(0.74 + 0.20 * sin(t * 0.75), 0.26 + 0.20 * cos(t * 0.95));

    float w1 = exp(-3.4 * dot(uv - p1, uv - p1));
    float w2 = exp(-3.1 * dot(uv - p2, uv - p2));
    float w3 = exp(-3.5 * dot(uv - p3, uv - p3));
    float w4 = exp(-3.2 * dot(uv - p4, uv - p4));

    float sum = w1 + w2 + w3 + w4 + 0.001;
    vec3 col = (uColorA * w1 + uColorB * w2 + uColorC * w3 + uColorD * w4) / sum;

    float dist = length((uv - 0.5) * vec2(1.15, 1.0));
    col *= 1.05 - 0.35 * smoothstep(0.2, 0.95, dist);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Authentic iOS 26 / MacBook Pro M5 Liquid Silk Iridescent Caustic Shader
 */
const LIQUID_SILK_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBase;
  uniform vec3 uSilkA;
  uniform vec3 uSilkB;
  uniform vec3 uHighlight;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.42;

    // Flowing organic silk caustic folds (iOS 26 / M5 Keynote wallpaper feel)
    float w1 = sin(uv.x * 3.6 + t * 1.1 + cos(uv.y * 2.8 - t * 0.7) * 1.4);
    float w2 = cos(uv.y * 4.2 - t * 0.9 + sin(uv.x * 3.1 + t * 0.8) * 1.2);
    float ribbon = smoothstep(-0.2, 0.95, 0.5 * (w1 + w2));
    float caustic = pow(max(0.0, sin((uv.x * 2.2 - uv.y * 2.6) * 3.0 + t * 1.3 + w1 * 0.8)), 4.0);

    vec3 col = mix(uBase, uSilkA, smoothstep(0.0, 0.85, uv.y * 0.7 + ribbon * 0.55));
    col = mix(col, uSilkB, smoothstep(0.15, 0.95, (1.0 - uv.x) * 0.45 + ribbon * 0.55));
    col += uHighlight * caustic * 0.34;

    // Soft glass optical vignette
    float rad = length((uv - vec2(0.5, 0.48)) * vec2(1.1, 1.0));
    col *= 1.04 - 0.16 * smoothstep(0.35, 1.05, rad);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const FluidMeshPlane: React.FC<{
  time: number;
  width: number;
  height: number;
  palette: [string, string, string, string];
}> = ({ time, width, height, palette }) => {
  const uniforms = useMemo(
    () => ({
      uTime: { value: time },
      uColorA: { value: new THREE.Color(palette[0]) },
      uColorB: { value: new THREE.Color(palette[1]) },
      uColorC: { value: new THREE.Color(palette[2]) },
      uColorD: { value: new THREE.Color(palette[3]) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [palette[0], palette[1], palette[2], palette[3]]
  );

  uniforms.uTime.value = time;

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        vertexShader={MESH_VERTEX}
        fragmentShader={APPLE_MUSIC_MESH_FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  );
};

export const AppleMusicWebGLMesh: React.FC<{
  palette?: [string, string, string, string];
  timeOffset?: number;
}> = ({
  palette = ["#5A4A43", "#7E6659", "#3B3130", "#9E8272"],
  timeOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const time = frame / fps + timeOffset;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      orthographic
      camera={{ zoom: 1, position: [0, 0, 5] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <FluidMeshPlane time={time} width={width} height={height} palette={palette} />
    </ThreeCanvas>
  );
};

const LiquidSilkPlane: React.FC<{
  time: number;
  width: number;
  height: number;
  palette: [string, string, string, string];
}> = ({ time, width, height, palette }) => {
  const uniforms = useMemo(
    () => ({
      uTime: { value: time },
      uBase: { value: new THREE.Color(palette[0]) },
      uSilkA: { value: new THREE.Color(palette[1]) },
      uSilkB: { value: new THREE.Color(palette[2]) },
      uHighlight: { value: new THREE.Color(palette[3]) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [palette[0], palette[1], palette[2], palette[3]]
  );
  uniforms.uTime.value = time;

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        vertexShader={MESH_VERTEX}
        fragmentShader={LIQUID_SILK_FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  );
};

/**
 * True Apple Keynote / iOS 26 / MacBook Pro M5 Liquid Silk Iridescent Background
 */
export const AppleLiquidSilkWebGL: React.FC<{
  palette?: [string, string, string, string];
  timeOffset?: number;
}> = ({
  palette = ["#111726", "#2A3E63", "#5F6A8C", "#E8D5C4"],
  timeOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const time = frame / fps + timeOffset;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      orthographic
      camera={{ zoom: 1, position: [0, 0, 5] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <LiquidSilkPlane time={time} width={width} height={height} palette={palette} />
    </ThreeCanvas>
  );
};

const StudioBokehPoints: React.FC<{ time: number }> = ({ time }) => {
  const { positions, circleTex } = useMemo(() => {
    const count = 42;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996;
      const radius = 0.7 + ((i * 0.37) % 3.5);
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = Math.sin(angle) * radius * 0.72;
      arr[i * 3 + 2] = -1.4 + ((i * 0.29) % 2.2);
    }
    const size = 64;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x + 0.5) / size - 0.5;
        const dy = (y + 0.5) / size - 0.5;
        const d = Math.sqrt(dx * dx + dy * dy) * 2;
        const alpha = Math.max(0, Math.pow(1 - Math.min(1, d), 2.2));
        const idx = (y * size + x) * 4;
        data[idx] = 255;
        data[idx + 1] = 248;
        data[idx + 2] = 245;
        data[idx + 3] = Math.round(alpha * 255);
      }
    }
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    tex.needsUpdate = true;
    return { positions: arr, circleTex: tex };
  }, []);

  return (
    <group rotation={[0, time * 0.08, time * 0.03]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          map={circleTex}
          color="#FFFFFF"
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
};

export const DarkStudioWebGLStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 0, 4.5], fov: 45 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <StudioBokehPoints time={frame / fps} />
    </ThreeCanvas>
  );
};

const EmberStarlightPoints: React.FC<{ time: number; tint?: string }> = ({
  time,
  tint = "#F6D99B",
}) => {
  const { positions, circleTex } = useMemo(() => {
    const count = 72;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996;
      const radius = 0.5 + ((i * 0.41) % 3.9);
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = Math.sin(angle) * radius * 0.78;
      arr[i * 3 + 2] = -1.6 + ((i * 0.31) % 2.6);
    }
    const size = 64;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x + 0.5) / size - 0.5;
        const dy = (y + 0.5) / size - 0.5;
        const d = Math.sqrt(dx * dx + dy * dy) * 2;
        const alpha = Math.max(0, Math.pow(1 - Math.min(1, d), 2.4));
        const idx = (y * size + x) * 4;
        data[idx] = 255;
        data[idx + 1] = 240;
        data[idx + 2] = 215;
        data[idx + 3] = Math.round(alpha * 255);
      }
    }
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    tex.needsUpdate = true;
    return { positions: arr, circleTex: tex };
  }, []);

  return (
    <group rotation={[time * 0.025, time * 0.06, time * 0.02]} position={[0, Math.sin(time * 0.4) * 0.12, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.19}
          map={circleTex}
          color={tint}
          transparent
          opacity={0.48}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
};

export const StarlightWebGLStage: React.FC<{
  palette?: [string, string, string, string];
  emberTint?: string;
  timeOffset?: number;
}> = ({
  palette = ["#172133", "#3B527A", "#8B84A8", "#FCE6C4"],
  emberTint = "#FCE6C4",
  timeOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const time = frame / fps + timeOffset;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <AppleLiquidSilkWebGL palette={palette} timeOffset={timeOffset} />
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0, 4.5], fov: 46 }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <EmberStarlightPoints time={time} tint={emberTint} />
      </ThreeCanvas>
    </div>
  );
};

/**
 * REAL THREE.JS MIDNIGHT CYBER-LUXURY 3D APPLE MAPS FLYOVER CITYSCAPE
 * Dark-Mode Apple Maps Detailed City Experience (DCE) extruded obsidian-glass towers,
 * glowing rooftop neon trim, electric cyan-blue navigation route + speed pulse,
 * and aggressive cinematic 3D drone flyover banking through the skyline!
 */
interface CityBlock {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
  hasCrown: boolean;
  accentColor: string;
}

const AppleMapsCityMesh: React.FC<{ progress: number }> = ({ progress }) => {
  const blocks = useMemo<CityBlock[]>(() => {
    const out: CityBlock[] = [];
    const palette = ["#11192E", "#16213B", "#1B2644", "#0F1629", "#1E2640"];
    const accents = ["#38B6FF", "#FFD28A", "#9E7BFF", "#4CE0FF"];
    for (let gx = -5; gx <= 5; gx++) {
      for (let gz = -6; gz <= 5; gz++) {
        // Carve out main glowing neon avenue along gx === 0 and cross boulevard gz === 0
        if (gx === 0 || gz === 0) continue;
        const seed = Math.abs(Math.sin(gx * 12.9898 + gz * 78.233) * 43758.5453) % 1;
        const distCenter = Math.sqrt(gx * gx + gz * gz);
        if ((gx === -2 && gz === -1) || (gx === 2 && gz === 1)) continue;
        const baseH = distCenter < 2.8 ? 1.8 + seed * 3.8 : 0.7 + seed * 2.1;
        const w = 1.14 + seed * 0.28;
        const d = 1.14 + (((seed * 7) % 1) * 0.28);
        out.push({
          x: gx * 2.05,
          z: gz * 2.05,
          w,
          d,
          h: baseH,
          color: palette[Math.floor(seed * palette.length) % palette.length],
          hasCrown: baseH > 2.8,
          accentColor: accents[Math.floor(seed * 13) % accents.length],
        });
      }
    }
    return out;
  }, []);

  // Dramatic cinematic low-altitude 3D drone banking swoop -> sky-climb launch!
  const rotY = -0.52 + progress * 0.96;
  const tiltX = 0.04 + progress * 0.14;
  const bankZ = -0.11 + Math.sin(progress * Math.PI) * 0.22;
  const flyZ = -5.2 + progress * 9.2;
  const flyY = -1.35 - Math.max(0, progress - 0.74) * 4.6;
  const pulseZ = 4.5 - progress * 14.0;

  return (
    <group rotation={[tiltX, rotY, bankZ]} position={[0, flyY, flyZ]}>
      {/* Midnight Obsidian Architectural Ground Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color="#070B16" roughness={0.62} metalness={0.35} />
      </mesh>

      {/* Dark Emerald Illuminated Park Plazas */}
      {[
        [-4.1, -2.05],
        [4.1, 2.05],
      ].map(([px, pz], idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[px, 0.025, pz]}>
          <planeGeometry args={[1.72, 1.72]} />
          <meshStandardMaterial color="#113836" emissive="#0B2A2B" emissiveIntensity={0.6} roughness={0.8} />
        </mesh>
      ))}

      {/* Main Illuminated Electric Apple Maps Navigation Route Ribbon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[0.42, 32]} />
        <meshBasicMaterial color="#1892FF" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.042, 0]}>
        <planeGeometry args={[1.05, 32]} />
        <meshBasicMaterial color="#0A84FF" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, pulseZ]}>
        <planeGeometry args={[0.52, 3.6]} />
        <meshBasicMaterial color="#B8ECFF" transparent opacity={0.85} />
      </mesh>

      {/* Cross Boulevard with subtle champagne street glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[32, 0.48]} />
        <meshBasicMaterial color="#233254" transparent opacity={0.85} />
      </mesh>

      {/* 3D Extruded Dark-Glass Skyscrapers with Glowing Architectural Rooftop Trim */}
      {blocks.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.22}
              metalness={0.68}
            />
          </mesh>
          {/* Glowing Architectural Crown & Neon Rim Strip on Hero Skyscrapers */}
          {b.hasCrown && (
            <>
              <mesh position={[0, b.h + 0.16, 0]}>
                <boxGeometry args={[b.w * 0.7, 0.32, b.d * 0.7]} />
                <meshStandardMaterial color="#1B294B" roughness={0.18} metalness={0.78} />
              </mesh>
              <mesh position={[0, b.h + 0.34, 0]}>
                <boxGeometry args={[b.w * 0.72, 0.045, b.d * 0.72]} />
                <meshBasicMaterial color={b.accentColor} transparent opacity={0.85} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Glowing Apple Maps 3D Pulsing Sonar User Location Beacon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 1.8 - progress * 5.8]}>
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial color="#6CE0FF" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.075, 1.8 - progress * 5.8]}>
        <circleGeometry args={[1.05 + Math.sin(progress * 26) * 0.24, 32]} />
        <meshBasicMaterial color="#0A84FF" transparent opacity={0.42} />
      </mesh>
    </group>
  );
};

export const AppleMaps3DFlyover: React.FC<{ progress: number }> = ({ progress }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 7.6, 10.6], fov: 44 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#060A16"]} />
      <fog attach="fog" args={["#070B18", 10, 27]} />
      <hemisphereLight args={["#5DA8FF", "#0E1324", 0.95]} />
      <directionalLight position={[12, 18, 10]} intensity={2.1} color="#FFD7A6" />
      <directionalLight position={[-12, 12, -8]} intensity={1.65} color="#48B8FF" />
      <pointLight position={[0, 5, 2]} intensity={2.8} color="#289EFF" distance={18} />
      <AppleMapsCityMesh progress={progress} />
    </ThreeCanvas>
  );
};

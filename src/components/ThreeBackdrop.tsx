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
 * REAL THREE.JS 3D APPLE MAPS FLYOVER CITYSCAPE
 * Authentic Apple Maps Detailed City Experience (DCE) extruded architectural blocks,
 * glowing navigation route line, twilight alpine fog, and dynamic orbital flyover camera!
 */
interface CityBlock {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
  hasCrown: boolean;
}

const AppleMapsCityMesh: React.FC<{ progress: number }> = ({ progress }) => {
  const blocks = useMemo<CityBlock[]>(() => {
    const out: CityBlock[] = [];
    const palette = ["#E7ECF3", "#DCE4F0", "#CFD9E8", "#ECE7DF", "#D7E0EC"];
    for (let gx = -5; gx <= 5; gx++) {
      for (let gz = -5; gz <= 5; gz++) {
        // Carve out main glowing avenue along gx === 0 and cross street gz === 0
        if (gx === 0 || gz === 0) continue;
        // Deterministic pseudo-random architectural heights
        const seed = Math.abs(Math.sin(gx * 12.9898 + gz * 78.233) * 43758.5453) % 1;
        const distCenter = Math.sqrt(gx * gx + gz * gz);
        // Leave a calm Apple Maps park block at (-2, -1) and (2, 1)
        if ((gx === -2 && gz === -1) || (gx === 2 && gz === 1)) continue;
        const baseH = distCenter < 2.6 ? 1.4 + seed * 2.8 : 0.55 + seed * 1.65;
        const w = 1.12 + (seed * 0.28);
        const d = 1.12 + (((seed * 7) % 1) * 0.28);
        out.push({
          x: gx * 2.05,
          z: gz * 2.05,
          w,
          d,
          h: baseH,
          color: palette[Math.floor(seed * palette.length) % palette.length],
          hasCrown: baseH > 2.6,
        });
      }
    }
    return out;
  }, []);

  // Flyover orbital banking + graceful climb toward the sky on the exit!
  const rotY = -0.35 + progress * 0.58;
  const tiltX = 0.08 + progress * 0.06;
  const flyZ = -3.8 + progress * 6.4;
  const flyY = -1.1 - Math.max(0, progress - 0.72) * 3.8;

  return (
    <group rotation={[tiltX, rotY, -0.04 + progress * 0.06]} position={[0, flyY, flyZ]}>
      {/* Apple Maps Clean Architectural Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[44, 44]} />
        <meshStandardMaterial color="#C8D3E3" roughness={0.88} metalness={0.05} />
      </mesh>

      {/* Apple Maps Emerald Park Blocks */}
      {[
        [-4.1, -2.05],
        [4.1, 2.05],
      ].map(([px, pz], idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[px, 0.02, pz]}>
          <planeGeometry args={[1.68, 1.68]} />
          <meshStandardMaterial color="#B5DEC6" roughness={0.9} />
        </mesh>
      ))}

      {/* Main Illuminated Apple Maps Navigation Route Ribbon (Avenue + Turn!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <planeGeometry args={[0.42, 26]} />
        <meshBasicMaterial color="#0A84FF" transparent opacity={0.88} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
        <planeGeometry args={[0.76, 26]} />
        <meshBasicMaterial color="#66B2FF" transparent opacity={0.32} />
      </mesh>
      {/* Cross Boulevard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <planeGeometry args={[26, 0.56]} />
        <meshStandardMaterial color="#F2F6FC" roughness={0.7} />
      </mesh>

      {/* 3D Extruded Apple Maps Architectural Buildings */}
      {blocks.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.35}
              metalness={0.14}
            />
          </mesh>
          {/* Subtle rooftop architectural crown */}
          {b.hasCrown && (
            <mesh position={[0, b.h + 0.16, 0]}>
              <boxGeometry args={[b.w * 0.68, 0.32, b.d * 0.68]} />
              <meshStandardMaterial color="#F6F8FB" roughness={0.25} metalness={0.2} />
            </mesh>
          )}
        </group>
      ))}

      {/* Glowing Apple Maps 3D Pulsing User Location Beacon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 1.5 - progress * 4.5]}>
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial color="#0A84FF" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.065, 1.5 - progress * 4.5]}>
        <circleGeometry args={[0.78 + Math.sin(progress * 20) * 0.14, 32]} />
        <meshBasicMaterial color="#38A3FF" transparent opacity={0.35} />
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
      camera={{ position: [0, 8.2, 11.4], fov: 40 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#D9E3F0"]} />
      <fog attach="fog" args={["#DCE5F2", 11, 28]} />
      <hemisphereLight args={["#FFFFFF", "#9EB4D0", 1.15]} />
      <directionalLight position={[12, 18, 10]} intensity={1.35} color="#FFF7EA" />
      <directionalLight position={[-10, 10, -8]} intensity={0.55} color="#B8D4FF" />
      <AppleMapsCityMesh progress={progress} />
    </ThreeCanvas>
  );
};

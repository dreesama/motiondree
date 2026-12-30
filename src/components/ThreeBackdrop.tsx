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

    // Organic flowing mesh control points (Apple Music iOS 18 fluid shader)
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

    // Subtle luxury warmth & studio vignette
    float dist = length((uv - 0.5) * vec2(1.15, 1.0));
    col *= 1.05 - 0.38 * smoothstep(0.2, 0.95, dist);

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

/**
 * True WebGL Three.js Apple Music Live Mesh Gradient Shader
 */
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

/**
 * True WebGL Three.js Dark Studio Ambient Bokeh / Dust Motes for Scene 3
 */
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
    // Crisp soft radial bokeh disc texture so Three.js points render as optical circles (not squares!)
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
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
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

/**
 * Floating Warm Ember / Starlight Bokeh Dust for TTPD / loml scenes
 */
const EmberStarlightPoints: React.FC<{ time: number; tint?: string }> = ({
  time,
  tint = "#F6D99B",
}) => {
  const { positions, circleTex } = useMemo(() => {
    const count = 64;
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
        data[idx + 1] = 232;
        data[idx + 2] = 185;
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
          size={0.18}
          map={circleTex}
          color={tint}
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
};

/**
 * Combined Full-Bleed Sepia/Ash WebGL Fluid Shader + Floating Golden-Ember Starlight Stage
 */
export const StarlightWebGLStage: React.FC<{
  palette?: [string, string, string, string];
  emberTint?: string;
  timeOffset?: number;
}> = ({
  palette = ["#231E1B", "#4A3B31", "#141214", "#6E5543"],
  emberTint = "#F6D99B",
  timeOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const time = frame / fps + timeOffset;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <AppleMusicWebGLMesh palette={palette} timeOffset={timeOffset} />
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

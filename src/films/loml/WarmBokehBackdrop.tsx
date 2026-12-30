import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * 100% Deterministic, Zero-WebGL-Flicker Warm Editorial Bokeh Backdrop
 * Replaces heavy overlapping WebGL canvases with native GPU-composited radial gradients
 * and smoothly drifting circular bokeh orbs so every single frame is rock-solid and consistent.
 */
interface Orb {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  phase: number;
  opacity: number;
}

export const WarmBokehBackdrop: React.FC<{
  S: number;
  variant?: "sepia" | "ember" | "dusk";
  timeOffset?: number;
}> = ({ S, variant = "sepia", timeOffset = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / 60 + timeOffset;

  const orbs = useMemo<Orb[]>(() => {
    const arr: Orb[] = [];
    for (let i = 0; i < 28; i++) {
      const s1 = Math.abs(Math.sin(i * 12.9898 + 4.1414) * 43758.5453) % 1;
      const s2 = Math.abs(Math.sin(i * 78.233 + 1.618) * 28471.3123) % 1;
      const s3 = Math.abs(Math.sin(i * 45.164 + 7.21) * 19384.9182) % 1;
      arr.push({
        x: 6 + s1 * 88,
        y: 8 + s2 * 84,
        size: 10 + s3 * 30,
        speedX: 0.22 + s1 * 0.28,
        speedY: 0.18 + s2 * 0.24,
        phase: i * 1.37,
        opacity: 0.08 + s3 * 0.18,
      });
    }
    return arr;
  }, []);

  const bgGradient =
    variant === "ember"
      ? "radial-gradient(ellipse 72% 62% at 50% 42%, #3A251B 0%, #1B1514 55%, #0A090B 100%)"
      : variant === "dusk"
      ? "radial-gradient(ellipse 68% 60% at 24% 26%, #362D28 0%, transparent 62%), radial-gradient(ellipse 60% 60% at 80% 30%, #4A3930 0%, transparent 58%), linear-gradient(145deg, #0D0D10 0%, #181617 52%, #0C0C10 100%)"
      : "radial-gradient(ellipse 74% 66% at 50% 46%, #2C241E 0%, #151211 56%, #08080A 100%)";

  const orbColor =
    variant === "ember" ? "rgba(246, 206, 146, 1)" : "rgba(235, 212, 178, 1)";

  return (
    <AbsoluteFill style={{ background: bgGradient, overflow: "hidden", pointerEvents: "none" }}>
      {orbs.map((o, idx) => {
        const dx = Math.sin(t * o.speedX + o.phase) * 26 * S;
        const dy = Math.cos(t * o.speedY + o.phase) * 20 * S;
        const sz = o.size * S;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: sz,
              height: sz,
              borderRadius: "50%",
              opacity: o.opacity,
              background: `radial-gradient(circle, ${orbColor} 0%, rgba(235, 212, 178, 0) 70%)`,
              transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

import React from "react";
import {
  AbsoluteFill,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { CURVES, easeRange } from "../../lib/motion";
import { getContinuousMoodColors } from "./cameraTrack";

/**
 * Square-canvas scaling helper:
 * - Standard 4K Square (2160x2160): logical viewport is 1080x1080 -> S = 2.0
 * - Overscan 4K Fisheye Pipeline (2760x2760): logical frame is 1380x1380
 *   (central 1080x1080 safe viewport + 150px bleed per side) -> S = 2.0!
 * Every single pixel renders at true native 4K retina density with ZERO upscaling.
 */
export function getSquareScale(width: number, height: number): number {
  const minSide = Math.min(width, height);
  if (width === 2760 && height === 2760) return 2.0;
  if (width === 1380 && height === 1380) return 1.0;
  return minSide / 1080;
}

/**
 * Emotional Apple Music / iOS Word-by-Word Illumination
 * Smooth continuous interpolateColors + gentle emotional white halation glow
 * and subtle 1.5% breath lift as each word sings (ZERO 1-frame snap!).
 */
export const LyricSpan: React.FC<{
  frame: number;
  startFrame: number;
  duration?: number;
  dimColor?: string;
  activeColor?: string;
  S?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  frame,
  startFrame,
  duration = 16,
  dimColor = "rgba(255, 255, 255, 0.34)",
  activeColor = "#FFFFFF",
  S = 2,
  children,
  style,
}) => {
  const p = easeRange(
    frame,
    [startFrame, startFrame + Math.max(14, duration)],
    [0, 1],
    CURVES.cinematicEase
  );
  const color = interpolateColors(p, [0, 1], [dimColor, activeColor]);
  const glowCurve = Math.pow(p, 1.25);
  const coreGlowAlpha = (glowCurve * 0.16).toFixed(3);
  const outerGlowAlpha = (glowCurve * 0.24).toFixed(3);
  const scale = 0.992 + p * 0.008;

  return (
    <span
      style={{
        display: "inline-block",
        color,
        transform: `translateY(${((1 - p) * 1.6 * (S / 2)).toFixed(2)}px) scale(${scale.toFixed(4)})`,
        textShadow:
          p > 0.001
            ? `0 0 ${(5 * S).toFixed(1)}px rgba(255, 255, 255, ${coreGlowAlpha}), 0 0 ${(16 * S).toFixed(1)}px rgba(255, 255, 255, ${outerGlowAlpha})`
            : "none",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/**
 * Continuous Full-Canvas Ambient Glass Mood Backdrop
 * Smoothly morphs rich Apple dark-room tones across all 10 apps with ZERO transition seams.
 */
export const ContinuousMoodBackdrop: React.FC<{ S: number }> = ({ S }) => {
  const frame = useCurrentFrame();
  const { top, mid, bottom } = getContinuousMoodColors(frame);
  const pulse = Math.sin(frame * 0.028) * 3;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${88 + pulse}% ${80 + pulse}% at 50% 34%, ${top} 0%, ${mid} 52%, ${bottom} 100%)`,
        pointerEvents: "none",
      }}
    >
      {/* Soft warm atmospheric depth vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 46%, rgba(4, 2, 8, 0.52) 100%)",
          boxShadow: `inset 0 0 ${140 * S}px rgba(0, 0, 0, 0.34)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Signature Dreamy Diagonal Volumetric Glass Light Shafts
 * Matches the reference edit's iconic ~-30deg angled frosted glass light streaks
 * spanning continuously across all 10 screens with subtle camera parallax!
 */
export const VolumetricGlassShafts: React.FC<{
  S: number;
  camX: number;
  camY: number;
}> = ({ S, camX, camY }) => {
  const frame = useCurrentFrame();
  // 100% continuous smooth optical parallax tied gently to camera travel (ZERO modulo wrap jumps!)
  const parallax = Math.sin((camX * 0.7 + camY * 0.5) * 0.0014) * 52;
  const breath = Math.sin(frame * 0.018) * 14;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        overflow: "hidden",
        mixBlendMode: "screen",
      }}
    >
      {/* Primary soft left-center volumetric shaft */}
      <div
        style={{
          position: "absolute",
          left: "16%",
          top: "-35%",
          width: 280 * S,
          height: "175%",
          transform: `translateX(${(parallax * 0.4 + breath) * S}px) rotate(-29deg)`,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.025) 24%, rgba(255,255,255,0.095) 50%, rgba(255,255,255,0.025) 76%, transparent 100%)",
          filter: `blur(${30 * S}px)`,
        }}
      />
      {/* Secondary soft diffused glass reflection band */}
      <div
        style={{
          position: "absolute",
          left: "27%",
          top: "-35%",
          width: 115 * S,
          height: "175%",
          transform: `translateX(${(parallax * 0.65 - breath * 0.5) * S}px) rotate(-29deg)`,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.02) 24%, rgba(255,255,255,0.080) 50%, rgba(255,255,255,0.02) 76%, transparent 100%)",
          filter: `blur(${30 * S}px)`,
        }}
      />
      {/* Soft right-side ambient shaft */}
      <div
        style={{
          position: "absolute",
          right: "12%",
          top: "-35%",
          width: 240 * S,
          height: "175%",
          transform: `translateX(${(-parallax * 0.35 + breath * 0.7) * S}px) rotate(-29deg)`,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.018) 26%, rgba(255,255,255,0.070) 50%, rgba(255,255,255,0.018) 74%, transparent 100%)",
          filter: `blur(${30 * S}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Refined iOS Frosted Glass Panel (exact matte translucent look from reference)
 */
export const IosGlassBox: React.FC<{
  S: number;
  radius?: number;
  tint?: string;
  borderAlpha?: number;
  blur?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  S,
  radius = 28,
  tint = "rgba(255, 255, 255, 0.11)",
  borderAlpha = 0.26,
  blur = 22,
  style,
  children,
}) => (
  <div
    style={{
      borderRadius: radius * S,
      background: tint,
      backdropFilter: `blur(${blur * S}px) saturate(150%)`,
      WebkitBackdropFilter: `blur(${blur * S}px) saturate(150%)`,
      border: `${Math.max(1, 1.3 * S)}px solid rgba(255, 255, 255, ${borderAlpha})`,
      boxShadow: `0 ${16 * S}px ${44 * S}px rgba(0, 0, 0, 0.26), inset 0 ${1 * S}px 0 rgba(255, 255, 255, 0.28)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Clean translucent circular iOS header button (<, ..., v) matching reference chrome
 */
export const IosCircleBtn: React.FC<{
  S: number;
  size?: number;
  children: React.ReactNode;
}> = ({ S, size = 44, children }) => (
  <div
    style={{
      width: size * S,
      height: size * S,
      borderRadius: "50%",
      background: "rgba(255, 255, 255, 0.12)",
      border: `${1 * S}px solid rgba(255, 255, 255, 0.20)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "rgba(255, 255, 255, 0.85)",
    }}
  >
    {children}
  </div>
);

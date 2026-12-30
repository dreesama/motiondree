import React from "react";
import { AbsoluteFill, continueRender, delayRender, interpolateColors, staticFile } from "remotion";
import { FONTS } from "../../lib/motion";
import { HK_TOTAL_FRAMES } from "./config";

// Load tiny 13 KB local Traditional Chinese WOFF2 subsets once (ZERO network calls, instant 1ms load!)
let hkFontsLoaded = false;
export function ensureHkFonts(): void {
  if (hkFontsLoaded || typeof document === "undefined" || typeof FontFace === "undefined") {
    return;
  }
  hkFontsLoaded = true;
  const handle = delayRender("Loading local HK Noto TC fonts");
  Promise.all([
    new FontFace("NotoSerifTCHK", `url(${staticFile("fonts/NotoSerifTC-HK.woff2")}) format("woff2")`, {
      weight: "400 700",
    }).load(),
    new FontFace("NotoSansTCHK", `url(${staticFile("fonts/NotoSansTC-HK.woff2")}) format("woff2")`, {
      weight: "400 700",
    }).load(),
  ])
    .then((faces) => {
      faces.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch(() => {
      continueRender(handle);
    });
}

export const HK_FONTS = {
  serifTC: `"NotoSerifTCHK", "Songti TC", "PMingLiU", ${FONTS.editorialSerif}`,
  sansTC: `"NotoSansTCHK", "PingFang TC", "Microsoft JhengHei", ${FONTS.sfText}`,
  display: FONTS.sfDisplay,
  text: FONTS.sfText,
  editorial: FONTS.editorialSerif,
};

/**
 * 4:3 Cinema scaling helper (logical 1440x1080 -> S = 2.0 at 2880x2160 4K!)
 */
export function getHkScale(width: number, height: number): number {
  return Math.min(width / 1440, height / 1080);
}

/**
 * True C2-continuous quintic smootherstep (0 velocity AND 0 acceleration at both endpoints!)
 */
export function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

export function smoothRange(frame: number, a: number, b: number): number {
  if (b <= a) return frame >= b ? 1 : 0;
  return smootherstep((frame - a) / (b - a));
}

/**
 * Exact integer-harmonic periodic angle over the full 2092-frame loop:
 * Guarantees sin/cos values at frame === HK_TOTAL_FRAMES are 100.000% identical to frame === 0!
 */
export function loopAngle(frame: number, cycles: number): number {
  return 2 * Math.PI * cycles * (frame / HK_TOTAL_FRAMES);
}

/**
 * Smooth periodic organic camera drift (returns to EXACT (0, 0, 0) at frame 0 and frame 2092!)
 */
export function loopBreath(frame: number, amp = 1) {
  const a1 = loopAngle(frame, 5);
  const a2 = loopAngle(frame, 3);
  return {
    x: Math.sin(a1) * 5.5 * amp,
    y: (Math.cos(a2) - 1) * 3.5 * amp,
    rz: Math.sin(a2) * 0.35 * amp,
  };
}

/**
 * Emotional CineStill 800T Word/Phrase Illumination (continuous interpolateColors, ZERO 1-frame snap!)
 */
export const HkLyricSpan: React.FC<{
  frame: number;
  startFrame: number;
  duration?: number;
  dimColor?: string;
  activeColor?: string;
  glowColor?: string;
  S: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  frame,
  startFrame,
  duration = 28,
  dimColor = "rgba(242, 232, 214, 0.28)",
  activeColor = "#FFF9F0",
  glowColor = "rgba(255, 224, 178, 0.40)",
  S,
  children,
  style,
}) => {
  const p = smoothRange(frame, startFrame, startFrame + duration);
  const color = interpolateColors(p, [0, 1], [dimColor, activeColor]);
  return (
    <span
      style={{
        display: "inline-block",
        color,
        transform: `translateY(${((1 - p) * 3 * S).toFixed(2)}px)`,
        textShadow:
          p > 0.02
            ? `0 0 ${(22 * S * p).toFixed(1)}px ${glowColor}`
            : "none",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/**
 * Tactile Apple Spatial Obsidian-Emerald Cinema Glass Frame
 */
export const HkGlassFrame: React.FC<{
  S: number;
  radius?: number;
  tint?: string;
  borderColor?: string;
  blur?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  S,
  radius = 22,
  tint = "rgba(8, 17, 16, 0.48)",
  borderColor = "rgba(255, 240, 216, 0.22)",
  blur = 20,
  style,
  children,
}) => (
  <div
    style={{
      borderRadius: radius * S,
      background: tint,
      backdropFilter: `blur(${blur * S}px) saturate(140%)`,
      WebkitBackdropFilter: `blur(${blur * S}px) saturate(140%)`,
      border: `${Math.max(1, 1.2 * S)}px solid ${borderColor}`,
      boxShadow: `0 ${26 * S}px ${68 * S}px rgba(0, 0, 0, 0.54), inset 0 ${1 * S}px 0 rgba(255, 244, 224, 0.22)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Wong Kar-wai × CineStill 800T Portrait Color Harmony Overlay:
 * Gently harmonizes editorial Go Youn-jung portraits into the midnight Hong Kong tungsten-emerald grade
 * while preserving natural radiant skin tones!
 */
export const HkFilmGradeOverlay: React.FC<{ warmth?: number }> = ({
  warmth = 0.12,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      background: `linear-gradient(155deg, rgba(16, 78, 66, 0.16) 0%, rgba(255, 186, 118, ${warmth}) 54%, rgba(10, 26, 28, 0.26) 100%)`,
      mixBlendMode: "soft-light",
    }}
  />
);

/**
 * 100% Periodic Midnight Hong Kong Rain-Streaked Glass Overlay
 * Every rain streak travels an exact integer number of full canvas heights across HK_TOTAL_FRAMES,
 * guaranteeing pixel-exact seamless infinite looping at frame 0 <-> frame 2092!
 */
const RAIN_DROPS = Array.from({ length: 34 }, (_, i) => {
  const seed = (i * 7919 + 104729) % 1000;
  return {
    xPct: (seed * 0.1) % 100,
    yOff: ((i * 317) % 100) / 100,
    cycles: 4 + (i % 5), // Exact integer vertical cycles per full 34.87s loop!
    len: 36 + (i % 5) * 22,
    width: 1.1 + (i % 3) * 0.45,
    alpha: 0.08 + (i % 4) * 0.035,
    tint: i % 3 === 0 ? "rgba(255, 218, 174," : "rgba(182, 236, 224,",
  };
});

export const HkPeriodicRainOverlay: React.FC<{ S: number; frame: number }> = ({
  S,
  frame,
}) => {
  const u = frame / HK_TOTAL_FRAMES;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {RAIN_DROPS.map((d, i) => {
        // Exact modulo-1 periodic wrap -> frame=0 and frame=2092 produce IDENTICAL yPct!
        const yFrac = (d.yOff + u * d.cycles) % 1;
        const yPx = (yFrac * 1240 - 120) * S;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${d.xPct.toFixed(2)}%`,
              top: 0,
              width: d.width * S,
              height: d.len * S,
              borderRadius: 99 * S,
              transform: `translate3d(0, ${yPx.toFixed(2)}px, 0) rotate(4deg)`,
              background: `linear-gradient(180deg, ${d.tint} 0) 0%, ${d.tint} ${d.alpha}) 65%, ${d.tint} ${(d.alpha * 1.45).toFixed(3)}) 100%)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Delicate 35mm CineStill 800T Warm Amber-Jade Optical Transition Light-Sweep
 * Gently breathes across chapter transition boundaries (zero blinding flash, zero neon glare!)
 */
export const HkOpticalTransitionGlow: React.FC<{
  S: number;
  frame: number;
  centers: readonly number[];
}> = ({ S, frame, centers }) => {
  let peak = 0;
  let dir = 0;
  for (let i = 0; i < centers.length; i++) {
    const dist = Math.abs(frame - centers[i]);
    if (dist < 46) {
      const p = 0.5 + 0.5 * Math.cos((Math.PI * dist) / 46);
      if (p > peak) {
        peak = p;
        dir = (frame - centers[i]) / 46;
      }
    }
  }
  if (peak <= 0.005) return null;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        mixBlendMode: "screen",
        opacity: peak * 0.22,
        background: `radial-gradient(ellipse 60% 85% at ${(50 + dir * 32).toFixed(1)}% 48%, rgba(255, 174, 102, 0.52) 0%, rgba(208, 72, 68, 0.22) 45%, transparent 78%)`,
        filter: `blur(${26 * S}px)`,
      }}
    />
  );
};

import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { CURVES, easeRange, FONTS } from "../../lib/motion";
import { DEDICATED_TIMELINE, DedicatedConfig } from "./config";

/**
 * Square-canvas scaling helper:
 * Logical design canvas is 1080x1080 (1:1 Square).
 * At 4K Square (2160x2160), S = 2.0 for native retina vector rasterization.
 */
export function getSquareScale(width: number, height: number): number {
  return Math.min(width / 1080, height / 1080);
}

/**
 * Authentic Apple Music / iOS Word-by-Word Smooth Lyric Illumination
 * Uses continuous interpolateColors (ZERO 1-frame color snap, ZERO exaggerated glow!)
 */
export const LyricSpan: React.FC<{
  frame: number;
  startFrame: number;
  duration?: number;
  dimColor?: string;
  activeColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  frame,
  startFrame,
  duration = 14,
  dimColor = "rgba(255, 255, 255, 0.36)",
  activeColor = "#FFFFFF",
  children,
  style,
}) => {
  const p = easeRange(frame, [startFrame, startFrame + duration], [0, 1], CURVES.appleGlide);
  const color = interpolateColors(p, [0, 1], [dimColor, activeColor]);
  return (
    <span
      style={{
        display: "inline-block",
        color,
        transform: `translateY(${((1 - p) * 2).toFixed(2)}px)`,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/**
 * 100% Deterministic, Zero-WebGL-Flicker Apple Tinted Glass Mood Backdrop
 * Mirrors the reference edit's warm plum, ocean-teal, cobalt, mocha, sapphire, and berry-rose
 * Apple glass palettes with subtle soft diagonal glass light shafts (zero exaggerated glare!).
 */
export const AppleMoodBackdrop: React.FC<{
  S: number;
  topColor: string;
  midColor: string;
  bottomColor: string;
  beamColor?: string;
  beamShift?: number;
}> = ({
  S,
  topColor,
  midColor,
  bottomColor,
  beamColor = "rgba(255, 255, 255, 0.08)",
  beamShift = 0,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.03 + beamShift) * 22 * S;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 85% 75% at 50% 24%, ${topColor} 0%, ${midColor} 54%, ${bottomColor} 100%)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle diagonal glass refraction light shaft matching reference */}
      <div
        style={{
          position: "absolute",
          left: -180 * S + drift,
          top: -220 * S,
          width: 440 * S,
          height: 1600 * S,
          transform: "rotate(-26deg)",
          background: `linear-gradient(90deg, transparent 0%, ${beamColor} 50%, transparent 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120 * S - drift * 0.7,
          top: -160 * S,
          width: 340 * S,
          height: 1500 * S,
          transform: "rotate(-26deg)",
          background: `linear-gradient(90deg, transparent 0%, ${beamColor} 50%, transparent 100%)`,
          opacity: 0.65,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Clean matte Apple frosted glass panel (zero exaggerated glow!)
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
  tint = "rgba(255, 255, 255, 0.12)",
  borderAlpha = 0.24,
  blur = 28,
  style,
  children,
}) => (
  <div
    style={{
      borderRadius: radius * S,
      background: tint,
      backdropFilter: `blur(${blur * S}px) saturate(165%)`,
      WebkitBackdropFilter: `blur(${blur * S}px) saturate(165%)`,
      border: `${Math.max(1, 1.2 * S)}px solid rgba(255, 255, 255, ${borderAlpha})`,
      boxShadow: `0 ${18 * S}px ${48 * S}px rgba(0, 0, 0, 0.28), inset 0 ${1 * S}px 0 rgba(255, 255, 255, 0.26)`,
      ...style,
    }}
  >
    {children}
  </div>
);

function smoothWin(f: number, a: number, b: number, c: number, d: number): number {
  const ease = Easing.inOut(Easing.cubic);
  return easeRange(f, [a, b], [0, 1], ease) * easeRange(f, [c, d], [1, 0], ease);
}

/**
 * Compact Sleek Apple Dynamic Island synced to all 10 iOS Apps in the edit!
 * Zero exaggerated glow, 100% continuous width/height/opacity morphing.
 */
export const DedicatedIsland: React.FC<{ config: DedicatedConfig; S: number }> = ({
  S,
}) => {
  const frame = useCurrentFrame();
  const t = DEDICATED_TIMELINE;

  const wCall = smoothWin(frame, 0, 12, t.s2.from - 4, t.s2.from + 10);
  const wMemo = smoothWin(frame, t.s2.from - 4, t.s2.from + 10, t.s3.from - 4, t.s3.from + 10);
  const wMaps = smoothWin(frame, t.s3.from - 4, t.s3.from + 10, t.s4.from - 4, t.s4.from + 10);
  const wDrive = smoothWin(frame, t.s4.from - 4, t.s4.from + 10, t.s5.from - 4, t.s5.from + 10);
  const wCard = smoothWin(frame, t.s5.from - 4, t.s5.from + 10, t.s7.from - 4, t.s7.from + 10);
  const wNote = smoothWin(frame, t.s7.from - 4, t.s7.from + 10, t.s9.from - 4, t.s9.from + 10);
  const wMusic = smoothWin(frame, t.s9.from - 4, t.s9.from + 10, 1236, 1256);

  const active = Math.min(1, wCall + wMemo + wMaps + wDrive + wCard + wNote + wMusic);
  const wIdle = Math.max(0, 1 - active);

  const pillW =
    wIdle * 150 +
    wCall * 255 +
    wMemo * 245 +
    wMaps * 248 +
    wDrive * 238 +
    wCard * 228 +
    wNote * 248 +
    wMusic * 255;

  const pillH = 34 + active * 5;
  const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.2));

  return (
    <div
      style={{
        position: "absolute",
        top: 14 * S,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 90,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          width: pillW * S,
          height: pillH * S,
          borderRadius: 999 * S,
          background: "#050507",
          border: `${1 * S}px solid rgba(255, 255, 255, 0.14)`,
          boxShadow: `0 ${10 * S}px ${28 * S}px rgba(0, 0, 0, 0.42)`,
          overflow: "hidden",
        }}
      >
        {/* S1: FaceTime Audio Call Active */}
        <div style={{ position: "absolute", inset: 0, opacity: wCall, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#30D158" }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>00:52</span>
          </div>
          <div style={{ display: "flex", gap: 2.5 * S, alignItems: "center" }}>
            {[0.5, 1, 0.7, 0.9, 0.45].map((h, i) => (
              <div key={i} style={{ width: 2.5 * S, height: (5 + h * 10 * (0.6 + 0.4 * Math.sin(frame * 0.3 + i))) * S, borderRadius: 2 * S, background: "#30D158" }} />
            ))}
          </div>
        </div>

        {/* S2: Voice Memos Recording */}
        <div style={{ position: "absolute", inset: 0, opacity: wMemo, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#FF453A", opacity: pulse }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>Voice Memo</span>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 600, color: "#FF6961", fontVariantNumeric: "tabular-nums" }}>
            00:53
          </span>
        </div>

        {/* S3: Apple Maps Directions Live ETA */}
        <div style={{ position: "absolute", inset: 0, opacity: wMaps, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <svg width={13 * S} height={13 * S} viewBox="0 0 24 24" fill="none" stroke="#38B6FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 10 20 15 15 20" />
              <path d="M4 4v7a4 4 0 0 0 4 4h12" />
            </svg>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>4.2 km</span>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 700, color: "#30D158" }}>9 min</span>
        </div>

        {/* S4: Driving Focus Active */}
        <div style={{ position: "absolute", inset: 0, opacity: wDrive, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <svg width={13 * S} height={13 * S} viewBox="0 0 24 24" fill="#64D2FF">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>Driving</span>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 600, color: "#64D2FF" }}>Focus On</span>
        </div>

        {/* S5-S6: Contacts / Calendar */}
        <div style={{ position: "absolute", inset: 0, opacity: wCard, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>Tue 22</span>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 600, color: "#FF6B8A" }}>Schedule</span>
        </div>

        {/* S7-S8: Notes / Audio Message */}
        <div style={{ position: "absolute", inset: 0, opacity: wNote, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <div style={{ width: 7 * S, height: 7 * S, borderRadius: "50%", background: "#0A84FF" }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>11:48 PM</span>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 600, color: "rgba(255,255,255,0.62)" }}>iCloud</span>
        </div>

        {/* S9-S10: Apple Music Dedicated */}
        <div style={{ position: "absolute", inset: 0, opacity: wMusic, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${15 * S}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#FF375F" }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "#FFFFFF" }}>For You</span>
          </div>
          <div style={{ display: "flex", gap: 2.5 * S, alignItems: "center" }}>
            {[0.6, 1, 0.75, 0.9].map((h, i) => (
              <div key={i} style={{ width: 2.5 * S, height: (4 + h * 10 * (0.55 + 0.45 * Math.sin(frame * 0.28 + i * 1.3))) * S, borderRadius: 2 * S, background: "#FF375F" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

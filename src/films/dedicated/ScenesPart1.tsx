import React from "react";
import {
  Img,
  interpolateColors,
  staticFile,
} from "remotion";
import { DedicatedConfig, WORLD_POSITIONS } from "./config";
import { CURVES, easeRange, FONTS } from "../../lib/motion";
import { IosCircleBtn, IosGlassBox, LyricSpan } from "./SharedUI";
import { getAudioEnergy } from "./audioEnvelope";

export interface WorldTileProps {
  config: DedicatedConfig;
  frame: number; // Global 60fps composition frame (0..1260)
  S: number;
}

/**
 * Helper to place a 1080x1080 logical iOS App Screen centered at its world (x, y) coordinate.
 */
const WorldTile: React.FC<{
  worldX: number;
  worldY: number;
  S: number;
  children: React.ReactNode;
}> = ({ worldX, worldY, S, children }) => (
  <div
    style={{
      position: "absolute",
      left: (worldX - 540) * S,
      top: (worldY - 540) * S,
      width: 1080 * S,
      height: 1080 * S,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      boxSizing: "border-box",
    }}
  >
    {children}
  </div>
);

/**
 * SCENE 1 (00.00s -> 01.85s): iOS FACETIME AUDIO — World (0, 0)
 * 3 concentric pulsing call ripple rings around Baek Song-min's circular portrait +
 * soft glowing word-by-word lyrics ("All the love / I'm giving") + bottom FaceTime glass dock.
 */
export const Tile1FaceTime: React.FC<WorldTileProps> = ({ config, frame, S }) => {
  const energy = getAudioEnergy(frame);
  const pulseA = (frame * 0.018) % 1;
  const pulseB = (frame * 0.018 + 0.33) % 1;
  const pulseC = (frame * 0.018 + 0.66) % 1;
  const energyBoost = 0.82 + energy * 0.48;

  return (
    <WorldTile worldX={WORLD_POSITIONS.s1.x} worldY={WORLD_POSITIONS.s1.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${58 * S}px ${48 * S}px ${68 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top FaceTime Audio Header */}
        <div
          style={{
            fontFamily: FONTS.sfText,
            fontSize: 23 * S,
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.78)",
            letterSpacing: 0.3 * S,
          }}
        >
          FaceTime Audio
        </div>

        {/* Center Pulsing Concentric Ripple Rings + Circular Portrait + Lyrics */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44 * S,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 340 * S,
              height: 340 * S,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* 3 Concentric Expanding Emotional FaceTime Pulse Rings driven by track energy */}
            {[pulseA, pulseB, pulseC].map((p, idx) => {
              const size = (324 + p * (204 + energy * 26)) * S;
              const alpha = Math.sin(p * Math.PI) * (0.22 + energy * 0.14);
              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    width: size,
                    height: size,
                    borderRadius: "50%",
                    border: `${(1.6 + energy * 0.6) * S}px solid rgba(255, 215, 230, ${alpha.toFixed(3)})`,
                    boxShadow: `0 0 ${16 * energyBoost * S}px rgba(255, 190, 215, ${(alpha * 0.52).toFixed(3)})`,
                  }}
                />
              );
            })}

            {/* Translucent Outer Halo Ring */}
            <div
              style={{
                position: "absolute",
                width: (356 + energy * 8) * S,
                height: (356 + energy * 8) * S,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(255, 255, 255, ${(0.03 + energy * 0.04).toFixed(3)}) 62%, rgba(255, 215, 230, 0.08) 100%)`,
                border: `${1 * S}px solid rgba(255, 255, 255, ${(0.14 + energy * 0.08).toFixed(3)})`,
              }}
            />

            {/* Circular Glass Portrait Frame with Refined Thin Translucent Halo */}
            <div
              style={{
                position: "relative",
                width: 316 * S,
                height: 316 * S,
                borderRadius: "50%",
                padding: 4.5 * S,
                background: "linear-gradient(145deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 55%, rgba(255, 210, 225, 0.18) 100%)",
                border: `${1.2 * S}px solid rgba(255, 255, 255, 0.36)`,
                boxShadow: `0 ${18 * S}px ${52 * S}px rgba(0, 0, 0, 0.36), inset 0 0 ${10 * S}px rgba(255, 255, 255, 0.18)`,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile(config.photos.facetime)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 18%",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Word-by-Word Glowing Lyrics */}
          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.sfDisplay,
              fontSize: 70 * S,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: -1.6 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={2} duration={10} S={S}>All</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={16} duration={10} S={S}>the</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={32} duration={12} S={S}>love</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={54} duration={12} S={S}>I&apos;m</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={68} duration={14} S={S}>giving</LyricSpan>
            </div>
          </div>
        </div>

        {/* Bottom Authentic FaceTime Audio Control Pill */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(255, 255, 255, 0.11)"
          borderAlpha={0.22}
          style={{
            padding: `${13 * S}px ${20 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 20 * S,
          }}
        >
          <div style={{ width: 58 * S, height: 58 * S, borderRadius: "50%", background: "rgba(255,255,255,0.11)", border: `${0.8 * S}px solid rgba(255,255,255,0.12)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
          </div>
          <div style={{ width: 58 * S, height: 58 * S, borderRadius: "50%", background: "rgba(255,255,255,0.11)", border: `${0.8 * S}px solid rgba(255,255,255,0.12)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 8-6 4 6 4V8Z" />
              <rect x="2" y="6" width="14" height="12" rx="2" />
            </svg>
          </div>
          <div style={{ width: 58 * S, height: 58 * S, borderRadius: "50%", background: "rgba(255,255,255,0.11)", border: `${0.8 * S}px solid rgba(255,255,255,0.12)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          </div>
          <div
            style={{
              width: 88 * S,
              height: 58 * S,
              borderRadius: 999 * S,
              background: "#FF3B30",
              boxShadow: `0 0 ${22 * S}px rgba(255, 59, 48, 0.46)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
            </svg>
          </div>
        </IosGlassBox>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 2 (02.10s -> 03.85s): iOS VOICE MEMOS — World (0, 1220)
 * Live centisecond counter (00:00.55 -> 00:02.38), dense 84-bar fine crimson waveform
 * with moving crisp white vertical playhead, bold lyrics, and giant Stop circle button!
 */
export const Tile2VoiceMemos: React.FC<WorldTileProps> = ({ frame, S }) => {
  const local = Math.max(0, frame - 120);
  const elapsedSec = 0.55 + local / 60;
  const wholeSec = Math.floor(elapsedSec);
  const centis = Math.floor((elapsedSec - wholeSec) * 100);
  const timeLabel = `00:${String(wholeSec).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;

  const liveEnergy = getAudioEnergy(frame);
  // Playhead glides smoothly left -> right across the fine crimson waveform
  const playheadPct = easeRange(frame, [122, 236], [18, 78], CURVES.cinematicEase);

  const barCount = 84;
  const bars = Array.from({ length: barCount }, (_, i) => {
    const u = i / (barCount - 1);
    // Real ref_min.mp3 vocal energy across S2 window (120..240f) + smooth deterministic harmonic contour
    const trackSample = getAudioEnergy(120 + u * 120);
    const env = Math.sin(u * Math.PI);
    const harmonic = 0.42 + 0.58 * Math.abs(Math.sin(i * 0.78 + frame * 0.05) * Math.cos(i * 0.34 - frame * 0.03));
    const energyShape = (0.36 + 0.64 * trackSample) * (0.86 + 0.24 * liveEnergy);
    return Math.max(0.07, Math.min(1, energyShape * harmonic * (0.32 + 0.68 * env)));
  });

  return (
    <WorldTile worldX={WORLD_POSITIONS.s2.x} worldY={WORLD_POSITIONS.s2.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${64 * S}px ${48 * S}px ${64 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top Header + Live Dense Crimson Waveform + Crisp White Vertical Playhead */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6 * S,
          }}
        >
          <div style={{ fontFamily: FONTS.sfText, fontSize: 21 * S, fontWeight: 500, color: "rgba(255,255,255,0.64)" }}>
            Voice Memos
          </div>
          <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 32 * S, fontWeight: 600, color: "#FFFFFF", marginTop: 2 * S }}>
            New Recording
          </div>
          <div
            style={{
              fontFamily: FONTS.sfText,
              fontSize: 22 * S,
              fontWeight: 500,
              color: "rgba(255, 226, 232, 0.74)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {timeLabel}
          </div>

          <div
            style={{
              position: "relative",
              width: "100%",
              height: 168 * S,
              marginTop: 14 * S,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 3.5 * S,
              padding: `0 ${6 * S}px`,
              boxSizing: "border-box",
            }}
          >
            {/* Subtle iOS Voice Memos Center Baseline Hairline */}
            <div
              style={{
                position: "absolute",
                left: 6 * S,
                right: 6 * S,
                top: "50%",
                height: 1.2 * S,
                transform: "translateY(-50%)",
                background: "rgba(255, 255, 255, 0.16)",
                pointerEvents: "none",
              }}
            />

            {bars.map((v, i) => {
              const barPct = (i / barCount) * 100;
              const passed = barPct <= playheadPct;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${Math.round(10 + v * 144) * S}px`,
                    borderRadius: 99 * S,
                    background: passed ? "#FF3B5C" : "rgba(255, 130, 152, 0.54)",
                    boxShadow: passed ? `0 0 ${7 * S}px rgba(255, 59, 92, 0.42)` : "none",
                  }}
                />
              );
            })}
            {/* Crisp White Vertical Playhead Line + Authentic Top/Bottom Handle Dots */}
            <div
              style={{
                position: "absolute",
                left: `${playheadPct.toFixed(2)}%`,
                top: 4 * S,
                bottom: 4 * S,
                width: 2.6 * S,
                transform: "translateX(-50%)",
                borderRadius: 2 * S,
                background: "#FFFFFF",
                boxShadow: `0 0 ${12 * S}px rgba(255,255,255,0.75)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -4 * S,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 9 * S,
                  height: 9 * S,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  boxShadow: `0 0 ${8 * S}px rgba(255,255,255,0.85)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: -4 * S,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 9 * S,
                  height: 9 * S,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  boxShadow: `0 0 ${8 * S}px rgba(255,255,255,0.85)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Center Word-by-Word Lyrics ("Don't act like / you don't know") */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONTS.sfDisplay,
            fontSize: 74 * S,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: -1.8 * S,
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={134} duration={11} S={S}>Don&apos;t</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={148} duration={11} S={S}>act</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={162} duration={11} S={S}>like</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={178} duration={11} S={S}>you</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={190} duration={11} S={S}>don&apos;t</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={202} duration={12} S={S}>know</LyricSpan>
          </div>
        </div>

        {/* Bottom Authentic Voice Memos Stop Row */}
        <div
          style={{
            width: "84%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <svg width={34 * S} height={34 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.76)" strokeWidth="2.1" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="14" y2="17" />
          </svg>

          <div
            style={{
              width: 120 * S,
              height: 120 * S,
              borderRadius: "50%",
              border: `${3.5 * S}px solid rgba(255, 255, 255, 0.85)`,
              boxShadow: `0 0 ${24 * S}px rgba(255, 59, 48, 0.32)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 48 * S,
                height: 48 * S,
                borderRadius: 11 * S,
                background: "#FF3B30",
                boxShadow: `0 0 ${22 * S}px rgba(255, 59, 48, 0.60)`,
              }}
            />
          </div>

          <svg width={34 * S} height={34 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.76)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </div>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 3 (04.05s -> 06.30s): iOS APPLE MAPS DIRECTIONS — World (1220, 1220)
 * Sinuous glowing cyan route + live pulsing user location dot + floating framed portrait
 * of Baek Song-min with white-ringed heart pin + "9 min 4.2 km Go" bar + camouflaged road tag!
 */
export const Tile3AppleMaps: React.FC<WorldTileProps> = ({ config, frame, S }) => {
  const energy = getAudioEnergy(frame);
  const routeP = easeRange(frame, [250, 374], [0, 1], CURVES.cinematicEase);

  // Exact cubic Bezier evaluation matching the SVG path so the user dot rides dead-center on the glowing route!
  const segs: [[number, number], [number, number], [number, number], [number, number]][] = [
    [[20, 960], [160, 880], [210, 840], [340, 895]],
    [[340, 895], [470, 950], [545, 760], [490, 560]],
    [[490, 560], [435, 360], [240, 290], [340, 195]],
    [[340, 195], [460, 85], [710, 240], [920, 210]],
  ];
  // Dot travels smoothly along the lower-left bend clearly below the lyric bubble (exact match to reference!)
  const uTotal = Math.min(0.999, Math.max(0, 0.08 + routeP * 0.21)) * segs.length;
  const segIdx = Math.min(segs.length - 1, Math.floor(uTotal));
  const u = uTotal - segIdx;
  const [p0, p1, p2, p3] = segs[segIdx];
  const mt = 1 - u;
  const dotX = mt * mt * mt * p0[0] + 3 * mt * mt * u * p1[0] + 3 * mt * u * u * p2[0] + u * u * u * p3[0];
  const dotY = mt * mt * mt * p0[1] + 3 * mt * mt * u * p1[1] + 3 * mt * u * u * p2[1] + u * u * u * p3[1];
  const tx = 3 * mt * mt * (p1[0] - p0[0]) + 6 * mt * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0]);
  const ty = 3 * mt * mt * (p1[1] - p0[1]) + 6 * mt * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1]);
  const headingDeg = (Math.atan2(ty, tx) * 180) / Math.PI;

  const dotPulse = 1 + 0.16 * Math.sin(frame * 0.14);
  const heartBeat = 1 + energy * 0.11;

  return (
    <WorldTile worldX={WORLD_POSITIONS.s3.x} worldY={WORLD_POSITIONS.s3.y} S={S}>
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {/* Architectural Map Grid + Glowing Sinuous Cyan Route */}
        <svg
          width={1080 * S}
          height={1080 * S}
          viewBox="0 0 1080 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="mapsHeadingCone" cx="0%" cy="50%" r="100%">
              <stop offset="0%" stopColor="rgba(120, 224, 255, 0.58)" />
              <stop offset="55%" stopColor="rgba(56, 196, 255, 0.22)" />
              <stop offset="100%" stopColor="rgba(56, 196, 255, 0)" />
            </radialGradient>
          </defs>

          {/* Subtle Perspective-tilted City Street Grid */}
          <g stroke="rgba(142, 224, 255, 0.11)" strokeWidth="2" fill="rgba(255, 255, 255, 0.025)">
            <path d="M 0 180 L 1080 120 M 0 360 L 1080 300 M 0 560 L 1080 510 M 0 760 L 1080 710 M 0 940 L 1080 900" />
            <path d="M 140 0 L 210 1080 M 360 0 L 430 1080 M 600 0 L 680 1080 M 840 0 L 920 1080" />
            <rect x="70" y="190" width="210" height="145" rx="18" />
            <rect x="640" y="160" width="320" height="160" rx="18" />
            <rect x="85" y="740" width="220" height="150" rx="18" />
          </g>

          {/* Outer Soft Cyan Route Bloom */}
          <path
            d="M 20 960 C 160 880, 210 840, 340 895 C 470 950, 545 760, 490 560 C 435 360, 240 290, 340 195 C 460 85, 710 240, 920 210"
            fill="none"
            stroke="rgba(56, 196, 255, 0.28)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          {/* Crisp Core Cyan Route */}
          <path
            d="M 20 960 C 160 880, 210 840, 340 895 C 470 950, 545 760, 490 560 C 435 360, 240 290, 340 195 C 460 85, 710 240, 920 210"
            fill="none"
            stroke="#38C4FF"
            strokeWidth="13"
            strokeLinecap="round"
          />
          {/* Fine Bright Inner Highlight */}
          <path
            d="M 20 960 C 160 880, 210 840, 340 895 C 470 950, 545 760, 490 560 C 435 360, 240 290, 340 195 C 460 85, 710 240, 920 210"
            fill="none"
            stroke="rgba(220, 248, 255, 0.72)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Directional Apple Maps Navigation Heading Cone */}
          <g transform={`translate(${dotX}, ${dotY}) rotate(${headingDeg.toFixed(2)})`}>
            <path
              d="M 0 0 L 66 -40 A 77 77 0 0 1 66 40 Z"
              fill="url(#mapsHeadingCone)"
            />
          </g>

          {/* Pulsing Live Blue User Location Dot */}
          <circle cx={dotX} cy={dotY} r={28 * dotPulse} fill="rgba(56, 196, 255, 0.30)" />
          <circle cx={dotX} cy={dotY} r="15" fill="#1FA7FF" stroke="#FFFFFF" strokeWidth="4.5" />
        </svg>

        {/* Top Bar (< Directions ...) */}
        <div
          style={{
            position: "absolute",
            top: 56 * S,
            left: 56 * S,
            right: 56 * S,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 24 * S, marginTop: -2 * S }}>‹</span>
          </IosCircleBtn>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 600, color: "rgba(255,255,255,0.86)" }}>
            Directions
          </span>
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 16 * S, letterSpacing: 1 * S }}>•••</span>
          </IosCircleBtn>
        </div>

        {/* Camouflaged Watermark #1: Authentic Apple Maps Street Label */}
        <div
          style={{
            position: "absolute",
            left: 88 * S,
            top: 230 * S,
            padding: `${5 * S}px ${14 * S}px`,
            borderRadius: 999 * S,
            background: "rgba(10, 32, 46, 0.56)",
            border: `${1 * S}px solid rgba(164, 228, 255, 0.16)`,
            fontFamily: FONTS.sfText,
            fontSize: 13 * S,
            fontWeight: 600,
            color: "rgba(216, 242, 255, 0.54)",
          }}
        >
          {config.camouflagedTag} rd
        </div>

        {/* Left Frosted Lyric Card ("I was / out there / on the road") */}
        <IosGlassBox
          S={S}
          radius={38}
          tint="rgba(18, 46, 66, 0.56)"
          borderAlpha={0.28}
          style={{
            position: "absolute",
            left: 72 * S,
            top: 380 * S,
            width: 470 * S,
            padding: `${42 * S}px ${32 * S}px`,
            textAlign: "center",
            fontFamily: FONTS.sfDisplay,
            fontSize: 60 * S,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: -1.4 * S,
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={256} duration={11} S={S}>I</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={268} duration={11} S={S}>was</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={284} duration={11} S={S}>out</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={298} duration={11} S={S}>there</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={318} duration={11} S={S}>on the</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={336} duration={12} S={S}>road</LyricSpan>
          </div>
        </IosGlassBox>

        {/* Right Floating Portrait Card of Baek Song-min + White-Ringed Pink Heart Pin */}
        <div
          style={{
            position: "absolute",
            right: 68 * S,
            top: 295 * S,
            transform: `translateY(${Math.sin(frame * 0.05) * 6 * S}px)`,
          }}
        >
          <IosGlassBox
            S={S}
            radius={34}
            tint="rgba(255, 255, 255, 0.16)"
            borderAlpha={0.34}
            style={{ width: 375 * S, height: 475 * S, padding: 11 * S, position: "relative" }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 25 * S, overflow: "hidden" }}>
              <Img
                src={staticFile(config.photos.mapsPin)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
              />
            </div>
            {/* White-Ringed Pink Heart Pin Overlapping Bottom Edge with Beat-Sync Pulse */}
            <div
              style={{
                position: "absolute",
                bottom: -24 * S,
                left: "50%",
                transform: `translateX(-50%) scale(${heartBeat.toFixed(4)})`,
                width: 54 * S,
                height: 54 * S,
                borderRadius: "50%",
                background: "#FFFFFF",
                boxShadow: `0 ${8 * S}px ${22 * S}px rgba(0, 0, 0, 0.38), 0 0 ${(10 + energy * 14) * S}px rgba(255, 55, 95, ${(0.25 + energy * 0.35).toFixed(2)})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="#FF375F">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </IosGlassBox>
        </div>

        {/* Bottom Authentic Apple Maps ETA Dock (9 min | 4.2 km | Go) */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(16, 42, 60, 0.62)"
          borderAlpha={0.26}
          style={{
            position: "absolute",
            left: "50%",
            bottom: 64 * S,
            transform: "translateX(-50%)",
            width: 590 * S,
            height: 82 * S,
            padding: `0 ${14 * S}px 0 ${38 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 28 * S, fontWeight: 700, color: "#FFFFFF" }}>
            9 min
          </span>
          <div style={{ width: 1.2 * S, height: 32 * S, background: "rgba(255, 255, 255, 0.16)" }} />
          <span style={{ fontFamily: FONTS.sfText, fontSize: 26 * S, fontWeight: 500, color: "rgba(255,255,255,0.72)" }}>
            4.2 km
          </span>
          <div style={{ width: 1.2 * S, height: 32 * S, background: "rgba(255, 255, 255, 0.16)" }} />
          <div
            style={{
              padding: `${14 * S}px ${44 * S}px`,
              borderRadius: 999 * S,
              background: "#30D158",
              boxShadow: `0 0 ${20 * S}px rgba(48, 209, 88, 0.45)`,
              fontFamily: FONTS.sfDisplay,
              fontSize: 26 * S,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Go
          </div>
        </IosGlassBox>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 4 (06.65s -> 08.20s): iOS DRIVING FOCUS SPEEDOMETER — World (2440, 1220)
 * 72-tick circular radial gauge with glowing white marker orb, ice-blue arc shifting into
 * fiery redline (35 -> 120 km/h), bold "Life out of control", and bottom Focus moon pill!
 */
export const Tile4DrivingSpeed: React.FC<WorldTileProps> = ({ frame, S }) => {
  const speedP = easeRange(frame, [396, 470], [0, 1], CURVES.cinematicEase);
  const kmh = Math.round(35 + speedP * 85); // 35 -> 120 km/h

  const tickCount = 72;
  const activeTick = speedP * (tickCount - 1);
  const markerAngleDeg = -215 + speedP * 250;
  const markerRad = (markerAngleDeg * Math.PI) / 180;
  const markerX = 410 + Math.cos(markerRad) * 324;
  const markerY = 410 + Math.sin(markerRad) * 324;
  const isRedZone = speedP > 0.78;

  // Swept progress arc behind ticks (radius 346, 250-degree clockwise span from -215deg / 145deg)
  const arcR = 346;
  const arcCirc = 2 * Math.PI * arcR;
  const arcMaxLen = (250 / 360) * arcCirc;
  const arcDashOffset = arcMaxLen * (1 - speedP);
  const arcOpacity = Math.min(1, speedP * 18);

  return (
    <WorldTile worldX={WORLD_POSITIONS.s4.x} worldY={WORLD_POSITIONS.s4.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${60 * S}px ${48 * S}px ${66 * S}px`,
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 500, color: "rgba(255,255,255,0.76)" }}>
          Driving
        </div>

        {/* Center 72-Tick Radial Speedometer + Glowing Cyan-to-Red Swept Arc + White Pointer Dot + Bold Lyrics */}
        <div
          style={{
            position: "relative",
            width: 820 * S,
            height: 730 * S,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width={820 * S}
            height={820 * S}
            viewBox="0 0 820 820"
            style={{ position: "absolute", top: -30 * S, left: 0 }}
          >
            <defs>
              <linearGradient id="speedSweepGrad" x1="8%" y1="75%" x2="92%" y2="75%">
                <stop offset="0%" stopColor="#64D2FF" />
                <stop offset="56%" stopColor="#78D6FF" />
                <stop offset="78%" stopColor="#FF9F0A" />
                <stop offset="100%" stopColor="#FF453A" />
              </linearGradient>
            </defs>

            {/* Subtle Inner Guide Arc */}
            <circle
              cx="410"
              cy="410"
              r="324"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2.5"
              strokeDasharray="1420 700"
              transform="rotate(145 410 410)"
            />

            {/* Soft Outer Glow Swept Progress Arc behind Ticks */}
            <circle
              cx="410"
              cy="410"
              r={arcR}
              fill="none"
              stroke="url(#speedSweepGrad)"
              strokeWidth="36"
              strokeLinecap="round"
              strokeDasharray={`${arcMaxLen.toFixed(2)} ${arcCirc.toFixed(2)}`}
              strokeDashoffset={arcDashOffset.toFixed(2)}
              transform="rotate(145 410 410)"
              opacity={(arcOpacity * 0.16).toFixed(3)}
            />

            {/* Crisp Swept Cyan-to-Red Progress Arc behind Ticks */}
            <circle
              cx="410"
              cy="410"
              r={arcR}
              fill="none"
              stroke="url(#speedSweepGrad)"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={`${arcMaxLen.toFixed(2)} ${arcCirc.toFixed(2)}`}
              strokeDashoffset={arcDashOffset.toFixed(2)}
              transform="rotate(145 410 410)"
              opacity={(arcOpacity * 0.34).toFixed(3)}
            />

            {Array.from({ length: tickCount }, (_, i) => {
              const frac = i / (tickCount - 1);
              const angleDeg = -215 + frac * 250;
              const rad = (angleDeg * Math.PI) / 180;
              const isMajor = i % 6 === 0;
              const isActive = i <= activeTick;
              const isRedline = frac >= 0.78;
              const rOut = 365;
              const rIn = isMajor ? 330 : 344;
              const x1 = 410 + Math.cos(rad) * rIn;
              const y1 = 410 + Math.sin(rad) * rIn;
              const x2 = 410 + Math.cos(rad) * rOut;
              const y2 = 410 + Math.sin(rad) * rOut;

              let stroke = "rgba(255, 255, 255, 0.16)";
              if (isActive) {
                stroke = isRedline ? "#FF453A" : "#78D6FF";
              } else if (isRedline) {
                stroke = "rgba(255, 69, 58, 0.28)";
              }

              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={isMajor ? 5 : 2.8}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Bright Glowing Leading White Indicator Dot (exact match to reference!) */}
            <circle
              cx={markerX}
              cy={markerY}
              r="22"
              fill={isRedZone ? "rgba(255, 69, 58, 0.42)" : "rgba(120, 214, 255, 0.40)"}
            />
            <circle cx={markerX} cy={markerY} r="10" fill="#FFFFFF" />
          </svg>

          {/* Numeric Speed Readout */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -42 * S }}>
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 108 * S,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 0.98,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: -3 * S,
                textShadow: isRedZone
                  ? `0 0 ${26 * S}px rgba(255, 92, 82, 0.45)`
                  : `0 0 ${22 * S}px rgba(130, 210, 255, 0.35)`,
              }}
            >
              {kmh}
            </div>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 24 * S, fontWeight: 500, color: "rgba(255,255,255,0.64)", marginTop: 6 * S }}>
              km/h
            </div>
          </div>

          {/* Center Lyrics ("Life out of / control") */}
          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.sfDisplay,
              fontSize: 78 * S,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: -1.8 * S,
              marginTop: 26 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={404} duration={11} S={S}>Life</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={416} duration={11} S={S}>out</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={428} duration={11} S={S}>of</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={442} duration={14} S={S}>control</LyricSpan>
            </div>
          </div>
        </div>

        {/* Bottom Authentic iOS Focus Pill */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(255, 255, 255, 0.12)"
          borderAlpha={0.24}
          style={{
            padding: `${16 * S}px ${48 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 14 * S,
          }}
        >
          <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 26 * S, fontWeight: 600, color: "#FFFFFF" }}>
            Focus
          </span>
        </IosGlassBox>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 5 (08.45s -> 10.05s): iOS CONTACTS CARD — World (2440, 2440)
 * Unified frosted glass card with rounded Baek Song-min portrait on left + "She / became / a victim"
 * on right + 3 frosted action pills (message, video, red heart favorite).
 */
export const Tile5Contacts: React.FC<WorldTileProps> = ({ config, frame, S }) => {
  const heartPulse = easeRange(frame, [560, 588], [0, 1], CURVES.appleGlide);
  const favBloom = easeRange(frame, [566, 588], [0, 1], CURVES.appleGlide);
  const favTapWave = Math.sin(easeRange(frame, [566, 588], [0, Math.PI], CURVES.cinematicEase));
  const favScale = 1 - favTapWave * 0.045 + favBloom * 0.015;
  const heartColor = interpolateColors(heartPulse, [0, 1], ["#FF4F78", "#FF2D55"]);

  return (
    <WorldTile worldX={WORLD_POSITIONS.s5.x} worldY={WORLD_POSITIONS.s5.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${56 * S}px ${56 * S}px ${66 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top Bar (< Contacts ...) */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 24 * S, marginTop: -2 * S }}>‹</span>
          </IosCircleBtn>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 600, color: "rgba(255,255,255,0.84)" }}>
            Contacts
          </span>
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 16 * S, letterSpacing: 1 * S }}>•••</span>
          </IosCircleBtn>
        </div>

        {/* Center Unified Frosted Glass Contact Card */}
        <IosGlassBox
          S={S}
          radius={44}
          tint="rgba(255, 255, 255, 0.11)"
          borderAlpha={0.28}
          style={{
            width: "100%",
            padding: `${32 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 44 * S,
            boxSizing: "border-box",
          }}
        >
          {/* Left Rounded Portrait of Baek Song-min */}
          <div
            style={{
              width: 390 * S,
              height: 470 * S,
              borderRadius: 32 * S,
              overflow: "hidden",
              border: `${1.5 * S}px solid rgba(255, 255, 255, 0.28)`,
              boxShadow: `0 ${18 * S}px ${44 * S}px rgba(0, 0, 0, 0.34)`,
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile(config.photos.contacts)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 18%",
              }}
            />
          </div>

          {/* Right Lyrics ("She / became / a victim") */}
          <div
            style={{
              flex: 1,
              fontFamily: FONTS.sfDisplay,
              fontSize: 66 * S,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: -1.6 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={512} duration={12} S={S}>She</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={538} duration={12} S={S}>became</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={566} duration={14} S={S}>a victim</LyricSpan>
            </div>
          </div>
        </IosGlassBox>

        {/* Bottom 3 Authentic Frosted iOS Contact Action Pills */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            gap: 24 * S,
          }}
        >
          {[
            {
              label: "message",
              icon: (
                <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              ),
            },
            {
              label: "video",
              icon: (
                <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 8-6 4 6 4V8Z" />
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                </svg>
              ),
            },
            {
              label: "favorite",
              isFav: true,
              icon: (
                <svg
                  width={28 * S}
                  height={28 * S}
                  viewBox="0 0 24 24"
                  fill={heartColor}
                  style={{
                    transform: `scale(${(1 + favTapWave * 0.16).toFixed(4)})`,
                    filter: `drop-shadow(0 0 ${(10 + favBloom * 12) * S}px rgba(255, 45, 85, ${(0.55 + favBloom * 0.35).toFixed(2)}))`,
                  }}
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ),
            },
          ].map((btn) => {
            const isFav = "isFav" in btn && btn.isFav;
            return (
              <IosGlassBox
                key={btn.label}
                S={S}
                radius={28}
                tint={
                  isFav
                    ? `rgba(255, ${Math.round(255 - favBloom * 170)}, ${Math.round(255 - favBloom * 145)}, ${(0.12 + favBloom * 0.14).toFixed(3)})`
                    : "rgba(255, 255, 255, 0.12)"
                }
                borderAlpha={isFav ? 0.24 + favBloom * 0.22 : 0.24}
                style={{
                  flex: 1,
                  padding: `${22 * S}px 0`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10 * S,
                  transform: isFav ? `scale(${favScale.toFixed(4)})` : undefined,
                  boxShadow: isFav && favBloom > 0.02
                    ? `0 0 ${28 * favBloom * S}px rgba(255, 55, 95, ${(favBloom * 0.36).toFixed(3)}), 0 ${16 * S}px ${44 * S}px rgba(0, 0, 0, 0.26), inset 0 ${1 * S}px 0 rgba(255, 255, 255, 0.32)`
                    : undefined,
                }}
              >
                {btn.icon}
                <span style={{ fontFamily: FONTS.sfText, fontSize: 19 * S, fontWeight: 500, color: isFav && favBloom > 0.3 ? "#FFFFFF" : "rgba(255,255,255,0.86)" }}>
                  {btn.label}
                </span>
              </IosGlassBox>
            );
          })}
        </div>
      </div>
    </WorldTile>
  );
};

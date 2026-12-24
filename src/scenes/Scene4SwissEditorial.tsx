import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CycleLyrics, MotionStudioConfig, XOVER } from "../config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../lib/motion";
import { getScale } from "../components/AppleUI";

interface Scene4Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

const ArrowCircle: React.FC<{
  S: number;
  angle: number;
  scale: number;
}> = ({ S, angle, scale }) => (
  <div
    style={{
      width: 112 * S,
      height: 112 * S,
      borderRadius: "50%",
      border: `${2.8 * S}px solid #0B0B0D`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transform: `scale(${scale})`,
      background: "#F8F8F6",
    }}
  >
    <svg
      width={50 * S}
      height={50 * S}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0B0B0D"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      <line x1="4" y1="12" x2="20" y2="12" />
      <polyline points="13 5 20 12 13 19" />
    </svg>
  </div>
);

const BlackPill: React.FC<{
  S: number;
  width?: number;
  flex?: number;
  scale: number;
  arrow?: boolean;
}> = ({ S, width, flex, scale, arrow = false }) => (
  <div
    style={{
      width: width ? width * S : undefined,
      flex,
      height: 112 * S,
      borderRadius: 999 * S,
      background: "#0B0B0D",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: `0 ${26 * S}px`,
      transform: `scale(${scale})`,
      flexShrink: 0,
    }}
  >
    {arrow && (
      <svg
        width={(width ? width * 0.72 : 240) * S}
        height={40 * S}
        viewBox="0 0 220 36"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="6" y1="18" x2="210" y2="18" />
        <polyline points="196 6 210 18 196 30" />
      </svg>
    )}
  </div>
);

const TextPill: React.FC<{
  S: number;
  text: string;
  scale: number;
  flex?: number;
  minWidth?: number;
  filled?: boolean;
}> = ({ S, text, scale, flex, minWidth, filled = false }) => {
  // Auto-scale typography for longer words so text NEVER overflows or overlaps!
  const fontSize = text.length > 7 ? 38 : text.length > 5 ? 43 : 48;
  return (
    <div
      style={{
        flex,
        minWidth: minWidth ? minWidth * S : undefined,
        height: 112 * S,
        borderRadius: 999 * S,
        border: `${2.8 * S}px solid #0B0B0D`,
        background: filled ? "#0B0B0D" : "#F8F8F6",
        color: filled ? "#FFFFFF" : "#0B0B0D",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `0 ${28 * S}px`,
        fontFamily: FONTS.swiss,
        fontSize: fontSize * S,
        fontWeight: 800,
        letterSpacing: -1.0 * S,
        whiteSpace: "nowrap",
        overflow: "hidden",
        transform: `scale(${scale})`,
        flexShrink: 0,
      }}
    >
      {text}
    </div>
  );
};

export const Scene4SwissEditorial: React.FC<Scene4Props> = ({
  config,
  lyrics,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.5);

  const coreDur = duration - XOVER;
  const tSplit = 34;
  const tExitStart = coreDur - 12;

  // Velocity-matched directional whip-slide arrival from right (continuing Scene 3's leftward whip seamlessly!)
  const entryP = easeRange(frame, [0, 22], [1, 0], CURVES.whipOut);
  const entryX = entryP * 1440;
  const entryRy = entryP * -12;
  const entryBlur = entryP * 6;
  const entryRadius = entryP * 42;
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);
  const exitDip = easeRange(frame, [tExitStart, coreDur + 4], [1, 0.08], CURVES.expoInOut);

  const splitP = easeRange(frame, [tSplit, tSplit + 26], [0, 1], CURVES.expoInOut);

  // Smooth crossfade between Gorgeous Portrait A and Goofy Portrait B when the split locks in
  const photoA = cycle === 1 ? config.photos.swissPortraitA : config.photos.swissPortraitC;
  const photoB = cycle === 1 ? config.photos.swissPortraitB : config.photos.swissPortraitD;
  const crossB = easeRange(frame, [tSplit + 14, tSplit + 28], [0, 1], CURVES.appleGlide);

  const portraitWidthPct = interpolate(splitP, [0, 1], [100, 42]);
  const portraitLeftPct = interpolate(splitP, [0, 1], [0, 58]);
  const panelX = interpolate(splitP, [0, 1], [-860, 0]);

  const words = lyrics.swissWords;
  const hasSixthWord = Boolean(words[5] && words[5].trim().length > 0);

  const rowBase = tSplit + 6;
  const rowStep = 8;
  const r0 = appleSpring(frame, fps, rowBase + rowStep * 0, "smooth");
  const r1 = appleSpring(frame, fps, rowBase + rowStep * 1, "smooth");
  const r2 = appleSpring(frame, fps, rowBase + rowStep * 2, "smooth");
  const r3 = appleSpring(frame, fps, rowBase + rowStep * 3, "smooth");
  const r4 = appleSpring(frame, fps, rowBase + rowStep * 4, "smooth");
  const r5 = appleSpring(frame, fps, rowBase + rowStep * 5, "smooth");

  const portraitZoom =
    1.03 + easeRange(frame, [tSplit + 22, coreDur], [0, 0.06], CURVES.cinematicEase);

  const camExitScale = easeRange(frame, [tExitStart, duration], [1.0, 1.12], CURVES.expoInOut);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      <AbsoluteFill
        style={{
          backgroundColor: "#F8F8F6",
          opacity: exitDip,
          borderRadius: entryRadius * S,
          overflow: "hidden",
          boxShadow: entryP > 0.02 ? `${-32 * S}px 0 ${80 * S}px rgba(0,0,0,0.55)` : undefined,
          transform: cameraTransform(
            {
              x: entryX + drift.x * 0.45,
              y: drift.y * 0.45,
              ry: entryRy,
              rz: drift.rz * 0.35,
              scale: camExitScale,
              perspective: 1850,
            },
            S
          ),
          filter: entryBlur > 0.25 ? `blur(${entryBlur * S}px)` : undefined,
        }}
      >
        {/* RIGHT PANEL: Smoothly transitions from Full-Bleed Portrait -> 42% Editorial Column */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${portraitLeftPct}%`,
            width: `${portraitWidthPct}%`,
            overflow: "hidden",
            background: "#E8EAEB",
          }}
        >
          <Img
            src={staticFile(photoA)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              transform: `scale(${portraitZoom})`,
              filter: "contrast(1.04) saturate(1.04)",
            }}
          />
          {crossB > 0.01 && (
            <Img
              src={staticFile(photoB)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 18%",
                opacity: crossB,
                transform: `scale(${portraitZoom + (1 - crossB) * 0.04})`,
                filter: "contrast(1.04) saturate(1.04)",
              }}
            />
          )}
          {splitP > 0.05 && (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 3 * S,
                background: "rgba(11,11,13,0.12)",
              }}
            />
          )}
        </div>

        {/* LEFT PANEL: Swiss Brutalist Kinetic Pill & Arrow Grid (58% width) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "58%",
            background: "#F8F8F6",
            transform: `translateX(${panelX * S}px)`,
            padding: `${40 * S}px ${44 * S}px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow:
              splitP > 0.05 && splitP < 0.99
                ? `${24 * S}px 0 ${60 * S}px rgba(0,0,0,0.22)`
                : undefined,
          }}
        >
          {/* Top Swiss Hairline Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 * S }}>
            <span
              style={{
                fontFamily: FONTS.swiss,
                fontSize: 16 * S,
                fontWeight: 700,
                letterSpacing: 1.6 * S,
                color: "#0B0B0D",
                whiteSpace: "nowrap",
              }}
            >
              {lyrics.swissHeaderCaption}
            </span>
            <div style={{ flex: 1, height: 2 * S, background: "#0B0B0D" }} />
          </div>

          {/* 6 Kinetic Pill Rows — mathematically zero overlap for both Cycle 1 (6 words) & Cycle 2 (5 words)! */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 * S }}>
            {/* Row 1 */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
              <BlackPill S={S} width={375} scale={r0} />
              <TextPill S={S} text={words[0] ?? "IF"} scale={r0} flex={1} />
              <ArrowCircle S={S} angle={0} scale={r0} />
            </div>

            {/* Row 2 */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
              <TextPill S={S} text={words[1] ?? "THE HIGH"} scale={r1} flex={1} />
              <BlackPill S={S} width={230} scale={r1} />
            </div>

            {/* Row 3 */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
              <div
                style={{
                  width: 112 * S,
                  height: 112 * S,
                  borderRadius: "50%",
                  background: "#0B0B0D",
                  transform: `scale(${r2})`,
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: 112 * S,
                  borderRadius: 999 * S,
                  border: `${2.8 * S}px solid #0B0B0D`,
                  transform: `scale(${r2})`,
                }}
              />
            </div>

            {/* Row 4 */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
              <TextPill S={S} text={words[2] ?? "WAS"} scale={r3} minWidth={230} />
              <ArrowCircle S={S} angle={45} scale={r3} />
              <BlackPill S={S} flex={1} scale={r3} />
            </div>

            {/* Row 5 */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
              <ArrowCircle S={S} angle={90} scale={r4} />
              <TextPill S={S} text={words[3] ?? "WORTH"} scale={r4} minWidth={280} />
              <div
                style={{
                  flex: 1,
                  height: 112 * S,
                  borderRadius: 999 * S,
                  border: `${2.8 * S}px solid #0B0B0D`,
                  transform: `scale(${r4})`,
                }}
              />
            </div>

            {/* Row 6: Dynamic 2-pill or 3-pill balanced layout (NEVER overlaps!) */}
            {hasSixthWord ? (
              <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
                <BlackPill S={S} width={310} scale={r5} arrow />
                <TextPill S={S} text={words[4] ?? "THE"} scale={r5} minWidth={165} />
                <TextPill S={S} text={words[5] ?? "PAIN"} scale={r5} flex={1} filled />
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
                <BlackPill S={S} width={430} scale={r5} arrow />
                <TextPill S={S} text={words[4] ?? "SCAR"} scale={r5} flex={1} filled />
              </div>
            )}
          </div>

          {/* Bottom Swiss Hairline Footer */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 * S }}>
            <div style={{ flex: 1, height: 2 * S, background: "#0B0B0D" }} />
            <span
              style={{
                fontFamily: FONTS.swiss,
                fontSize: 16 * S,
                fontWeight: 700,
                letterSpacing: 1.6 * S,
                color: "#0B0B0D",
                whiteSpace: "nowrap",
              }}
            >
              {lyrics.swissHeaderCaption}
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

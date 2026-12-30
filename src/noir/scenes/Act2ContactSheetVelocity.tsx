import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { getBass, getBeatPulse } from "../beatMap";
import { getNoirScale, NOIR_XOVER, NoirPrismConfig } from "../noirConfig";

interface Act2Props {
  config: NoirPrismConfig;
  duration: number;
  globalFrom: number;
}

/**
 * 35mm Luxury Fashion Filmstrip Row with Authentic Kodak-style Sprockets & Frame Codes
 */
const FilmStripRow: React.FC<{
  U: number;
  photos: string[];
  offsetX: number;
  cardW: number;
  cardH: number;
  rowLabel: string;
  accentGold: string;
  highlightIdx: number;
  pulse: number;
}> = ({
  U,
  photos,
  offsetX,
  cardW,
  cardH,
  rowLabel,
  accentGold,
  highlightIdx,
  pulse,
}) => {
  const repeated = [...photos, ...photos, ...photos];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8 * U,
        transform: `translate3d(${offsetX * U}px, 0, 0)`,
      }}
    >
      {/* Top 35mm sprocket perforation track */}
      <div style={{ display: "flex", gap: 36 * U, paddingLeft: 12 * U, opacity: 0.32 }}>
        {Array.from({ length: 42 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 24 * U,
              height: 12 * U,
              borderRadius: 3 * U,
              border: `${1.2 * U}px solid rgba(255,255,255,0.55)`,
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* Filmstrip Frame Cards */}
      <div style={{ display: "flex", gap: 22 * U }}>
        {repeated.map((src, idx) => {
          const isFocus = idx % photos.length === highlightIdx;
          return (
            <div
              key={idx}
              style={{
                width: cardW * U,
                height: cardH * U,
                borderRadius: 10 * U,
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                background: "#121318",
                border: `${(isFocus ? 2 : 1) * U}px solid ${
                  isFocus ? accentGold : "rgba(255,255,255,0.14)"
                }`,
                boxShadow: isFocus
                  ? `0 ${20 * U}px ${55 * U}px rgba(0,0,0,0.7), 0 0 ${24 * U}px rgba(226,195,155,${(0.2 + pulse * 0.25).toFixed(3)})`
                  : `0 ${14 * U}px ${36 * U}px rgba(0,0,0,0.55)`,
              }}
            >
              <Img
                src={staticFile(src)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 18%",
                  filter: isFocus
                    ? "contrast(1.08) saturate(1.06)"
                    : "contrast(1.04) saturate(0.72) brightness(0.78)",
                }}
              />
              {/* 35mm Orange-Gold Contact Sheet Frame Number */}
              <div
                style={{
                  position: "absolute",
                  left: 14 * U,
                  bottom: 10 * U,
                  fontFamily: FONTS.sfText,
                  fontSize: 13 * U,
                  fontWeight: 700,
                  letterSpacing: 1.8 * U,
                  color: accentGold,
                  textShadow: `0 ${2 * U}px ${8 * U}px rgba(0,0,0,0.9)`,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {rowLabel}-{String((idx % 9) + 31)}A
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Act2ContactSheetVelocity: React.FC<Act2Props> = ({
  config,
  duration,
  globalFrom,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { U, isPortrait } = getNoirScale(width, height);
  const drift = cameraDrift(frame, 0.65);

  const gFrame = globalFrom + frame;
  const bass = getBass(gFrame);
  const pulse = getBeatPulse(gFrame, 8);

  const coreDur = duration - NOIR_XOVER;
  const tExit = coreDur - 18;

  // Catch forward Z-plunge from Act 1 -> silky velocity deceleration -> 90° whip-rotate into Act 3 Magazine!
  const entryFade = easeRange(frame, [0, NOIR_XOVER], [0, 1], CURVES.appleGlide);
  const entrySettle = easeRange(frame, [0, 28], [1, 0], CURVES.whipOut);
  const exitWhip = easeRange(frame, [tExit, duration], [0, 1], CURVES.expoInOut);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Authentic Velocity Speed-Ramp Curve (alternating slow silky glide & fast beat surges!)
  const ramp1 = easeRange(frame, [20, 88], [0, 1], CURVES.expoInOut);
  const ramp2 = easeRange(frame, [96, 168], [0, 1], CURVES.expoInOut);
  const ramp3 = easeRange(frame, [176, coreDur], [0, 1], CURVES.expoInOut);

  const stripTravel = ramp1 * 380 + ramp2 * 440 + ramp3 * 420 + frame * 0.65;

  // Beat-synced focus index cycles through contact frames cleanly
  const highlightIdx = Math.floor((ramp1 + ramp2 + ramp3) * 1.6) % 5;

  // Subtle camera Dutch tilt + bass pump + exit 3D whip-rotate
  const camScale =
    1.04 +
    entrySettle * 0.24 +
    bass * 0.035 +
    exitWhip * 0.28;
  const camRz =
    -6.5 +
    interpolate(frame, [0, coreDur], [0, 5.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) -
    exitWhip * 38;
  const camRx = 4 - exitWhip * 12;
  const camRy = -5 + exitWhip * 22;

  const cardW = isPortrait ? 390 : 320;
  const cardH = isPortrait ? 500 : 300;
  const blurAmt = entrySettle * 8 + exitWhip * 12;

  // Bass-driven chromatic prism RGB edge split intensity
  const chromaPx = (pulse * 5.5 + exitWhip * 6) * U;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#07080B",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Subtle warm editorial grid & light leak backdrop */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 45%, rgba(226,195,155,0.10) 0%, #07080B 78%)",
        }}
      />

      {/* 3D Tilted Counter-Parallax Contact Sheet Stage */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: (isPortrait ? 32 : 22) * U,
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y,
              rx: camRx,
              ry: camRy,
              rz: camRz + drift.rz * 0.5,
              scale: camScale,
              perspective: 1850,
            },
            U
          ),
          filter: blurAmt > 0.25 ? `blur(${blurAmt * U}px)` : undefined,
        }}
      >
        <FilmStripRow
          U={U}
          photos={config.photos.contactStripRow1}
          offsetX={-420 - stripTravel * 0.92}
          cardW={cardW}
          cardH={cardH}
          rowLabel="KDK-01"
          accentGold={config.accentGold}
          highlightIdx={highlightIdx}
          pulse={pulse}
        />

        <FilmStripRow
          U={U}
          photos={config.photos.contactStripRow2}
          offsetX={-1680 + stripTravel * 1.08}
          cardW={cardW}
          cardH={cardH}
          rowLabel="KDK-02"
          accentGold={config.accentGold}
          highlightIdx={(highlightIdx + 2) % 5}
          pulse={pulse}
        />

        <FilmStripRow
          U={U}
          photos={config.photos.contactStripRow3}
          offsetX={-360 - stripTravel * 0.85}
          cardW={cardW}
          cardH={cardH}
          rowLabel="KDK-03"
          accentGold={config.accentGold}
          highlightIdx={(highlightIdx + 1) % 5}
          pulse={pulse}
        />
      </AbsoluteFill>

      {/* Center Kinetic Editorial Title Bar with Real Bass-Reactive RGB Prism Ghosting */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: easeRange(frame, [16, 36], [0, 1]) * (1 - exitWhip),
        }}
      >
        <div
          style={{
            padding: `${18 * U}px ${38 * U}px`,
            borderRadius: 999 * U,
            background: "rgba(8, 9, 12, 0.72)",
            backdropFilter: `blur(${24 * U}px) saturate(160%)`,
            WebkitBackdropFilter: `blur(${24 * U}px) saturate(160%)`,
            border: `${1.2 * U}px solid rgba(226,195,155,0.42)`,
            boxShadow: `0 ${20 * U}px ${60 * U}px rgba(0,0,0,0.65)`,
            display: "flex",
            alignItems: "center",
            gap: 18 * U,
            transform: `scale(${1 + pulse * 0.045})`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sfText,
              fontSize: 15 * U,
              fontWeight: 700,
              letterSpacing: 3.5 * U,
              color: config.accentGold,
            }}
          >
            35MM ARCHIVE
          </span>
          <div style={{ width: 1.5 * U, height: 18 * U, background: "rgba(255,255,255,0.28)" }} />
          <span
            style={{
              fontFamily: FONTS.editorialSerif,
              fontStyle: "italic",
              fontSize: 34 * U,
              fontWeight: 600,
              color: "#FFFFFF",
              letterSpacing: 1 * U,
              textShadow: `${chromaPx.toFixed(1)}px 0 rgba(255,90,110,0.55), ${(-chromaPx).toFixed(1)}px 0 rgba(90,195,255,0.55)`,
            }}
          >
            {config.subjectName}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

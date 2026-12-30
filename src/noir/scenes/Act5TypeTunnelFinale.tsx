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

interface Act5Props {
  config: NoirPrismConfig;
  duration: number;
  globalFrom: number;
}

/**
 * Act 5: 3D Kinetic Typography Tunnel -> Leica Chiaroscuro Spotlight Monochrome Finale
 */
export const Act5TypeTunnelFinale: React.FC<Act5Props> = ({
  config,
  duration,
  globalFrom,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { U, isPortrait } = getNoirScale(width, height);
  const drift = cameraDrift(frame, 0.7);

  const gFrame = globalFrom + frame;
  const bass = getBass(gFrame);
  const pulse = getBeatPulse(gFrame, 9);

  const entryFade = easeRange(frame, [0, NOIR_XOVER], [0, 1], CURVES.appleGlide);
  // Smooth exponential cinema dissolve out to Act 6's #050608 static dreemotion outro
  const finaleFadeOut = easeRange(frame, [duration - 30, duration], [1, 0], CURVES.cinematicEase);

  // Phase A (0..112f): 3D Z-axis fly-through through 5 concentric kinetic typographic rings
  const tunnelP = easeRange(frame, [0, 114], [0, 1], CURVES.expoInOut);
  const tunnelOp = easeRange(frame, [78, 114], [1, 0], CURVES.appleGlide);

  // Phase B (68..end): Dramatic Leica Chiaroscuro Spotlight Monochrome Couture Portraits
  const leicaIn = easeRange(frame, [62, 108], [0, 1], CURVES.cinematicEase);
  const crossSecondary = easeRange(frame, [148, 192], [0, 1], CURVES.appleGlide);
  const leicaScale =
    easeRange(frame, [62, 120], [1.18, 1.04], CURVES.whipOut) +
    interpolate(frame, [120, duration], [0, 0.06], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Subtle Leica directional shutter-drag during portrait crossfade
  const dragBlur = Math.sin(crossSecondary * Math.PI) * 10;

  const rings = [
    { text: config.headline, serif: true, zOff: 0 },
    { text: config.subjectName.toUpperCase(), serif: false, zOff: 1 },
    { text: `${config.cityLabel} · ${config.yearLabel}`, serif: false, zOff: 2 },
    { text: config.headline, serif: true, zOff: 3 },
    { text: "EDITION NOIR", serif: false, zOff: 4 },
  ];

  const footerOpacity = easeRange(frame, [96, 124], [0, 1], CURVES.appleGlide) * finaleFadeOut;
  const filterId = "noirLeicaDrag";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050608",
        overflow: "hidden",
        opacity: entryFade * finaleFadeOut,
      }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id={filterId} x="-15%" y="-10%" width="130%" height="120%">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${(dragBlur * 0.5 * U).toFixed(2)} ${(0.5 * U).toFixed(2)}`}
            />
          </filter>
        </defs>
      </svg>

      {/* PHASE B: Leica Chiaroscuro Spotlight Monochrome Portrait */}
      {leicaIn > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: leicaIn,
            transform: cameraTransform(
              {
                x: drift.x * 0.8,
                y: drift.y * 0.8,
                rz: drift.rz * 0.45,
                scale: leicaScale + bass * 0.015,
                perspective: 1800,
              },
              U
            ),
          }}
        >
          {/* Portrait 1: Backlit Couture Monochrome */}
          <Img
            src={staticFile(config.photos.finaleSpotlight)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 18%",
              opacity: 1 - crossSecondary,
              filter: `grayscale(1) contrast(1.24) brightness(1.02) url(#${filterId})`,
            }}
          />

          {/* Portrait 2: Iconic B&W Studio Turtleneck */}
          {crossSecondary > 0.01 && (
            <Img
              src={staticFile(config.photos.finaleSecondary)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 22%",
                opacity: crossSecondary,
                filter: `grayscale(1) contrast(1.2) brightness(1.04) url(#${filterId})`,
              }}
            />
          )}

          {/* Sculpted Chiaroscuro Overhead Spotlight Vignette */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse 68% 64% at 50% 38%, rgba(255,255,255,0.06) 0%, rgba(5,6,8,0.22) 52%, rgba(5,6,8,0.88) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* PHASE A: 3D Z-Axis Concentric Kinetic Typography Tunnel */}
      {tunnelOp > 0.01 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: tunnelOp,
            pointerEvents: "none",
          }}
        >
          {rings.map((ring, idx) => {
            // Generous staggered Z-depth spacing so each ring commands the viewport sequentially (zero overlapping text!)
            const progress = tunnelP * 3.8 - idx * 0.68;
            const ringScale = Math.max(0.12, Math.pow(2.25, progress));
            const ringAlpha =
              interpolate(progress, [-0.35, 0.22, 1.05, 1.65], [0, 0.94, 0.85, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

            if (ringAlpha <= 0.01) return null;

            // Alternate clean rim alignment (top / bottom / center) so adjacent rings NEVER collide visually
            const justify = idx % 3 === 0 ? "center" : idx % 3 === 1 ? "flex-start" : "flex-end";

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: ringAlpha,
                  transform: `scale(${ringScale.toFixed(4)}) rotate(${((idx % 2 === 0 ? 1 : -1) * progress * 3.5).toFixed(2)}deg)`,
                }}
              >
                {/* Thin Architectural Circular Aperture Ring */}
                <div
                  style={{
                    width: (isPortrait ? 540 : 600) * U,
                    height: (isPortrait ? 540 : 600) * U,
                    borderRadius: "50%",
                    border: `${1.4 * U}px solid rgba(226,195,155,${(0.36 + pulse * 0.25).toFixed(3)})`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: justify,
                    padding: `${46 * U}px 0`,
                    boxShadow: `0 0 ${32 * U}px rgba(226,195,155,0.14)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: ring.serif ? FONTS.editorialSerif : FONTS.sfDisplay,
                      fontStyle: ring.serif ? "italic" : "normal",
                      fontSize: (ring.serif ? 106 : 30) * U,
                      fontWeight: ring.serif ? 500 : 700,
                      letterSpacing: (ring.serif ? 2 : 10) * U,
                      color: ring.serif ? config.accentGold : "rgba(255,255,255,0.92)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ring.text}
                  </div>
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* Clean Minimalist Lower-Left Editorial Footer (Zero Technical Jargon!) */}
      <div
        style={{
          position: "absolute",
          left: (isPortrait ? 56 : 52) * U,
          bottom: (isPortrait ? 92 : 46) * U,
          opacity: footerOpacity,
          fontFamily: FONTS.sfText,
          color: "rgba(255,255,255,0.92)",
          lineHeight: 1.44,
          textShadow: `0 ${2 * U}px ${16 * U}px rgba(0,0,0,0.85)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.editorialSerif,
            fontStyle: "italic",
            fontSize: 34 * U,
            fontWeight: 600,
            color: config.accentGold,
            lineHeight: 1.1,
            marginBottom: 4 * U,
          }}
        >
          {config.trackTitle}
        </div>
        <div style={{ fontSize: 18 * U, fontWeight: 500, opacity: 0.9 }}>
          {config.artistName} × {config.subjectName}
        </div>
        <div style={{ fontSize: 15 * U, fontWeight: 400, opacity: 0.65, letterSpacing: 1.2 * U }}>
          {config.watermarkName} · {config.yearLabel}
        </div>
      </div>
    </AbsoluteFill>
  );
};

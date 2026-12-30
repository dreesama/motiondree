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
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { getBass, getBeatPulse } from "../beatMap";
import { getNoirScale, NOIR_XOVER, NoirPrismConfig } from "../noirConfig";

interface Act3Props {
  config: NoirPrismConfig;
  duration: number;
  globalFrom: number;
}

/**
 * Act 3: 3D Luxury Vogue / Harper's Bazaar Editorial Cover & Z-Depth Floating Subject Cutout
 * — Warm ivory glossy magazine page floating in dark obsidian space while Go Youn-jung's
 *   neural cutout literally lifts forward in 3D Z-space IN FRONT OF the giant editorial masthead!
 */
export const Act3VogueMagazine3D: React.FC<Act3Props> = ({
  config,
  duration,
  globalFrom,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const { U, isPortrait } = getNoirScale(width, height);
  const drift = cameraDrift(frame, 0.7);

  const gFrame = globalFrom + frame;
  const bass = getBass(gFrame);
  const pulse = getBeatPulse(gFrame, 9);

  const coreDur = duration - NOIR_XOVER;
  const tExit = coreDur - 18;

  // Catch Act 2's 90° whip-rotate seamlessly -> smooth 3D orbital inspection -> beat-drop pullback zoom into Act 4 Prism!
  const entryFade = easeRange(frame, [0, NOIR_XOVER], [0, 1], CURVES.appleGlide);
  const entryWhip = easeRange(frame, [0, 26], [1, 0], CURVES.whipOut);
  const orbitP = easeRange(frame, [20, tExit], [0, 1], CURVES.cinematicEase);
  const exitDrop = easeRange(frame, [tExit, duration], [0, 1], CURVES.expoInOut);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  const camRy = entryWhip * 34 + interpolate(orbitP, [0, 0.5, 1], [-12, 2, 14]) - exitDrop * 24;
  const camRx = entryWhip * -10 + interpolate(orbitP, [0, 1], [5, -4]) + exitDrop * 8;
  const camRz = entryWhip * 16 + drift.rz * 0.45;
  const camScale =
    1.0 +
    entryWhip * 0.14 +
    bass * 0.028 -
    exitDrop * 0.34;

  // Z-depth subject pop-out animation (Go Youn-jung separates physically off the magazine page!)
  const popOut = appleSpring(frame, fps, 16, "smooth");
  const subjectZ = interpolate(popOut, [0, 1], [0, 95]) + pulse * 14;
  const subjectShiftX = camRy * -2.1; // True optical parallax relative to camera yaw!

  // Magazine cover dimensions (clean 4:5 haute couture print proportion)
  const magW = isPortrait ? 840 : 660;
  const magH = isPortrait ? 1240 : 880;

  const mastheadReveal = easeRange(frame, [10, 38], [0, 1], CURVES.expoInOut);
  const blurAmt = entryWhip * 8 + exitDrop * 10;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060608",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Luxury Obsidian Editorial Studio Backdrop with Warm Top Softbox Pool */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 35%, rgba(226,195,155,0.20) 0%, #09090D 68%, #040406 100%)",
        }}
      />

      {/* 3D Floating Luxury Magazine Cover Stage */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          filter: blurAmt > 0.25 ? `blur(${blurAmt * U}px)` : undefined,
        }}
      >
        <div
          style={{
            position: "relative",
            width: magW * U,
            height: magH * U,
            transform: cameraTransform(
              {
                x: drift.x,
                y: drift.y,
                rx: camRx,
                ry: camRy,
                rz: camRz,
                scale: camScale,
                perspective: 1950,
              },
              U
            ),
            transformStyle: "preserve-3d",
          }}
        >
          {/* Magazine Thick Spine & Stacked Paper Edge Pages (real 3D thickness!) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 10 * U,
              background: "#EAE4DA",
              transform: `translate3d(${14 * U}px, ${14 * U}px, ${-24 * U}px)`,
              boxShadow: `0 ${55 * U}px ${140 * U}px rgba(0,0,0,0.85)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 10 * U,
              background: "#F5F1E9",
              transform: `translate3d(${7 * U}px, ${7 * U}px, ${-12 * U}px)`,
            }}
          />

          {/* PRINTED GLOSSY MAGAZINE COVER BASE (Z = 0) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 10 * U,
              overflow: "hidden",
              background: "#121216",
              border: `${1.5 * U}px solid rgba(255,255,255,0.28)`,
              boxShadow: `0 ${36 * U}px ${100 * U}px rgba(0,0,0,0.72)`,
            }}
          >
            {/* Full Background Editorial Portrait */}
            <Img
              src={staticFile(config.photos.magazineSpreadBg)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 12%",
                transform: `translateY(${55 * U}px) scale(1.06)`,
                filter: "contrast(1.06) brightness(0.92)",
              }}
            />

            {/* Editorial top vignette for razor-sharp masthead legibility */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(8,8,12,0.55) 0%, rgba(8,8,12,0.06) 36%, rgba(8,8,12,0.68) 100%)",
              }}
            />

            {/* GIANT HAUTE COUTURE MASTHEAD ("TIMELESS") — SITS BEHIND FLOATING SUBJECT CUTOUT! */}
            <div
              style={{
                position: "absolute",
                top: 28 * U,
                left: 0,
                right: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 15 * U,
                  fontWeight: 700,
                  letterSpacing: 6.5 * U,
                  color: config.accentGold,
                  marginBottom: -8 * U,
                  opacity: mastheadReveal,
                }}
              >
                {config.cityLabel} · {config.yearLabel} · {config.issueLabel}
              </div>
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: (isPortrait ? 196 : 154) * U,
                  fontWeight: 600,
                  lineHeight: 0.92,
                  letterSpacing: -5 * U,
                  color: "#F8F4EC",
                  transform: `translateY(${(1 - mastheadReveal) * 90 * U}px)`,
                  textShadow: `0 ${10 * U}px ${36 * U}px rgba(0,0,0,0.45)`,
                }}
              >
                {config.headline}
              </div>
            </div>

            {/* Subtle printed magazine barcode & price corner */}
            <div
              style={{
                position: "absolute",
                right: 28 * U,
                bottom: 26 * U,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 6 * U,
                opacity: 0.85,
              }}
            >
              <div style={{ display: "flex", gap: 3 * U, height: 34 * U, padding: `${4 * U}px ${7 * U}px`, background: "#F8F5EE", borderRadius: 3 * U }}>
                {[3, 1.5, 4, 2, 1.5, 3.5, 2, 4, 1.5, 3, 2, 3.5, 1.5, 4].map((w, i) => (
                  <div key={i} style={{ width: w * U, height: "100%", background: "#0B0B0D" }} />
                ))}
              </div>
              <span
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 11 * U,
                  fontWeight: 600,
                  letterSpacing: 2 * U,
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                NO. 2026-12
              </span>
            </div>
          </div>

          {/* FLOATING 3D Z-DEPTH SUBJECT CUTOUT — LIFTS PHYSICALLY IN FRONT OF THE MASTHEAD! */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 10 * U,
              overflow: "hidden",
              transform: `translate3d(${subjectShiftX * U}px, 0, ${subjectZ * U}px)`,
              pointerEvents: "none",
              filter: `drop-shadow(0 ${24 * U}px ${42 * U}px rgba(0,0,0,0.62))`,
            }}
          >
            <Img
              src={staticFile(config.photos.magazineCutout)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 12%",
                transform: `translateY(${55 * U}px) scale(1.06)`,
              }}
            />
          </div>

          {/* FLOATING FOREGROUND EDITORIAL COVER LINES (Z = +125px) */}
          <div
            style={{
              position: "absolute",
              left: 34 * U,
              bottom: 34 * U,
              transform: `translateZ(${125 * U}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 8 * U,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 15 * U,
                fontWeight: 700,
                letterSpacing: 4 * U,
                color: config.accentGold,
                textTransform: "uppercase",
              }}
            >
              EXCLUSIVE PORTFOLIO
            </div>
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: (isPortrait ? 58 : 44) * U,
                fontWeight: 800,
                letterSpacing: -1.6 * U,
                lineHeight: 0.96,
                color: "#FFFFFF",
                textShadow: `0 ${6 * U}px ${26 * U}px rgba(0,0,0,0.78)`,
              }}
            >
              {config.subjectName}
            </div>
            <div
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: (isPortrait ? 32 : 26) * U,
                color: "rgba(255,255,255,0.88)",
              }}
            >
              {config.trackTitle} — {config.artistName}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

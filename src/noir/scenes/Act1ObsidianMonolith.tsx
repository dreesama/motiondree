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
import {
  Crystal3DStageWebGL,
  ObsidianStudioWebGL,
} from "../components/NoirShaders";
import { getNoirScale, NOIR_XOVER, NoirPrismConfig } from "../noirConfig";

interface Act1Props {
  config: NoirPrismConfig;
  duration: number;
  globalFrom: number;
}

export const Act1ObsidianMonolith: React.FC<Act1Props> = ({
  config,
  duration,
  globalFrom,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { U, isPortrait } = getNoirScale(width, height);
  const drift = cameraDrift(frame, 0.75);

  const gFrame = globalFrom + frame;
  const bass = getBass(gFrame);
  const pulse = getBeatPulse(gFrame, 9);

  const coreDur = duration - NOIR_XOVER;
  const tPlunge = coreDur - 24;

  // Seamless opening fade from #050608 (matches Act 6 static outro for 100% loop!)
  const introFade = easeRange(frame, [0, 26], [0, 1], CURVES.cinematicEase);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Silky 3D Monolith orbit:
  // Enters rotated gracefully at -22deg -> glides smoothly across studio front -> accelerates into a Z-plunge through the glass slab!
  const orbitP = easeRange(frame, [0, tPlunge], [0, 1], CURVES.cinematicEase);
  const plungeP = easeRange(frame, [tPlunge, duration], [0, 1], CURVES.expoInOut);

  const slabRy = interpolate(orbitP, [0, 0.5, 1], [-22, 4, 15]) * (1 - plungeP);
  const slabRx = interpolate(orbitP, [0, 1], [6, -3]) * (1 - plungeP);
  const slabScale =
    easeRange(frame, [0, 34], [0.84, 1.0], CURVES.whipOut) +
    bass * 0.032 +
    plungeP * 2.2;

  const plungeBlur = plungeP * 14;

  // Responsive bevelled obsidian-and-glass monolith slab dimensions
  const slabW = isPortrait ? 690 : 540;
  const slabH = isPortrait ? 1040 : 720;

  // Kinetic headline reveal behind & across monolith
  const titleIn = easeRange(frame, [16, 46], [0, 1], CURVES.expoInOut);
  const hudIn = easeRange(frame, [28, 56], [0, 1], CURVES.appleGlide);
  const hudOut = easeRange(frame, [tPlunge - 6, tPlunge + 14], [1, 0], CURVES.appleGlide);

  // Architectural timecode counter (00:00:00 -> 00:04:15)
  const tcSec = Math.floor(frame / 60)
    .toString()
    .padStart(2, "0");
  const tcFrm = (frame % 60).toString().padStart(2, "0");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050608",
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* Layer 1: Full-Bleed Three.js Volumetric Obsidian Cyclorama Shader */}
      <AbsoluteFill style={{ opacity: introFade }}>
        <ObsidianStudioWebGL
          bass={bass}
          gold={config.accentGold}
          silver={config.accentSilver}
        />
      </AbsoluteFill>

      {/* Layer 2: True 3D Three.js Metallic Orbital Rings & Refractive Crystal Shards */}
      <AbsoluteFill style={{ opacity: introFade * (1 - plungeP * 0.7) }}>
        <Crystal3DStageWebGL
          bass={bass}
          gold={config.accentGold}
          silver={config.accentSilver}
          mode="monolith"
        />
      </AbsoluteFill>

      {/* Layer 3: Giant Architectural Background Masthead (passes behind monolith in Z-space!) */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: introFade * titleIn * (1 - plungeP) * 0.14,
          transform: `scale(${1.0 + orbitP * 0.08}) translateY(${(isPortrait ? -420 : -240) * U}px)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.editorialSerif,
            fontStyle: "italic",
            fontSize: (isPortrait ? 230 : 210) * U,
            fontWeight: 500,
            letterSpacing: 16 * U,
            color: config.accentGold,
            whiteSpace: "nowrap",
          }}
        >
          {config.headline}
        </div>
      </AbsoluteFill>

      {/* Layer 4: 3D Floating Bevelled Obsidian & Glass Portrait Monolith */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: introFade,
          filter: plungeBlur > 0.25 ? `blur(${plungeBlur * U}px)` : undefined,
        }}
      >
        <div
          style={{
            position: "relative",
            width: slabW * U,
            height: slabH * U,
            transform: cameraTransform(
              {
                x: drift.x * (1 - plungeP),
                y: drift.y * (1 - plungeP),
                rx: slabRx,
                ry: slabRy,
                rz: drift.rz * 0.45 * (1 - plungeP),
                scale: slabScale,
                perspective: 1850,
              },
              U
            ),
            transformStyle: "preserve-3d",
          }}
        >
          {/* Extruded 3D obsidian depth shadow plate behind slab */}
          <div
            style={{
              position: "absolute",
              inset: -10 * U,
              borderRadius: 28 * U,
              background:
                "linear-gradient(145deg, rgba(226,195,155,0.42) 0%, rgba(20,22,28,0.88) 45%, rgba(214,224,236,0.36) 100%)",
              transform: `translateZ(${-28 * U}px)`,
              boxShadow: `0 ${50 * U}px ${130 * U}px rgba(0,0,0,0.85)`,
            }}
          />

          {/* Main Obsidian-Framed High-Fashion Portrait Surface */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 22 * U,
              overflow: "hidden",
              background: "#0B0C10",
              border: `${1.8 * U}px solid rgba(255,255,255,${(0.24 + pulse * 0.28).toFixed(3)})`,
              boxShadow: `0 ${32 * U}px ${95 * U}px rgba(0,0,0,0.72), inset 0 0 ${24 * U}px rgba(226,195,155,${(0.12 + pulse * 0.16).toFixed(3)})`,
            }}
          >
            <Img
              src={staticFile(config.photos.monolithHero)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 14%",
                transform: `scale(${1.05 + orbitP * 0.06})`,
                filter: `contrast(${(1.08 + pulse * 0.06).toFixed(3)}) saturate(0.92)`,
              }}
            />
            {/* Sculptural rim-light gradient inside glass slab */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(5,6,8,0.18) 0%, transparent 35%, rgba(5,6,8,0.72) 100%)",
              }}
            />

            {/* Floating Editorial Monolith Caption Inside Glass Base */}
            <div
              style={{
                position: "absolute",
                left: 34 * U,
                right: 34 * U,
                bottom: 34 * U,
                display: "flex",
                flexDirection: "column",
                gap: 6 * U,
                opacity: titleIn * (1 - plungeP),
                transform: `translateY(${(1 - titleIn) * 24 * U}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 15 * U,
                  fontWeight: 600,
                  letterSpacing: 4.5 * U,
                  color: config.accentGold,
                  textTransform: "uppercase",
                }}
              >
                {config.subheadline}
              </div>
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: (isPortrait ? 86 : 66) * U,
                  fontWeight: 500,
                  lineHeight: 0.94,
                  letterSpacing: -1.5 * U,
                  color: "#FFFFFF",
                  textShadow: `0 ${6 * U}px ${28 * U}px rgba(0,0,0,0.65)`,
                }}
              >
                {config.headline}
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Layer 5: Minimalist Architectural Camera Telemetry Frame */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: introFade * hudIn * hudOut,
          padding: `${(isPortrait ? 72 : 44) * U}px ${(isPortrait ? 56 : 52) * U}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Hairline Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 * U }}>
            <div
              style={{
                width: 8 * U,
                height: 8 * U,
                borderRadius: "50%",
                background: config.accentGold,
                boxShadow: `0 0 ${12 * U}px ${config.accentGold}`,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 16 * U,
                fontWeight: 600,
                letterSpacing: 3.4 * U,
                color: "rgba(255,255,255,0.82)",
              }}
            >
              {config.issueLabel} · {config.cityLabel}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.sfText,
              fontSize: 16 * U,
              fontWeight: 600,
              letterSpacing: 2.2 * U,
              color: "rgba(255,255,255,0.64)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            00:{tcSec}:{tcFrm}
          </span>
        </div>

        {/* Bottom Hairline Audio-Reactive Spectrum Rule */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 * U }}>
          <span
            style={{
              fontFamily: FONTS.sfText,
              fontSize: 15 * U,
              fontWeight: 600,
              letterSpacing: 3 * U,
              color: "rgba(255,255,255,0.7)",
              textTransform: "uppercase",
            }}
          >
            {config.subjectName}
          </span>
          <div style={{ flex: 1, height: 1.5 * U, background: "rgba(255,255,255,0.16)", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${(18 + bass * 82).toFixed(1)}%`,
                background: `linear-gradient(90deg, ${config.accentGold}, #FFFFFF)`,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: FONTS.sfText,
              fontSize: 15 * U,
              fontWeight: 600,
              letterSpacing: 3 * U,
              color: config.accentGold,
            }}
          >
            {config.yearLabel}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

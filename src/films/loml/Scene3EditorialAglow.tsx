import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LomlConfig, LOML_XOVER } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { AppleGlyph, getScale, MacWindow } from "../../components/AppleUI";
import { StarlightWebGLStage } from "../../components/ThreeBackdrop";

interface Scene3Props {
  config: LomlConfig;
  duration: number;
}

export const Scene3EditorialAglow: React.FC<Scene3Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.65);

  const coreDur = duration - LOML_XOVER;
  const tExitStart = coreDur - 18;

  const entryFade = easeRange(frame, [0, LOML_XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Silky 3D camera sweep across the floating Safari / Apple News+ Reader spread
  const entryP = easeRange(frame, [0, 34], [1, 0], CURVES.whipOut);
  const glideP = easeRange(frame, [26, tExitStart], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);

  const camScale = 0.96 + (1 - entryP) * 0.04 + glideP * 0.12 - exitP * 0.16;
  const camX = entryP * 110 - glideP * 55 - exitP * 280;
  const camRy = entryP * -12 + interpolate(glideP, [0, 1], [4, -6]) + exitP * 14;
  const camRx = entryP * 4 + interpolate(glideP, [0, 1], [-1, 2.5]);
  const exitBlur = exitP * 8;

  // Kinetic typographic beats
  const line1P = appleSpring(frame, fps, 14, "smooth");
  const glowSweep = easeRange(frame, [42, 92], [0, 1], CURVES.expoInOut);
  const line2P = appleSpring(frame, fps, 128, "smooth");

  // Smooth editorial photo crossfade between warm bistro cardigan (#05) -> tailored blazer (#12)
  const photoCross = easeRange(frame, [122, 162], [0, 1], CURVES.appleGlide);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141211",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* True Three.js WebGL Golden-Ash Starlight Fluid Shader + Floating Circular Embers */}
      <StarlightWebGLStage
        palette={["#241E1B", "#4F3D31", "#131113", "#735844"]}
        emberTint={config.accentGold}
        timeOffset={1.6}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.5,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Authentic macOS Sequoia Safari / Apple News+ Reader Editorial Window */}
        <MacWindow S={S} title="apple.news — The Tortured Poets Issue" width={1210} height={850} titlebarHeight={44}>
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#F5F0E7",
              display: "flex",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* LEFT EDITORIAL COLUMN (54%) */}
            <div
              style={{
                width: "54%",
                padding: `${46 * S}px ${48 * S}px`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRight: `${1.2 * S}px solid rgba(20, 18, 16, 0.12)`,
              }}
            >
              {/* Reader Masthead */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
                  <div
                    style={{
                      padding: `${4 * S}px ${11 * S}px`,
                      borderRadius: 6 * S,
                      background: "#161514",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5 * S,
                      fontFamily: FONTS.sfText,
                      fontSize: 12 * S,
                      fontWeight: 700,
                      letterSpacing: 1.6 * S,
                      color: "#F5F0E7",
                    }}
                  >
                    <AppleGlyph size={13 * S} color="#F5F0E7" />
                    <span>NEWS+</span>
                  </div>
                  <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 600, color: "rgba(22,21,20,0.52)", letterSpacing: 0.8 * S }}>
                    EDITORIAL FOLIO · NO. 12
                  </span>
                </div>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, fontWeight: 600, color: "rgba(22,21,20,0.45)" }}>
                  Aa
                </span>
              </div>

              {/* Hero Kinetic Magazine Typography */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 * S }}>
                <div
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 42 * S,
                    fontWeight: 600,
                    color: "rgba(22, 21, 20, 0.72)",
                    letterSpacing: -0.9 * S,
                    opacity: line1P,
                    transform: `translateY(${(1 - line1P) * 24 * S}px)`,
                  }}
                >
                  {config.lyrics.editorialLead}
                </div>

                {/* Highlighted Luminous Serif Hero ("valiant roar") */}
                <div style={{ position: "relative", display: "inline-block", alignSelf: "flex-start" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: -10 * S,
                      right: -10 * S,
                      bottom: 12 * S,
                      height: 36 * S,
                      width: `calc(${glowSweep * 100}% + ${20 * S}px)`,
                      background: "linear-gradient(90deg, rgba(230,184,106,0.55) 0%, rgba(217,107,56,0.38) 100%)",
                      borderRadius: 8 * S,
                    }}
                  />
                  <div
                    style={{
                      position: "relative",
                      fontFamily: FONTS.editorialSerif,
                      fontStyle: "italic",
                      fontSize: 118 * S,
                      fontWeight: 600,
                      lineHeight: 0.96,
                      letterSpacing: -3 * S,
                      color: "#151413",
                      opacity: line1P,
                      transform: `translateY(${(1 - line1P) * 30 * S}px)`,
                    }}
                  >
                    {config.lyrics.editorialHighlight}
                  </div>
                </div>

                {/* Thin Architectural Divider */}
                <div
                  style={{
                    width: interpolate(line2P, [0, 1], [0, 260]) * S,
                    height: 1.5 * S,
                    background: "rgba(22,21,20,0.28)",
                    marginTop: 14 * S,
                    marginBottom: 8 * S,
                  }}
                />

                {/* Second Lyric Line ("What a bland goodbye") */}
                <div
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 48 * S,
                    fontWeight: 700,
                    letterSpacing: -1.4 * S,
                    lineHeight: 1.12,
                    color: "#151413",
                    opacity: line2P,
                    transform: `translateY(${(1 - line2P) * 26 * S}px)`,
                  }}
                >
                  {config.lyrics.editorialSecond}
                </div>
              </div>

              {/* Editorial Footer Metadata */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `${1 * S}px solid rgba(22,21,20,0.14)`, paddingTop: 16 * S }}>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 600, color: "rgba(22,21,20,0.68)" }}>
                  {config.artistName} — {config.trackTitle}
                </span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 500, color: "rgba(22,21,20,0.48)" }}>
                  {config.modelName} · {config.shortDate}
                </span>
              </div>
            </div>

            {/* RIGHT EDITORIAL PORTRAIT COLUMN (46%) */}
            <div style={{ width: "46%", position: "relative", overflow: "hidden", background: "#1B1917" }}>
              <Img
                src={staticFile(config.photos.editorialPrimary)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 18%",
                  transform: `scale(${1.04 + glideP * 0.06})`,
                  filter: "contrast(1.05) saturate(0.92)",
                }}
              />
              {photoCross > 0.01 && (
                <Img
                  src={staticFile(config.photos.editorialSecondary)}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 18%",
                    opacity: photoCross,
                    transform: `scale(${1.08 - photoCross * 0.04 + glideP * 0.04})`,
                    filter: "contrast(1.06) saturate(0.9)",
                  }}
                />
              )}
              {/* Editorial plate caption tag */}
              <div
                style={{
                  position: "absolute",
                  right: 20 * S,
                  bottom: 20 * S,
                  padding: `${6 * S}px ${14 * S}px`,
                  borderRadius: 999 * S,
                  background: "rgba(18, 17, 16, 0.64)",
                  backdropFilter: `blur(${16 * S}px)`,
                  fontFamily: FONTS.sfText,
                  fontSize: 13 * S,
                  fontWeight: 600,
                  color: "#F5F0E7",
                  letterSpacing: 0.8 * S,
                }}
              >
                FIG. {photoCross < 0.5 ? "01" : "02"} — @{config.modelHandle}
              </div>
            </div>
          </div>
        </MacWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

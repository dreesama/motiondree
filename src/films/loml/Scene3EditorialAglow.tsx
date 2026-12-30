import React from "react";
import {
  AbsoluteFill,
  Easing,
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
import { WarmBokehBackdrop } from "./WarmBokehBackdrop";

interface Scene3Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 3 (10.75s -> 15.75s): v1 WARM-CREAM APPLE NEWS+ / SAFARI EDITORIAL FOLIO SPREAD
 * Exact 1:1 sync to loml.mp3:
 * - 11.00s (f=15): "I felt" glides cleanly into place
 * - 12.25s (f=90): Warm matte gold highlighter bar sweeps smoothly behind "aglow" (NO neon glow!)
 * - 14.00s (f=195): Architectural hairline draws -> "like this" slides in + portrait smoothly crossfades FIG. 01 -> FIG. 02
 * - Camouflaged Watermark #2: crisp Safari titlebar "apple.news — dreemotion.folio"
 */
export const Scene3EditorialAglow: React.FC<Scene3Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - LOML_XOVER; // 300f
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, LOML_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;

  // Symmetric simultaneous slide-in from right -> gentle editorial glide -> symmetric slide-out left!
  const entrySlide = 1 - enterP;
  const glideP = easeRange(frame, [20, coreDur], [0, 1], CURVES.cinematicEase);

  const camScale = 1.0 - entrySlide * 0.04 + glideP * 0.045 - exitP * 0.04;
  const camX = entrySlide * 260 - glideP * 20 - exitP * 260;
  const camRy = entrySlide * -9 + interpolate(glideP, [0, 1], [2.5, -3.5]) + exitP * 9;
  const camRx = interpolate(glideP, [0, 1], [-0.8, 1.4]);

  // Exact vocal timing
  const line1P = appleSpring(frame, fps, 14, "smooth");
  const highlightSweep = easeRange(frame, [68, 114], [0, 1], CURVES.expoInOut);
  const line2P = appleSpring(frame, fps, 186, "smooth");
  const photoCross = easeRange(frame, [152, 200], [0, 1], CURVES.appleGlide);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Zero-flicker warm golden bokeh atmosphere */}
      <WarmBokehBackdrop S={S} variant="sepia" timeOffset={1.8} />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.35,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 38 * S,
        }}
      >
        {/* v1 Authentic Warm-Cream Apple News+ Reader Spread (Camouflaged Watermark #2 in URL bar!) */}
        <MacWindow
          S={S}
          title={`apple.news — ${config.camouflagedTag}.folio`}
          width={1210}
          height={825}
          titlebarHeight={44}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#F5F0E7",
              display: "flex",
              flexDirection: "row",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* LEFT EDITORIAL PRINT COLUMN (54%) */}
            <div
              style={{
                width: "54%",
                padding: `${44 * S}px ${48 * S}px`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRight: `${1.2 * S}px solid rgba(20, 18, 16, 0.12)`,
              }}
            >
              {/* Reader Masthead with crisp SVG <AppleGlyph /> */}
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
                  <span style={{ fontFamily: FONTS.sfText, fontSize: 13.5 * S, fontWeight: 600, color: "rgba(22,21,20,0.52)", letterSpacing: 0.8 * S }}>
                    EDITORIAL FOLIO · NO. 12
                  </span>
                </div>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, fontWeight: 600, color: "rgba(22,21,20,0.45)" }}>
                  Aa
                </span>
              </div>

              {/* Hero Magazine Typography ("I felt [aglow] / like this") */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 * S }}>
                <div
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 44 * S,
                    fontWeight: 600,
                    color: "rgba(22, 21, 20, 0.72)",
                    letterSpacing: -0.9 * S,
                    opacity: line1P,
                    transform: `translateY(${(1 - line1P) * 20 * S}px)`,
                  }}
                >
                  {config.lyrics.editorialLead}
                </div>

                {/* Warm Matte Gold Highlighter Sweep behind "aglow" (Zero stub before sweep, zero neon glow!) */}
                <div style={{ position: "relative", display: "inline-block", alignSelf: "flex-start" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: -10 * S,
                      bottom: 10 * S,
                      height: 36 * S,
                      width: `calc(${(highlightSweep * 100).toFixed(2)}% + ${(20 * highlightSweep * S).toFixed(2)}px)`,
                      opacity: easeRange(highlightSweep, [0, 0.06], [0, 1], CURVES.cinematicEase),
                      background: "linear-gradient(90deg, rgba(230,184,106,0.56) 0%, rgba(217,107,56,0.34) 100%)",
                      borderRadius: 8 * S,
                    }}
                  />
                  <div
                    style={{
                      position: "relative",
                      fontFamily: FONTS.editorialSerif,
                      fontStyle: "italic",
                      fontSize: 128 * S,
                      fontWeight: 600,
                      lineHeight: 0.94,
                      letterSpacing: -3 * S,
                      color: "#151413",
                      opacity: line1P,
                      transform: `translateY(${(1 - line1P) * 26 * S}px)`,
                    }}
                  >
                    {config.lyrics.editorialHighlight}
                  </div>
                </div>

                <div
                  style={{
                    width: interpolate(line2P, [0, 1], [0, 240]) * S,
                    height: 1.5 * S,
                    background: "rgba(22,21,20,0.28)",
                    marginTop: 14 * S,
                    marginBottom: 8 * S,
                  }}
                />

                <div
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 52 * S,
                    fontWeight: 700,
                    letterSpacing: -1.4 * S,
                    lineHeight: 1.1,
                    color: "#151413",
                    opacity: line2P,
                    transform: `translateY(${(1 - line2P) * 22 * S}px)`,
                  }}
                >
                  {config.lyrics.editorialSecond}
                </div>
              </div>

              {/* Clean Print Metadata (Zero subject name!) */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `${1 * S}px solid rgba(22,21,20,0.14)`, paddingTop: 16 * S }}>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 600, color: "rgba(22,21,20,0.68)" }}>
                  {config.artistName} — {config.trackTitle}
                </span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 500, color: "rgba(22,21,20,0.48)" }}>
                  Issue 12 · {config.shortDate}
                </span>
              </div>
            </div>

            {/* RIGHT EDITORIAL PORTRAIT COLUMN (46% — Always mounted both images for zero-pop crossfade!) */}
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
                  transform: `scale(${1.03 + glideP * 0.05})`,
                  filter: "contrast(1.05) saturate(0.92)",
                }}
              />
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
                  transform: `scale(${1.07 - photoCross * 0.03 + glideP * 0.03})`,
                  filter: "contrast(1.06) saturate(0.9)",
                }}
              />

              {/* Smoothly crossfading FIG. 01 -> FIG. 02 plate badge (Crisp single line, zero wrapping!) */}
              <div
                style={{
                  position: "absolute",
                  right: 20 * S,
                  bottom: 20 * S,
                  borderRadius: 999 * S,
                  background: "rgba(18, 17, 16, 0.66)",
                  backdropFilter: `blur(${16 * S}px)`,
                  fontFamily: FONTS.sfText,
                  fontSize: 12.5 * S,
                  fontWeight: 600,
                  color: "#F5F0E7",
                  letterSpacing: 0.7 * S,
                  width: 146 * S,
                  height: 30 * S,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ position: "absolute", whiteSpace: "nowrap", opacity: 1 - photoCross }}>
                  FIG. 01 · 35MM
                </span>
                <span style={{ position: "absolute", whiteSpace: "nowrap", opacity: photoCross }}>
                  FIG. 02 · 35MM
                </span>
              </div>
            </div>
          </div>
        </MacWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

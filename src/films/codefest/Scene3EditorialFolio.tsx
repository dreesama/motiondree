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
import { CodefestConfig, CODEFEST_XOVER } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { AppleGlyph, getScale, MacWindow } from "../../components/AppleUI";
import { WarmBokehBackdrop } from "../loml/WarmBokehBackdrop";

interface Scene3Props {
  config: CodefestConfig;
  duration: number;
}

/**
 * SCENE 3 (10.25s -> 16.25s): WARM-CREAM APPLE NEWS+ STI CODEFEST EDITORIAL FOLIO SPREAD
 * Synced to Good Days beats (11.25s = 60f, 13.25s = 180f, 15.00s = 285f)
 * Camouflaged Watermark #2: crisp Safari titlebar "apple.news — dreemotion.folio"
 */
export const Scene3EditorialFolio: React.FC<Scene3Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - CODEFEST_XOVER; // 360f
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, CODEFEST_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;
  const entrySlide = 1 - enterP;

  const glideP = easeRange(frame, [20, coreDur], [0, 1], CURVES.cinematicEase);
  const camScale = 1.0 - entrySlide * 0.04 + glideP * 0.045 - exitP * 0.04;
  const camX = entrySlide * 260 - glideP * 20 - exitP * 260;
  const camRy = entrySlide * -9 + interpolate(glideP, [0, 1], [2.5, -3.5]) + exitP * 9;
  const camRx = interpolate(glideP, [0, 1], [-0.8, 1.4]);

  const line1P = appleSpring(frame, fps, 22, "smooth");
  const highlightSweep = easeRange(frame, [130, 185], [0, 1], CURVES.expoInOut);
  const line2P = appleSpring(frame, fps, 210, "smooth");
  const photoCross = easeRange(frame, [175, 225], [0, 1], CURVES.appleGlide);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <WarmBokehBackdrop S={S} variant="sepia" timeOffset={1.9} />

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
            {/* LEFT EDITORIAL COLUMN (54%) */}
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
                    STI CODEFEST EDITION
                  </span>
                </div>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, fontWeight: 600, color: "rgba(22,21,20,0.45)" }}>
                  Aa
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 * S }}>
                <div
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 40 * S,
                    fontWeight: 600,
                    color: "rgba(22, 21, 20, 0.72)",
                    letterSpacing: -0.9 * S,
                    opacity: line1P,
                    transform: `translateY(${(1 - line1P) * 20 * S}px)`,
                  }}
                >
                  {config.copy.editorialLead}
                </div>

                {/* Warm Matte Gold Highlighter Sweep behind "built this" (Zero pre-sweep stub!) */}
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
                      fontSize: 122 * S,
                      fontWeight: 600,
                      lineHeight: 0.94,
                      letterSpacing: -3 * S,
                      color: "#151413",
                      opacity: line1P,
                      transform: `translateY(${(1 - line1P) * 26 * S}px)`,
                    }}
                  >
                    {config.copy.editorialHighlight}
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
                    fontSize: 42 * S,
                    fontWeight: 700,
                    letterSpacing: -1.1 * S,
                    lineHeight: 1.12,
                    color: "#151413",
                    opacity: line2P,
                    transform: `translateY(${(1 - line2P) * 22 * S}px)`,
                  }}
                >
                  {config.copy.editorialSecond}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `${1 * S}px solid rgba(22,21,20,0.14)`, paddingTop: 16 * S }}>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 600, color: "rgba(22,21,20,0.68)" }}>
                  {config.teamName} — {config.eventTitle}
                </span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, fontWeight: 500, color: "rgba(22,21,20,0.48)" }}>
                  National Finals
                </span>
              </div>
            </div>

            {/* RIGHT EDITORIAL PORTRAIT COLUMN (46% — Always mounted both images for zero-pop crossfade!) */}
            <div style={{ width: "46%", position: "relative", overflow: "hidden", background: "#1B1917" }}>
              <Img
                src={staticFile(config.photos.practice)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 42%",
                  transform: `scale(${1.03 + glideP * 0.05})`,
                  filter: "contrast(1.05) saturate(0.95)",
                }}
              />
              <Img
                src={staticFile(config.photos.arena)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 40%",
                  opacity: photoCross,
                  transform: `scale(${1.07 - photoCross * 0.03 + glideP * 0.03})`,
                  filter: "contrast(1.06) saturate(0.95)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  right: 20 * S,
                  bottom: 20 * S,
                  borderRadius: 999 * S,
                  background: "rgba(18, 17, 16, 0.68)",
                  backdropFilter: `blur(${16 * S}px)`,
                  fontFamily: FONTS.sfText,
                  fontSize: 12 * S,
                  fontWeight: 600,
                  color: "#F5F0E7",
                  letterSpacing: 0.7 * S,
                  width: 176 * S,
                  height: 30 * S,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ position: "absolute", whiteSpace: "nowrap", opacity: 1 - photoCross }}>
                  CHAPTER 01 · PREP
                </span>
                <span style={{ position: "absolute", whiteSpace: "nowrap", opacity: photoCross }}>
                  CHAPTER 02 · ARENA
                </span>
              </div>
            </div>
          </div>
        </MacWindow>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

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
import { AppleGlass, getScale } from "../../components/AppleUI";
import { WarmBokehBackdrop } from "../loml/WarmBokehBackdrop";

interface Scene6Props {
  config: CodefestConfig;
  duration: number;
}

/**
 * SCENE 6 (25.00s -> 30.00s): FROSTED iOS 18 AIRDROP -> WARM GOLDEN-HOUR VICTORY GALLERY FRAME -> SEAMLESS LOOP
 * Synced to Good Days climax peaks (26.20s AirDrop Accept tap = 72f, MAX PEAK 27.50s = 150f "Good days — we made it.")!
 * Camouflaged Watermark #4: subtle "dreemotion · 35mm" embossed on gallery border — ZERO footer, ZERO outro card!
 */
export const Scene6VictoryFinale: React.FC<Scene6Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const slideEase = Easing.inOut(Easing.cubic);
  const enterP = easeRange(frame, [0, CODEFEST_XOVER], [0, 1], slideEase);
  const entryFade = enterP;
  const entrySlide = 1 - enterP;

  const tTap = 72; // 26.20s
  const sheetIn = appleSpring(frame, fps, 8, "smooth");
  const tapRipple = Math.exp(-Math.pow((frame - tTap) / 7, 2));
  const acceptExpand = easeRange(frame, [tTap + 8, tTap + 40], [0, 1], CURVES.expoInOut);

  // Celebratory quote arrives right on MAX PEAK 27.50s (f=144)!
  const quoteIn = appleSpring(frame, fps, 144, "smooth");
  const endFade = easeRange(frame, [duration - 34, duration - 2], [1, 0], CURVES.cinematicEase);

  const camScale =
    1.0 -
    entrySlide * 0.04 +
    interpolate(frame, [0, duration], [0, 0.04], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade,
      }}
    >
      <AbsoluteFill style={{ opacity: endFade }}>
        <WarmBokehBackdrop S={S} variant="ember" timeOffset={5.2} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          opacity: endFade,
          transform: cameraTransform(
            {
              x: entrySlide * 260 + drift.x,
              y: drift.y,
              ry: entrySlide * -8,
              rz: drift.rz * 0.3,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
        }}
      >
        {/* PHASE 1: FROSTED iOS 18 AIRDROP MEMORY SHEET */}
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 48 * S,
            opacity: sheetIn * (1 - acceptExpand),
            transform: `scale(${0.92 + 0.08 * sheetIn + acceptExpand * 0.08}) translateY(${(1 - sheetIn) * 32 * S}px)`,
            zIndex: 20,
          }}
        >
          <AppleGlass
            S={S}
            radius={32}
            blur={38}
            tint="rgba(26, 26, 30, 0.84)"
            borderAlpha={0.22}
            style={{
              width: 520 * S,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ padding: `${24 * S}px ${26 * S}px ${16 * S}px`, textAlign: "center" }}>
              <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 22 * S, fontWeight: 700, color: "#FFFFFF" }}>
                AirDrop
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, color: "rgba(255,255,255,0.68)", marginTop: 4 * S }}>
                {config.copy.airdropSubtitle}
              </div>
            </div>

            <div style={{ padding: `0 ${22 * S}px ${20 * S}px` }}>
              <div style={{ width: "100%", height: 340 * S, borderRadius: 20 * S, overflow: "hidden", boxShadow: `0 ${12 * S}px ${30 * S}px rgba(0,0,0,0.42)` }}>
                <Img
                  src={staticFile(config.photos.victory)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 32%" }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                borderTop: `${1 * S}px solid rgba(255,255,255,0.16)`,
                height: 68 * S,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfText,
                  fontSize: 20 * S,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.58)",
                  borderRight: `${1 * S}px solid rgba(255,255,255,0.16)`,
                }}
              >
                Decline
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 20 * S,
                  fontWeight: 700,
                  color: "#0A84FF",
                  background: `rgba(10, 132, 255, ${(0.24 * tapRipple).toFixed(3)})`,
                }}
              >
                Accept
              </div>
            </div>
          </AppleGlass>
        </AbsoluteFill>

        {/* PHASE 2: WARM GOLDEN-HOUR VICTORY GALLERY FRAME (100% Framed, Zero footer, Zero outro card!) */}
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 58 * S,
            gap: 28 * S,
            opacity: acceptExpand,
            transform: `scale(${0.92 + 0.08 * acceptExpand})`,
            zIndex: 15,
          }}
        >
          <div
            style={{
              width: 860 * S,
              height: 640 * S,
              borderRadius: 16 * S,
              padding: `${18 * S}px ${18 * S}px ${48 * S}px ${18 * S}px`,
              background: "#161515",
              border: `${1.2 * S}px solid rgba(230,184,106,0.26)`,
              boxShadow: `0 ${28 * S}px ${74 * S}px rgba(0,0,0,0.62)`,
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ flex: 1, borderRadius: 8 * S, overflow: "hidden", position: "relative", background: "#0B0B0C" }}>
              <Img
                src={staticFile(config.photos.victory)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 30%",
                  filter: "contrast(1.06) saturate(1.04) brightness(1.02)",
                  transform: `scale(${1.02 + acceptExpand * 0.03})`,
                }}
              />
            </div>

            {/* Matte Gallery Border EXIF Strip (Camouflaged Watermark #4) */}
            <div
              style={{
                position: "absolute",
                left: 22 * S,
                right: 22 * S,
                bottom: 14 * S,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: FONTS.sfText,
                fontSize: 12 * S,
                fontWeight: 500,
                letterSpacing: 1.1 * S,
                color: "rgba(242, 237, 228, 0.48)",
              }}
            >
              <span>{config.eventTitle.toUpperCase()} · TEAM OF 3</span>
              <span>{config.camouflagedTag} · 35mm</span>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              opacity: quoteIn,
              transform: `translateY(${(1 - quoteIn) * 14 * S}px)`,
              fontFamily: FONTS.editorialSerif,
              fontStyle: "italic",
              fontSize: 64 * S,
              fontWeight: 500,
              color: "#F5EFE6",
              letterSpacing: -0.9 * S,
              lineHeight: 1.0,
            }}
          >
            {config.copy.victoryQuote}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

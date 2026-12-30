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
import { AppleGlass, getScale } from "../../components/AppleUI";
import { WarmBokehBackdrop } from "./WarmBokehBackdrop";

interface Scene6Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 6 (25.00s -> 30.00s): v1 FROSTED iOS 18 AIRDROP SHEET -> FRAMED LEICA MONOCHROME GALLERY -> SEAMLESS LOOP
 * Exact 1:1 sync to loml.mp3:
 * - 25.25s (f=15): Frosted dark iOS 18 AirDrop sheet ("You and I go from one kiss")
 * - 26.20s (f=72): Clean blue haptic Accept tap smoothly opens the Leica Silver-Gelatin Monochrome Gallery Frame
 * - 27.75s (f=165): "to gettin' married" whispers cleanly in warm ivory italic serif!
 * - Camouflaged Watermark #4: subtle "dreemotion · 35mm" embossed on the Leica matte frame corner
 * - ZERO footer, ZERO outro card, ZERO raw full-bleed unframed edge, ZERO 1-frame conditional mounts -> fades smoothly to #050608!
 */
export const Scene6AirDropMonochrome: React.FC<Scene6Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const slideEase = Easing.inOut(Easing.cubic);
  const enterP = easeRange(frame, [0, LOML_XOVER], [0, 1], slideEase);
  const entryFade = enterP;
  const entrySlide = 1 - enterP;

  // Smooth AirDrop Accept tap at f=72 (26.20s peak!) -> seamless expand into Leica Gallery Frame!
  const tTap = 72;
  const sheetIn = appleSpring(frame, fps, 8, "smooth");
  const tapRipple = Math.exp(-Math.pow((frame - tTap) / 7, 2));
  const acceptExpand = easeRange(frame, [tTap + 8, tTap + 40], [0, 1], CURVES.expoInOut);

  // Smooth continuous silver-gelatin portrait crossfade A -> B (BOTH mounted from frame 0 — zero pop!)
  const monoCross = easeRange(frame, [tTap + 68, tTap + 114], [0, 1], CURVES.appleGlide);

  const monoQuoteIn = appleSpring(frame, fps, 160, "smooth");
  // Clean dissolve to #050608 matching Scene 1 Frame 0 seamlessly (Zero outro card, Zero footer!)
  const endFade = easeRange(frame, [duration - 34, duration - 2], [1, 0], CURVES.cinematicEase);

  const camScale = 1.0 - entrySlide * 0.03 + interpolate(frame, [0, duration], [0, 0.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade,
      }}
    >
      {/* Subtle dark matte backdrop dissolving cleanly to #050608 at loop boundary */}
      <AbsoluteFill style={{ opacity: endFade }}>
        <WarmBokehBackdrop S={S} variant="sepia" timeOffset={5.0} />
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
        {/* PHASE 1: AUTHENTIC FROSTED DARK iOS 18 AIRDROP SHEET (Always mounted, smoothly fades out on Accept!) */}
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
                “{config.lyrics.airdropLine}”
              </div>
            </div>

            <div style={{ padding: `0 ${22 * S}px ${20 * S}px` }}>
              <div style={{ width: "100%", height: 340 * S, borderRadius: 20 * S, overflow: "hidden", boxShadow: `0 ${12 * S}px ${30 * S}px rgba(0,0,0,0.42)` }}>
                <Img
                  src={staticFile(config.photos.airdropPreview)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 24%" }}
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

        {/* PHASE 2: FRAMED LEICA SILVER-GELATIN MONOCHROME GALLERY FRAME (Always mounted, smooth reveal!) */}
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
          {/* Matte Gallery Frame with Subtle Camouflaged Watermark #4 ("dreemotion · 35mm") */}
          <div
            style={{
              width: 860 * S,
              height: 640 * S,
              borderRadius: 16 * S,
              padding: `${18 * S}px ${18 * S}px ${48 * S}px ${18 * S}px`,
              background: "#161515",
              border: `${1.2 * S}px solid rgba(255,255,255,0.16)`,
              boxShadow: `0 ${28 * S}px ${74 * S}px rgba(0,0,0,0.62)`,
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ flex: 1, borderRadius: 8 * S, overflow: "hidden", position: "relative", background: "#0B0B0C" }}>
              {/* Silver-Gelatin Portrait A */}
              <Img
                src={staticFile(config.photos.monochromeA)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 24%",
                  opacity: 1 - monoCross,
                  filter: "grayscale(1) contrast(1.16) brightness(1.02)",
                  transform: `scale(${1.02 + monoCross * 0.03})`,
                }}
              />
              {/* Silver-Gelatin Portrait B (Always mounted — zero pop!) */}
              <Img
                src={staticFile(config.photos.monochromeB)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 18%",
                  opacity: monoCross,
                  filter: "grayscale(1) contrast(1.16) brightness(1.03)",
                  transform: `scale(${1.05 - monoCross * 0.03})`,
                }}
              />
            </div>

            {/* Subtle Leica Matte Border EXIF Strip (Camouflaged Watermark #4) */}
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
                color: "rgba(242, 237, 228, 0.42)",
              }}
            >
              <span>LEICA M · MONOCHROM</span>
              <span>{config.camouflagedTag} · 35mm</span>
            </div>
          </div>

          {/* Quiet Poetic Whisper ("to gettin' married") — Zero footer below! */}
          <div
            style={{
              textAlign: "center",
              opacity: monoQuoteIn,
              transform: `translateY(${(1 - monoQuoteIn) * 14 * S}px)`,
              fontFamily: FONTS.editorialSerif,
              fontStyle: "italic",
              fontSize: 64 * S,
              fontWeight: 500,
              color: "#F5EFE6",
              letterSpacing: -0.9 * S,
              lineHeight: 1.0,
            }}
          >
            {config.lyrics.monochromeQuote}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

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
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { AppleGlass, getScale } from "../../components/AppleUI";
import { WarmBokehBackdrop } from "./WarmBokehBackdrop";

interface Scene2Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 2 (06.00s -> 10.75s): v1 iOS 18 CONTACT POSTER DEPTH CARD -> 3D SPINNING TTPD VINYL SLEEVE
 * Exact 1:1 sync to loml.mp3:
 * - 06.25s (f=15): Framed iOS 18 Contact Poster with Depth Effect ("Better Safe" behind cutout!)
 * - 08.00s -> 08.75s (f=120 -> 165): Smoothly glides into v1's 3D rotating TTPD Vinyl Sleeve & Matte Black Disc
 *   with "I thought I was better safe / than starry-eyed"!
 * - Zero subject name text, zero raw full-bleed unframed edge, zero exaggerated glow, zero 1-frame pops!
 */
export const Scene2ContactPosterIsland: React.FC<Scene2Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - LOML_XOVER; // 285f
  const tVinylExpand = 122; // ~08.03s -> full vinyl right on "than starry-eyed" (08.75s = 165f)!
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, LOML_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;

  // Symmetric simultaneous slide-in from right -> steady glide -> symmetric slide-out left!
  const entrySlide = 1 - enterP;
  const vinylP = easeRange(frame, [tVinylExpand, tVinylExpand + 36], [0, 1], CURVES.expoInOut);

  const camX = entrySlide * 260 - exitP * 260;
  const camScale = 1.0 - entrySlide * 0.04 + vinylP * 0.03 - exitP * 0.04;
  const camRy = entrySlide * -9 + vinylP * -3 + exitP * 9;

  // 3D Vinyl Record sliding smoothly out of TTPD Sleeve & spinning cleanly
  const vinylSlideOut = easeRange(frame, [tVinylExpand + 14, tVinylExpand + 68], [0, 188], CURVES.appleGlide);
  const vinylSpinDeg = Math.max(0, frame - tVinylExpand) * 1.3;
  const vinylTiltY = interpolate(vinylP, [0, 1], [-18, -8]) + Math.sin(frame * 0.028) * 2.5;
  const bottomLineIn = easeRange(frame, [154, 180], [0, 1], CURVES.appleGlide);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Warm matte sepia bokeh backdrop */}
      <WarmBokehBackdrop S={S} variant="sepia" timeOffset={0.6} />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: drift.y,
              ry: camRy,
              rz: drift.rz * 0.35,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
        }}
      >
        {/* PHASE 1: FRAMED iOS 18 CONTACT POSTER CARD WITH DEPTH EFFECT (Always mounted, smooth opacity fade!) */}
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 52 * S,
            opacity: 1 - vinylP,
            transform: `scale(${1 - vinylP * 0.06}) translateY(${vinylP * -28 * S}px)`,
          }}
        >
          <AppleGlass
            S={S}
            radius={42}
            blur={30}
            tint="rgba(24, 22, 20, 0.72)"
            borderAlpha={0.22}
            style={{
              width: 640 * S,
              height: 820 * S,
              padding: 14 * S,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                flex: 1,
                borderRadius: 30 * S,
                overflow: "hidden",
                position: "relative",
                background: "#161413",
              }}
            >
              {/* Layer 1: Base Portrait */}
              <Img
                src={staticFile(config.photos.contactPosterBg)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 20%",
                  transform: `scale(${1.02 + (1 - entrySlide) * 0.03})`,
                }}
              />

              {/* Subtle top vignette for editorial legibility */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(16,14,12,0.52) 0%, rgba(16,14,12,0.08) 42%, rgba(16,14,12,0.58) 100%)",
                }}
              />

              {/* Layer 2: Giant Editorial Depth Title tucked behind the neural cutout! */}
              <div
                style={{
                  position: "absolute",
                  top: 66 * S,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.sfText,
                    fontSize: 13 * S,
                    fontWeight: 600,
                    letterSpacing: 2.2 * S,
                    color: "rgba(246, 239, 228, 0.78)",
                    textTransform: "uppercase",
                  }}
                >
                  {config.lyrics.vinylQuoteTop}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.editorialSerif,
                    fontStyle: "italic",
                    fontSize: 118 * S,
                    fontWeight: 600,
                    color: "#F5EFE6",
                    letterSpacing: -2.4 * S,
                    lineHeight: 0.94,
                    marginTop: 8 * S,
                  }}
                >
                  {config.lyrics.posterHeadline}
                </div>
              </div>

              {/* Layer 3: Crisp Foreground Neural Subject Cutout overlapping the headline! */}
              <Img
                src={staticFile(config.photos.contactPosterCutout)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 20%",
                  transform: `scale(${1.02 + (1 - entrySlide) * 0.03})`,
                }}
              />

              {/* Clean bottom Contact Poster pill (Zero subject name!) */}
              <div
                style={{
                  position: "absolute",
                  bottom: 24 * S,
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                <AppleGlass
                  S={S}
                  radius={999}
                  blur={22}
                  tint="rgba(18, 17, 16, 0.62)"
                  borderAlpha={0.22}
                  style={{
                    padding: `${8 * S}px ${22 * S}px`,
                    fontFamily: FONTS.sfText,
                    fontSize: 14 * S,
                    fontWeight: 600,
                    color: "rgba(246, 239, 228, 0.88)",
                    letterSpacing: 0.5 * S,
                    whiteSpace: "nowrap",
                  }}
                >
                  Contact Poster · {config.trackTitle}
                </AppleGlass>
              </div>
            </div>
          </AppleGlass>
        </AbsoluteFill>

        {/* PHASE 2: v1 3D SPINNING OFFICIAL TTPD VINYL SLEEVE & MATTE DISC (Always mounted, smooth glide in!) */}
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 58 * S,
            opacity: vinylP,
            transform: `translateY(${(1 - vinylP) * 52 * S}px) scale(${0.86 + 0.14 * vinylP})`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 680 * S,
              height: 480 * S,
              transform: `perspective(${1600 * S}px) rotateY(${vinylTiltY}deg) rotateX(2.5deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Spinning 12" Matte Black Vinyl Disc */}
            <div
              style={{
                position: "absolute",
                left: (95 + vinylSlideOut) * S,
                top: 18 * S,
                width: 444 * S,
                height: 444 * S,
                borderRadius: "50%",
                background:
                  "repeating-radial-gradient(circle at center, #141416 0px, #141416 3px, #1E1D1F 4px, #121214 6px)",
                border: `${1.5 * S}px solid rgba(255,255,255,0.14)`,
                boxShadow: `0 ${26 * S}px ${68 * S}px rgba(0,0,0,0.68)`,
                transform: `rotate(${vinylSpinDeg}deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background:
                    "conic-gradient(from 35deg, transparent 0deg, rgba(245,232,210,0.12) 42deg, transparent 92deg, transparent 190deg, rgba(245,232,210,0.09) 230deg, transparent 280deg)",
                }}
              />
              <div
                style={{
                  width: 148 * S,
                  height: 148 * S,
                  borderRadius: "50%",
                  background: "#EFE9DF",
                  border: `${1.5 * S}px solid rgba(0,0,0,0.14)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  color: "#1B1A18",
                }}
              >
                <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 27 * S, fontWeight: 700 }}>
                  {config.trackTitle}
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 9.5 * S, fontWeight: 700, letterSpacing: 1.4 * S, opacity: 0.65, marginTop: 2 * S }}>
                  SIDE B · 33 RPM
                </div>
                <div style={{ width: 13 * S, height: 13 * S, borderRadius: "50%", background: "#0A0A0C", marginTop: 7 * S }} />
              </div>
            </div>

            {/* Official 1400x1400 TTPD Vinyl Sleeve */}
            <div
              style={{
                position: "absolute",
                left: 36 * S,
                top: 0,
                width: 480 * S,
                height: 480 * S,
                borderRadius: 14 * S,
                overflow: "hidden",
                boxShadow: `0 ${32 * S}px ${84 * S}px rgba(0,0,0,0.72), inset 0 0 0 ${1.5 * S}px rgba(255,255,255,0.2)`,
                background: "#E8E2D8",
              }}
            >
              <Img
                src={staticFile(config.photos.albumCover)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Clean Poetic Lyric Caption synced 1:1 ("I thought I was better safe / than starry-eyed") */}
          <div style={{ marginTop: 40 * S, textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 21 * S,
                fontWeight: 500,
                color: "rgba(242, 237, 228, 0.65)",
                letterSpacing: 0.8 * S,
              }}
            >
              {config.lyrics.vinylQuoteTop}
            </div>
            <div
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 66 * S,
                fontWeight: 500,
                color: "#F6EFE4",
                letterSpacing: -1.2 * S,
                marginTop: 4 * S,
                opacity: 0.35 + bottomLineIn * 0.65,
                transform: `translateY(${(1 - bottomLineIn) * 14 * S}px)`,
              }}
            >
              {config.lyrics.vinylQuoteBottom}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

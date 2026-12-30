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
import { AppleGlass, getScale } from "../../components/AppleUI";

interface Scene6Props {
  config: LomlConfig;
  duration: number;
}

export const Scene6AirDropMonochrome: React.FC<Scene6Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.85);

  const entryFade = easeRange(frame, [0, LOML_XOVER], [0, 1], CURVES.appleGlide);

  // Phase 1 (0..104f): Authentic Frosted iOS 18 AirDrop Memory Sheet -> haptic tap on "Accept" at f=86!
  // Phase 2 (96..256f): Sheet dissolves & expands seamlessly into full-bleed Leica Silver-Gelatin Monochrome!
  const tTap = 84;
  const sheetIn = appleSpring(frame, fps, 8, "smooth");
  const tapRipple = Math.exp(-Math.pow((frame - tTap) / 6, 2));
  const acceptExpand = easeRange(frame, [tTap + 6, tTap + 34], [0, 1], CURVES.expoInOut);

  // Smooth crossfade from midnight shadow portrait (#11) -> iconic minimal portrait (#17)
  const monoCross = easeRange(frame, [tTap + 52, tTap + 96], [0, 1], CURVES.appleGlide);

  // Subtle Leica directional shutter-drag breath (refined & silky, never muddy!)
  const shutterDrag =
    2.4 +
    Math.sin(monoCross * Math.PI) * 12 +
    Math.sin(frame * 0.08) * 1.1;

  // Smooth luxury slow push-in
  const camScale =
    1.05 +
    interpolate(frame, [0, duration], [0, 0.10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Smooth fade to deep cinema black at end for static dreemotion outro!
  const endFade = easeRange(frame, [duration - 30, duration], [1, 0], CURVES.cinematicEase);

  const monoQuoteIn = appleSpring(frame, fps, tTap + 32, "smooth");
  const footerOpacity = easeRange(frame, [tTap + 20, tTap + 42], [0, 1], CURVES.appleGlide) * endFade;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050608",
        overflow: "hidden",
        opacity: entryFade,
      }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id="lomlLeicaDrag" x="-20%" y="-10%" width="140%" height="120%">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${(shutterDrag * 0.45 * S).toFixed(2)} ${(0.6 * S).toFixed(2)}`}
            />
          </filter>
        </defs>
      </svg>

      {/* BACKGROUND / FULL-BLEED LEICA MONOCHROME STAGE */}
      <AbsoluteFill
        style={{
          opacity: endFade,
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y,
              rz: drift.rz * 0.5,
              scale: camScale,
              perspective: 1750,
            },
            S
          ),
        }}
      >
        {/* Portrait A (starts slightly blurred behind AirDrop sheet -> clears & turns silver-gelatin B&W on Accept!) */}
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
            filter: `grayscale(${(0.35 + 0.65 * acceptExpand).toFixed(3)}) contrast(1.2) brightness(${(0.68 + 0.36 * acceptExpand).toFixed(3)}) blur(${((1 - acceptExpand) * 14 * S).toFixed(1)}px) url(#lomlLeicaDrag)`,
          }}
        />

        {/* Portrait B: Minimalist Studio B&W Finale */}
        {monoCross > 0.01 && (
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
              filter: "grayscale(1) contrast(1.18) brightness(1.04) url(#lomlLeicaDrag)",
            }}
          />
        )}

        {/* Luminous sharp eye-preservation pass */}
        {acceptExpand > 0.4 && (
          <Img
            src={staticFile(monoCross < 0.5 ? config.photos.monochromeA : config.photos.monochromeB)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: monoCross < 0.5 ? "50% 24%" : "50% 18%",
              opacity: 0.42 * acceptExpand * (1 - Math.sin(monoCross * Math.PI)),
              filter: "grayscale(1) contrast(1.15)",
            }}
          />
        )}
      </AbsoluteFill>

      {/* Leica Optical Vignette & Scrim */}
      <AbsoluteFill
        style={{
          opacity: endFade,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.06) 45%, rgba(0,0,0,0.72) 100%)",
        }}
      />

      {/* PHASE 1: Authentic iOS 18 Frosted AirDrop Memory Sheet */}
      {acceptExpand < 0.98 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: sheetIn * (1 - acceptExpand),
            transform: `translateY(${(1 - sheetIn) * 65 * S}px) scale(${0.92 + 0.08 * sheetIn + acceptExpand * 0.16})`,
            zIndex: 40,
          }}
        >
          <AppleGlass
            S={S}
            radius={36}
            blur={40}
            tint="rgba(34, 34, 38, 0.72)"
            borderAlpha={0.3}
            style={{
              width: 560 * S,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Header */}
            <div style={{ padding: `${26 * S}px ${28 * S}px ${18 * S}px`, textAlign: "center" }}>
              <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 26 * S, fontWeight: 700, color: "#FFFFFF" }}>
                AirDrop
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 19 * S, color: "rgba(255,255,255,0.78)", marginTop: 6 * S }}>
                “{config.modelName}” would like to share a memory.
              </div>
              <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 24 * S, color: config.accentGold, marginTop: 4 * S }}>
                {config.lyrics.airdropLine}
              </div>
            </div>

            {/* Preview Thumbnail */}
            <div style={{ padding: `0 ${26 * S}px ${22 * S}px` }}>
              <div style={{ width: "100%", height: 340 * S, borderRadius: 20 * S, overflow: "hidden", boxShadow: `0 ${12 * S}px ${32 * S}px rgba(0,0,0,0.45)` }}>
                <Img
                  src={staticFile(config.photos.airdropPreview)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 24%" }}
                />
              </div>
            </div>

            {/* Decline / Accept Action Bar */}
            <div
              style={{
                display: "flex",
                borderTop: `${1 * S}px solid rgba(255,255,255,0.16)`,
                height: 74 * S,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfText,
                  fontSize: 22 * S,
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
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 22 * S,
                  fontWeight: 700,
                  color: "#0A84FF",
                  background: `rgba(10, 132, 255, ${(0.22 * tapRipple).toFixed(3)})`,
                }}
              >
                Accept
              </div>
            </div>
          </AppleGlass>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Quiet Poetic Center-Lower Whisper ("you're the loss of my life") */}
      {acceptExpand > 0.25 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 136 * S,
            textAlign: "center",
            opacity: monoQuoteIn * endFade,
            transform: `translateY(${(1 - monoQuoteIn) * 18 * S}px)`,
            fontFamily: FONTS.editorialSerif,
            fontStyle: "italic",
            fontSize: 64 * S,
            fontWeight: 500,
            color: "rgba(255, 252, 246, 0.94)",
            letterSpacing: -0.8 * S,
            textShadow: `0 ${6 * S}px ${28 * S}px rgba(0,0,0,0.75)`,
            pointerEvents: "none",
          }}
        >
          {config.lyrics.monochromeQuote}
        </div>
      )}

      {/* Minimalist Lower-Left Editorial Film Footer */}
      <div
        style={{
          position: "absolute",
          left: 48 * S,
          bottom: 42 * S,
          opacity: footerOpacity,
          fontFamily: FONTS.sfText,
          color: "rgba(255,255,255,0.9)",
          lineHeight: 1.42,
          textShadow: `0 ${2 * S}px ${14 * S}px rgba(0,0,0,0.75)`,
        }}
      >
        <div style={{ fontSize: 23 * S, fontWeight: 700, letterSpacing: -0.2 * S }}>
          {config.trackTitle}
        </div>
        <div style={{ fontSize: 18 * S, fontWeight: 500, opacity: 0.86 }}>
          {config.artistName} × {config.modelName}
        </div>
        <div style={{ fontSize: 15 * S, fontWeight: 400, opacity: 0.66, letterSpacing: 0.3 * S }}>
          {config.watermarkName}  •  {config.shortDate}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 7: 100% STATIC Minimalist `dreemotion` Outro Watermark (ZERO zooming!)
 * Clean opacity fade in -> crisp static hold -> dissolve cleanly to #050608 for seamless loop!
 */
export const Scene7LomlOutro: React.FC<{
  config: LomlConfig;
  duration: number;
}> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);

  const bgOpacity = easeRange(frame, [0, 24], [0, 1], CURVES.cinematicEase);
  const textIn = easeRange(frame, [18, 36], [0, 1], CURVES.cinematicEase);
  const textOut = easeRange(frame, [duration - 24, duration - 2], [1, 0], CURVES.cinematicEase);
  const textOpacity = textIn * textOut;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(5, 6, 8, ${bgOpacity.toFixed(3)})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity: textOpacity,
          fontFamily: FONTS.sfDisplay,
          fontSize: 52 * S,
          fontWeight: 600,
          letterSpacing: 6 * S,
          paddingLeft: 6 * S,
          color: "#FFFFFF",
          textShadow: `0 0 ${26 * S}px rgba(255,255,255,0.18)`,
        }}
      >
        {config.watermarkName}
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  interpolateColors,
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
import {
  getScale,
  IosFocusBracket,
  VisionOSGlassPanel,
} from "../../components/AppleUI";
import { WarmBokehBackdrop } from "./WarmBokehBackdrop";

interface Scene5Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 5 (20.25s -> 25.00s): v1 VISIONOS CURVED SPATIAL CAROUSEL + YELLOW iOS CAMERA AF LOCK
 * Exact 1:1 sync to loml.mp3:
 * - 20.50s (f=15): "If you know it in one glimpse," glides cleanly in the bottom visionOS bar
 * - 21.00s (f=45): Yellow iOS Camera Autofocus bracket locks onto the hero framed portrait
 * - 23.25s (f=180): Warm matte gold-ember highlight pill sweeps smoothly across "it's legendary"
 *   with continuous interpolateColors text shift (ZERO 1-frame color jump, ZERO exaggerated neon glow!)
 */
export const Scene5VisionOSSpatial: React.FC<Scene5Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - LOML_XOVER; // 285f
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, LOML_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;

  // Symmetric simultaneous slide-in from right -> balanced 5-card arc -> symmetric slide-out left!
  const entrySlide = 1 - enterP;
  const carouselShift = easeRange(frame, [8, coreDur - 8], [-0.22, 0.22], CURVES.cinematicEase);

  const camScale = 1.0 - entrySlide * 0.04 - exitP * 0.04;
  const camX = entrySlide * 260 - exitP * 260;
  const camRy = entrySlide * -8 + exitP * 8;

  // Yellow AF Focus Bracket snaps smoothly at 21.00s (f=45)
  const focusIn = appleSpring(frame, fps, 45, "snappy");
  const focusScale = interpolate(focusIn, [0, 1], [1.4, 1.0]);
  const focusPulse = 1 + 0.025 * Math.sin(frame * 0.18);

  // Warm matte gold-ember pill sweep on "it's legendary" (23.00s -> 23.75s = f=165 -> 210)
  const highlightSweep = easeRange(frame, [165, 210], [0, 1], CURVES.expoInOut);
  const highlightTextColor = interpolateColors(highlightSweep, [0.25, 0.72], ["#FFFFFF", "#14110F"]);
  const subFade = appleSpring(frame, fps, 95, "smooth");

  const photos = config.photos.spatialCarousel;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Zero-flicker warm ember bokeh atmosphere */}
      <WarmBokehBackdrop S={S} variant="ember" timeOffset={3.6} />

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
        {/* 5 CURVED VISIONOS FLOATING SPATIAL GLASS PORTRAIT PANES (Generous room beneath Dynamic Island!) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "46%",
            width: 0,
            height: 0,
            transformStyle: "preserve-3d",
          }}
        >
          {photos.map((src, idx) => {
            const rel = idx - 2 + carouselShift;
            const angleDeg = rel * 22;
            const xPos = rel * 316;
            const zPos = -Math.abs(rel) * 165;
            const rotY = -angleDeg * 0.9;
            const cardScale = Math.max(0.75, 1 - Math.abs(rel) * 0.12);
            const isCenter = idx === 2;

            return (
              <div
                key={src}
                style={{
                  position: "absolute",
                  left: -200 * S,
                  top: -255 * S,
                  width: 400 * S,
                  height: 510 * S,
                  transform: `translate3d(${xPos * S}px, ${Math.abs(rel) * 16 * S}px, ${zPos * S}px) rotateY(${rotY}deg) scale(${cardScale})`,
                  zIndex: Math.round(50 - Math.abs(rel) * 10),
                }}
              >
                <VisionOSGlassPanel
                  S={S}
                  radius={28}
                  style={{
                    width: "100%",
                    height: "100%",
                    padding: 12 * S,
                    position: "relative",
                  }}
                >
                  <div style={{ width: "100%", height: "100%", borderRadius: 19 * S, overflow: "hidden", position: "relative" }}>
                    <Img
                      src={staticFile(src)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "50% 20%",
                        filter: isCenter ? "contrast(1.05)" : "contrast(1.02) brightness(0.84)",
                      }}
                    />

                    {isCenter && (
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "40%",
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <IosFocusBracket
                          S={S}
                          size={164}
                          opacity={focusIn}
                          scale={focusScale * focusPulse}
                          color="#FFD60A"
                        />
                      </div>
                    )}
                  </div>
                </VisionOSGlassPanel>
              </div>
            );
          })}
        </div>

        {/* BOTTOM FLOATING VISIONOS SPATIAL LYRIC BAR ("If you know it in one glimpse, [it's legendary]") */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 48 * S,
            transform: "translateX(-50%)",
            zIndex: 60,
          }}
        >
          <VisionOSGlassPanel
            S={S}
            radius={30}
            style={{
              padding: `${22 * S}px ${44 * S}px`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6 * S,
              minWidth: 960 * S,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16 * S,
                fontFamily: FONTS.sfDisplay,
                fontSize: 40 * S,
                fontWeight: 700,
                letterSpacing: -1.0 * S,
                color: "#FFFFFF",
                whiteSpace: "nowrap",
              }}
            >
              <span>{config.lyrics.spatialLead}</span>
              <span
                style={{
                  position: "relative",
                  display: "inline-block",
                  padding: `${2 * S}px ${18 * S}px`,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 2 * S,
                    bottom: 2 * S,
                    width: `${highlightSweep * 100}%`,
                    borderRadius: 14 * S,
                    background: `linear-gradient(120deg, ${config.accentGold} 0%, ${config.accentEmber} 100%)`,
                    zIndex: 0,
                  }}
                />
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    fontFamily: FONTS.editorialSerif,
                    fontStyle: "italic",
                    fontSize: 48 * S,
                    color: highlightTextColor,
                  }}
                >
                  {config.lyrics.spatialHighlight}
                </span>
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 20 * S,
                fontWeight: 500,
                color: "rgba(255, 248, 240, 0.72)",
                opacity: subFade,
                transform: `translateY(${(1 - subFade) * 8 * S}px)`,
              }}
            >
              {config.lyrics.spatialSecond}
            </div>
          </VisionOSGlassPanel>

          {/* Iconic visionOS Window Handle Bar */}
          <div style={{ display: "flex", justifyContent: "center", gap: 12 * S, marginTop: 12 * S, opacity: 0.52 }}>
            <div style={{ width: 11 * S, height: 11 * S, borderRadius: "50%", background: "rgba(255,255,255,0.65)" }} />
            <div style={{ width: 124 * S, height: 9 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.75)" }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

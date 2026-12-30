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
import { CodefestConfig, CODEFEST_XOVER } from "./config";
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
import { WarmBokehBackdrop } from "../loml/WarmBokehBackdrop";

interface Scene5Props {
  config: CodefestConfig;
  duration: number;
}

/**
 * SCENE 5 (21.00s -> 25.00s): VISIONOS 5-CARD SPATIAL JOURNEY CAROUSEL + YELLOW CAMERA AF LOCK
 * Drops right on Good Days 21.25s groove swell!
 * Center Hero: Competition Stage Pitch + matte gold highlight sweep on "our moment" (23.50s -> 24.50s)!
 */
export const Scene5SpatialStage: React.FC<Scene5Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - CODEFEST_XOVER; // 240f
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, CODEFEST_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;
  const entrySlide = 1 - enterP;

  const carouselShift = easeRange(frame, [8, coreDur - 8], [-0.22, 0.22], CURVES.cinematicEase);
  const camScale = 1.0 - entrySlide * 0.04 - exitP * 0.04;
  const camX = entrySlide * 260 - exitP * 260;
  const camRy = entrySlide * -8 + exitP * 8;

  const focusIn = appleSpring(frame, fps, 40, "snappy");
  const focusScale = interpolate(focusIn, [0, 1], [1.38, 1.0]);
  const focusPulse = 1 + 0.025 * Math.sin(frame * 0.18);

  const highlightSweep = easeRange(frame, [132, 178], [0, 1], CURVES.expoInOut);
  const highlightTextColor = interpolateColors(highlightSweep, [0.25, 0.72], ["#FFFFFF", "#14110F"]);
  const subFade = appleSpring(frame, fps, 85, "smooth");

  const photos = [
    config.photos.desk,
    config.photos.practice,
    config.photos.arena,
    config.photos.brainstorm,
    config.photos.stage,
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <WarmBokehBackdrop S={S} variant="ember" timeOffset={3.8} />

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
        {/* 5 CURVED SYMMETRIC VISIONOS JOURNEY CARDS */}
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
                key={idx}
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
                        objectPosition: "50% 35%",
                        filter: isCenter ? "contrast(1.05)" : "contrast(1.02) brightness(0.84)",
                      }}
                    />

                    {isCenter && (
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "44%",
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

        {/* BOTTOM FLOATING VISIONOS BAR ("STI National Codefest — [our moment]") */}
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
              <span>{config.copy.spatialLead}</span>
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
                  {config.copy.spatialHighlight}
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
              {config.copy.spatialSecond}
            </div>
          </VisionOSGlassPanel>

          <div style={{ display: "flex", justifyContent: "center", gap: 12 * S, marginTop: 12 * S, opacity: 0.52 }}>
            <div style={{ width: 11 * S, height: 11 * S, borderRadius: "50%", background: "rgba(255,255,255,0.65)" }} />
            <div style={{ width: 124 * S, height: 9 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.75)" }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

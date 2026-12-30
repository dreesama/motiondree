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
import {
  getScale,
  IosFocusBracket,
  VisionOSGlassPanel,
} from "../../components/AppleUI";
import { StarlightWebGLStage } from "../../components/ThreeBackdrop";

interface Scene5Props {
  config: LomlConfig;
  duration: number;
}

export const Scene5VisionOSSpatial: React.FC<Scene5Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.75);

  const coreDur = duration - LOML_XOVER;
  const tExitStart = coreDur - 18;

  const entryFade = easeRange(frame, [0, LOML_XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Smooth visionOS spatial arc glide across 5 curved glass portrait panes
  const entryP = easeRange(frame, [0, 32], [1, 0], CURVES.whipOut);
  const carouselShift = easeRange(frame, [10, coreDur - 10], [-0.45, 0.45], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);

  const camScale = 0.96 + (1 - entryP) * 0.06 + exitP * 0.34;
  const camRx = entryP * -5 + exitP * 4;
  const exitBlur = exitP * 9;

  // iOS Camera yellow AF Focus Bracket snaps cleanly onto the center portrait's eyes!
  const focusIn = appleSpring(frame, fps, 68, "snappy");
  const focusScale = interpolate(focusIn, [0, 1], [1.48, 1.0]);
  const focusPulse = 1 + 0.04 * Math.sin(frame * 0.25);

  // Warm ember-gold pill highlight sweeping across "engulfed in fire"!
  const fireHighlight = easeRange(frame, [74, 114], [0, 1], CURVES.expoInOut);
  const subFade = appleSpring(frame, fps, 138, "smooth");

  const photos = config.photos.spatialCarousel;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#110F10",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Glowing Ember & Starlight Three.js WebGL Stage */}
      <StarlightWebGLStage
        palette={["#2B1C16", "#5E3726", "#121014", "#8A5334"]}
        emberTint="#FFCC80"
        timeOffset={3.2}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y,
              rx: camRx,
              rz: drift.rz * 0.55,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
        }}
      >
        {/* Top Minimal visionOS Spatial Environment Pill */}
        <div
          style={{
            position: "absolute",
            top: 46 * S,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 40,
          }}
        >
          <VisionOSGlassPanel
            S={S}
            radius={999}
            style={{
              padding: `${10 * S}px ${26 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 14 * S,
              fontFamily: FONTS.sfText,
              fontSize: 16 * S,
              fontWeight: 600,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            <div style={{ width: 9 * S, height: 9 * S, borderRadius: "50%", background: config.accentGold }} />
            <span>Spatial Memories  •  {config.modelName}</span>
          </VisionOSGlassPanel>
        </div>

        {/* 5 CURVED VISIONOS FLOATING SPATIAL GLASS PORTRAIT PANES */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "43%",
            width: 0,
            height: 0,
            transformStyle: "preserve-3d",
          }}
        >
          {photos.map((src, idx) => {
            const rel = idx - 2 + carouselShift; // centered around index 2
            const angleDeg = rel * 24;
            const xPos = rel * 365;
            const zPos = -Math.abs(rel) * 165;
            const rotY = -angleDeg * 0.9;
            const cardScale = Math.max(0.76, 1 - Math.abs(rel) * 0.12);
            const isCenter = idx === 2;

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: -205 * S,
                  top: -260 * S,
                  width: 410 * S,
                  height: 520 * S,
                  transform: `translate3d(${xPos * S}px, ${Math.abs(rel) * 18 * S}px, ${zPos * S}px) rotateY(${rotY}deg) scale(${cardScale})`,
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
                        filter: isCenter ? "contrast(1.06)" : "contrast(1.02) brightness(0.84)",
                      }}
                    />

                    {/* iOS Camera Yellow Autofocus Bracket locking onto her eyes on the hero pane! */}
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
                          size={165}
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

        {/* BOTTOM FLOATING VISIONOS SPATIAL LYRIC BAR ("Our field of dreams, [engulfed in fire]") */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 58 * S,
            transform: "translateX(-50%)",
            zIndex: 60,
          }}
        >
          <VisionOSGlassPanel
            S={S}
            radius={30}
            style={{
              padding: `${24 * S}px ${44 * S}px`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8 * S,
              minWidth: 960 * S,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16 * S,
                fontFamily: FONTS.sfDisplay,
                fontSize: 44 * S,
                fontWeight: 700,
                letterSpacing: -1.1 * S,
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
                    width: `${fireHighlight * 100}%`,
                    borderRadius: 14 * S,
                    background: `linear-gradient(120deg, ${config.accentGold} 0%, ${config.accentEmber} 100%)`,
                    boxShadow: `0 ${8 * S}px ${28 * S}px rgba(217, 107, 56, ${0.48 * fireHighlight})`,
                    zIndex: 0,
                  }}
                />
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    fontFamily: FONTS.editorialSerif,
                    fontStyle: "italic",
                    fontSize: 52 * S,
                    color: fireHighlight > 0.45 ? "#14110F" : "#FFFFFF",
                  }}
                >
                  {config.lyrics.spatialHighlight}
                </span>
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.sfText,
                fontSize: 22 * S,
                fontWeight: 500,
                color: "rgba(255, 248, 240, 0.78)",
                opacity: subFade,
                transform: `translateY(${(1 - subFade) * 10 * S}px)`,
              }}
            >
              {config.lyrics.spatialSecond}
            </div>
          </VisionOSGlassPanel>

          {/* Iconic visionOS Window Handle Bar below the spatial glass panel */}
          <div style={{ display: "flex", justifyContent: "center", gap: 12 * S, marginTop: 14 * S, opacity: 0.55 }}>
            <div style={{ width: 12 * S, height: 12 * S, borderRadius: "50%", background: "rgba(255,255,255,0.65)" }} />
            <div style={{ width: 130 * S, height: 10 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.75)" }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

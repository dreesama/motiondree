import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { getBass, getBeatPulse, getHigh } from "../beatMap";
import {
  Crystal3DStageWebGL,
  PrismWaveWebGL,
} from "../components/NoirShaders";
import { getNoirScale, NOIR_XOVER, NoirPrismConfig } from "../noirConfig";

interface Act4Props {
  config: NoirPrismConfig;
  duration: number;
  globalFrom: number;
}

export const Act4PrismCarouselDrop: React.FC<Act4Props> = ({
  config,
  duration,
  globalFrom,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const { U, isPortrait } = getNoirScale(width, height);
  const drift = cameraDrift(frame, 0.85);

  const gFrame = globalFrom + frame;
  const bass = getBass(gFrame);
  const high = getHigh(gFrame);
  const pulse = getBeatPulse(gFrame, 8);

  const coreDur = duration - NOIR_XOVER;
  const tSplitStart = 176; // Snaps into 4-panel asymmetric split-screen right on beat ~1017!
  const tExit = coreDur - 18;

  const entryFade = easeRange(frame, [0, NOIR_XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Phase A: 3D Cylindrical 6-Panel Glass Prism Carousel (frames 0..192)
  const carouselOut = easeRange(frame, [tSplitStart - 8, tSplitStart + 10], [1, 0], CURVES.expoInOut);
  const carouselSpin =
    frame * 1.15 +
    easeRange(frame, [0, 28], [-55, 0], CURVES.whipOut) +
    easeRange(frame, [60, 100], [0, 60], CURVES.expoInOut) +
    easeRange(frame, [118, 158], [0, 60], CURVES.expoInOut);

  const carouselRadius = isPortrait ? 520 : 640;
  const panelW = isPortrait ? 450 : 410;
  const panelH = isPortrait ? 680 : 540;

  // Phase B: Beat-Locked 4-Panel Asymmetric Split-Screen Cascade (frames 176..end)
  const splitIn = easeRange(frame, [tSplitStart - 4, tSplitStart + 12], [0, 1], CURVES.expoInOut);
  const exitAccel = easeRange(frame, [tExit, duration], [0, 1], CURVES.expoInOut);

  const p0 = appleSpring(frame, fps, tSplitStart, "snappy");
  const p1 = appleSpring(frame, fps, tSplitStart + 14, "snappy");
  const p2 = appleSpring(frame, fps, tSplitStart + 28, "snappy");
  const p3 = appleSpring(frame, fps, tSplitStart + 42, "snappy");

  // Brief optical beat-flash right on the Phase A -> Phase B drop hit!
  const dropFlash = Math.exp(-Math.pow((frame - tSplitStart) / 4.2, 2)) * 0.55;

  const gallery = config.photos.prismGallery;
  const splits = config.photos.splitCascade;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040508",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Layer 1: Real-Time Three.js GLSL Prismatic Caustic Wave Shader */}
      <PrismWaveWebGL bass={bass} />

      {/* Layer 2: Bespoke Generated Optical Crystal Refraction Studio Plate (screen-blended!) */}
      <AbsoluteFill
        style={{
          opacity: 0.42 + bass * 0.28,
          mixBlendMode: "screen",
          transform: `scale(${1.04 + bass * 0.05}) rotate(${(frame * 0.04).toFixed(2)}deg)`,
        }}
      >
        <Img
          src={staticFile(config.photos.prismRefractionPlate)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Layer 3: True Three.js 3D Orbiting Crystal Architecture */}
      {carouselOut > 0.02 && (
        <AbsoluteFill style={{ opacity: carouselOut }}>
          <Crystal3DStageWebGL
            bass={bass}
            gold={config.accentGold}
            silver={config.accentSilver}
            mode="carousel"
          />
        </AbsoluteFill>
      )}

      {/* PHASE A: True 3D Cylindrical 6-Panel Glass Prism Portrait Carousel */}
      {carouselOut > 0.01 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: carouselOut,
            perspective: `${1600 * U}px`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              position: "relative",
              width: panelW * U,
              height: panelH * U,
              transformStyle: "preserve-3d",
              transform: `translate3d(${drift.x * U}px, ${drift.y * U}px, ${(-140 + bass * 90) * U}px) rotateX(${(-6 + Math.sin(frame * 0.03) * 4).toFixed(2)}deg) rotateY(${carouselSpin.toFixed(2)}deg) scale(${(1 + (1 - carouselOut) * 0.35).toFixed(3)})`,
            }}
          >
            {gallery.slice(0, 6).map((src, i) => {
              const angle = i * 60;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    transform: `rotateY(${angle}deg) translateZ(${carouselRadius * U}px)`,
                    borderRadius: 18 * U,
                    overflow: "hidden",
                    background: "#0B0C10",
                    border: `${1.8 * U}px solid rgba(255,255,255,${(0.24 + pulse * 0.25).toFixed(3)})`,
                    boxShadow: `0 ${26 * U}px ${75 * U}px rgba(0,0,0,0.72), inset 0 0 ${24 * U}px rgba(226,195,155,0.18)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <Img
                    src={staticFile(src)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "50% 16%",
                      filter: `contrast(${(1.06 + high * 0.08).toFixed(3)})`,
                    }}
                  />
                  {/* Frosted Obsidian Bottom Glass Index Strip */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      padding: `${14 * U}px ${20 * U}px`,
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(5,6,9,0.82) 100%)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.sfText,
                        fontSize: 13 * U,
                        fontWeight: 700,
                        letterSpacing: 3 * U,
                        color: config.accentGold,
                      }}
                    >
                      PRISM 0{i + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.editorialSerif,
                        fontStyle: "italic",
                        fontSize: 22 * U,
                        color: "rgba(255,255,255,0.88)",
                      }}
                    >
                      {config.headline}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE B: Beat-Locked 4-Panel Asymmetric Luxury Split-Screen Cascade */}
      {splitIn > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: splitIn,
            padding: `${(isPortrait ? 86 : 44) * U}px ${(isPortrait ? 44 : 56) * U}px`,
            transform: cameraTransform(
              {
                x: drift.x * 0.6,
                y: drift.y * 0.6,
                rz: drift.rz * 0.35,
                scale: 1 + bass * 0.025 + exitAccel * 0.42,
                perspective: 1850,
              },
              U
            ),
            filter: exitAccel > 0.15 ? `blur(${exitAccel * 12 * U}px)` : undefined,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "grid",
              gridTemplateColumns: isPortrait ? "1.15fr 0.85fr" : "1.15fr 0.95fr 0.95fr 1.15fr",
              gridTemplateRows: isPortrait ? "1.1fr 0.9fr" : "1fr",
              gap: 18 * U,
            }}
          >
            {[
              { src: splits[0], sp: p0, fromY: -120, tag: "01 · NOIR" },
              { src: splits[1], sp: p1, fromY: 120, tag: "02 · PRISM" },
              { src: splits[2], sp: p2, fromY: -120, tag: "03 · SEOUL" },
              { src: splits[3], sp: p3, fromY: 120, tag: "04 · TIMELESS" },
            ].map((cell, idx) => (
              <div
                key={idx}
                style={{
                  position: "relative",
                  borderRadius: 16 * U,
                  overflow: "hidden",
                  background: "#0B0C10",
                  border: `${1.5 * U}px solid rgba(226,195,155,${(0.28 + pulse * 0.35).toFixed(3)})`,
                  boxShadow: `0 ${26 * U}px ${70 * U}px rgba(0,0,0,0.75)`,
                  opacity: cell.sp,
                  transform: `translateY(${(1 - cell.sp) * cell.fromY * U}px) scale(${0.92 + 0.08 * cell.sp})`,
                }}
              >
                <Img
                  src={staticFile(cell.src ?? config.photos.monolithHero)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 16%",
                    transform: `scale(${1.04 + pulse * 0.04})`,
                    filter: "contrast(1.08) saturate(0.95)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 58%, rgba(5,6,9,0.78) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 20 * U,
                    bottom: 18 * U,
                    fontFamily: FONTS.sfText,
                    fontSize: 13 * U,
                    fontWeight: 700,
                    letterSpacing: 3 * U,
                    color: config.accentGold,
                  }}
                >
                  {cell.tag}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* Subtle optical drop flash on Phase A -> Phase B snare hit */}
      {dropFlash > 0.02 && (
        <AbsoluteFill style={{ backgroundColor: "#F8F3EA", opacity: dropFlash, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};

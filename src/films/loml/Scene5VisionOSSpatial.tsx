import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LomlConfig, LOML_MORPH } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import {
  FramedMemoryCard,
  getScale,
  IosFocusBracket,
  LiquidGlass,
} from "../../components/AppleUI";
import { StarlightWebGLStage } from "../../components/ThreeBackdrop";

interface Scene5Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 5 (20.25s -> 25.00s): visionOS SPATIAL LIQUID GLASS RING + CHORUS SWELL
 * Exact vocal cues:
 * - 20.50s (f=15, HUGE CHORUS SWELL RMS 0.123 -> 0.278): "If you know it in one glimpse," enters!
 * - 21.00s (f=45): Yellow iOS Autofocus bracket locks onto the hero framed memory card!
 * - 23.25s -> 24.25s (f=180 -> 240, MAX PEAK 0.300): "it's legendary" erupts with champagne-gold prism bloom!
 * - Zero subject name text anywhere; 100% framed Liquid Glass portraits!
 */
export const Scene5VisionOSSpatial: React.FC<Scene5Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.55);

  const coreDur = duration - LOML_MORPH; // 285f = 4.75s
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Catches Scene 4's wide spatial pull-in -> glides smoothly -> isolates center card into Scene 6!
  const entryP = easeRange(frame, [0, 28], [1, 0], CURVES.whipOut);
  const orbitP = easeRange(frame, [0, duration], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  // Exact vocal timing
  const leadIn = appleSpring(frame, fps, 14, "smooth");
  const focusLock = appleSpring(frame, fps, 45, "snappy");
  const legendaryBloom = easeRange(frame, [174, 224], [0, 1], CURVES.expoInOut);

  const camScale = 0.92 + (1 - entryP) * 0.08 + legendaryBloom * 0.05 + exitP * 0.08;
  const camRy = interpolate(orbitP, [0, 1], [-6, 6]);
  const exitBlur = exitP * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#182136",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Luminous Twilight-Sapphire & Champagne Apple Liquid Silk + Starlight Bokeh */}
      <StarlightWebGLStage
        palette={["#182136", "#3E4F76", "#8B7D9E", "#FFE4BD"]}
        emberTint="#FFE7BD"
        timeOffset={4.1}
      />

      {/* Radiant Champagne Chorus Bloom on "it's legendary" (23.25s -> 24.25s peak!) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 68% 58% at 50% 48%, rgba(255, 226, 174, ${(0.08 + legendaryBloom * 0.28).toFixed(3)}) 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y,
              ry: camRy,
              rz: drift.rz * 0.35,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
        }}
      >
        {/* Subtle visionOS Spatial Indicator Pill (generous breathing room below expanded M5 Dynamic Island!) */}
        <div
          style={{
            position: "absolute",
            top: 148 * S,
            left: "50%",
            transform: "translateX(-50%)",
            opacity: (1 - entryP * 0.6) * (1 - exitP),
          }}
        >
          <LiquidGlass
            S={S}
            radius={999}
            blur={32}
            dark
            style={{
              padding: `${8 * S}px ${22 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 10 * S,
              fontFamily: FONTS.sfText,
              fontSize: 13.5 * S,
              fontWeight: 600,
              color: "rgba(255,255,255,0.88)",
              letterSpacing: 0.6 * S,
            }}
          >
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#FFE4B5", boxShadow: `0 0 ${10 * S}px #FFE4B5` }} />
            <span>Spatial Memories • 05</span>
          </LiquidGlass>
        </div>

        {/* 5-CARD CURVED 3D VISIONOS LIQUID GLASS ORBITAL RING */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 8 * S,
            perspective: `${1750 * S}px`,
          }}
        >
          {config.photos.spatialRing.map((src, i) => {
            const offset = i - 2; // -2, -1, 0, +1, +2
            const isCenter = offset === 0;
            const angleDrift = interpolate(orbitP, [0, 1], [-0.18, 0.18]);
            const eff = offset + angleDrift;

            // On exit morph, outer 4 cards drift outward & fade while center card glides gracefully forward!
            const outerPush = isCenter ? 0 : Math.sign(offset) * exitP * 260;
            const cardX = eff * 315 + outerPush;
            const cardZ = -Math.abs(eff) * 185 + (isCenter ? legendaryBloom * 38 : 0);
            const cardRotY = -eff * 22;
            const cardScale = isCenter
              ? 1.0 + legendaryBloom * 0.045
              : Math.max(0.72, 0.92 - Math.abs(eff) * 0.1);
            const cardOpacity = isCenter
              ? 1
              : Math.max(0, (1 - Math.abs(eff) * 0.18) * (1 - exitP * 1.15));

            return (
              <div
                key={src}
                style={{
                  position: "absolute",
                  zIndex: isCenter ? 5 : 4 - Math.abs(offset),
                  opacity: cardOpacity,
                  transform: `translate3d(${cardX * S}px, ${(Math.abs(eff) * 16) * S}px, ${cardZ * S}px) rotateY(${cardRotY}deg) scale(${cardScale})`,
                }}
              >
                <FramedMemoryCard
                  S={S}
                  src={src}
                  width={isCenter ? 395 : 340}
                  height={isCenter ? 510 : 445}
                  variant="liquidGlass"
                  caption={isCenter ? "One Glimpse · Spatial" : `Frame · 0${i + 1}`}
                  microTag={isCenter ? "AE/AF LOCK" : "HDR"}
                >
                  {/* Yellow iOS Autofocus Bracket locks onto the center framed card at 21.00s! */}
                  {isCenter && (
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "42%",
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <IosFocusBracket
                        S={S}
                        size={175}
                        opacity={focusLock * (1 - exitP) * (1 - legendaryBloom * 0.45)}
                        scale={1.25 - focusLock * 0.25}
                      />
                    </div>
                  )}
                </FramedMemoryCard>
              </div>
            );
          })}
        </div>

        {/* BOTTOM FLOATING VISIONOS LIQUID GLASS LYRIC DOCK ("If you know it in one glimpse, / it's legendary") */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 52 * S,
            transform: `translateX(-50%) translateY(${(1 - leadIn) * 48 * S + exitP * 55 * S}px)`,
            opacity: leadIn * (1 - exitP * 0.9),
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            dark
            siriAura={legendaryBloom > 0.2}
            style={{
              padding: `${24 * S}px ${48 * S}px`,
              minWidth: 890 * S,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6 * S,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 34 * S,
                fontWeight: 600,
                color: "rgba(255, 250, 245, 0.88)",
                letterSpacing: -0.7 * S,
              }}
            >
              {config.lyrics.s5Lead}
            </div>
            <div
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 74 * S,
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: -1.8 * S,
                color: legendaryBloom > 0.2 ? "#FFE6B3" : "rgba(255, 255, 255, 0.52)",
                textShadow: `0 0 ${(12 + legendaryBloom * 48) * S}px rgba(255, 218, 146, ${(0.18 + legendaryBloom * 0.72).toFixed(3)})`,
                transform: `scale(${0.94 + legendaryBloom * 0.08})`,
                opacity: interpolate(legendaryBloom, [0, 0.22, 1], [0.25, 1, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {config.lyrics.s5Highlight}
            </div>
          </LiquidGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

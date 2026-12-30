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
 * SCENE 5 (20.25s -> 25.00s): HUGE CHORUS CLIMAX — HIGH-SPEED VISIONOS 3D SPATIAL RING + "LEGENDARY" PILL SHOCKWAVE
 * Exact vocal cues:
 * - 20.50s (f=15, HUGE CHORUS SWELL): Exposure flash hit + "If you know it in one glimpse," slams in!
 * - 21.00s (f=45) & 21.50s (f=75): Double-snap yellow iOS Camera AF lock onto hero dark-glass frame!
 * - 23.25s -> 24.25s (f=180 -> 240, MAX PEAK 0.300): "it's legendary" detonates with blazing molten-gold pill highlight sweep + bass zoom kick!
 */
export const Scene5VisionOSSpatial: React.FC<Scene5Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.85);

  const coreDur = duration - LOML_MORPH; // 285f
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  const entryP = easeRange(frame, [0, 26], [1, 0], CURVES.whipOut);
  const orbitP = easeRange(frame, [0, duration], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  const leadIn = appleSpring(frame, fps, 14, "snappy");
  const focusLock1 = appleSpring(frame, fps, 42, "snappy");
  const focusSnap2 = Math.exp(-Math.pow((frame - 74) / 7, 2)) * 0.16;
  const legendaryBloom = easeRange(frame, [170, 218], [0, 1], CURVES.expoInOut);

  // Flashy chorus-drop & legendary-peak exposure hits + camera bass-kicks!
  const dropFlash = Math.exp(-Math.pow((frame - 16) / 9, 2)) * 0.32;
  const peakFlash = Math.exp(-Math.pow((frame - 184) / 10, 2)) * 0.36;
  const bassKick =
    Math.exp(-Math.pow((frame - 16) / 14, 2)) * 0.05 +
    Math.exp(-Math.pow((frame - 184) / 16, 2)) * 0.065;

  const camScale = 0.90 + (1 - entryP) * 0.10 + bassKick + legendaryBloom * 0.04 + exitP * 0.38;
  const camRy = interpolate(orbitP, [0, 1], [-9, 9]);
  const exitBlur = exitP * 9;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070B1A",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Electric Midnight-Sapphire-Rose-Gold Starlight Stage */}
      <StarlightWebGLStage
        palette={["#070B1A", "#223262", "#6A3E6A", "#FFD690"]}
        emberTint="#FFDF9E"
        timeOffset={4.1}
      />

      {/* Radiant Chorus Climax Exposure & Golden Bloom */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 72% 62% at 50% 48%, rgba(255, 212, 136, ${(0.10 + legendaryBloom * 0.32 + dropFlash + peakFlash).toFixed(3)}) 0%, transparent 72%)`,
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
              rz: drift.rz * 0.45,
              scale: camScale,
              perspective: 1650,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
        }}
      >
        {/* visionOS Spatial Pill with generous breathing room under expanded M5 Island */}
        <div
          style={{
            position: "absolute",
            top: 146 * S,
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
            siriAura={legendaryBloom > 0.25}
            style={{
              padding: `${8 * S}px ${22 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 10 * S,
              fontFamily: FONTS.sfText,
              fontSize: 13.5 * S,
              fontWeight: 600,
              color: "rgba(255,255,255,0.92)",
              letterSpacing: 0.6 * S,
            }}
          >
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#FFD688", boxShadow: `0 0 ${12 * S}px #FFD688` }} />
            <span>Spatial Memories • 05</span>
          </LiquidGlass>
        </div>

        {/* 5-CARD CURVED 3D VISIONOS DARK LIQUID GLASS ORBITAL TUNNEL */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 8 * S,
            perspective: `${1600 * S}px`,
          }}
        >
          {config.photos.spatialRing.map((src, i) => {
            const offset = i - 2; // -2..+2
            const isCenter = offset === 0;
            const angleDrift = interpolate(orbitP, [0, 1], [-0.34, 0.34]);
            const eff = offset + angleDrift;

            const outerPush = isCenter ? 0 : Math.sign(offset) * exitP * 320;
            const cardX = eff * 315 + outerPush;
            const cardZ = -Math.abs(eff) * 205 + (isCenter ? legendaryBloom * 55 : 0);
            const cardRotY = -eff * 25;
            const cardScale = isCenter
              ? 1.0 + legendaryBloom * 0.06
              : Math.max(0.70, 0.92 - Math.abs(eff) * 0.11);
            const cardOpacity = isCenter
              ? 1
              : Math.max(0, (1 - Math.abs(eff) * 0.16) * (1 - exitP * 1.25));

            return (
              <div
                key={src}
                style={{
                  position: "absolute",
                  zIndex: isCenter ? 5 : 4 - Math.abs(offset),
                  opacity: cardOpacity,
                  transform: `translate3d(${cardX * S}px, ${(Math.abs(eff) * 18) * S}px, ${cardZ * S}px) rotateY(${cardRotY}deg) scale(${cardScale})`,
                }}
              >
                <FramedMemoryCard
                  S={S}
                  src={src}
                  width={isCenter ? 395 : 340}
                  height={isCenter ? 510 : 445}
                  variant="darkGlass"
                  siriAura={isCenter && legendaryBloom > 0.2}
                  caption={isCenter ? "One Glimpse · Spatial" : `Frame · 0${i + 1}`}
                  microTag={isCenter ? "AE/AF LOCK" : "HDR"}
                >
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
                        size={180}
                        opacity={focusLock1 * (1 - exitP) * (1 - legendaryBloom * 0.4)}
                        scale={1.25 - focusLock1 * 0.25 + focusSnap2}
                      />
                    </div>
                  )}
                </FramedMemoryCard>
              </div>
            );
          })}
        </div>

        {/* BOTTOM DARK PRISM VISIONOS DOCK WITH BLAZING MOLTEN-GOLD "it's legendary" PILL SWEEP! */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 48 * S,
            transform: `translateX(-50%) translateY(${(1 - leadIn) * 58 * S + exitP * 75 * S}px)`,
            opacity: leadIn * (1 - exitP * 0.9),
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            dark
            siriAura={legendaryBloom > 0.15}
            style={{
              padding: `${22 * S}px ${44 * S}px`,
              minWidth: 940 * S,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 20 * S,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 34 * S,
                fontWeight: 700,
                color: "rgba(255, 250, 245, 0.92)",
                letterSpacing: -0.7 * S,
                whiteSpace: "nowrap",
              }}
            >
              {config.lyrics.s5Lead}
            </div>

            {/* Blazing Molten-Gold Highlight Pill Sweep (like v1's "engulfed in fire" showstopper!) */}
            <div
              style={{
                position: "relative",
                padding: `${8 * S}px ${24 * S}px`,
                borderRadius: 18 * S,
                background:
                  legendaryBloom > 0.15
                    ? `linear-gradient(135deg, rgba(255, 210, 122, ${(0.22 + legendaryBloom * 0.78).toFixed(3)}) 0%, rgba(236, 134, 62, ${(0.22 + legendaryBloom * 0.78).toFixed(3)}) 100%)`
                    : "rgba(255,255,255,0.06)",
                boxShadow:
                  legendaryBloom > 0.15
                    ? `0 0 ${(22 + legendaryBloom * 42) * S}px rgba(255, 184, 92, ${(0.35 + legendaryBloom * 0.55).toFixed(3)})`
                    : undefined,
                transform: `scale(${0.92 + legendaryBloom * 0.10})`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 54 * S,
                  fontWeight: 700,
                  lineHeight: 1.0,
                  letterSpacing: -1.2 * S,
                  color: legendaryBloom > 0.25 ? "#140D06" : "rgba(255, 255, 255, 0.45)",
                  whiteSpace: "nowrap",
                }}
              >
                {config.lyrics.s5Highlight}
              </span>
            </div>
          </LiquidGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

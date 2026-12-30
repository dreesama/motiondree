import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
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
  LiquidGlass,
} from "../../components/AppleUI";
import {
  AppleMusicWebGLMesh,
  DarkStudioWebGLStage,
} from "../../components/ThreeBackdrop";

interface Scene6Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 6 (25.00s -> 30.00s): INTERACTIVE DARK AIRDROP "ACCEPT" TAP -> 3-CARD FRAMED SILVER-GELATIN COLLAGE -> SEAMLESS OBSIDIAN LOOP
 * Exact vocal cues:
 * - 25.25s (f=15, SECOND CHORUS PEAK 0.301 at 26.25s = f=75): Dark Liquid Glass AirDrop Sheet previews "You and I go from one kiss"
 * - 26.15s (f=69): Glowing haptic ripple taps "Accept" right on the musical peak -> shutter-flash explosion!
 * - 26.60s -> 29.00s: AirDrop bursts open into a 3-card framed Polaroid + Dark Liquid Glass collage ("to gettin' married" at 27.75s = f=165)!
 * - Camouflaged Watermark #3: subtle "DREEMOTION · 35MM" micro-EXIF on the Polaroid border!
 * - ZERO raw full-bleed faces, ZERO footer, ZERO outro card, ZERO subject name -> loops seamlessly into Scene 1's dark obsidian Apple Mesh!
 */
export const Scene6AirDropMonochrome: React.FC<Scene6Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.75);

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);

  // Phase A: AirDrop Sheet (0..98f) with haptic Accept tap at f=68!
  const sheetIn = appleSpring(frame, fps, 6, "snappy");
  const tapRipple = easeRange(frame, [62, 86], [0, 1], CURVES.expoInOut);
  const burstP = easeRange(frame, [74, 108], [0, 1], CURVES.expoInOut);
  const shutterFlash = Math.exp(-Math.pow((frame - 80) / 7, 2)) * 0.42;

  // Phase B: 3-Card Framed Polaroid & Dark Glass Collage (88..296f)
  const card1In = appleSpring(frame, fps, 86, "snappy");
  const card2In = appleSpring(frame, fps, 102, "snappy");
  const card3In = appleSpring(frame, fps, 118, "snappy");
  const line2In = appleSpring(frame, fps, 162, "snappy");
  const marriedAura = easeRange(frame, [166, 206], [0, 1], CURVES.expoInOut);
  const marriedFlash = Math.exp(-Math.pow((frame - 168) / 9, 2)) * 0.24;

  // Seamless dark-obsidian loop-out dissolve over final 42 frames (254..296f) -> matches Scene 1 Frame 0!
  const loopOut = easeRange(frame, [252, duration - 4], [0, 1], CURVES.appleGlide);

  const glideP = easeRange(frame, [88, 252], [0, 1], CURVES.cinematicEase);
  const camScale = 0.96 + burstP * 0.04 + glideP * 0.06 - loopOut * 0.08;
  const camRy = interpolate(glideP, [0, 1], [-6, 5]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070912",
        overflow: "hidden",
        opacity: entryFade,
      }}
    >
      {/* Rich Dark Obsidian-Sapphire-Plum Apple Mesh matching Scene 1 Frame 0 for an invisible loop! */}
      <AppleMusicWebGLMesh
        palette={["#090D1C", "#1E305C", "#542B52", "#101628"]}
        timeOffset={5.5}
      />
      <DarkStudioWebGLStage />

      {/* Crisp Leica Shutter Flash on AirDrop Accept tap (26.25s peak) & "to gettin' married" bloom */}
      {(shutterFlash + marriedFlash) > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, rgba(255, 240, 212, ${Math.min(0.55, shutterFlash + marriedFlash).toFixed(3)}) 0%, transparent 72%)`,
            pointerEvents: "none",
            zIndex: 25,
          }}
        />
      )}

      {/* PHASE A (25.00s -> 26.65s): INTERACTIVE DARK LIQUID GLASS AIRDROP SHEET */}
      {burstP < 0.99 && (
        <AbsoluteFill
          style={{
            opacity: sheetIn * (1 - burstP),
            transform: cameraTransform(
              {
                x: drift.x,
                y: drift.y + (1 - sheetIn) * 65,
                scale: 0.90 + 0.10 * sheetIn + burstP * 0.35,
                rx: burstP * 14,
                perspective: 1700,
              },
              S
            ),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 15,
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            dark
            siriAura={tapRipple > 0.15}
            style={{
              width: 520 * S,
              marginTop: 52 * S,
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
                “{config.lyrics.s6Line1}”
              </div>
            </div>

            {/* Framed Preview inside AirDrop Sheet */}
            <div style={{ padding: `0 ${20 * S}px ${18 * S}px` }}>
              <div style={{ height: 345 * S, borderRadius: 20 * S, overflow: "hidden", border: `${1 * S}px solid rgba(255,255,255,0.18)` }}>
                <Img
                  src={staticFile(config.photos.keepsakeA)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(0.35) contrast(1.08)" }}
                />
              </div>
            </div>

            {/* Interactive Decline / Accept Bar with Live Haptic Tap Ripple on Accept! */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                borderTop: `${1 * S}px solid rgba(255,255,255,0.14)`,
                height: 66 * S,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRight: `${1 * S}px solid rgba(255,255,255,0.14)`,
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 19 * S,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.58)",
                }}
              >
                Decline
              </div>
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 19 * S,
                  fontWeight: 700,
                  color: tapRipple > 0.1 ? "#FFFFFF" : "#38B6FF",
                  background: tapRipple > 0.1 ? `rgba(10, 132, 255, ${(0.25 + tapRipple * 0.55).toFixed(3)})` : "transparent",
                }}
              >
                {tapRipple > 0.05 && (
                  <div
                    style={{
                      position: "absolute",
                      width: (30 + tapRipple * 220) * S,
                      height: (30 + tapRipple * 220) * S,
                      borderRadius: "50%",
                      background: "rgba(128, 220, 255, 0.45)",
                      opacity: 1 - tapRipple,
                    }}
                  />
                )}
                <span>Accept</span>
              </div>
            </div>
          </LiquidGlass>
        </AbsoluteFill>
      )}

      {/* PHASE B (26.55s -> 30.00s): 3-CARD FRAMED SILVER-GELATIN & DARK LIQUID GLASS COLLAGE -> SEAMLESS LOOP */}
      {burstP > 0.05 && (
        <AbsoluteFill
          style={{
            opacity: burstP * (1 - loopOut),
            transform: cameraTransform(
              {
                x: drift.x,
                y: drift.y - loopOut * 48,
                ry: camRy,
                rz: drift.rz * 0.4,
                scale: camScale,
                perspective: 1700,
              },
              S
            ),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 30 * S,
            paddingTop: 56 * S,
          }}
        >
          {/* 3-Card Dynamic Fanned Collage (100% Framed!) */}
          <div
            style={{
              position: "relative",
              width: 1290 * S,
              height: 535 * S,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Left Polaroid: Silver-Gelatin Editorial + CAMOUFLAGED WATERMARK #3 on Polaroid Border! */}
            <div
              style={{
                position: "absolute",
                left: 16 * S,
                top: 32 * S,
                zIndex: 2,
                opacity: card1In,
                transform: `translate3d(${(1 - card1In) * 140 * S}px, ${(1 - card1In) * 60 * S}px, 0) rotate(${-6.5 + glideP * 2.0}deg) scale(${0.86 + 0.14 * card1In})`,
              }}
            >
              <FramedMemoryCard
                S={S}
                src={config.photos.keepsakeA}
                width={375}
                height={460}
                variant="polaroid"
                caption="one kiss"
                microTag={`${config.camouflagedTag} · 35mm`}
                imgFilter="grayscale(0.75) contrast(1.12) brightness(1.03)"
              />
            </div>

            {/* Center Hero Dark Prism Liquid Glass Portrait */}
            <div
              style={{
                position: "relative",
                zIndex: 4,
                opacity: card2In,
                transform: `translateY(${(1 - card2In) * 70 * S - 10 * S}px) rotate(${1.0 - glideP * 2.0}deg) scale(${0.88 + 0.12 * card2In + marriedAura * 0.04})`,
              }}
            >
              <FramedMemoryCard
                S={S}
                src={config.photos.keepsakeB}
                width={400}
                height={505}
                variant="darkGlass"
                siriAura={marriedAura > 0.2}
                caption="Stillness · RAW"
                microTag="LEICA 35MM"
                imgFilter="contrast(1.06) saturate(0.95)"
              />
            </div>

            {/* Right Polaroid: High-Contrast Silver-Gelatin Portrait */}
            <div
              style={{
                position: "absolute",
                right: 16 * S,
                top: 34 * S,
                zIndex: 3,
                opacity: card3In,
                transform: `translate3d(${(1 - card3In) * -140 * S}px, ${(1 - card3In) * 60 * S}px, 0) rotate(${6.2 - glideP * 2.0}deg) scale(${0.86 + 0.14 * card3In})`,
              }}
            >
              <FramedMemoryCard
                S={S}
                src={config.photos.notesPhotoA}
                width={375}
                height={460}
                variant="polaroid"
                caption="forever · 06"
                microTag="f/1.2"
                imgFilter="grayscale(0.85) contrast(1.14)"
              />
            </div>
          </div>

          {/* Floating Dark Prism Liquid Glass Lyric Ribbon ("You and I go from one kiss / to gettin' married") */}
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            dark
            siriAura={marriedAura > 0.2}
            style={{
              padding: `${20 * S}px ${52 * S}px`,
              minWidth: 920 * S,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4 * S,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 34 * S,
                fontWeight: 700,
                color: "rgba(255, 255, 255, 0.88)",
                letterSpacing: -0.8 * S,
              }}
            >
              {config.lyrics.s6Line1}
            </div>
            <div
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 70 * S,
                fontWeight: 600,
                lineHeight: 1.0,
                letterSpacing: -1.6 * S,
                color: marriedAura > 0.2 ? "#FFE5B4" : "rgba(255, 255, 255, 0.34)",
                opacity: 0.32 + line2In * 0.68,
                transform: `scale(${0.95 + marriedAura * 0.06})`,
                textShadow:
                  marriedAura > 0.2
                    ? `0 0 ${(16 + marriedAura * 42) * S}px rgba(255, 212, 136, ${(0.3 + marriedAura * 0.6).toFixed(3)})`
                    : undefined,
              }}
            >
              {config.lyrics.s6Line2}
            </div>
          </LiquidGlass>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

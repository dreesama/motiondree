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
import { StarlightWebGLStage } from "../../components/ThreeBackdrop";

interface Scene3Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 3 (10.75s -> 15.75s): 3D FLIPPING TTPD VINYL + FLASHY 3D ORBITAL PHOTO ARC + "AGLOW" GOLD EXPLOSION
 * Exact vocal cues:
 * - 11.00s (f=15): "I felt" snaps in + 3D vinyl sleeve flips dramatically in from -90deg!
 * - 12.25s (f=90): MOLTEN-GOLD LENS FLARE BLOOM as "aglow" explodes in glowing 124px serif!
 * - 14.00s (f=195): "like this" punches in as 4 framed cards sweep dynamically on a curved 3D radial arc!
 */
export const Scene3EditorialAglow: React.FC<Scene3Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.8);

  const coreDur = duration - LOML_MORPH; // 300f
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Catches Scene 2's sky-launch -> dynamic 3D orbital tilt -> rapid whip-pan left into Scene 4!
  const entryP = easeRange(frame, [0, 28], [1, 0], CURVES.whipOut);
  const glideP = easeRange(frame, [20, tMorphOut], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  const aglowBloom = easeRange(frame, [66, 114], [0, 1], CURVES.expoInOut);
  const aglowFlash = Math.exp(-Math.pow((frame - 92) / 10, 2)) * 0.34;
  const bassKick = Math.exp(-Math.pow((frame - 92) / 14, 2)) * 0.055;

  const camScale = 0.92 + (1 - entryP) * 0.08 + glideP * 0.06 + bassKick - exitP * 0.1;
  const camY = entryP * 160;
  const camX = -exitP * 440;
  const camRy = entryP * 18 + interpolate(glideP, [0, 1], [-5, 7]) + exitP * 24;
  const exitBlur = exitP * 10;

  const leadIn = appleSpring(frame, fps, 14, "snappy");
  const tailIn = appleSpring(frame, fps, 186, "snappy");

  // 3D Vinyl Flip-In + High-Speed Spin
  const vinylFlip = easeRange(frame, [4, 42], [-88, -10], CURVES.whipOut);
  const vinylSlide = easeRange(frame, [22, 86], [0, 160], CURVES.expoInOut);
  const vinylSpin = frame * 2.1;

  // 4-Card 3D Sweeping Radial Orbital Photo Arc (ref3 energy — all cleanly framed!)
  const wheelPhotos = [
    { src: config.photos.aglowFramed, cap: "Golden · RAW" },
    { src: config.photos.spatialRing[0], cap: "35mm · Dusk" },
    { src: config.photos.spatialRing[3], cap: "Ember · 03" },
    { src: config.photos.stageCards[1], cap: "Still · 04" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090B14",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Rich Velvet-Obsidian & Molten-Gold Apple Liquid Silk + Golden Starlight Sparks */}
      <StarlightWebGLStage
        palette={["#090B14", "#281D34", "#6B432E", "#FFD088"]}
        emberTint="#FFD694"
        timeOffset={1.2}
      />

      {/* Molten Gold Exposure Bloom & Lens Flare right on "aglow" (12.25s!) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 68% 60% at 32% 54%, rgba(255, 206, 128, ${(0.14 + aglowBloom * 0.34 + aglowFlash).toFixed(3)}) 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: camY + drift.y,
              ry: camRy,
              rz: drift.rz * 0.5,
              scale: camScale,
              perspective: 1700,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${50 * S}px ${66 * S}px 0`,
          gap: 36 * S,
        }}
      >
        {/* LEFT HALF: 3D Flipping TTPD Vinyl + Molten-Gold Prism Lyric Deck */}
        <div style={{ flex: 1.05, display: "flex", flexDirection: "column", gap: 28 * S }}>
          {/* 3D Rotating Vinyl Sleeve + High-Speed 12" Matte Black Disc */}
          <div
            style={{
              position: "relative",
              width: 520 * S,
              height: 325 * S,
              transform: `perspective(${1400 * S}px) rotateY(${vinylFlip}deg) rotateX(4deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: (65 + vinylSlide) * S,
                top: 12 * S,
                width: 300 * S,
                height: 300 * S,
                borderRadius: "50%",
                background:
                  "repeating-radial-gradient(circle at center, #111116 0px, #111116 3px, #25242B 4px, #0E0E12 6px)",
                border: `${1.5 * S}px solid rgba(255,220,165,0.28)`,
                boxShadow: `0 ${24 * S}px ${60 * S}px rgba(0,0,0,0.68)`,
                transform: `rotate(${vinylSpin}deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 98 * S,
                  height: 98 * S,
                  borderRadius: "50%",
                  background: "#F5EFE6",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1B1A18",
                }}
              >
                <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 21 * S, fontWeight: 700 }}>
                  {config.trackTitle}
                </div>
                <div style={{ width: 10 * S, height: 10 * S, borderRadius: "50%", background: "#141418", marginTop: 4 * S }} />
              </div>
            </div>

            <LiquidGlass
              S={S}
              radius={22}
              blur={26}
              dark
              siriAura={aglowBloom > 0.35}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 324 * S,
                height: 324 * S,
                padding: 8 * S,
              }}
            >
              <div style={{ width: "100%", height: "100%", borderRadius: 15 * S, overflow: "hidden" }}>
                <Img src={staticFile(config.photos.albumCover)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </LiquidGlass>
          </div>

          {/* Molten-Gold Apple Intelligence Prism Lyric Card ("I felt [aglow] / like this") */}
          <LiquidGlass
            S={S}
            radius={32}
            blur={48}
            dark
            siriAura={aglowBloom > 0.2}
            style={{ padding: `${30 * S}px ${40 * S}px` }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 * S, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 54 * S,
                  fontWeight: 700,
                  color: "rgba(255, 250, 244, 0.88)",
                  letterSpacing: -1.4 * S,
                  opacity: leadIn,
                  transform: `translateY(${(1 - leadIn) * 24 * S}px)`,
                  display: "inline-block",
                }}
              >
                {config.lyrics.s3Lead}
              </span>
              <span
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 122 * S,
                  fontWeight: 600,
                  lineHeight: 0.9,
                  letterSpacing: -2.8 * S,
                  color: aglowBloom > 0.2 ? "#FFE3A3" : "#FFFFFF",
                  textShadow: `0 0 ${(18 + aglowBloom * 60) * S}px rgba(255, 200, 108, ${(0.35 + aglowBloom * 0.65).toFixed(3)})`,
                  transform: `scale(${0.90 + aglowBloom * 0.14})`,
                  display: "inline-block",
                }}
              >
                {config.lyrics.s3Highlight}
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 44 * S,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: -1.0 * S,
                marginTop: 10 * S,
                opacity: tailIn,
                transform: `translateX(${(1 - tailIn) * -32 * S}px)`,
              }}
            >
              {config.lyrics.s3Tail}
            </div>
          </LiquidGlass>
        </div>

        {/* RIGHT HALF: FLASHY 3D ORBITAL RADIAL PHOTO WHEEL (4 Framed Dark-Glass Cards Sweeping on Curved Arc!) */}
        <div
          style={{
            flex: 0.95,
            position: "relative",
            height: 760 * S,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: `${1450 * S}px`,
          }}
        >
          {wheelPhotos.map((item, i) => {
            // Sweeping orbital angle along a vertical ferris-wheel arc!
            const phase = (i - 1.2) * 0.62 + interpolate(glideP, [0, 1], [-0.45, 0.85]);
            const yOff = Math.sin(phase) * 285;
            const zOff = (Math.cos(phase) - 0.6) * 260;
            const xOff = (1 - Math.cos(phase)) * 120;
            const rotX = -phase * 24;
            const rotZ = phase * 9;
            const isHero = Math.abs(phase) < 0.45;
            const scaleCard = Math.max(0.68, 0.98 - Math.abs(phase) * 0.22);
            const alphaCard = Math.abs(phase) < 0.42 ? 1 : Math.max(0.18, 1 - (Math.abs(phase) - 0.35) * 0.72);

            return (
              <div
                key={item.src}
                style={{
                  position: "absolute",
                  zIndex: Math.round((1 - Math.abs(phase)) * 10),
                  opacity: alphaCard,
                  transform: `translate3d(${xOff * S}px, ${yOff * S}px, ${zOff * S}px) rotateX(${rotX}deg) rotateY(10deg) rotateZ(${rotZ}deg) scale(${scaleCard})`,
                }}
              >
                <FramedMemoryCard
                  S={S}
                  src={item.src}
                  width={435}
                  height={545}
                  variant="darkGlass"
                  siriAura={isHero && aglowBloom > 0.3}
                  caption={item.cap}
                  microTag="50mm f/1.2"
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

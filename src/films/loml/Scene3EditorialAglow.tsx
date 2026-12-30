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
 * SCENE 3 (10.75s -> 15.75s): iOS 26 LIQUID GLASS SPOTLIGHT + 3D SPINNING TTPD VINYL + "I felt AGLOW like this"
 * Exact vocal cues:
 * - 11.00s (f=15): "I felt" enters smoothly
 * - 12.25s (f=90): "aglow" blooms with radiant champagne-gold caustic light!
 * - 14.00s (f=195): "like this" arrives cleanly as 3D TTPD vinyl spins beside framed Liquid Glass portrait!
 */
export const Scene3EditorialAglow: React.FC<Scene3Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.65);

  const coreDur = duration - LOML_MORPH; // 300f = 5.00s
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Catches Scene 2's sky-climb smoothly from below -> glides gently -> fans smoothly left into Scene 4!
  const entryP = easeRange(frame, [0, 30], [1, 0], CURVES.whipOut);
  const glideP = easeRange(frame, [24, tMorphOut], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  const camScale = 0.94 + (1 - entryP) * 0.06 + glideP * 0.07 - exitP * 0.08;
  const camY = entryP * 110;
  const camX = -exitP * 260;
  const camRy = entryP * 10 + interpolate(glideP, [0, 1], [-4, 5]) + exitP * 14;
  const exitBlur = exitP * 8;

  // Exact vocal timing springs
  const leadIn = appleSpring(frame, fps, 14, "smooth");
  const aglowBloom = easeRange(frame, [66, 118], [0, 1], CURVES.expoInOut);
  const tailIn = appleSpring(frame, fps, 186, "smooth");

  // 3D TTPD Vinyl record slides smoothly out & spins continuously
  const vinylSlide = easeRange(frame, [16, 86], [0, 145], CURVES.appleGlide);
  const vinylSpin = frame * 1.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#252A38",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Luminous Champagne-Pearl & Alpine-Twilight Apple Liquid Silk + Golden Starlight Bokeh */}
      <StarlightWebGLStage
        palette={["#1D2434", "#46516E", "#8A7E91", "#FFE4BD"]}
        emberTint="#FFE6BD"
        timeOffset={1.2}
      />

      {/* Soft radial sunlit glow behind the "aglow" moment */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 55% at 34% 52%, rgba(255, 224, 172, ${(0.12 + aglowBloom * 0.28).toFixed(3)}) 0%, transparent 72%)`,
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
              rz: drift.rz * 0.45,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          padding: `0 ${76 * S}px`,
          gap: 56 * S,
        }}
      >
        {/* LEFT HALF: iOS 26 Liquid Glass Music & Lyric Deck + 3D Spinning TTPD Vinyl */}
        <div style={{ flex: 1.12, display: "flex", flexDirection: "column", gap: 30 * S, marginTop: 42 * S }}>
          {/* Floating 3D TTPD Vinyl Sleeve + Matte Black Disc */}
          <div
            style={{
              position: "relative",
              width: 500 * S,
              height: 310 * S,
              transform: `perspective(${1500 * S}px) rotateY(-8deg) rotateX(2deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Spinning 12" Vinyl Disc */}
            <div
              style={{
                position: "absolute",
                left: (65 + vinylSlide) * S,
                top: 12 * S,
                width: 286 * S,
                height: 286 * S,
                borderRadius: "50%",
                background:
                  "repeating-radial-gradient(circle at center, #141418 0px, #141418 3px, #232228 4px, #121216 6px)",
                border: `${1.5 * S}px solid rgba(255,255,255,0.2)`,
                boxShadow: `0 ${22 * S}px ${56 * S}px rgba(0,0,0,0.52)`,
                transform: `rotate(${vinylSpin}deg)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 96 * S,
                  height: 96 * S,
                  borderRadius: "50%",
                  background: "#F4EFE6",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1B1A18",
                }}
              >
                <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 20 * S, fontWeight: 700 }}>
                  {config.trackTitle}
                </div>
                <div style={{ width: 10 * S, height: 10 * S, borderRadius: "50%", background: "#141418", marginTop: 4 * S }} />
              </div>
            </div>

            {/* Official 1400x1400 TTPD Album Cover inside Liquid Glass Sleeve */}
            <LiquidGlass
              S={S}
              radius={22}
              blur={26}
              dark
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 310 * S,
                height: 310 * S,
                padding: 8 * S,
              }}
            >
              <div style={{ width: "100%", height: "100%", borderRadius: 15 * S, overflow: "hidden" }}>
                <Img src={staticFile(config.photos.albumCover)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </LiquidGlass>
          </div>

          {/* Floating Liquid Glass Lyric Card ("I felt [aglow] / like this") */}
          <LiquidGlass
            S={S}
            radius={32}
            blur={48}
            dark
            siriAura={aglowBloom > 0.3}
            style={{ padding: `${32 * S}px ${40 * S}px` }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 * S, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 54 * S,
                  fontWeight: 600,
                  color: "rgba(255, 250, 244, 0.84)",
                  letterSpacing: -1.4 * S,
                  opacity: leadIn,
                }}
              >
                {config.lyrics.s3Lead}
              </span>
              <span
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 112 * S,
                  fontWeight: 600,
                  lineHeight: 0.92,
                  letterSpacing: -2.6 * S,
                  color: aglowBloom > 0.25 ? "#FFE5B4" : "#FFFFFF",
                  textShadow: `0 0 ${(14 + aglowBloom * 46) * S}px rgba(255, 214, 140, ${(0.25 + aglowBloom * 0.65).toFixed(3)})`,
                  transform: `scale(${0.94 + aglowBloom * 0.08})`,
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
                marginTop: 8 * S,
                opacity: tailIn,
                transform: `translateY(${(1 - tailIn) * 18 * S}px)`,
              }}
            >
              {config.lyrics.s3Tail}
            </div>
          </LiquidGlass>
        </div>

        {/* RIGHT HALF: Tactile Framed Liquid Glass Portrait Card (NEVER raw full-bleed!) */}
        <div
          style={{
            flex: 0.88,
            display: "flex",
            justifyContent: "center",
            marginTop: 42 * S,
            transform: `perspective(${1500 * S}px) rotateY(8deg) rotateZ(${2 - glideP * 3}deg)`,
          }}
        >
          <FramedMemoryCard
            S={S}
            src={config.photos.aglowFramed}
            width={490}
            height={630}
            variant="liquidGlass"
            caption="Golden Hour · RAW"
            microTag="50mm f/1.2"
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

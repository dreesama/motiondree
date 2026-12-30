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
  AppleGlyph,
  FramedMemoryCard,
  getScale,
  LiquidGlass,
} from "../../components/AppleUI";
import { AppleLiquidSilkWebGL } from "../../components/ThreeBackdrop";

interface Scene4Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 4 (15.75s -> 20.25s): macOS M5 STAGE MANAGER + LIQUID GLASS LYRIC DECK
 * Exact vocal cues:
 * - 16.00s (f=15, peak 16.75s): "Never before" snaps cleanly into the Liquid Glass workspace
 * - 18.50s (f=165, peak 19.75s): "and never since" illuminates with Apple Intelligence prism aura!
 * - Camouflaged Watermark #2: subtle "M5 · dreemotion" tucked naturally in the macOS M5 menu bar!
 */
export const Scene4StageManagerReminders: React.FC<Scene4Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.55);

  const coreDur = duration - LOML_MORPH; // 270f = 4.50s
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Catches Scene 3's horizontal glide smoothly from the right -> fans out into Scene 5's spatial ring!
  const entryP = easeRange(frame, [0, 28], [1, 0], CURVES.whipOut);
  const glideP = easeRange(frame, [20, tMorphOut], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  const camX = entryP * 240;
  const camScale = 0.94 + (1 - entryP) * 0.06 + glideP * 0.05 + exitP * 0.24;
  const camRy = entryP * -14 + interpolate(glideP, [0, 1], [3, -4]);
  const camRx = exitP * 10;
  const exitBlur = exitP * 8;

  // Exact vocal springs
  const line1In = appleSpring(frame, fps, 14, "smooth");
  const line2In = appleSpring(frame, fps, 162, "smooth");
  const line2Aura = easeRange(frame, [165, 205], [0, 1], CURVES.expoInOut);

  const card1In = appleSpring(frame, fps, 18, "smooth");
  const card2In = appleSpring(frame, fps, 36, "smooth");
  const card3In = appleSpring(frame, fps, 54, "smooth");
  const cardSprings = [card1In, card2In, card3In];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#D6DFEE",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Authentic macOS Sequoia / M5 Pearl-Indigo Liquid Silk Wallpaper */}
      <AppleLiquidSilkWebGL
        palette={["#CFD8EC", "#E5EAF5", "#B8C7E4", "#F8ECE6"]}
        timeOffset={2.6}
      />

      {/* Top macOS M5 Frosted Glass Menu Bar (Leaves clean center room for MacM5DynamicIsland!) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 44 * S,
          padding: `0 ${28 * S}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(255, 255, 255, 0.34)",
          backdropFilter: `blur(${28 * S}px) saturate(190%)`,
          WebkitBackdropFilter: `blur(${28 * S}px) saturate(190%)`,
          borderBottom: `${1 * S}px solid rgba(255, 255, 255, 0.55)`,
          zIndex: 10,
          opacity: 1 - exitP * 0.85,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20 * S,
            fontFamily: FONTS.sfText,
            fontSize: 14 * S,
            fontWeight: 600,
            color: "rgba(18, 22, 34, 0.82)",
          }}
        >
          <AppleGlyph size={16 * S} color="rgba(18, 22, 34, 0.86)" />
          <span style={{ fontWeight: 700 }}>Stage Manager</span>
          <span style={{ opacity: 0.65 }}>File</span>
          <span style={{ opacity: 0.65 }}>Edit</span>
          <span style={{ opacity: 0.65 }}>Window</span>
        </div>

        {/* CAMOUFLAGED WATERMARK #2: Native macOS M5 Menu Bar Status Cluster */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16 * S,
            fontFamily: FONTS.sfText,
            fontSize: 13.5 * S,
            fontWeight: 600,
            color: "rgba(18, 22, 34, 0.68)",
          }}
        >
          <span
            style={{
              padding: `${2.5 * S}px ${10 * S}px`,
              borderRadius: 999 * S,
              background: "rgba(255,255,255,0.48)",
              border: `${1 * S}px solid rgba(255,255,255,0.75)`,
              letterSpacing: 0.3 * S,
            }}
          >
            M5 · {config.camouflagedTag}
          </span>
          <span>{config.shortDate}</span>
          <span>11:59 PM</span>
        </div>
      </div>

      {/* 3D Camera Stage */}
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.4,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${92 * S}px ${52 * S}px ${52 * S}px`,
          gap: 32 * S,
        }}
      >
        {/* LEFT RAIL: Authentic macOS Stage Manager 3D Angled Window Previews */}
        <div
          style={{
            width: 175 * S,
            display: "flex",
            flexDirection: "column",
            gap: 24 * S,
            transform: `perspective(${1200 * S}px) rotateY(22deg) translateX(${-exitP * 140 * S}px)`,
            opacity: 1 - exitP * 0.9,
          }}
        >
          {[config.photos.stageCards[0], config.photos.stageCards[2]].map((src, idx) => (
            <LiquidGlass
              key={src}
              S={S}
              radius={20}
              blur={30}
              style={{
                padding: 8 * S,
                height: 185 * S,
                display: "flex",
                flexDirection: "column",
                gap: 6 * S,
              }}
            >
              <div style={{ display: "flex", gap: 4 * S, paddingLeft: 4 * S }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <div key={c} style={{ width: 6 * S, height: 6 * S, borderRadius: "50%", background: c }} />
                ))}
              </div>
              <div style={{ flex: 1, borderRadius: 12 * S, overflow: "hidden" }}>
                <Img
                  src={staticFile(src)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
                />
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 10.5 * S, fontWeight: 600, color: "rgba(18,22,34,0.58)", paddingLeft: 4 * S }}>
                {idx === 0 ? "Archive · 01" : "Contact Sheet"}
              </div>
            </LiquidGlass>
          ))}
        </div>

        {/* CENTER: Floating Liquid Glass Lyric & Apple Intelligence Deck */}
        <div
          style={{
            flex: 1.05,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22 * S,
            transform: `translateY(${exitP * 75 * S}px)`,
            opacity: 1 - exitP * 0.9,
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            siriAura={line2Aura > 0.25}
            style={{
              padding: `${38 * S}px ${42 * S}px`,
              display: "flex",
              flexDirection: "column",
              gap: 24 * S,
            }}
          >
            {/* Header Strip */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
                <div
                  style={{
                    width: 10 * S,
                    height: 10 * S,
                    borderRadius: "50%",
                    background: line2Aura > 0.25 ? "#9D7BFF" : config.accentBlue,
                    boxShadow: `0 0 ${12 * S}px ${line2Aura > 0.25 ? "rgba(157,123,255,0.8)" : "rgba(10,132,255,0.6)"}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONTS.sfText,
                    fontSize: 13 * S,
                    fontWeight: 700,
                    letterSpacing: 1.1 * S,
                    color: "rgba(20, 26, 38, 0.56)",
                    textTransform: "uppercase",
                  }}
                >
                  Apple Intelligence · Memory Cue
                </span>
              </div>
              <span style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 600, color: "rgba(20, 26, 38, 0.44)" }}>
                00:16
              </span>
            </div>

            {/* Line 1 (16.00s): "Never before" */}
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 64 * S,
                fontWeight: 700,
                color: "#121722",
                letterSpacing: -1.8 * S,
                lineHeight: 1.02,
                opacity: line1In,
                transform: `translateY(${(1 - line1In) * 28 * S}px)`,
              }}
            >
              {config.lyrics.s4Line1}
            </div>

            {/* Divider Hairline */}
            <div style={{ height: 1 * S, background: "rgba(20, 26, 38, 0.10)" }} />

            {/* Line 2 (18.50s): "and never since" */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16 * S,
                opacity: line2In,
                transform: `translateY(${(1 - line2In) * 26 * S}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 72 * S,
                  fontWeight: 600,
                  letterSpacing: -1.6 * S,
                  lineHeight: 1.02,
                  color: line2Aura > 0.3 ? "#3B3782" : "#121722",
                  textShadow:
                    line2Aura > 0.3
                      ? `0 0 ${28 * S}px rgba(138, 114, 255, ${(line2Aura * 0.42).toFixed(3)})`
                      : undefined,
                }}
              >
                {config.lyrics.s4Line2}
              </div>
            </div>
          </LiquidGlass>
        </div>

        {/* RIGHT: 3D Fanned Tactile Framed Memory Cards -> Expand outward into Scene 5's Spatial Ring! */}
        <div
          style={{
            flex: 0.92,
            position: "relative",
            height: 580 * S,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {config.photos.stageCards.map((src, i) => {
            const sp = cardSprings[i];
            const baseRot = (i - 1) * 8.5;
            const baseX = (i - 1) * 56;
            const baseY = Math.abs(i - 1) * 22;
            // On exit morph, cards fan smoothly wider horizontally to bridge into Scene 5's 5-card ring!
            const fanX = baseX + (i - 1) * exitP * 195;
            const fanRot = baseRot * (1 - exitP * 0.6);
            const cardScale = 0.88 + 0.12 * sp + (i === 1 ? exitP * 0.08 : 0);

            return (
              <div
                key={src}
                style={{
                  position: "absolute",
                  zIndex: i === 1 ? 3 : i === 2 ? 2 : 1,
                  opacity: sp,
                  transform: `translate3d(${fanX * S}px, ${(baseY + (1 - sp) * 65) * S}px, 0) rotate(${fanRot}deg) scale(${cardScale})`,
                }}
              >
                <FramedMemoryCard
                  S={S}
                  src={src}
                  width={295}
                  height={395}
                  variant={i === 1 ? "liquidGlass" : "polaroid"}
                  caption={i === 0 ? "Still · 09" : i === 1 ? "Focus · M5" : "Grain · 16"}
                  microTag={i === 1 ? "RAW" : "35mm"}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

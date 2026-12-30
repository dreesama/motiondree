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
import {
  AppleMusicWebGLMesh,
  DarkStudioWebGLStage,
} from "../../components/ThreeBackdrop";

interface Scene4Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 4 (15.75s -> 20.25s): DARK MACOS M5 STAGE MANAGER + REMINDERS STRIKETHROUGH + SWISS KINETIC PILLS
 * Exact vocal cues:
 * - 16.00s (f=15) & 16.45s (f=42): Staggered Swiss brutalist kinetic pills slam "NEVER" + "BEFORE"
 * - 18.50s (f=165): Animated molten-gold strikethrough sweeps across + "and never since" ignites with prism aura!
 * - Right: Rapid 4-card Quick Look 3D fanned card shuffle exploding outward into Scene 5!
 * - Camouflaged Watermark #2: subtle "M5 · dreemotion" in the dark frosted macOS M5 menu bar!
 */
export const Scene4StageManagerReminders: React.FC<Scene4Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.75);

  const coreDur = duration - LOML_MORPH; // 270f
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  const entryP = easeRange(frame, [0, 26], [1, 0], CURVES.whipOut);
  const glideP = easeRange(frame, [20, tMorphOut], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  const beatKick = Math.exp(-Math.pow((frame - 166) / 12, 2)) * 0.045;
  const beatFlash = Math.exp(-Math.pow((frame - 166) / 8, 2)) * 0.24;

  const camX = entryP * 380;
  const camScale = 0.94 + (1 - entryP) * 0.06 + glideP * 0.05 + beatKick + exitP * 0.34;
  const camRy = entryP * -22 + interpolate(glideP, [0, 1], [4, -5]);
  const camRx = exitP * 14;
  const exitBlur = exitP * 10;

  // Staggered Swiss word-slams on "Never" (15f) + "before" (42f) + strikethrough (142f) + "and never since" (165f)
  const pill1In = appleSpring(frame, fps, 14, "snappy");
  const pill2In = appleSpring(frame, fps, 42, "snappy");
  const strikeP = easeRange(frame, [135, 165], [0, 1], CURVES.expoInOut);
  const line2In = appleSpring(frame, fps, 162, "snappy");
  const line2Aura = easeRange(frame, [164, 204], [0, 1], CURVES.expoInOut);

  const fanCards = [
    { src: config.photos.stageCards[0], delay: 14, cap: "IMG_1230.HEIC" },
    { src: config.photos.stageCards[1], delay: 62, cap: "Focus · M5" },
    { src: config.photos.stageCards[2], delay: 112, cap: "IMG_1232.HEIC" },
    { src: config.photos.spatialRing[1], delay: 162, cap: "Quick Look" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080B14",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Rich Obsidian-Indigo-Plum Dark macOS Sequoia M5 Mesh + Bokeh */}
      <AppleMusicWebGLMesh
        palette={["#0A0E1E", "#223666", "#562B5A", "#12182C"]}
        timeOffset={2.6}
      />
      <DarkStudioWebGLStage />

      {beatFlash > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 46% 58%, rgba(168, 130, 255, ${beatFlash.toFixed(3)}) 0%, transparent 65%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Dark Frosted macOS M5 Menu Bar (Camouflaged Watermark #2 on right!) */}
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
          background: "rgba(12, 14, 22, 0.56)",
          backdropFilter: `blur(${28 * S}px) saturate(190%)`,
          WebkitBackdropFilter: `blur(${28 * S}px) saturate(190%)`,
          borderBottom: `${1 * S}px solid rgba(255, 255, 255, 0.12)`,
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
            color: "rgba(255, 255, 255, 0.88)",
          }}
        >
          <AppleGlyph size={16 * S} color="#FFFFFF" />
          <span style={{ fontWeight: 700 }}>Reminders</span>
          <span style={{ opacity: 0.62 }}>File</span>
          <span style={{ opacity: 0.62 }}>Edit</span>
          <span style={{ opacity: 0.62 }}>Window</span>
        </div>

        {/* CAMOUFLAGED WATERMARK #2 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16 * S,
            fontFamily: FONTS.sfText,
            fontSize: 13.5 * S,
            fontWeight: 600,
            color: "rgba(255, 255, 255, 0.72)",
          }}
        >
          <span
            style={{
              padding: `${2.5 * S}px ${11 * S}px`,
              borderRadius: 999 * S,
              background: "rgba(255,255,255,0.10)",
              border: `${1 * S}px solid rgba(255,255,255,0.20)`,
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
              rz: drift.rz * 0.45,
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
          padding: `${92 * S}px ${50 * S}px ${50 * S}px`,
          gap: 30 * S,
        }}
      >
        {/* LEFT RAIL: Authentic macOS Stage Manager 3D Angled Dark-Glass Window Previews */}
        <div
          style={{
            width: 168 * S,
            display: "flex",
            flexDirection: "column",
            gap: 18 * S,
            transform: `perspective(${1150 * S}px) rotateY(26deg) translateX(${-exitP * 180 * S}px)`,
            opacity: 1 - exitP * 0.9,
          }}
        >
          {[config.photos.stageCards[0], config.photos.stageCards[1], config.photos.stageCards[2]].map((src, idx) => (
            <LiquidGlass
              key={src}
              S={S}
              radius={18}
              blur={28}
              dark
              style={{
                padding: 7 * S,
                height: 158 * S,
                display: "flex",
                flexDirection: "column",
                gap: 5 * S,
              }}
            >
              <div style={{ display: "flex", gap: 4 * S, paddingLeft: 4 * S }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <div key={c} style={{ width: 5.5 * S, height: 5.5 * S, borderRadius: "50%", background: c }} />
                ))}
              </div>
              <div style={{ flex: 1, borderRadius: 11 * S, overflow: "hidden" }}>
                <Img
                  src={staticFile(src)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
                />
              </div>
            </LiquidGlass>
          ))}
        </div>

        {/* CENTER: Dark macOS Reminders + Swiss Brutalist Kinetic Pill Slam + Animated Gold Strikethrough */}
        <div
          style={{
            flex: 1.08,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transform: `translateY(${exitP * 90 * S}px)`,
            opacity: 1 - exitP * 0.9,
          }}
        >
          <LiquidGlass
            S={S}
            radius={32}
            blur={52}
            dark
            siriAura={line2Aura > 0.25}
            style={{
              padding: `${34 * S}px ${38 * S}px`,
              display: "flex",
              flexDirection: "column",
              gap: 22 * S,
            }}
          >
            {/* Reminders Top Strip */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
                <div style={{ display: "flex", gap: 7 * S }}>
                  {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                    <div key={c} style={{ width: 11 * S, height: 11 * S, borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 22 * S, fontWeight: 700, color: config.accentGold, marginLeft: 8 * S }}>
                  Memories
                </span>
              </div>
              <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 26 * S, fontWeight: 700, color: "rgba(255,255,255,0.42)" }}>
                03
              </span>
            </div>

            {/* Staggered Swiss Brutalist Kinetic Word-Slams ("NEVER" + "BEFORE") */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 * S, alignItems: "center" }}>
              <div
                style={{
                  padding: `${12 * S}px ${26 * S}px`,
                  borderRadius: 18 * S,
                  background: "#FFFFFF",
                  color: "#0A0C12",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 52 * S,
                  fontWeight: 800,
                  letterSpacing: -1.6 * S,
                  lineHeight: 1,
                  opacity: pill1In,
                  transform: `scale(${0.75 + 0.25 * pill1In}) translateY(${(1 - pill1In) * 28 * S}px)`,
                  boxShadow: `0 ${12 * S}px ${30 * S}px rgba(255,255,255,0.22)`,
                }}
              >
                Never
              </div>
              <div
                style={{
                  padding: `${12 * S}px ${26 * S}px`,
                  borderRadius: 18 * S,
                  background: "linear-gradient(135deg, #FFD68E 0%, #E6A64E 100%)",
                  color: "#120F0A",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 52 * S,
                  fontWeight: 800,
                  letterSpacing: -1.6 * S,
                  lineHeight: 1,
                  opacity: pill2In,
                  transform: `scale(${0.75 + 0.25 * pill2In}) translateY(${(1 - pill2In) * 28 * S}px)`,
                  boxShadow: `0 ${12 * S}px ${34 * S}px rgba(230,184,106,0.38)`,
                }}
              >
                before
              </div>
            </div>

            {/* Interactive macOS Reminder Strikethrough Line */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 * S, paddingTop: 4 * S }}>
              <div
                style={{
                  width: 24 * S,
                  height: 24 * S,
                  borderRadius: "50%",
                  border: `${2 * S}px solid ${strikeP > 0.3 ? "#FF6B57" : config.accentGold}`,
                  background: strikeP > 0.3 ? "rgba(255,107,87,0.22)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13 * S,
                  fontWeight: 700,
                  color: "#FF6B57",
                }}
              >
                {strikeP > 0.3 ? "✕" : ""}
              </div>
              <div style={{ position: "relative", fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 500, color: "rgba(255,255,255,0.52)" }}>
                <span>“Better safe than starry-eyed”</span>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "52%",
                    height: 3 * S,
                    width: `${strikeP * 100}%`,
                    background: "linear-gradient(90deg, #FF6B57, #FFD28A)",
                    boxShadow: `0 0 ${12 * S}px #FF6B57`,
                    borderRadius: 2 * S,
                  }}
                />
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1 * S, background: "rgba(255, 255, 255, 0.12)" }} />

            {/* Beat 18.50s: "and never since" erupts in luminous Prism Serif! */}
            <div
              style={{
                opacity: line2In,
                transform: `translateY(${(1 - line2In) * 28 * S}px) scale(${0.92 + 0.08 * line2In})`,
                transformOrigin: "left center",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 74 * S,
                  fontWeight: 600,
                  letterSpacing: -1.6 * S,
                  lineHeight: 1.0,
                  color: line2Aura > 0.25 ? "#FFE5B4" : "#FFFFFF",
                  textShadow: `0 0 ${(14 + line2Aura * 42) * S}px rgba(182, 144, 255, ${(0.25 + line2Aura * 0.65).toFixed(3)})`,
                }}
              >
                {config.lyrics.s4Line2}
              </span>
            </div>
          </LiquidGlass>
        </div>

        {/* RIGHT: RAPID-FIRE 4-CARD 3D QUICK LOOK SHUFFLE -> EXPLODES INTO SCENE 5 RING! */}
        <div
          style={{
            flex: 0.92,
            position: "relative",
            height: 600 * S,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {fanCards.map((c, i) => {
            const sp = appleSpring(frame, fps, c.delay, "snappy");
            const offset = i - 1.5;
            const baseRot = offset * 7.5;
            const baseX = offset * 44;
            const baseY = Math.abs(offset) * 18;
            const fanX = baseX + offset * exitP * 240;
            const fanRot = baseRot * (1 - exitP * 0.7);
            const cardScale = 0.84 + 0.16 * sp + (i === 3 ? exitP * 0.1 : 0);

            return (
              <div
                key={c.src + i}
                style={{
                  position: "absolute",
                  zIndex: i + 1,
                  opacity: sp,
                  transform: `translate3d(${fanX * S}px, ${(baseY + (1 - sp) * 85) * S}px, 0) rotate(${fanRot + (1 - sp) * 16}deg) scale(${cardScale})`,
                }}
              >
                <FramedMemoryCard
                  S={S}
                  src={c.src}
                  width={295}
                  height={395}
                  variant={i % 2 === 1 ? "darkGlass" : "polaroid"}
                  siriAura={i === 3 && line2Aura > 0.3}
                  caption={c.cap}
                  microTag="RAW"
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

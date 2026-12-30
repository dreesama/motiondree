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

interface Scene1Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 1 (00.00s -> 06.00s): DARK-MODE OBSIDIAN APPLE NOTES + RAPID 4-CARD POLAROID BURST + PRISM iMESSAGE
 * Exact vocal sync:
 * - 01.50s (90f): "I said, I don't mind" types kinetically with glowing gold highlight pill
 * - 00.6s -> 03.0s: 4 framed Polaroid/Dark-Glass memories rapid-slam & fan in 3D space!
 * - 03.75s (225f): Dark Prism iMessage pill whips in ("..." -> "it takes time") -> aggressive 3D Z-dive into Midnight 3D Maps!
 */
export const Scene1AppleNotes: React.FC<Scene1Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.9);

  const coreDur = duration - LOML_MORPH; // 360f
  const tMorphStart = coreDur - 24;

  const loopIn = easeRange(frame, [0, 16], [0, 1], CURVES.appleGlide);
  const morphOut = easeRange(frame, [tMorphStart, duration], [0, 1], CURVES.expoInOut);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Aggressive flashy 3D keynote whip-in -> micro-beat pushes -> dramatic Z-dive morph into 3D Apple Maps!
  const whipIn = easeRange(frame, [0, 32], [1, 0], CURVES.whipOut);
  const beatKick1 = Math.exp(-Math.pow((frame - 90) / 14, 2)) * 0.035;
  const beatKick2 = Math.exp(-Math.pow((frame - 225) / 12, 2)) * 0.045;
  const camScale = 1.0 + whipIn * 0.24 + beatKick1 + beatKick2 + morphOut * 1.15;
  const camRx = whipIn * 18 + 2.5 + morphOut * 20;
  const camRy = whipIn * -24 + interpolate(frame, [24, tMorphStart], [-4.5, 4.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) - morphOut * 18;
  const camRz = whipIn * -5 - morphOut * 10;
  const morphBlur = morphOut * 10;

  // Live typing synced to "I said, I don't mind" (78 -> 182f)
  const fullTyped = config.lyrics.s1Line1;
  const charsShown = Math.floor(
    interpolate(frame, [76, 182], [0, fullTyped.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = fullTyped.slice(0, charsShown);
  const caretOn = Math.floor(frame / 14) % 2 === 0 || charsShown < fullTyped.length;
  const highlightSweep = easeRange(frame, [132, 186], [0, 1], CURVES.expoInOut);

  // Rapid 4-card framed Polaroid/DarkGlass burst on micro-beats!
  const burstCards = [
    { src: config.photos.notesPhotoA, delay: 24, x: 18, y: 12, rot: -10, variant: "polaroid" as const, cap: "01 · stillness" },
    { src: config.photos.notesPhotoB, delay: 68, x: 170, y: 24, rot: 7.5, variant: "darkGlass" as const, cap: "02 · 35mm" },
    { src: config.photos.mapsPinA, delay: 112, x: 42, y: 215, rot: -5.5, variant: "darkGlass" as const, cap: "03 · midnight" },
    { src: config.photos.stageCards[0], delay: 156, x: 205, y: 200, rot: 9.5, variant: "polaroid" as const, cap: "04 · raw" },
  ];

  // Prism iMessage pill whips in at 192f ("...") -> slams to "it takes time" at exact 03.75s (225f)!
  const msgIn = appleSpring(frame, fps, 190, "snappy");
  const msgReveal = easeRange(frame, [220, 236], [0, 1], CURVES.expoInOut);
  const flashPulse = Math.exp(-Math.pow((frame - 226) / 7, 2)) * 0.22;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070912",
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* Moody Apple Music Dark Obsidian-Sapphire-Plum Fluid Mesh + Bokeh */}
      <AppleMusicWebGLMesh
        palette={["#090D1C", "#1E305C", "#542B52", "#101628"]}
        timeOffset={0}
      />
      <DarkStudioWebGLStage />

      {/* Warm beat flash hit on "it takes time" */}
      {flashPulse > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 65% 65%, rgba(255, 224, 172, ${flashPulse.toFixed(3)}) 0%, transparent 65%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* 3D Camera Stage */}
      <AbsoluteFill
        style={{
          opacity: loopIn,
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y - morphOut * 70,
              rx: camRx,
              ry: camRy,
              rz: camRz + drift.rz * 0.5,
              scale: camScale,
              perspective: 1650,
            },
            S
          ),
          filter: morphBlur > 0.2 ? `blur(${morphBlur * S}px)` : undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Main Floating Dark Obsidian iOS 26 / macOS M5 Liquid Glass Notes Window */}
        <LiquidGlass
          S={S}
          radius={32}
          blur={48}
          dark
          siriAura={msgReveal > 0.4}
          style={{
            width: 1240 * S,
            height: 785 * S,
            marginTop: 52 * S,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Dark macOS Window Titlebar */}
          <div
            style={{
              height: 52 * S,
              borderBottom: `${1 * S}px solid rgba(255,255,255,0.12)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${24 * S}px`,
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <div style={{ display: "flex", gap: 9 * S }}>
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                <div key={c} style={{ width: 13 * S, height: 13 * S, borderRadius: "50%", background: c }} />
              ))}
            </div>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 14.5 * S, fontWeight: 600, color: "rgba(255,255,255,0.68)" }}>
              Notes — iCloud
            </div>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 600, color: config.accentGold }}>
              {config.shortDate} · 11:59 PM
            </div>
          </div>

          {/* Body: Authentic Dark Sidebar + Editor + Rapid 4-Card 3D Polaroid Burst */}
          <div style={{ flex: 1, display: "flex", flexDirection: "row", minHeight: 0 }}>
            {/* Left Pinned Sidebar (like v1's iconic Notes chrome!) */}
            <div
              style={{
                width: 245 * S,
                borderRight: `${1 * S}px solid rgba(255,255,255,0.10)`,
                padding: `${22 * S}px ${16 * S}px`,
                background: "rgba(0,0,0,0.22)",
                display: "flex",
                flexDirection: "column",
                gap: 12 * S,
              }}
            >
              <div style={{ fontFamily: FONTS.sfText, fontSize: 11 * S, fontWeight: 700, letterSpacing: 1.4 * S, color: "rgba(255,255,255,0.42)", paddingLeft: 10 * S }}>
                PINNED
              </div>
              {[
                { title: "loml · draft", sub: "11:59 PM · Taylor Swift", active: true },
                { title: "starry-eyed", sub: "Yesterday · 4 photos", active: false },
                { title: "midnight 35mm", sub: "Dec 24 · voice memo", active: false },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: `${12 * S}px ${14 * S}px`,
                    borderRadius: 14 * S,
                    background: item.active
                      ? "linear-gradient(135deg, rgba(230,184,106,0.26) 0%, rgba(168,124,255,0.16) 100%)"
                      : "rgba(255,255,255,0.03)",
                    border: item.active ? `${1 * S}px solid rgba(230,184,106,0.42)` : `${1 * S}px solid transparent`,
                  }}
                >
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 16 * S, fontWeight: 700, color: item.active ? "#FFE6B5" : "rgba(255,255,255,0.75)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, color: "rgba(255,255,255,0.45)", marginTop: 3 * S }}>
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Main Note Canvas */}
            <div style={{ flex: 1, display: "flex", flexDirection: "row", padding: `${34 * S}px ${38 * S}px`, gap: 28 * S, alignItems: "center" }}>
              {/* Editor Typography + Prism iMessage Slam */}
              <div style={{ flex: 0.96, display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 * S }}>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 600, color: "rgba(255,255,255,0.44)", letterSpacing: 0.6 * S }}>
                  {config.dateStamp}
                </div>

                {/* Live Typed Lyric with Glowing Champagne-Gold Accent Sweep */}
                <div
                  style={{
                    fontFamily: FONTS.editorialSerif,
                    fontStyle: "italic",
                    fontSize: 78 * S,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    letterSpacing: -2.0 * S,
                    lineHeight: 1.04,
                    minHeight: 170 * S,
                    textShadow: `0 0 ${(12 + highlightSweep * 28) * S}px rgba(255, 214, 146, ${(0.18 + highlightSweep * 0.44).toFixed(3)})`,
                  }}
                >
                  <span>{typedText}</span>
                  <span
                    style={{
                      display: "inline-block",
                      width: 4 * S,
                      height: 64 * S,
                      background: config.accentGold,
                      marginLeft: 5 * S,
                      borderRadius: 3 * S,
                      verticalAlign: "middle",
                      opacity: caretOn ? 1 : 0,
                      boxShadow: `0 0 ${14 * S}px ${config.accentGold}`,
                    }}
                  />
                </div>

                {/* Dark Prism Liquid Glass iMessage Slam ("..." -> "it takes time") */}
                <div
                  style={{
                    opacity: msgIn,
                    transform: `translate3d(${(1 - msgIn) * 65 * S}px, ${(1 - msgIn) * 28 * S}px, 0) scale(${0.88 + 0.12 * msgIn})`,
                    alignSelf: "flex-start",
                  }}
                >
                  <LiquidGlass
                    S={S}
                    radius={28}
                    blur={38}
                    dark
                    siriAura={msgReveal > 0.35}
                    style={{
                      padding: `${16 * S}px ${28 * S}px`,
                      display: "flex",
                      alignItems: "center",
                      gap: 16 * S,
                    }}
                  >
                    <div style={{ width: 44 * S, height: 44 * S, borderRadius: "50%", overflow: "hidden", border: `${2 * S}px solid rgba(255,224,174,0.85)` }}>
                      <Img src={staticFile(config.photos.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    {msgReveal < 0.45 ? (
                      <div style={{ display: "flex", gap: 6 * S, padding: `${8 * S}px ${6 * S}px` }}>
                        {[0, 1, 2].map((d) => (
                          <div
                            key={d}
                            style={{
                              width: 9 * S,
                              height: 9 * S,
                              borderRadius: "50%",
                              background: "#FFE5B4",
                              opacity: 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(frame * 0.42 + d * 1.1)),
                            }}
                          />
                        ))}
                      </div>
                    ) : (
                      <div
                        style={{
                          fontFamily: FONTS.sfDisplay,
                          fontSize: 34 * S,
                          fontWeight: 700,
                          color: "#FFE9C2",
                          letterSpacing: -0.7 * S,
                          textShadow: `0 0 ${22 * S}px rgba(255, 214, 146, 0.55)`,
                        }}
                      >
                        {config.lyrics.s1Line2}
                      </div>
                    )}
                  </LiquidGlass>
                </div>
              </div>

              {/* Right Column: RAPID 4-CARD FRAMED POLAROID & DARK-GLASS BURST */}
              <div style={{ flex: 1.04, position: "relative", height: 545 * S }}>
                {burstCards.map((c, idx) => {
                  const sp = appleSpring(frame, fps, c.delay, "snappy");
                  const hoverBob = Math.sin(frame * 0.06 + idx * 1.4) * 5;
                  return (
                    <div
                      key={c.src + idx}
                      style={{
                        position: "absolute",
                        left: c.x * S,
                        top: (c.y + hoverBob) * S,
                        zIndex: idx + 1,
                        opacity: sp,
                        transform: `translate3d(0, ${(1 - sp) * 85 * S}px, 0) rotate(${c.rot + (1 - sp) * (idx % 2 === 0 ? -18 : 18)}deg) scale(${0.72 + 0.28 * sp})`,
                      }}
                    >
                      <FramedMemoryCard
                        S={S}
                        src={c.src}
                        width={255}
                        height={305}
                        variant={c.variant}
                        caption={c.cap}
                        microTag="f/1.4"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </LiquidGlass>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

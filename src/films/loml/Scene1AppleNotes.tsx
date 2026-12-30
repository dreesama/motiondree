import React from "react";
import {
  AbsoluteFill,
  Easing,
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
import { AppleGlass, getScale, MacWindow } from "../../components/AppleUI";

interface Scene1Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 1 (00.00s -> 06.00s): v1 DARK-MODE MACOS APPLE NOTES + PINNED PHOTOS + SMOOTH iMESSAGE
 * Exact 1:1 sync to loml.mp3:
 * - 01.50s (90f): "I said, I don't mind" types cleanly with warm gold caret
 * - 03.75s (225f): Frosted iMessage bubble cross-fades smoothly from typing dots to "it takes time"
 * - Camouflaged Watermark #1: subtle "dreemotion · Dec 30" in Notes sidebar
 * - Zero exaggerated glow, zero 1-frame pops, smooth horizontal slide exit into Scene 2!
 */
export const Scene1AppleNotes: React.FC<Scene1Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - LOML_XOVER; // 360f
  const slideEase = Easing.inOut(Easing.cubic);

  const introFade = easeRange(frame, [0, 22], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const exitFade = 1 - exitP;

  // Smooth consistent slide + gentle push (perfectly symmetric with S2's slide-in!)
  const entryP = easeRange(frame, [0, 38], [1, 0], CURVES.appleGlide);
  const slowGlide = easeRange(frame, [24, coreDur], [0, 1], CURVES.cinematicEase);

  const camScale = 1.03 - entryP * 0.03 + slowGlide * 0.04 - exitP * 0.04;
  const camX = -entryP * 24 + slowGlide * 14 - exitP * 260;
  const camRy = -entryP * 4 + slowGlide * 3.0 + exitP * 9;
  const camRx = entryP * 2.5 - slowGlide * 1.2;

  // Live typing synced 1:1 to "I said, I don't mind" (78 -> 182f)
  const fullTyped = config.lyrics.notesTypedLine;
  const charsShown = Math.floor(
    interpolate(frame, [78, 182], [0, fullTyped.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = fullTyped.slice(0, charsShown);
  const caretOpacity =
    charsShown < fullTyped.length
      ? 1
      : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(frame * 0.22));

  const bodyFade = easeRange(frame, [138, 188], [0, 1], CURVES.appleGlide);
  const photo1In = appleSpring(frame, fps, 18, "smooth");
  const photo2In = appleSpring(frame, fps, 36, "smooth");

  // Frosted iMessage bubble slides up smoothly -> continuous crossfade from dots to "it takes time" at 225f!
  const msgIn = appleSpring(frame, fps, 184, "smooth");
  const msgReveal = easeRange(frame, [218, 236], [0, 1], CURVES.appleGlide);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050608",
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* v1 Warm Sepia-Noir Matte Desk Backdrop (Zero neon glow!) */}
      <AbsoluteFill
        style={{
          opacity: introFade,
          background:
            "radial-gradient(ellipse 75% 70% at 50% 42%, #241F1B 0%, #100E0E 58%, #050608 100%)",
        }}
      />

      <AbsoluteFill
        style={{
          opacity: introFade,
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.35,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 32 * S,
        }}
      >
        {/* v1 Authentic macOS Sequoia Dark-Mode Apple Notes Window */}
        <MacWindow S={S} title="Notes — iCloud" dark width={1180} height={825} titlebarHeight={42}>
          <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "row", background: "#1B1A18" }}>
            {/* Left Apple Notes Sidebar */}
            <div
              style={{
                width: 276 * S,
                background: "#151413",
                borderRight: `${1 * S}px solid rgba(255,255,255,0.08)`,
                padding: `${22 * S}px ${18 * S}px`,
                display: "flex",
                flexDirection: "column",
                gap: 12 * S,
              }}
            >
              <div style={{ fontFamily: FONTS.sfText, fontSize: 12.5 * S, fontWeight: 700, letterSpacing: 1.2 * S, color: "rgba(255,255,255,0.38)", paddingLeft: 10 * S }}>
                PINNED
              </div>

              <div
                style={{
                  borderRadius: 12 * S,
                  padding: `${14 * S}px ${14 * S}px`,
                  background: "rgba(230, 184, 106, 0.16)",
                  border: `${1 * S}px solid rgba(230, 184, 106, 0.32)`,
                }}
              >
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 18 * S, fontWeight: 700, color: "#F6F1E7" }}>
                  {config.lyrics.notesTitle}
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 13.5 * S, color: "rgba(246,241,231,0.6)", marginTop: 4 * S }}>
                  11:59 PM · {config.artistName}
                </div>
              </div>

              {[
                { t: "tortured poets", s: "Yesterday · 3 photos" },
                { t: "midnight drafts", s: `${config.camouflagedTag} · ${config.shortDate}` },
              ].map((n) => (
                <div key={n.t} style={{ padding: `${12 * S}px ${14 * S}px`, opacity: 0.45 }}>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 16.5 * S, fontWeight: 600, color: "#FFFFFF" }}>{n.t}</div>
                  <div style={{ fontFamily: FONTS.sfText, fontSize: 12.5 * S, color: "rgba(255,255,255,0.6)", marginTop: 3 * S }}>{n.s}</div>
                </div>
              ))}
            </div>

            {/* Right Apple Notes Paper Canvas */}
            <div style={{ flex: 1, padding: `${28 * S}px ${46 * S}px`, position: "relative", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 * S }}>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 14.5 * S, fontWeight: 500, color: "rgba(242,237,228,0.44)" }}>
                  {config.dateStamp}
                </span>
                <div style={{ display: "flex", gap: 18 * S, color: config.accentGold }}>
                  <svg width={19 * S} height={19 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                  <svg width={19 * S} height={19 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
                    <polyline points="16 6 12 2 8 6" />
                    <line x1="12" y1="2" x2="12" y2="15" />
                  </svg>
                </div>
              </div>

              {/* Typed Headline with Smooth Pulsing Apple Gold Caret */}
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 74 * S,
                  fontWeight: 500,
                  color: "#F5EFE6",
                  letterSpacing: -1.4 * S,
                  lineHeight: 1.08,
                  minHeight: 84 * S,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span>{typedText}</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 3.5 * S,
                    height: 62 * S,
                    background: config.accentGold,
                    marginLeft: 4 * S,
                    borderRadius: 2 * S,
                    opacity: caretOpacity,
                  }}
                />
              </div>

              {/* Poetic Body Paragraph */}
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 21 * S,
                  lineHeight: 1.48,
                  color: "rgba(242, 237, 228, 0.64)",
                  marginTop: 12 * S,
                  maxWidth: 650 * S,
                  opacity: bodyFade,
                  transform: `translateY(${(1 - bodyFade) * 14 * S}px)`,
                }}
              >
                {config.lyrics.notesBodySub}
              </div>

              {/* Embedded Tactile Film Photos inside Apple Notes (100% framed!) */}
              <div style={{ display: "flex", flexDirection: "row", gap: 22 * S, marginTop: 32 * S, flex: 1 }}>
                <div
                  style={{
                    flex: 1.3,
                    height: 345 * S,
                    borderRadius: 18 * S,
                    overflow: "hidden",
                    border: `${1 * S}px solid rgba(255,255,255,0.14)`,
                    boxShadow: `0 ${20 * S}px ${48 * S}px rgba(0,0,0,0.44)`,
                    opacity: photo1In,
                    transform: `translateY(${(1 - photo1In) * 26 * S}px) scale(${0.96 + 0.04 * photo1In})`,
                  }}
                >
                  <Img
                    src={staticFile(config.photos.notesCamera)}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
                  />
                </div>

                <div
                  style={{
                    flex: 0.9,
                    height: 345 * S,
                    borderRadius: 18 * S,
                    overflow: "hidden",
                    border: `${1 * S}px solid rgba(255,255,255,0.14)`,
                    boxShadow: `0 ${20 * S}px ${48 * S}px rgba(0,0,0,0.44)`,
                    opacity: photo2In,
                    transform: `translateY(${(1 - photo2In) * 32 * S}px) scale(${0.96 + 0.04 * photo2In})`,
                  }}
                >
                  <Img
                    src={staticFile(config.photos.notesFlower)}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 24%" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </MacWindow>

        {/* Floating Frosted iMessage Bubble — Fixed-width smooth opacity crossfade (ZERO 1-frame layout jump!) */}
        <div
          style={{
            position: "absolute",
            right: 112 * S,
            bottom: 66 * S,
            opacity: msgIn,
            transform: `translateY(${(1 - msgIn) * 38 * S}px) scale(${0.94 + 0.06 * msgIn})`,
            zIndex: 40,
          }}
        >
          <AppleGlass
            S={S}
            radius={28}
            blur={32}
            tint="rgba(26, 26, 30, 0.82)"
            borderAlpha={0.22}
            style={{
              padding: `${15 * S}px ${26 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 15 * S,
            }}
          >
            <div style={{ width: 42 * S, height: 42 * S, borderRadius: "50%", overflow: "hidden", border: `${1.5 * S}px solid rgba(255,255,255,0.3)` }}>
              <Img src={staticFile(config.photos.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 12.5 * S, fontWeight: 600, color: "rgba(255,255,255,0.52)", marginBottom: 4 * S }}>
                iMessage · now
              </div>
              <div style={{ position: "relative", height: 34 * S, minWidth: 185 * S }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity: 1 - msgReveal,
                    display: "flex",
                    alignItems: "center",
                    gap: 6 * S,
                  }}
                >
                  {[0, 1, 2].map((d) => (
                    <div
                      key={d}
                      style={{
                        width: 8.5 * S,
                        height: 8.5 * S,
                        borderRadius: "50%",
                        background: "#FFFFFF",
                        opacity: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.32 + d * 1.1)),
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity: msgReveal,
                    display: "flex",
                    alignItems: "center",
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 27 * S,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    letterSpacing: -0.4 * S,
                    whiteSpace: "nowrap",
                  }}
                >
                  {config.lyrics.imessageBubble}
                </div>
              </div>
            </div>
          </AppleGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

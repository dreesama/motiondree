import React from "react";
import {
  AbsoluteFill,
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

export const Scene1AppleNotes: React.FC<Scene1Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.7);

  const coreDur = duration - LOML_XOVER;
  const tExitStart = coreDur - 18;

  // Seamless loop entry from deep cinema black (#050608)
  const introFade = easeRange(frame, [0, 24], [0, 1], CURVES.cinematicEase);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Silky macro 3D camera push over the Apple Notes parchment-dark window -> Z-push exit into Contact Poster
  const entryAngle = easeRange(frame, [0, 48], [1, 0], CURVES.appleGlide);
  const slowGlide = easeRange(frame, [30, tExitStart], [0, 1], CURVES.cinematicEase);
  const exitPush = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);

  const camScale = 1.08 - entryAngle * 0.04 + slowGlide * 0.09 + exitPush * 0.36;
  const camRx = entryAngle * 8 + slowGlide * -2.5 + exitPush * -6;
  const camRy = entryAngle * -10 + slowGlide * 5.5 + exitPush * 10;
  const camX = entryAngle * -45 + slowGlide * 24 - exitPush * 120;
  const camY = entryAngle * 30 - slowGlide * 18;
  const exitBlur = exitPush * 9;

  // Live Apple Notes keystroke typing ("It was legendary.") synced to opening piano notes!
  const fullTyped = config.lyrics.notesTypedLine;
  const charsShown = Math.floor(
    interpolate(frame, [24, 112], [0, fullTyped.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = fullTyped.slice(0, charsShown);
  const caretOn = Math.floor(frame / 16) % 2 === 0 || charsShown < fullTyped.length;

  // Soft poetic body fade-in after headline finishes typing
  const bodyFade = easeRange(frame, [104, 146], [0, 1], CURVES.appleGlide);

  // Photo cards gently float in inside the Note
  const photo1In = appleSpring(frame, fps, 16, "smooth");
  const photo2In = appleSpring(frame, fps, 36, "smooth");

  // iMessage bubble glides up from bottom right ("..." typing dots -> morphs into "it was momentary")
  const msgIn = appleSpring(frame, fps, 152, "smooth");
  const msgMorph = easeRange(frame, [188, 206], [0, 1], CURVES.expoInOut);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050608",
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* Subtle warm sepia-noir radial desk backdrop */}
      <AbsoluteFill
        style={{
          opacity: introFade,
          background:
            "radial-gradient(ellipse 75% 70% at 50% 42%, #241F1B 0%, #100E0E 58%, #050608 100%)",
        }}
      />

      {/* 3D Camera Stage */}
      <AbsoluteFill
        style={{
          opacity: introFade,
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: camY + drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.55,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Authentic macOS Sequoia Dark-Mode Apple Notes Window */}
        <MacWindow S={S} title="Notes — iCloud" dark width={1180} height={840} titlebarHeight={42}>
          <div style={{ width: "100%", height: "100%", display: "flex", background: "#1B1A18" }}>
            {/* Left Apple Notes Sidebar */}
            <div
              style={{
                width: 280 * S,
                background: "#151413",
                borderRight: `${1 * S}px solid rgba(255,255,255,0.08)`,
                padding: `${22 * S}px ${18 * S}px`,
                display: "flex",
                flexDirection: "column",
                gap: 12 * S,
              }}
            >
              <div style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 700, letterSpacing: 1.2 * S, color: "rgba(255,255,255,0.38)", paddingLeft: 10 * S }}>
                PINNED
              </div>

              {/* Active Highlighted Note Item */}
              <div
                style={{
                  borderRadius: 12 * S,
                  padding: `${14 * S}px ${14 * S}px`,
                  background: "rgba(230, 184, 106, 0.18)",
                  border: `${1 * S}px solid rgba(230, 184, 106, 0.34)`,
                }}
              >
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 18 * S, fontWeight: 700, color: "#F6F1E7" }}>
                  {config.lyrics.notesTitle}
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 14 * S, color: "rgba(246,241,231,0.62)", marginTop: 4 * S }}>
                  11:59 PM · {config.artistName}
                </div>
              </div>

              {/* Secondary Dimmed Notes */}
              {[
                { t: "tortured poets", s: "Yesterday · 3 photos" },
                { t: "midnight drafts", s: "Dec 24 · voice memo" },
              ].map((n) => (
                <div key={n.t} style={{ padding: `${12 * S}px ${14 * S}px`, opacity: 0.45 }}>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 17 * S, fontWeight: 600, color: "#FFFFFF" }}>{n.t}</div>
                  <div style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, color: "rgba(255,255,255,0.6)", marginTop: 3 * S }}>{n.s}</div>
                </div>
              ))}
            </div>

            {/* Right Apple Notes Paper Canvas */}
            <div style={{ flex: 1, padding: `${28 * S}px ${48 * S}px`, position: "relative", display: "flex", flexDirection: "column" }}>
              {/* Apple Notes Toolbar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 * S }}>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, fontWeight: 500, color: "rgba(242,237,228,0.44)" }}>
                  {config.dateStamp}
                </span>
                {/* Classic Apple Notes Gold Accent Icons */}
                <div style={{ display: "flex", gap: 18 * S, color: config.accentGold }}>
                  <svg width={20 * S} height={20 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                  <svg width={20 * S} height={20 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
                    <polyline points="16 6 12 2 8 6" />
                    <line x1="12" y1="2" x2="12" y2="15" />
                  </svg>
                </div>
              </div>

              {/* Typed Headline with Blinking Apple Yellow Caret */}
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 78 * S,
                  fontWeight: 500,
                  color: "#F5EFE6",
                  letterSpacing: -1.5 * S,
                  lineHeight: 1.08,
                  minHeight: 88 * S,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span>{typedText}</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 3.5 * S,
                    height: 68 * S,
                    background: config.accentGold,
                    marginLeft: 4 * S,
                    borderRadius: 2 * S,
                    opacity: caretOn ? 1 : 0,
                  }}
                />
              </div>

              {/* Poetic Body Paragraph */}
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 22 * S,
                  lineHeight: 1.5,
                  color: "rgba(242, 237, 228, 0.66)",
                  marginTop: 14 * S,
                  maxWidth: 660 * S,
                  opacity: bodyFade,
                  transform: `translateY(${(1 - bodyFade) * 14 * S}px)`,
                }}
              >
                {config.lyrics.notesBodySub}
              </div>

              {/* Embedded Tactile Film Photos inside Apple Notes */}
              <div style={{ display: "flex", gap: 22 * S, marginTop: 34 * S, flex: 1 }}>
                {/* Left Wide Vintage Film Camera Mirror Shot */}
                <div
                  style={{
                    flex: 1.3,
                    height: 350 * S,
                    borderRadius: 18 * S,
                    overflow: "hidden",
                    border: `${1 * S}px solid rgba(255,255,255,0.14)`,
                    boxShadow: `0 ${22 * S}px ${55 * S}px rgba(0,0,0,0.48)`,
                    opacity: photo1In,
                    transform: `translateY(${(1 - photo1In) * 28 * S}px) scale(${0.96 + 0.04 * photo1In})`,
                  }}
                >
                  <Img
                    src={staticFile(config.photos.notesCamera)}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }}
                  />
                </div>

                {/* Right Pale Ivory Flower Portrait */}
                <div
                  style={{
                    flex: 0.9,
                    height: 350 * S,
                    borderRadius: 18 * S,
                    overflow: "hidden",
                    border: `${1 * S}px solid rgba(255,255,255,0.14)`,
                    boxShadow: `0 ${22 * S}px ${55 * S}px rgba(0,0,0,0.48)`,
                    opacity: photo2In,
                    transform: `translateY(${(1 - photo2In) * 34 * S}px) scale(${0.96 + 0.04 * photo2In})`,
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

        {/* Floating Frosted iMessage Bubble ("..." -> "it was momentary") */}
        <div
          style={{
            position: "absolute",
            right: 112 * S,
            bottom: 72 * S,
            opacity: msgIn,
            transform: `translateY(${(1 - msgIn) * 44 * S}px) scale(${0.92 + 0.08 * msgIn})`,
            zIndex: 40,
          }}
        >
          <AppleGlass
            S={S}
            radius={28}
            blur={34}
            tint="rgba(26, 26, 30, 0.78)"
            borderAlpha={0.26}
            style={{
              padding: `${16 * S}px ${26 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 16 * S,
            }}
          >
            <div style={{ width: 44 * S, height: 44 * S, borderRadius: "50%", overflow: "hidden", border: `${1.5 * S}px solid rgba(255,255,255,0.35)` }}>
              <Img src={staticFile(config.photos.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 600, color: "rgba(255,255,255,0.55)", marginBottom: 4 * S }}>
                {config.modelName} · iMessage
              </div>
              {msgMorph < 0.45 ? (
                <div style={{ display: "flex", gap: 6 * S, padding: `${6 * S}px ${4 * S}px` }}>
                  {[0, 1, 2].map((d) => {
                    const bounce = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(frame * 0.35 + d * 1.1));
                    return (
                      <div
                        key={d}
                        style={{
                          width: 9 * S,
                          height: 9 * S,
                          borderRadius: "50%",
                          background: "#FFFFFF",
                          opacity: bounce,
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 28 * S,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    letterSpacing: -0.4 * S,
                    opacity: interpolate(msgMorph, [0.45, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  }}
                >
                  {config.lyrics.imessageBubble}
                </div>
              )}
            </div>
          </AppleGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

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
import {
  AppleGlass,
  AppleGlyph,
  getScale,
  MacWindow,
} from "../../components/AppleUI";

interface Scene4Props {
  config: LomlConfig;
  duration: number;
}

export const Scene4StageManagerReminders: React.FC<Scene4Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.65);

  const coreDur = duration - LOML_XOVER;
  const tExitStart = coreDur - 18;

  const entryFade = easeRange(frame, [0, LOML_XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Silky 3D pullback into macOS Sequoia Stage Manager -> whip-zoom into Scene 5 visionOS!
  const entryP = easeRange(frame, [0, 30], [1, 0], CURVES.whipOut);
  const orbitP = easeRange(frame, [24, tExitStart], [0, 1], CURVES.cinematicEase);
  const exitP = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);

  const camScale = 1.0 + entryP * 0.12 + orbitP * 0.08 + exitP * 0.42;
  const camX = entryP * 180 - orbitP * 32 - exitP * 160;
  const camRy = entryP * -10 + interpolate(orbitP, [0, 1], [3, -6]) - exitP * 10;
  const camRx = interpolate(orbitP, [0, 1], [2, -1]) + exitP * 5;
  const exitBlur = exitP * 10;

  // Beat-synced Reminders check-offs + dramatic strikethrough on `"I'll never leave"` -> `"Never mind."`!
  const check1 = appleSpring(frame, fps, 28, "snappy");
  const check2 = appleSpring(frame, fps, 76, "snappy");
  const strikeP = easeRange(frame, [126, 152], [0, 1], CURVES.expoInOut);
  const punchIn = appleSpring(frame, fps, 156, "smooth");

  // 3 Quick Look preview cards fan open in 3D depth on the right
  const fanP = easeRange(frame, [32, 130], [0, 1], CURVES.appleGlide);

  const stackImgs = config.photos.stageStack;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0E0E11",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* Warm Dusk macOS Sequoia Wallpaper (ivory/slate/ember tones matching TTPD!) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 22% 24%, #3D332D 0%, transparent 62%), radial-gradient(ellipse 60% 60% at 82% 28%, #594437 0%, transparent 58%), radial-gradient(ellipse 75% 60% at 50% 85%, #1E1C24 0%, transparent 68%), linear-gradient(145deg, #0E0E12 0%, #1C191A 52%, #111015 100%)",
        }}
      />

      {/* Authentic macOS Top Menu Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 36 * S,
          background: "rgba(18, 17, 20, 0.56)",
          backdropFilter: `blur(${24 * S}px)`,
          borderBottom: `${1 * S}px solid rgba(255,255,255,0.08)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `0 ${22 * S}px`,
          fontFamily: FONTS.sfText,
          fontSize: 14 * S,
          fontWeight: 600,
          color: "rgba(255,255,255,0.88)",
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 * S }}>
          <AppleGlyph size={16 * S} color="#FFFFFF" />
          <span style={{ fontWeight: 700 }}>Reminders</span>
          <span style={{ opacity: 0.72, fontWeight: 500 }}>File</span>
          <span style={{ opacity: 0.72, fontWeight: 500 }}>Edit</span>
          <span style={{ opacity: 0.72, fontWeight: 500 }}>View</span>
          <span style={{ opacity: 0.72, fontWeight: 500 }}>Window</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 * S, opacity: 0.85 }}>
          <span>Stage Manager</span>
          <span>Wed {config.shortDate}  11:59 PM</span>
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
              rz: drift.rz * 0.5,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: exitBlur > 0.2 ? `blur(${exitBlur * S}px)` : undefined,
        }}
      >
        {/* LEFT RAIL: Authentic macOS Sequoia Stage Manager Angled Glass Window Stack! */}
        <div
          style={{
            position: "absolute",
            left: 34 * S,
            top: 148 * S,
            display: "flex",
            flexDirection: "column",
            gap: 28 * S,
            zIndex: 25,
          }}
        >
          {stackImgs.map((src, i) => (
            <div
              key={i}
              style={{
                width: 175 * S,
                height: 158 * S,
                borderRadius: 16 * S,
                overflow: "hidden",
                border: `${1.2 * S}px solid rgba(255,255,255,0.24)`,
                boxShadow: `0 ${20 * S}px ${48 * S}px rgba(0,0,0,0.52)`,
                transform: `perspective(${900 * S}px) rotateY(22deg) scale(${0.96 + 0.04 * fanP})`,
                position: "relative",
              }}
            >
              <Img
                src={staticFile(src)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
              />
              {/* Tiny macOS traffic lights */}
              <div style={{ position: "absolute", top: 8 * S, left: 10 * S, display: "flex", gap: 4 * S }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <div key={c} style={{ width: 6 * S, height: 6 * S, borderRadius: "50%", background: c }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CENTER-LEFT HERO: Authentic Dark-Mode Apple Reminders Window with Poetic Strikethrough! */}
        <div
          style={{
            position: "absolute",
            left: 254 * S,
            top: 144 * S,
            zIndex: 30,
          }}
        >
          <MacWindow S={S} title="Reminders — loml" dark width={610} height={740} titlebarHeight={40}>
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#161618",
                padding: `${32 * S}px ${36 * S}px`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 * S }}>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 44 * S, fontWeight: 800, color: config.accentGold, letterSpacing: -1.1 * S }}>
                    Memories
                  </div>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 38 * S, fontWeight: 700, color: "rgba(255,255,255,0.28)" }}>
                    03
                  </div>
                </div>

                {/* Reminder Row 1 */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 18 * S,
                    padding: `${20 * S}px 0`,
                    borderBottom: `${1 * S}px solid rgba(255,255,255,0.1)`,
                  }}
                >
                  <div
                    style={{
                      width: 32 * S,
                      height: 32 * S,
                      borderRadius: "50%",
                      border: `${2 * S}px solid ${check1 > 0.5 ? config.accentGold : "rgba(255,255,255,0.34)"}`,
                      background: check1 > 0.5 ? config.accentGold : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 4 * S,
                      transform: `scale(${0.85 + 0.15 * check1})`,
                    }}
                  >
                    {check1 > 0.5 && (
                      <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="none" stroke="#141416" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 27 * S, fontWeight: 600, color: check1 > 0.5 ? "rgba(255,255,255,0.52)" : "#FFFFFF", lineHeight: 1.25 }}>
                    {config.lyrics.reminderItem1}
                  </div>
                </div>

                {/* Reminder Row 2 */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 18 * S,
                    padding: `${20 * S}px 0`,
                    borderBottom: `${1 * S}px solid rgba(255,255,255,0.1)`,
                  }}
                >
                  <div
                    style={{
                      width: 32 * S,
                      height: 32 * S,
                      borderRadius: "50%",
                      border: `${2 * S}px solid ${check2 > 0.5 ? config.accentGold : "rgba(255,255,255,0.34)"}`,
                      background: check2 > 0.5 ? config.accentGold : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 4 * S,
                      transform: `scale(${0.85 + 0.15 * check2})`,
                    }}
                  >
                    {check2 > 0.5 && (
                      <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="none" stroke="#141416" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 27 * S, fontWeight: 600, color: check2 > 0.5 ? "rgba(255,255,255,0.52)" : "#FFFFFF", lineHeight: 1.25 }}>
                    {config.lyrics.reminderItem2}
                  </div>
                </div>

                {/* Reminder Row 3: DRAMATIC STRIKETHROUGH `"I'll never leave"` -> `"Never mind."` */}
                <div style={{ padding: `${28 * S}px 0` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 18 * S }}>
                    <div
                      style={{
                        width: 32 * S,
                        height: 32 * S,
                        borderRadius: "50%",
                        border: `${2 * S}px solid ${strikeP > 0.3 ? config.accentEmber : "rgba(255,255,255,0.38)"}`,
                        background: strikeP > 0.3 ? config.accentEmber : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {strikeP > 0.3 && (
                        <svg width={16 * S} height={16 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
                          <line x1="6" y1="6" x2="18" y2="18" />
                          <line x1="18" y1="6" x2="6" y2="18" />
                        </svg>
                      )}
                    </div>

                    <div style={{ position: "relative", display: "inline-block" }}>
                      <span
                        style={{
                          fontFamily: FONTS.sfDisplay,
                          fontSize: 38 * S,
                          fontWeight: 700,
                          color: `rgba(255, 255, 255, ${1 - strikeP * 0.58})`,
                          letterSpacing: -0.6 * S,
                        }}
                      >
                        {config.lyrics.reminderStrikethrough}
                      </span>
                      {/* Animated Ember Strikethrough Line */}
                      <div
                        style={{
                          position: "absolute",
                          left: -4 * S,
                          top: "54%",
                          height: 4 * S,
                          width: `calc(${strikeP * 100}% + ${8 * S}px)`,
                          background: config.accentEmber,
                          borderRadius: 4 * S,
                          boxShadow: `0 0 ${14 * S}px rgba(217,107,56,0.65)`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Punchline `"Never mind."` emerges cleanly below */}
                  <div
                    style={{
                      marginLeft: 50 * S,
                      marginTop: 18 * S,
                      fontFamily: FONTS.editorialSerif,
                      fontStyle: "italic",
                      fontSize: 78 * S,
                      fontWeight: 600,
                      color: "#F5EFE6",
                      letterSpacing: -1.8 * S,
                      lineHeight: 1.0,
                      opacity: punchIn,
                      transform: `translateY(${(1 - punchIn) * 26 * S}px)`,
                    }}
                  >
                    {config.lyrics.reminderPunchline}
                  </div>
                </div>
              </div>

              <div style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, color: "rgba(255,255,255,0.4)", borderTop: `${1 * S}px solid rgba(255,255,255,0.08)`, paddingTop: 14 * S }}>
                iCloud Synced · {config.dateStamp}
              </div>
            </div>
          </MacWindow>
        </div>

        {/* RIGHT: 3D Fanning macOS Quick Look Portrait Windows */}
        <div
          style={{
            position: "absolute",
            right: 54 * S,
            top: 196 * S,
            width: 480 * S,
            height: 640 * S,
            transformStyle: "preserve-3d",
            zIndex: 28,
          }}
        >
          {stackImgs.map((src, idx) => {
            const offset = idx - 1; // -1, 0, +1
            const rotZ = offset * (4 + fanP * 6.5);
            const tx = offset * (14 + fanP * 26);
            const ty = offset * (12 + fanP * 18);
            const tz = idx * 35;

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: 36 * S,
                  top: 30 * S,
                  width: 410 * S,
                  height: 520 * S,
                  transform: `translate3d(${tx * S}px, ${ty * S}px, ${tz * S}px) rotateZ(${rotZ}deg)`,
                }}
              >
                <AppleGlass
                  S={S}
                  radius={22}
                  blur={26}
                  tint="rgba(26, 25, 28, 0.72)"
                  borderAlpha={0.28}
                  style={{ width: "100%", height: "100%", padding: 12 * S, display: "flex", flexDirection: "column" }}
                >
                  <div style={{ flex: 1, borderRadius: 14 * S, overflow: "hidden" }}>
                    <Img
                      src={staticFile(src)}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                    />
                  </div>
                  <div
                    style={{
                      height: 30 * S,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: `0 ${6 * S}px`,
                      fontFamily: FONTS.sfText,
                      fontSize: 13 * S,
                      color: "rgba(255,255,255,0.68)",
                    }}
                  >
                    <span>IMG_123{idx}.HEIC</span>
                    <span>Quick Look</span>
                  </div>
                </AppleGlass>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

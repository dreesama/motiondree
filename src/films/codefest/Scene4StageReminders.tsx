import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  interpolateColors,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CodefestConfig, CODEFEST_XOVER } from "./config";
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
import { WarmBokehBackdrop } from "../loml/WarmBokehBackdrop";

interface Scene4Props {
  config: CodefestConfig;
  duration: number;
}

/**
 * SCENE 4 (16.25s -> 21.00s): MACOS SEQUOIA STAGE MANAGER + REMINDERS CHECKLIST + 3D QUICK LOOK STACK
 * Synced to Good Days peaks (17.25s = 60f, 19.25s = 180f)
 * Camouflaged Watermark #3: subtle "dreemotion" inside authentic dark macOS top menu bar!
 */
export const Scene4StageReminders: React.FC<Scene4Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - CODEFEST_XOVER; // 285f
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, CODEFEST_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;
  const entrySlide = 1 - enterP;

  const orbitP = easeRange(frame, [18, coreDur], [0, 1], CURVES.cinematicEase);
  const camScale = 1.0 - entrySlide * 0.04 + orbitP * 0.04 - exitP * 0.04;
  const camX = entrySlide * 260 - orbitP * 20 - exitP * 260;
  const camRy = entrySlide * -9 + interpolate(orbitP, [0, 1], [2.5, -4]) + exitP * 9;
  const camRx = interpolate(orbitP, [0, 1], [1.4, -0.8]);

  const check1 = appleSpring(frame, fps, 22, "smooth");
  const check2 = appleSpring(frame, fps, 68, "smooth");
  const strikeP = easeRange(frame, [130, 168], [0, 1], CURVES.expoInOut);
  const punchIn = appleSpring(frame, fps, 174, "smooth");
  const fanP = easeRange(frame, [24, 140], [0, 1], CURVES.appleGlide);

  const strikeIconColor = interpolateColors(strikeP, [0, 1], ["rgba(255,255,255,0.28)", config.accentEmber]);
  const strikeBgColor = interpolateColors(strikeP, [0, 1], ["rgba(217,107,56,0)", "rgba(217,107,56,0.22)"]);

  const stackImgs = [
    { src: config.photos.practice, label: "PRACTICE_01.RAW" },
    { src: config.photos.brainstorm, label: "SPRINT_02.RAW" },
    { src: config.photos.arena, label: "ARENA_03.RAW" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <WarmBokehBackdrop S={S} variant="dusk" timeOffset={3.1} />

      {/* Authentic macOS Menu Bar with Camouflaged Watermark #3 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 36 * S,
          background: "rgba(18, 17, 20, 0.62)",
          backdropFilter: `blur(${24 * S}px)`,
          borderBottom: `${1 * S}px solid rgba(255,255,255,0.08)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `0 ${22 * S}px`,
          fontFamily: FONTS.sfText,
          fontSize: 13.5 * S,
          fontWeight: 600,
          color: "rgba(255,255,255,0.88)",
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 * S }}>
          <AppleGlyph size={15 * S} color="#FFFFFF" />
          <span style={{ fontWeight: 700 }}>Reminders</span>
          <span style={{ opacity: 0.7, fontWeight: 500 }}>File</span>
          <span style={{ opacity: 0.7, fontWeight: 500 }}>Edit</span>
          <span style={{ opacity: 0.7, fontWeight: 500 }}>View</span>
          <span style={{ opacity: 0.7, fontWeight: 500 }}>Window</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 * S, opacity: 0.82 }}>
          <span style={{ opacity: 0.62 }}>{config.camouflagedTag}</span>
          <span>Stage Manager</span>
          <span>STI National Codefest</span>
        </div>
      </div>

      <AbsoluteFill
        style={{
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
        }}
      >
        {/* LEFT RAIL: Stage Manager Angled Glass Previews */}
        <div
          style={{
            position: "absolute",
            left: 34 * S,
            top: 158 * S,
            display: "flex",
            flexDirection: "column",
            gap: 26 * S,
            zIndex: 25,
          }}
        >
          {stackImgs.map((item) => (
            <div
              key={item.label}
              style={{
                width: 172 * S,
                height: 154 * S,
                borderRadius: 16 * S,
                overflow: "hidden",
                border: `${1.2 * S}px solid rgba(255,255,255,0.22)`,
                boxShadow: `0 ${18 * S}px ${42 * S}px rgba(0,0,0,0.48)`,
                transform: `perspective(${900 * S}px) rotateY(22deg) scale(${0.96 + 0.04 * fanP})`,
                position: "relative",
              }}
            >
              <Img
                src={staticFile(item.src)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }}
              />
              <div style={{ position: "absolute", top: 8 * S, left: 10 * S, display: "flex", gap: 4 * S }}>
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <div key={c} style={{ width: 6 * S, height: 6 * S, borderRadius: "50%", background: c }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CENTER-LEFT HERO: Dark Apple Reminders Window */}
        <div style={{ position: "absolute", left: 250 * S, top: 156 * S, zIndex: 30 }}>
          <MacWindow S={S} title="Reminders — STI Codefest" dark width={660} height={745} titlebarHeight={40}>
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#1A191B",
                padding: `${32 * S}px ${36 * S}px`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 * S }}>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 40 * S, fontWeight: 800, color: config.accentGold, letterSpacing: -1 * S }}>
                    Milestones
                  </div>
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 38 * S, fontWeight: 700, color: "rgba(255,255,255,0.28)" }}>
                    03
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 22 * S }}>
                  {[
                    { text: config.copy.reminderItem1, sp: check1 },
                    { text: config.copy.reminderItem2, sp: check2 },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16 * S,
                        paddingBottom: 18 * S,
                        borderBottom: `${1 * S}px solid rgba(255,255,255,0.08)`,
                      }}
                    >
                      <div
                        style={{
                          width: 28 * S,
                          height: 28 * S,
                          borderRadius: "50%",
                          border: `${2 * S}px solid ${config.accentGold}`,
                          background: `rgba(230, 184, 106, ${(item.sp * 0.9).toFixed(3)})`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <svg width={15 * S} height={15 * S} viewBox="0 0 24 24" fill="none" stroke="#181614" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: item.sp }}>
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 500, color: "rgba(255,255,255,0.84)" }}>
                        {item.text}
                      </span>
                    </div>
                  ))}

                  {/* Doubt Crossed Out -> "We showed up." */}
                  <div style={{ paddingTop: 4 * S }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 * S }}>
                      <div
                        style={{
                          width: 28 * S,
                          height: 28 * S,
                          borderRadius: "50%",
                          border: `${2 * S}px solid ${strikeIconColor}`,
                          background: strikeBgColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <svg width={14 * S} height={14 * S} viewBox="0 0 24 24" fill="none" stroke={config.accentEmber} strokeWidth="3" strokeLinecap="round" style={{ opacity: strikeP }}>
                          <line x1="6" y1="6" x2="18" y2="18" />
                          <line x1="18" y1="6" x2="6" y2="18" />
                        </svg>
                      </div>

                      <div style={{ position: "relative", display: "inline-block" }}>
                        <span
                          style={{
                            fontFamily: FONTS.sfDisplay,
                            fontSize: 34 * S,
                            fontWeight: 700,
                            color: `rgba(255, 255, 255, ${(1 - strikeP * 0.56).toFixed(3)})`,
                            letterSpacing: -0.6 * S,
                          }}
                        >
                          {config.copy.reminderStrikethrough}
                        </span>
                        <div
                          style={{
                            position: "absolute",
                            left: -4 * S,
                            top: "54%",
                            height: 3.5 * S,
                            width: `calc(${strikeP * 100}% + ${8 * S}px)`,
                            background: config.accentEmber,
                            borderRadius: 4 * S,
                          }}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        marginLeft: 44 * S,
                        marginTop: 18 * S,
                        fontFamily: FONTS.editorialSerif,
                        fontStyle: "italic",
                        fontSize: 74 * S,
                        fontWeight: 600,
                        color: "#F5EFE6",
                        letterSpacing: -1.6 * S,
                        lineHeight: 1.0,
                        opacity: punchIn,
                        transform: `translateY(${(1 - punchIn) * 22 * S}px)`,
                      }}
                    >
                      {config.copy.reminderPunchline}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ fontFamily: FONTS.sfText, fontSize: 14.5 * S, color: "rgba(255,255,255,0.4)", borderTop: `${1 * S}px solid rgba(255,255,255,0.08)`, paddingTop: 14 * S }}>
                Synced · {config.teamName} ({config.members.join(" · ")})
              </div>
            </div>
          </MacWindow>
        </div>

        {/* RIGHT: 3D Fanning macOS Quick Look Competition Cards */}
        <div
          style={{
            position: "absolute",
            right: 52 * S,
            top: 205 * S,
            width: 470 * S,
            height: 625 * S,
            transformStyle: "preserve-3d",
            zIndex: 28,
          }}
        >
          {stackImgs.map((item, idx) => {
            const offset = idx - 1;
            const rotZ = offset * (4 + fanP * 6);
            const tx = offset * (12 + fanP * 24);
            const ty = offset * (12 + fanP * 16);
            const tz = idx * 35;

            return (
              <div
                key={item.label}
                style={{
                  position: "absolute",
                  left: 34 * S,
                  top: 28 * S,
                  width: 400 * S,
                  height: 510 * S,
                  transform: `translate3d(${tx * S}px, ${ty * S}px, ${tz * S}px) rotateZ(${rotZ}deg)`,
                }}
              >
                <AppleGlass
                  S={S}
                  radius={22}
                  blur={26}
                  tint="rgba(26, 25, 28, 0.76)"
                  borderAlpha={0.24}
                  style={{ width: "100%", height: "100%", padding: 12 * S, display: "flex", flexDirection: "column" }}
                >
                  <div style={{ flex: 1, borderRadius: 14 * S, overflow: "hidden" }}>
                    <Img
                      src={staticFile(item.src)}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }}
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
                    <span>{item.label}</span>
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

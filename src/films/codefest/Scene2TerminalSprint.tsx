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
import { CodefestConfig, CODEFEST_XOVER } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import { AppleGlass, getScale, MacWindow } from "../../components/AppleUI";
import { WarmBokehBackdrop } from "../loml/WarmBokehBackdrop";

interface Scene2Props {
  config: CodefestConfig;
  duration: number;
}

/**
 * SCENE 2 (06.00s -> 10.25s): DARK MACOS TERMINAL GIT LOG + TEAM BRAINSTORM FRAMED CARD
 * Synced to Good Days beats (06.75s, 07.50s, 08.75s, 09.50s peak!)
 */
export const Scene2TerminalSprint: React.FC<Scene2Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.45);

  const coreDur = duration - CODEFEST_XOVER; // 255f
  const slideEase = Easing.inOut(Easing.cubic);

  const enterP = easeRange(frame, [0, CODEFEST_XOVER], [0, 1], slideEase);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], slideEase);
  const entryFade = enterP;
  const exitFade = 1 - exitP;
  const entrySlide = 1 - enterP;

  const glideP = easeRange(frame, [20, coreDur], [0, 1], CURVES.cinematicEase);
  const camX = entrySlide * 260 - exitP * 260;
  const camScale = 1.0 - entrySlide * 0.04 + glideP * 0.035 - exitP * 0.04;
  const camRy = entrySlide * -9 + interpolate(glideP, [0, 1], [-2, 3.5]) + exitP * 9;

  // Staggered commit entries synced cleanly to the 06.75s, 07.50s, 08.75s, 09.50s beats!
  const commits = [
    { hash: "a4f91e", msg: "feat: core architecture & live sync", who: config.members[0], delay: 26, tag: "PASS" },
    { hash: "b8c20d", msg: "ui: clean interface & responsive flow", who: config.members[1], delay: 74, tag: "PASS" },
    { hash: "e19d7a", msg: "test: 42/42 edge cases verified", who: config.members[2], delay: 128, tag: "PASS" },
  ];
  const pushIn = appleSpring(frame, fps, 178, "smooth");
  const photoIn = appleSpring(frame, fps, 20, "smooth");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <WarmBokehBackdrop S={S} variant="sepia" timeOffset={0.9} />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: drift.y,
              ry: camRy,
              rz: drift.rz * 0.35,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          padding: `${52 * S}px ${62 * S}px 0`,
          gap: 38 * S,
        }}
      >
        {/* LEFT: Authentic Dark macOS Terminal Window */}
        <MacWindow
          S={S}
          title={`${config.copy.terminalProject} — zsh`}
          dark
          width={760}
          height={740}
          titlebarHeight={42}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#141416",
              padding: `${34 * S}px ${36 * S}px`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Terminal Heading */}
              <div style={{ fontFamily: FONTS.sfText, fontSize: 13.5 * S, fontWeight: 600, color: config.accentGold, letterSpacing: 1.2 * S, textTransform: "uppercase" }}>
                ~/codefest/{config.copy.terminalProject}
              </div>
              <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 64 * S, fontWeight: 600, color: "#F5EFE6", letterSpacing: -1.4 * S, lineHeight: 1.02, marginTop: 8 * S }}>
                {config.copy.terminalHeading}
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, color: "rgba(242,237,228,0.56)", marginTop: 6 * S }}>
                {config.copy.terminalSub}
              </div>

              {/* Live Commit Rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: 18 * S, marginTop: 36 * S }}>
                {commits.map((c) => {
                  const sp = appleSpring(frame, fps, c.delay, "smooth");
                  return (
                    <div
                      key={c.hash}
                      style={{
                        opacity: sp,
                        transform: `translateY(${(1 - sp) * 20 * S}px)`,
                        padding: `${16 * S}px ${20 * S}px`,
                        borderRadius: 14 * S,
                        background: "rgba(255,255,255,0.04)",
                        border: `${1 * S}px solid rgba(255,255,255,0.09)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 14 * S,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
                          <span style={{ fontFamily: "Consolas, monospace", fontSize: 13.5 * S, color: config.accentGold }}>
                            {c.hash}
                          </span>
                          <span style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, color: "rgba(255,255,255,0.48)" }}>
                            · {c.who}
                          </span>
                        </div>
                        <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 20 * S, fontWeight: 600, color: "#FFFFFF", marginTop: 4 * S }}>
                          {c.msg}
                        </div>
                      </div>
                      <span
                        style={{
                          padding: `${4 * S}px ${11 * S}px`,
                          borderRadius: 999 * S,
                          background: "rgba(48, 209, 88, 0.16)",
                          color: config.accentGreen,
                          fontFamily: FONTS.sfText,
                          fontSize: 12 * S,
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        ✓ {c.tag}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Final Push Ready Bar (09.50s peak!) */}
            <div
              style={{
                opacity: pushIn,
                transform: `translateY(${(1 - pushIn) * 18 * S}px)`,
                padding: `${16 * S}px ${22 * S}px`,
                borderRadius: 14 * S,
                background: "rgba(230, 184, 106, 0.12)",
                border: `${1 * S}px solid rgba(230, 184, 106, 0.34)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontFamily: "Consolas, monospace", fontSize: 16 * S, color: "#F5EFE6" }}>
                $ git push origin sti-national-codefest
              </span>
              <span style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 700, color: config.accentGold }}>
                READY
              </span>
            </div>
          </div>
        </MacWindow>

        {/* RIGHT: Framed Editorial Brainstorm Portrait Card */}
        <div
          style={{
            opacity: photoIn,
            transform: `translateY(${(1 - photoIn) * 28 * S}px) rotate(${1.5 - glideP * 2.5}deg)`,
          }}
        >
          <AppleGlass
            S={S}
            radius={28}
            blur={28}
            tint="rgba(26, 25, 28, 0.76)"
            borderAlpha={0.22}
            style={{
              width: 500 * S,
              height: 680 * S,
              padding: 14 * S,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ flex: 1, borderRadius: 18 * S, overflow: "hidden", background: "#121214" }}>
              <Img
                src={staticFile(config.photos.brainstorm)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 35%",
                  transform: `scale(${1.02 + glideP * 0.04})`,
                }}
              />
            </div>
            <div
              style={{
                height: 38 * S,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: `0 ${8 * S}px`,
                fontFamily: FONTS.sfText,
                fontSize: 13.5 * S,
                color: "rgba(246,239,228,0.74)",
              }}
            >
              <span>Day 18 · Late-Night Build</span>
              <span style={{ opacity: 0.52 }}>35MM</span>
            </div>
          </AppleGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

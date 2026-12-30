import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CodefestConfig, CODEFEST_TIMELINE } from "./config";
import { AudioEqualizer } from "../../components/AppleUI";
import { CURVES, easeRange, FONTS } from "../../lib/motion";

function smoothWindow(
  frame: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number {
  const enter = easeRange(frame, [inStart, inEnd], [0, 1], CURVES.appleGlide);
  const exit = easeRange(frame, [outStart, outEnd], [1, 0], CURVES.appleGlide);
  return enter * exit;
}

/**
 * TRUE 6-FEATURE CODEFEST DYNAMIC ISLAND (NO EXAGGERATED GLOW, ZERO 1-FRAME POPS!)
 * Morphs cleanly through 6 authentic Apple OS Live Activities along the team's journey:
 * 0. Idle hardware pill (00:00 & 00:30)
 * 1. S1: Late-Night Practice Timer ("Practice · 02:14 AM" -> "3 Active")
 * 2. S2: Apple Music Now Playing (SZA - Good Days + scrub bar + equalizer)
 * 3. S3: Xcode / CI Build Live Activity (amber spinner -> green checkmark "Build Succeeded")
 * 4. S4: Apple Wallet Event Pass ("STI National Codefest · Confirmed")
 * 5. S5: Competition Final Demo Countdown (pulsing live dot + ticking clock + "FINAL DEMO")
 * 6. S6: Achievement Ring ("Codefest · Achieved" gold SVG ring -> trophy checkmark)
 */
export const CodefestDynamicIsland: React.FC<{
  config: CodefestConfig;
  S: number;
}> = ({ config, S }) => {
  const frame = useCurrentFrame();
  const t = CODEFEST_TIMELINE;

  const wPrep = smoothWindow(frame, 48, 70, t.s2.from - 6, t.s2.from + 12);
  const wMusic = smoothWindow(frame, t.s2.from - 4, t.s2.from + 16, t.s3.from - 6, t.s3.from + 12);
  const wBuild = smoothWindow(frame, t.s3.from - 4, t.s3.from + 16, t.s4.from - 6, t.s4.from + 12);
  const wPass = smoothWindow(frame, t.s4.from - 4, t.s4.from + 16, t.s5.from - 6, t.s5.from + 12);
  const wDemo = smoothWindow(frame, t.s5.from - 4, t.s5.from + 16, t.s6.from - 6, t.s6.from + 12);
  const wWin = smoothWindow(frame, t.s6.from - 4, t.s6.from + 16, 1732, 1766);

  const activeTotal = Math.min(1, wPrep + wMusic + wBuild + wPass + wDemo + wWin);
  const wIdle = Math.max(0, 1 - activeTotal);

  const pillW =
    wIdle * 176 +
    wPrep * 392 +
    wMusic * 428 +
    wBuild * 408 +
    wPass * 402 +
    wDemo * 424 +
    wWin * 412;

  const pillH =
    wIdle * 42 +
    wPrep * 56 +
    wMusic * 64 +
    wBuild * 56 +
    wPass * 56 +
    wDemo * 58 +
    wWin * 60;

  // Offset gently below macOS top menu bar during Scene 4!
  const inS4 = smoothWindow(frame, t.s4.from - 14, t.s4.from + 12, t.s5.from - 10, t.s5.from + 12);
  const topPx = 18 + inS4 * 26;

  // Continuous sub-activity curves (Zero boolean jumps!)
  const ringC = 2 * Math.PI * 10;
  const prepPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.14));
  const musicScrub = interpolate(frame, [t.s2.from, t.s3.from], [0.26, 0.46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const buildPct = easeRange(frame, [t.s3.from + 40, t.s3.from + 170], [0.15, 1], CURVES.cinematicEase);
  const buildDone = easeRange(frame, [t.s3.from + 168, t.s3.from + 188], [0, 1], CURVES.appleGlide);

  const demoSec = Math.max(0, Math.ceil(interpolate(frame, [t.s5.from, t.s6.from - 15], [4, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const demoLock = easeRange(frame, [t.s5.from + 38, t.s5.from + 58], [0, 1], CURVES.appleGlide);

  const winPct = easeRange(frame, [t.s6.from + 38, t.s6.from + 96], [0, 1], CURVES.cinematicEase);
  const winDone = easeRange(frame, [t.s6.from + 92, t.s6.from + 114], [0, 1], CURVES.appleGlide);

  return (
    <div
      style={{
        position: "absolute",
        top: topPx * S,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 80,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          width: pillW * S,
          height: pillH * S,
          borderRadius: 999 * S,
          background: "#050507",
          border: `${1.1 * S}px solid rgba(255, 255, 255, 0.15)`,
          boxShadow: `0 ${14 * S}px ${36 * S}px rgba(0, 0, 0, 0.46), inset 0 ${1 * S}px 0 rgba(255, 255, 255, 0.14)`,
          overflow: "hidden",
        }}
      >
        {/* 0. IDLE HARDWARE PILL */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wIdle,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 16 * S,
          }}
        >
          <div
            style={{
              width: 14 * S,
              height: 14 * S,
              borderRadius: "50%",
              background: "radial-gradient(circle at 38% 38%, #1C2742 0%, #090C14 68%, #040507 100%)",
              border: `${1 * S}px solid rgba(255,255,255,0.08)`,
            }}
          />
        </div>

        {/* 1. LATE-NIGHT PRACTICE TIMER (S1) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wPrep,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${15 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
            <svg width={19 * S} height={19 * S} viewBox="0 0 24 24" fill="none" stroke={config.accentGold} strokeWidth="2.2" strokeLinecap="round">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2.5 1.5M9 2h6" />
            </svg>
            <div>
              <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                Practice Sprint
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "rgba(255,255,255,0.56)" }}>
                02:14 AM · 3 Teammates
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
            <div style={{ width: 7 * S, height: 7 * S, borderRadius: "50%", background: config.accentGreen, opacity: prepPulse }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: config.accentGold }}>
              LIVE
            </span>
          </div>
        </div>

        {/* 2. APPLE MUSIC NOW PLAYING — SZA "Good Days" (S2) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wMusic,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${12 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 * S }}>
            <div style={{ width: 40 * S, height: 40 * S, borderRadius: 10 * S, overflow: "hidden", flexShrink: 0 }}>
              <Img src={staticFile(config.photos.albumCover)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ width: 225 * S }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 * S }}>
                <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 15.5 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  {config.trackTitle}
                </span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 12.5 * S, color: "rgba(255,255,255,0.56)" }}>
                  {config.artistName}
                </span>
              </div>
              <div style={{ height: 3 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.16)", marginTop: 6 * S, overflow: "hidden" }}>
                <div style={{ width: `${(musicScrub * 100).toFixed(1)}%`, height: "100%", background: config.accentGold, borderRadius: 99 * S }} />
              </div>
            </div>
          </div>
          <AudioEqualizer S={S} color={config.accentGold} size={20} />
        </div>

        {/* 3. XCODE / BUILD SUCCEEDED LIVE ACTIVITY (S3) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wBuild,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${14 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11 * S }}>
            <svg width={26 * S} height={26 * S} viewBox="0 0 26 26">
              <circle cx="13" cy="13" r="10" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.3" />
              <circle
                cx="13"
                cy="13"
                r="10"
                fill="none"
                stroke={config.accentGreen}
                strokeWidth="2.5"
                strokeDasharray={ringC}
                strokeDashoffset={ringC * (1 - buildPct)}
                transform="rotate(-90 13 13)"
                strokeLinecap="round"
              />
              <path
                d="M9.2 13.2 L11.8 15.8 L17.0 10.4"
                fill="none"
                stroke={config.accentGreen}
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={buildDone}
              />
            </svg>
            <div style={{ position: "relative", height: 34 * S, width: 215 * S }}>
              <div style={{ position: "absolute", inset: 0, opacity: 1 - buildDone, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  Building Project…
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "rgba(255,255,255,0.54)" }}>
                  {config.copy.terminalProject}
                </div>
              </div>
              <div style={{ position: "absolute", inset: 0, opacity: buildDone, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  Build Succeeded
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: config.accentGreen }}>
                  0 errors · Ready to ship
                </div>
              </div>
            </div>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 700, color: "rgba(255,255,255,0.56)" }}>
            MAIN
          </span>
        </div>

        {/* 4. APPLE WALLET EVENT PASS — STI NATIONAL CODEFEST (S4) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wPass,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${14 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11 * S }}>
            <div
              style={{
                width: 30 * S,
                height: 22 * S,
                borderRadius: 5 * S,
                background: "linear-gradient(135deg, #E6B86A 0%, #B8863B 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 16 * S, height: 2.5 * S, borderRadius: 2 * S, background: "#14110D" }} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                {config.eventTitle}
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "rgba(255,255,255,0.56)" }}>
                Team Pass · 3 Delegates
              </div>
            </div>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, fontWeight: 600, color: config.accentGold }}>
            Checked In
          </span>
        </div>

        {/* 5. FINAL STAGE DEMO LIVE COUNTDOWN + PRIVACY DOT (S5) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wDemo,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${16 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
            <div style={{ width: 8.5 * S, height: 8.5 * S, borderRadius: "50%", background: "#FF453A", opacity: prepPulse }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 13.5 * S, fontWeight: 700, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
              00:0{demoSec}
            </span>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, color: "rgba(255,255,255,0.54)" }}>
              Stage Demo
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
            <div
              style={{
                padding: `${3 * S}px ${9 * S}px`,
                borderRadius: 6 * S,
                background: "rgba(230, 184, 106, 0.16)",
                border: `${1 * S}px solid rgba(230, 184, 106, 0.55)`,
                fontFamily: FONTS.sfText,
                fontSize: 10.5 * S,
                fontWeight: 700,
                letterSpacing: 0.6 * S,
                color: config.accentGold,
                opacity: demoLock,
              }}
            >
              FINAL PITCH
            </div>
            <div style={{ width: 7 * S, height: 7 * S, borderRadius: "50%", background: config.accentGreen }} />
          </div>
        </div>

        {/* 6. ACHIEVEMENT UNLOCKED / AIRDROP VICTORY RING (S6) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wWin,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${14 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11 * S }}>
            <div
              style={{
                width: 32 * S,
                height: 32 * S,
                borderRadius: "50%",
                background: "rgba(230, 184, 106, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={17 * S} height={17 * S} viewBox="0 0 24 24" fill="none" stroke={config.accentGold} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
            </div>
            <div style={{ position: "relative", height: 34 * S, width: 215 * S }}>
              <div style={{ position: "absolute", inset: 0, opacity: 1 - winDone, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  AirDrop · Memory
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "rgba(255,255,255,0.56)" }}>
                  Receiving trophy photo…
                </div>
              </div>
              <div style={{ position: "absolute", inset: 0, opacity: winDone, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  Codefest Achieved
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: config.accentGold }}>
                  Saved · 3 Teammates
                </div>
              </div>
            </div>
          </div>

          <svg width={26 * S} height={26 * S} viewBox="0 0 26 26">
            <circle cx="13" cy="13" r="10" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.4" />
            <circle
              cx="13"
              cy="13"
              r="10"
              fill="none"
              stroke={config.accentGold}
              strokeWidth="2.6"
              strokeDasharray={ringC}
              strokeDashoffset={ringC * (1 - winPct)}
              transform="rotate(-90 13 13)"
              strokeLinecap="round"
            />
            <path
              d="M9.2 13.2 L11.8 15.8 L17.0 10.4"
              fill="none"
              stroke={config.accentGold}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={winDone}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

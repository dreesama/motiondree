import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { LomlConfig, LOML_TIMELINE } from "./config";
import { AudioEqualizer } from "../../components/AppleUI";
import { CURVES, easeRange, FONTS } from "../../lib/motion";

/**
 * Compute a smooth bell weight [0..1] for an activity window with zero hard edges.
 */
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
 * TRUE MULTI-FEATURE APPLE DYNAMIC ISLAND (NO EXAGGERATED GLOW, ZERO 1-FRAME POPS!)
 * Smoothly morphs width, height, and live Apple OS activities across all 6 scenes:
 * - Idle: Compact matte black hardware pill with subtle TrueDepth lens
 * - S1: iMessage Live Notification (avatar + smooth typing dots -> "New Message · now")
 * - S2: Apple Music Now Playing (TTPD art + equalizer + smooth progress scrub)
 * - S3: Reading Focus Mode (warm Focus moon/book glyph + "Reading Focus · No. 12")
 * - S4: Apple Reminders Live Activity (SVG ring smoothly ticking into a checkmark!)
 * - S5: iPhone Camera Spatial REC (pulsing red dot + live timecode + green privacy dot + AE/AF LOCK)
 * - S6: Live AirDrop Transfer Ring (SVG blue ring filling 0% -> 100% -> blue checkmark "Saved")
 */
export const DynamicIslandLive: React.FC<{
  config: LomlConfig;
  S: number;
}> = ({ config, S }) => {
  const frame = useCurrentFrame();
  const t = LOML_TIMELINE;

  // Smooth non-overlapping crossfade weights for all 6 live activities (18-frame smooth glide!)
  const wMsg = smoothWindow(frame, 178, 198, t.s2.from - 6, t.s2.from + 12);
  const wMusic = smoothWindow(frame, t.s2.from - 4, t.s2.from + 16, t.s3.from - 6, t.s3.from + 12);
  const wFocus = smoothWindow(frame, t.s3.from - 4, t.s3.from + 16, t.s4.from - 6, t.s4.from + 12);
  const wRemind = smoothWindow(frame, t.s4.from - 4, t.s4.from + 16, t.s5.from - 6, t.s5.from + 12);
  const wCam = smoothWindow(frame, t.s5.from - 4, t.s5.from + 16, t.s6.from - 6, t.s6.from + 12);
  const wAirDrop = smoothWindow(frame, t.s6.from - 4, t.s6.from + 16, 1732, 1764);

  const activeTotal = Math.min(1, wMsg + wMusic + wFocus + wRemind + wCam + wAirDrop);
  const wIdle = Math.max(0, 1 - activeTotal);

  // Smooth continuous pill dimensions (NEVER jumps on a single frame!)
  const pillW =
    wIdle * 176 +
    wMsg * 376 +
    wMusic * 424 +
    wFocus * 348 +
    wRemind * 384 +
    wCam * 426 +
    wAirDrop * 396;

  const pillH =
    wIdle * 42 +
    wMsg * 58 +
    wMusic * 64 +
    wFocus * 52 +
    wRemind * 56 +
    wCam * 58 +
    wAirDrop * 60;

  // Gently offset slightly lower in Scene 4 so it never crowds the macOS top menu bar!
  const inS4 = smoothWindow(frame, t.s4.from - 14, t.s4.from + 12, t.s5.from - 10, t.s5.from + 12);
  const topPx = 18 + inS4 * 26;

  // Sub-animations inside each live activity (100% continuous — zero boolean snaps!)
  const msgArrived = easeRange(frame, [218, 236], [0, 1], CURVES.appleGlide);
  const musicScrub = interpolate(frame, [t.s2.from, t.s3.from], [0.22, 0.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const remindCheck = easeRange(frame, [t.s4.from + 135, t.s4.from + 165], [0, 1], CURVES.appleGlide);
  const camAfLock = easeRange(frame, [t.s5.from + 40, t.s5.from + 58], [0, 1], CURVES.appleGlide);
  const camSec = Math.min(24, Math.floor(frame / 60));
  const recPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.14));

  const airDropPct = easeRange(frame, [t.s6.from + 34, t.s6.from + 88], [0, 1], CURVES.cinematicEase);
  const airDropDone = easeRange(frame, [t.s6.from + 86, t.s6.from + 104], [0, 1], CURVES.appleGlide);
  const ringCircumference = 2 * Math.PI * 10;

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
        {/* 0. IDLE HARDWARE PILL (Subtle TrueDepth camera lens optic) */}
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

        {/* 1. iMESSAGE LIVE ACTIVITY (S1: typing... -> New Message) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wMsg,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${11 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11 * S }}>
            <div style={{ width: 36 * S, height: 36 * S, borderRadius: "50%", overflow: "hidden", border: `${1 * S}px solid rgba(255,255,255,0.2)` }}>
              <Img src={staticFile(config.photos.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ position: "relative", height: 34 * S, width: 210 * S }}>
              {/* Typing state */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 1 - msgArrived,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "rgba(255,255,255,0.52)" }}>
                  iMessage
                </div>
                <div style={{ display: "flex", gap: 4 * S, marginTop: 3 * S }}>
                  {[0, 1, 2].map((d) => (
                    <div
                      key={d}
                      style={{
                        width: 5.5 * S,
                        height: 5.5 * S,
                        borderRadius: "50%",
                        background: "#FFFFFF",
                        opacity: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.28 + d * 1.1)),
                      }}
                    />
                  ))}
                </div>
              </div>
              {/* Received state */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: msgArrived,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14.5 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  New Message
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, color: "rgba(255,255,255,0.58)" }}>
                  “{config.lyrics.imessageBubble}”
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              width: 24 * S,
              height: 24 * S,
              borderRadius: "50%",
              background: "#30D158",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={13 * S} height={13 * S} viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M12 3C6.48 3 2 6.82 2 11.5c0 2.52 1.32 4.78 3.4 6.32-.16 1.32-.78 2.48-1.48 3.18 1.56-.1 3.24-.66 4.44-1.46 1.14.3 2.36.46 3.64.46 5.52 0 10-3.82 10-8.5S17.52 3 12 3z" />
            </svg>
          </div>
        </div>

        {/* 2. APPLE MUSIC NOW PLAYING + LIVE SCRUB BAR (S2) */}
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
                <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 16 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  {config.trackTitle}
                </span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 12.5 * S, color: "rgba(255,255,255,0.55)" }}>
                  {config.artistName}
                </span>
              </div>
              {/* Smooth live playback progress bar */}
              <div style={{ height: 3 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.16)", marginTop: 6 * S, overflow: "hidden" }}>
                <div style={{ width: `${(musicScrub * 100).toFixed(1)}%`, height: "100%", background: config.accentGold, borderRadius: 99 * S }} />
              </div>
            </div>
          </div>
          <AudioEqualizer S={S} color={config.accentGold} size={20} />
        </div>

        {/* 3. READING FOCUS / APPLE NEWS+ LIVE ACTIVITY (S3) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wFocus,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${16 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
            <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill={config.accentGold}>
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 14.5 * S, fontWeight: 600, color: "#FFFFFF" }}>
              Reading Focus
            </span>
          </div>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 12.5 * S, fontWeight: 500, color: "rgba(230,184,106,0.85)" }}>
            Folio · No. 12
          </span>
        </div>

        {/* 4. REMINDERS LIVE ACTIVITY + ANIMATED CHECKMARK RING (S4) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wRemind,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${14 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11 * S }}>
            <svg width={26 * S} height={26 * S} viewBox="0 0 26 26">
              <circle cx="13" cy="13" r="10" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.2" />
              <circle
                cx="13"
                cy="13"
                r="10"
                fill="none"
                stroke={config.accentGold}
                strokeWidth="2.4"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringCircumference * (1 - remindCheck)}
                transform="rotate(-90 13 13)"
                strokeLinecap="round"
              />
              <path
                d="M9.2 13.2 L11.8 15.8 L17.0 10.4"
                fill="none"
                stroke={config.accentGold}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={remindCheck}
              />
            </svg>
            <div>
              <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14.5 * S, fontWeight: 600, color: "#FFFFFF" }}>
                Reminders
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "rgba(255,255,255,0.56)" }}>
                Memories · 03 items
              </div>
            </div>
          </div>
          <div style={{ position: "relative", width: 82 * S, height: 22 * S, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
            <span style={{ position: "absolute", fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: "rgba(255,255,255,0.52)", opacity: 1 - remindCheck }}>
              Active
            </span>
            <span style={{ position: "absolute", fontFamily: FONTS.sfText, fontSize: 12 * S, fontWeight: 600, color: config.accentGold, opacity: remindCheck }}>
              Updated
            </span>
          </div>
        </div>

        {/* 5. IPHONE CAMERA SPATIAL REC + LIVE TIMECODE + PRIVACY DOT + AE/AF LOCK (S5) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wCam,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px 0 ${16 * S}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
            <div style={{ width: 9 * S, height: 9 * S, borderRadius: "50%", background: "#FF453A", opacity: recPulse }} />
            <span style={{ fontFamily: FONTS.sfText, fontSize: 13.5 * S, fontWeight: 700, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
              00:{String(camSec).padStart(2, "0")}
            </span>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 12 * S, color: "rgba(255,255,255,0.52)" }}>
              Spatial · 60fps
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
            <div
              style={{
                padding: `${3 * S}px ${9 * S}px`,
                borderRadius: 6 * S,
                background: "rgba(255, 214, 10, 0.16)",
                border: `${1 * S}px solid rgba(255, 214, 10, 0.55)`,
                fontFamily: FONTS.sfText,
                fontSize: 10.5 * S,
                fontWeight: 700,
                letterSpacing: 0.6 * S,
                color: "#FFD60A",
                opacity: camAfLock,
              }}
            >
              AE/AF LOCK
            </div>
            {/* Authentic iOS Green Camera Privacy LED */}
            <div style={{ width: 7 * S, height: 7 * S, borderRadius: "50%", background: "#30D158" }} />
          </div>
        </div>

        {/* 6. LIVE AIRDROP CIRCULAR TRANSFER RING -> SAVED CHECKMARK (S6) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: wAirDrop,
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
                background: "rgba(10, 132, 255, 0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="none" stroke="#0A84FF" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="12" cy="14" r="2" fill="#0A84FF" />
                <path d="M8.5 11.2a5 5 0 0 1 7 0" />
                <path d="M5.5 8.5a9.2 9.2 0 0 1 13 0" />
              </svg>
            </div>
            <div style={{ position: "relative", height: 34 * S, width: 195 * S }}>
              <div style={{ position: "absolute", inset: 0, opacity: 1 - airDropDone, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  AirDrop
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "rgba(255,255,255,0.58)" }}>
                  Receiving photo…
                </div>
              </div>
              <div style={{ position: "absolute", inset: 0, opacity: airDropDone, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 14 * S, fontWeight: 700, color: "#FFFFFF" }}>
                  AirDrop
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 11.5 * S, color: "#38A3FF" }}>
                  Saved to Photos
                </div>
              </div>
            </div>
          </div>

          {/* Live Blue Transfer Progress Ring -> Checkmark */}
          <svg width={26 * S} height={26 * S} viewBox="0 0 26 26">
            <circle cx="13" cy="13" r="10" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.4" />
            <circle
              cx="13"
              cy="13"
              r="10"
              fill="none"
              stroke="#0A84FF"
              strokeWidth="2.6"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringCircumference * (1 - airDropPct)}
              transform="rotate(-90 13 13)"
              strokeLinecap="round"
            />
            <path
              d="M9.2 13.2 L11.8 15.8 L17.0 10.4"
              fill="none"
              stroke="#0A84FF"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={airDropDone}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

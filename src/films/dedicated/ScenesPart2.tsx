import React from "react";
import {
  Img,
  interpolateColors,
  staticFile,
} from "remotion";
import { DedicatedConfig, WORLD_POSITIONS } from "./config";
import { CURVES, easeRange, FONTS } from "../../lib/motion";
import { IosCircleBtn, IosGlassBox, LyricSpan } from "./SharedUI";
import { WorldTileProps } from "./ScenesPart1";
import { getAudioEnergy } from "./audioEnvelope";

const WorldTile: React.FC<{
  worldX: number;
  worldY: number;
  S: number;
  children: React.ReactNode;
}> = ({ worldX, worldY, S, children }) => (
  <div
    style={{
      position: "absolute",
      left: (worldX - 540) * S,
      top: (worldY - 540) * S,
      width: 1080 * S,
      height: 1080 * S,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      boxSizing: "border-box",
    }}
  >
    {children}
  </div>
);

/**
 * SCENE 6 (10.45s -> 12.10s): iOS CALENDAR SCHEDULE — World (2440, 3660)
 * Week strip S 20..F 25 (glowing ruby circle on 22) + stacked translucent tinted schedule bars
 * (to my busy, schedule, Soundcheck, Rehearsal, plus subtle camouflaged dreemotion)!
 */
export const Tile6Calendar: React.FC<WorldTileProps> = ({ config, frame, S }) => {
  const row1Active =
    easeRange(frame, [628, 642], [0, 1], CURVES.cinematicEase) *
    (1 - 0.55 * easeRange(frame, [670, 686], [0, 1], CURVES.cinematicEase));
  const row2Active =
    easeRange(frame, [678, 694], [0, 1], CURVES.cinematicEase) *
    (1 - 0.50 * easeRange(frame, [715, 732], [0, 1], CURVES.cinematicEase));

  const days = [
    { d: "S", n: "20", active: false },
    { d: "M", n: "21", active: false },
    { d: "T", n: "22", active: true },
    { d: "W", n: "23", active: false },
    { d: "T", n: "24", active: false },
    { d: "F", n: "25", active: false },
  ];

  const rows = [
    {
      time: "8:00",
      tint: `rgba(255, 196, 206, ${(0.18 + row1Active * 0.14).toFixed(3)})`,
      border: 0.24 + row1Active * 0.24,
      active: row1Active,
      hero: true,
      content: (
        <>
          <LyricSpan frame={frame} startFrame={634} duration={11} S={S}>to my</LyricSpan>{" "}
          <LyricSpan frame={frame} startFrame={656} duration={12} S={S}>busy</LyricSpan>
        </>
      ),
    },
    {
      time: "9:00",
      tint: `rgba(240, 178, 196, ${(0.16 + row2Active * 0.14).toFixed(3)})`,
      border: 0.22 + row2Active * 0.24,
      active: row2Active,
      hero: true,
      content: (
        <LyricSpan frame={frame} startFrame={684} duration={14} S={S}>schedule</LyricSpan>
      ),
    },
    {
      time: "10:00",
      tint: "rgba(180, 128, 192, 0.16)",
      border: 0.18,
      active: 0,
      hero: false,
      label: "Soundcheck",
    },
    {
      time: "11:00",
      tint: "rgba(138, 114, 178, 0.14)",
      border: 0.16,
      active: 0,
      hero: false,
      label: "Rehearsal",
    },
    {
      time: "12:00",
      tint: "rgba(255, 255, 255, 0.06)",
      border: 0.10,
      active: 0,
      hero: false,
      label: config.camouflagedTag,
    },
  ];

  return (
    <WorldTile worldX={WORLD_POSITIONS.s6.x} worldY={WORLD_POSITIONS.s6.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `${60 * S}px ${62 * S}px ${58 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top Bar (< Calendar) */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 24 * S, marginTop: -2 * S }}>‹</span>
          </IosCircleBtn>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 600, color: "rgba(255,255,255,0.86)" }}>
            Calendar
          </span>
          <div style={{ width: 42 * S }} />
        </div>

        {/* Week Strip S 20 -> F 25 (glowing crimson 22 badge) */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 22 * S,
            paddingBottom: 20 * S,
            borderBottom: `${1.2 * S}px solid rgba(255, 255, 255, 0.16)`,
          }}
        >
          {days.map((day) => (
            <div
              key={day.n}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8 * S,
                width: 96 * S,
              }}
            >
              <span style={{ fontFamily: FONTS.sfText, fontSize: 19 * S, fontWeight: 600, color: "rgba(255,255,255,0.60)" }}>
                {day.d}
              </span>
              <div
                style={{
                  width: 56 * S,
                  height: 56 * S,
                  borderRadius: "50%",
                  background: day.active ? "#FF375F" : "transparent",
                  boxShadow: day.active ? `0 0 ${26 * S}px rgba(255, 55, 95, 0.65)` : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 29 * S,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                {day.n}
              </div>
            </div>
          ))}
        </div>

        {/* Stacked Schedule Rows */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
            marginTop: 16 * S,
            gap: 12 * S,
          }}
        >
          {rows.map((ev) => (
            <div
              key={ev.time}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 18 * S,
                transform: ev.active > 0.01 ? `scale(${(1 + ev.active * 0.014).toFixed(4)})` : undefined,
              }}
            >
              <span
                style={{
                  width: 68 * S,
                  fontFamily: FONTS.sfText,
                  fontSize: 19 * S,
                  fontWeight: 500,
                  color: ev.active > 0.2 ? "rgba(255, 255, 255, 0.80)" : "rgba(255, 255, 255, 0.56)",
                  textAlign: "right",
                  flexShrink: 0,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {ev.time}
              </span>
              <IosGlassBox
                S={S}
                radius={20}
                tint={ev.tint}
                borderAlpha={ev.border}
                style={{
                  flex: 1,
                  padding: `${ev.hero ? 20 * S : 15 * S}px ${24 * S}px`,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 18 * S,
                  boxShadow:
                    ev.active > 0.02
                      ? `0 ${14 * S}px ${38 * S}px rgba(255, 130, 175, ${(ev.active * 0.22).toFixed(3)}), inset 0 ${1 * S}px 0 rgba(255, 255, 255, ${(0.28 + ev.active * 0.16).toFixed(2)})`
                      : undefined,
                }}
              >
                <div
                  style={{
                    width: 5 * S,
                    height: (ev.hero ? 60 : 34) * S,
                    borderRadius: 4 * S,
                    background: ev.hero
                      ? `rgba(255, 255, 255, ${(0.72 + ev.active * 0.28).toFixed(2)})`
                      : "rgba(255, 255, 255, 0.42)",
                    boxShadow:
                      ev.active > 0.05
                        ? `0 0 ${14 * ev.active * S}px rgba(255, 225, 235, ${(ev.active * 0.65).toFixed(2)})`
                        : "none",
                  }}
                />
                {ev.hero ? (
                  <div
                    style={{
                      fontFamily: FONTS.sfDisplay,
                      fontSize: 62 * S,
                      fontWeight: 700,
                      letterSpacing: -1.5 * S,
                      lineHeight: 1.05,
                    }}
                  >
                    {ev.content}
                  </div>
                ) : (
                  <div
                    style={{
                      fontFamily: FONTS.sfDisplay,
                      fontSize: 32 * S,
                      fontWeight: 500,
                      color: ev.time === "12:00" ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.62)",
                    }}
                  >
                    {ev.label}
                  </div>
                )}
              </IosGlassBox>
            </div>
          ))}
        </div>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 7 (12.45s -> 14.35s): iOS APPLE NOTES — World (3660, 3660)
 * Rounded warm frosted glass Note sheet + "< Notes" / "Today at 11:48 PM" +
 * left-aligned lyrics ("And I know / that it's not fair") with glowing warm yellow
 * Apple Pencil hand-drawn underline sweeping smoothly under "fair" as camera zooms right onto it!
 */
export const Tile7NotesUnderline: React.FC<WorldTileProps> = ({ frame, S }) => {
  const underlineP = easeRange(frame, [826, 850], [0, 1], CURVES.expoInOut);
  const caretAppear = easeRange(frame, [820, 838], [0, 1], CURVES.cinematicEase);
  const caretBlink = 0.22 + 0.78 * (0.5 + 0.5 * Math.cos((frame - 838) * 0.14));

  return (
    <WorldTile worldX={WORLD_POSITIONS.s7.x} worldY={WORLD_POSITIONS.s7.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: `${54 * S}px`,
          boxSizing: "border-box",
          display: "flex",
        }}
      >
        <IosGlassBox
          S={S}
          radius={44}
          tint="rgba(255, 240, 220, 0.09)"
          borderAlpha={0.24}
          style={{
            width: "100%",
            height: "100%",
            padding: `${48 * S}px ${54 * S}px ${48 * S}px`,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Notes Header */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 * S }}>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 25 * S, fontWeight: 600, color: "#FFD60A" }}>
              ‹ Notes
            </div>
            <div
              style={{
                textAlign: "center",
                fontFamily: FONTS.sfText,
                fontSize: 21 * S,
                fontWeight: 500,
                color: "rgba(255, 255, 255, 0.56)",
              }}
            >
              Today at 11:48 PM
            </div>
          </div>

          {/* Center Editorial Lyrics + Apple Pencil Tapered Golden Underline + Amber Caret */}
          <div
            style={{
              fontFamily: FONTS.sfDisplay,
              fontSize: 72 * S,
              fontWeight: 700,
              lineHeight: 1.26,
              letterSpacing: -1.7 * S,
              paddingLeft: 4 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={754} duration={10} S={S}>And</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={766} duration={10} S={S}>I</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={778} duration={11} S={S}>know</LyricSpan>
            </div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "nowrap" }}>
              <span>
                <LyricSpan frame={frame} startFrame={796} duration={10} S={S}>that</LyricSpan>{" "}
                <LyricSpan frame={frame} startFrame={808} duration={10} S={S}>it&apos;s</LyricSpan>{" "}
                <LyricSpan frame={frame} startFrame={820} duration={10} S={S}>not</LyricSpan>{" "}
                <span style={{ position: "relative", display: "inline-block" }}>
                  <LyricSpan frame={frame} startFrame={834} duration={12} S={S}>fair</LyricSpan>
                  <svg
                    width={136 * S}
                    height={26 * S}
                    viewBox="0 0 136 26"
                    style={{
                      position: "absolute",
                      left: -4 * S,
                      bottom: -10 * S,
                      overflow: "visible",
                      opacity: underlineP > 0.005 ? 1 : 0,
                      filter: `drop-shadow(0 0 ${10 * S}px rgba(255, 214, 10, 0.58))`,
                    }}
                  >
                    <path
                      d="M 4 17 Q 68 6, 132 14"
                      pathLength={100}
                      fill="none"
                      stroke="#FFD60A"
                      strokeWidth="6.4"
                      strokeLinecap="round"
                      strokeDasharray="100"
                      strokeDashoffset={100 * (1 - underlineP)}
                    />
                    <path
                      d="M 14 15 Q 68 8, 122 13"
                      pathLength={100}
                      fill="none"
                      stroke="#FFF099"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      opacity="0.72"
                      strokeDasharray="100"
                      strokeDashoffset={100 * (1 - underlineP)}
                    />
                  </svg>
                </span>
              </span>
              {/* Subtle Blinking Amber Apple Notes Text Caret */}
              <span
                style={{
                  display: "inline-block",
                  width: 3.4 * S,
                  height: 66 * S,
                  marginLeft: 7 * S,
                  marginTop: 4 * S,
                  borderRadius: 2 * S,
                  background: "#FFD60A",
                  opacity: Number((caretAppear * caretBlink).toFixed(3)),
                  boxShadow: `0 0 ${10 * S}px rgba(255, 214, 10, 0.55)`,
                }}
              />
            </div>
          </div>

          {/* Bottom Authentic 4-Icon Amber Notes Toolbar */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: `0 ${28 * S}px`,
              color: "#FFD60A",
              opacity: 0.88,
            }}
          >
            <svg width={34 * S} height={34 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <circle cx="4" cy="6" r="1" fill="currentColor" />
              <circle cx="4" cy="12" r="1" fill="currentColor" />
              <circle cx="4" cy="18" r="1" fill="currentColor" />
            </svg>
            <svg width={34 * S} height={34 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <svg width={34 * S} height={34 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
            <svg width={34 * S} height={34 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
        </IosGlassBox>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 8 (14.70s -> 16.65s): iOS AUDIO MESSAGE — World (3660, 4880)
 * Crystalline 64-bar blue-white waveform + translucent frosted message bubble
 * ("That don't mean / that I don't care") + bottom Play circle + scrubber + glowing blue ↑ Send!
 */
export const Tile8AudioMessage: React.FC<WorldTileProps> = ({ frame, S }) => {
  const liveEnergy = getAudioEnergy(frame);
  const playP = easeRange(frame, [884, 995], [0.12, 0.90], CURVES.cinematicEase);
  const sendGlow = easeRange(frame, [960, 992], [0, 1], CURVES.appleGlide);
  const sendPressWave = Math.sin(easeRange(frame, [964, 992], [0, Math.PI], CURVES.cinematicEase));

  const barCount = 72;
  const bars = Array.from({ length: barCount }, (_, i) => {
    const u = i / (barCount - 1);
    const trackSample = getAudioEnergy(880 + u * 122);
    const env = Math.sin(u * Math.PI);
    const harmonic = 0.44 + 0.56 * Math.abs(Math.sin(i * 0.68 + frame * 0.05) * Math.cos(i * 0.31 - frame * 0.03));
    const lit = u <= playP;
    const h = (0.34 + 0.66 * trackSample) * (0.86 + 0.22 * liveEnergy) * harmonic * (0.30 + 0.70 * env);
    return { h: Math.max(0.08, Math.min(1, h)), lit };
  });

  return (
    <WorldTile worldX={WORLD_POSITIONS.s8.x} worldY={WORLD_POSITIONS.s8.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${60 * S}px ${60 * S}px ${68 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top Bar (< Audio Message) + Tall Live Crystalline Waveform */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22 * S,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <IosCircleBtn S={S} size={42}>
              <span style={{ fontSize: 24 * S, marginTop: -2 * S }}>‹</span>
            </IosCircleBtn>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 600, color: "rgba(255,255,255,0.84)" }}>
              Audio Message
            </span>
            <div style={{ width: 42 * S }} />
          </div>

          <div
            style={{
              width: "100%",
              height: 160 * S,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 4 * S,
            }}
          >
            {bars.map((b, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.round(12 + b.h * 140) * S}px`,
                  borderRadius: 99 * S,
                  background: b.lit ? "#D8EEFF" : "rgba(166, 206, 255, 0.34)",
                  boxShadow: b.lit ? `0 0 ${7 * S}px rgba(140, 210, 255, 0.42)` : "none",
                }}
              />
            ))}
          </div>
        </div>

        {/* Center Frosted Audio Message Lyric Card */}
        <IosGlassBox
          S={S}
          radius={38}
          tint="rgba(255, 255, 255, 0.11)"
          borderAlpha={0.28}
          style={{
            width: "100%",
            padding: `${44 * S}px ${38 * S}px`,
            textAlign: "center",
            fontFamily: FONTS.sfDisplay,
            fontSize: 68 * S,
            fontWeight: 700,
            lineHeight: 1.22,
            letterSpacing: -1.7 * S,
            boxSizing: "border-box",
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={886} duration={10} S={S}>That</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={898} duration={10} S={S}>don&apos;t</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={910} duration={10} S={S}>mean</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={926} duration={10} S={S}>that</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={938} duration={10} S={S}>I</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={950} duration={10} S={S}>don&apos;t</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={964} duration={12} S={S}>care</LyricSpan>
          </div>
        </IosGlassBox>

        {/* Bottom Play Circle + Scrub Bar + Glowing Blue iMessage Send ↑ */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(255, 255, 255, 0.11)"
          borderAlpha={0.24}
          style={{
            width: "100%",
            height: 90 * S,
            padding: `0 ${16 * S}px 0 ${22 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 24 * S,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: 56 * S,
              height: 56 * S,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width={22 * S} height={22 * S} viewBox="0 0 24 24" fill="#FFFFFF">
              <polygon points="7 4 20 12 7 20 7 4" />
            </svg>
          </div>

          <div style={{ flex: 1, height: 6 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
            <div style={{ width: `${(playP * 100).toFixed(1)}%`, height: "100%", background: "#FFFFFF", borderRadius: 99 * S }} />
          </div>

          <div
            style={{
              position: "relative",
              width: 64 * S,
              height: 64 * S,
              borderRadius: "50%",
              background: "#0A84FF",
              boxShadow: `0 0 ${(20 + sendGlow * 20 + sendPressWave * 14) * S}px rgba(10, 132, 255, ${(0.45 + sendGlow * 0.42).toFixed(2)})`,
              transform: `scale(${(1 - sendPressWave * 0.06 + sendGlow * 0.09).toFixed(4)})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {sendPressWave > 0.02 && (
              <div
                style={{
                  position: "absolute",
                  inset: -8 * sendPressWave * S,
                  borderRadius: "50%",
                  border: `${2 * S}px solid rgba(90, 190, 255, ${(sendPressWave * 0.55).toFixed(3)})`,
                  pointerEvents: "none",
                }}
              />
            )}
            <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </div>
        </IosGlassBox>
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 9 (17.00s -> 18.55s): APPLE MUSIC SPINNING 12" VINYL — World (4880, 4880)
 * Giant photorealistic 3D-lit black spinning vinyl disc with ruby center label softly glowing
 * through the edge-to-edge frosted horizontal lyric banner ("This one's / dedicated") + red heart!
 */
export const Tile9SpinningVinyl: React.FC<WorldTileProps> = ({ frame, S }) => {
  const energy = getAudioEnergy(frame);
  const vinylRot = frame * 2.1;
  const heartPulse = 1 + energy * 0.14;

  return (
    <WorldTile worldX={WORLD_POSITIONS.s9.x} worldY={WORLD_POSITIONS.s9.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${58 * S}px ${54 * S}px ${56 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top Bar (< Music) */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 24 * S, marginTop: -2 * S }}>‹</span>
          </IosCircleBtn>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 600, color: "rgba(255,255,255,0.84)" }}>
            Music
          </span>
          <div style={{ width: 42 * S }} />
        </div>

        {/* Center Photorealistic Spinning 12" Vinyl Disc + Frosted Lyric Band */}
        <div
          style={{
            position: "relative",
            width: 760 * S,
            height: 750 * S,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Rotating Micro-Grooved Black Vinyl Record (scaled cleanly to 720*S) */}
          <div
            style={{
              width: 720 * S,
              height: 720 * S,
              borderRadius: "50%",
              background:
                "repeating-radial-gradient(circle at center, #0E0E11 0px, #0E0E11 3.5px, #1B1B21 5px, #0B0B0D 7px)",
              border: `${2 * S}px solid rgba(255, 255, 255, 0.20)`,
              boxShadow: `0 ${28 * S}px ${76 * S}px rgba(0, 0, 0, 0.62)`,
              transform: `rotate(${vinylRot}deg)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Ruby-Crimson Vinyl Center Label with Authentic Concentric Groove Rings & Spindle Sheen */}
            <div
              style={{
                position: "relative",
                width: 248 * S,
                height: 248 * S,
                borderRadius: "50%",
                background: "radial-gradient(circle at 38% 35%, #EA3868 0%, #B81E47 68%, #7F1230 100%)",
                border: `${1.5 * S}px solid rgba(255, 210, 224, 0.28)`,
                boxShadow: `0 0 ${26 * S}px rgba(234, 56, 104, 0.45)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Concentric pressed label rings */}
              <div
                style={{
                  position: "absolute",
                  width: 222 * S,
                  height: 222 * S,
                  borderRadius: "50%",
                  border: `${1 * S}px solid rgba(255, 225, 234, 0.18)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 176 * S,
                  height: 176 * S,
                  borderRadius: "50%",
                  border: `${1 * S}px solid rgba(60, 6, 20, 0.36)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 102 * S,
                  height: 102 * S,
                  borderRadius: "50%",
                  border: `${1 * S}px solid rgba(255, 225, 234, 0.16)`,
                }}
              />
              {/* Brushed metallic spindle collar + center spindle hole */}
              <div
                style={{
                  width: 46 * S,
                  height: 46 * S,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.26) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ width: 28 * S, height: 28 * S, borderRadius: "50%", background: "#14070B", border: `${1 * S}px solid rgba(255,255,255,0.22)` }} />
              </div>
            </div>
          </div>

          {/* Stationary Diagonal Glossy Specular Reflection Cone across Vinyl */}
          <div
            style={{
              position: "absolute",
              width: 720 * S,
              height: 720 * S,
              borderRadius: "50%",
              pointerEvents: "none",
              background:
                "conic-gradient(from -35deg, transparent 0deg, rgba(255,255,255,0.22) 32deg, transparent 68deg, transparent 178deg, rgba(255,255,255,0.18) 212deg, transparent 250deg)",
            }}
          />

          {/* Wide Frosted Horizontal Glass Lyric Banner crossing over the Vinyl */}
          <IosGlassBox
            S={S}
            radius={40}
            tint="rgba(26, 16, 22, 0.42)"
            borderAlpha={0.32}
            blur={18}
            style={{
              position: "absolute",
              width: 820 * S,
              padding: `${30 * S}px ${38 * S}px`,
              textAlign: "center",
              fontFamily: FONTS.sfDisplay,
              fontSize: 74 * S,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -1.8 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={1028} duration={10} S={S}>This</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={1040} duration={10} S={S}>one&apos;s</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={1054} duration={14} S={S}>dedicated</LyricSpan>
            </div>
          </IosGlassBox>

          {/* Beat-Synced Glowing Crimson Heart on Lower Edge of Vinyl */}
          <div
            style={{
              position: "absolute",
              bottom: 58 * S,
              transform: `scale(${heartPulse.toFixed(4)})`,
            }}
          >
            <svg
              width={44 * S}
              height={44 * S}
              viewBox="0 0 24 24"
              fill="#FF375F"
              style={{
                filter: `drop-shadow(0 0 ${(12 + energy * 12) * S}px rgba(255, 55, 95, ${(0.55 + energy * 0.30).toFixed(2)}))`,
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <div style={{ height: 14 * S }} />
      </div>
    </WorldTile>
  );
};

/**
 * SCENE 10 (18.95s -> 21.00s): APPLE MUSIC "FOR YOU" FINALE — World (6100, 4880)
 * Centered rounded-square portrait of Baek Song-min holding ivory flower (bsm_04.jpg) +
 * intimate "to that girl / out there" typography + curved-by-fisheye Apple Music progress bar
 * + AirPlay / Rewind / Pause / Forward / Heart blooming ruby-pink + camouflaged micro-tag!
 */
export const Tile10ForYouFinale: React.FC<WorldTileProps> = ({ config, frame, S }) => {
  const energy = getAudioEnergy(frame);
  const vocalSustain = easeRange(frame, [1140, 1215], [0.35, 1], CURVES.cinematicEase);
  const glowIntensity = vocalSustain * (0.65 + energy * 0.45);
  const heartFillP = easeRange(frame, [1214, 1236], [0, 1], CURVES.appleGlide);
  const heartColor = interpolateColors(
    heartFillP,
    [0, 1],
    ["rgba(255, 255, 255, 0.72)", "#FF375F"]
  );
  const progressPct = easeRange(frame, [1135, 1260], [64, 98], CURVES.cinematicEase);
  const remainingSec = Math.max(0, Math.round((1259 - frame) / 60));
  const remainingLabel = `-0:${String(remainingSec).padStart(2, "0")}`;

  return (
    <WorldTile worldX={WORLD_POSITIONS.s10.x} worldY={WORLD_POSITIONS.s10.y} S={S}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${58 * S}px ${56 * S}px ${58 * S}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Top Bar (v For You ...) */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <IosCircleBtn S={S} size={42}>
            <svg width={20 * S} height={20 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </IosCircleBtn>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 23 * S, fontWeight: 600, color: "rgba(255,255,255,0.88)" }}>
            For You
          </span>
          <IosCircleBtn S={S} size={42}>
            <span style={{ fontSize: 16 * S, letterSpacing: 1 * S }}>•••</span>
          </IosCircleBtn>
        </div>

        {/* Center Rounded-Square Framed Portrait of Baek Song-min holding ivory flower! */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34 * S,
          }}
        >
          {/* Warm Ambient Glow behind Portrait synced to Audio Energy & Final Vocal Sustain */}
          <div
            style={{
              position: "absolute",
              top: -42 * S,
              width: 580 * S,
              height: 580 * S,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(255, 130, 165, ${(0.22 * glowIntensity).toFixed(3)}) 0%, rgba(255, 185, 150, ${(0.12 * glowIntensity).toFixed(3)}) 46%, transparent 72%)`,
              filter: `blur(${32 * S}px)`,
              pointerEvents: "none",
            }}
          />

          <IosGlassBox
            S={S}
            radius={38}
            tint="rgba(255, 255, 255, 0.14)"
            borderAlpha={0.30}
            style={{
              position: "relative",
              width: 450 * S,
              height: 465 * S,
              padding: 10 * S,
              boxShadow: `0 ${26 * S}px ${66 * S}px rgba(0, 0, 0, 0.42), 0 0 ${46 * glowIntensity * S}px rgba(255, 135, 165, ${(0.20 * glowIntensity).toFixed(3)})`,
            }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 29 * S, overflow: "hidden" }}>
              <Img
                src={staticFile(config.photos.forYou)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 22%",
                }}
              />
            </div>
          </IosGlassBox>

          {/* Intimate Lyrics ("to that girl" bold / "out there" clean light-regular SF Pro) */}
          <div style={{ textAlign: "center", lineHeight: 1.18 }}>
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 66 * S,
                fontWeight: 700,
                letterSpacing: -1.6 * S,
              }}
            >
              <LyricSpan frame={frame} startFrame={1142} duration={10} S={S}>to</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={1154} duration={10} S={S}>that</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={1166} duration={11} S={S}>girl</LyricSpan>
            </div>
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 64 * S,
                fontWeight: 400,
                letterSpacing: -1.0 * S,
              }}
            >
              <LyricSpan frame={frame} startFrame={1188} duration={12} S={S}>out</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={1212} duration={14} S={S}>there</LyricSpan>
            </div>
          </div>
        </div>

        {/* Bottom Apple Music Curved-by-Fisheye Scrubber + Transport Controls */}
        <div
          style={{
            width: "88%",
            display: "flex",
            flexDirection: "column",
            gap: 24 * S,
          }}
        >
          {/* Thin White Scrubber Line (curves organically through the fisheye barrel lens!) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 * S }}>
            <div
              style={{
                width: "100%",
                height: 6 * S,
                borderRadius: 99 * S,
                background: "rgba(255, 255, 255, 0.24)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progressPct.toFixed(1)}%`,
                  height: "100%",
                  borderRadius: 99 * S,
                  background: "#FFFFFF",
                  boxShadow: `0 0 ${10 * S}px rgba(255, 255, 255, 0.65)`,
                }}
              />
            </div>
            {/* Camouflaged Watermark #3: ultra-subtle player metadata label + live countdown */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                fontFamily: FONTS.sfText,
                fontSize: 13 * S,
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
                color: "rgba(255, 255, 255, 0.36)",
              }}
            >
              <span>{config.camouflagedTag}</span>
              <span>{remainingLabel}</span>
            </div>
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              color: "rgba(255, 255, 255, 0.90)",
            }}
          >
            {/* AirPlay */}
            <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.72 }}>
              <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
              <polygon points="12 15 17 21 7 21 12 15" fill="currentColor" />
            </svg>
            {/* Rewind */}
            <svg width={40 * S} height={40 * S} viewBox="0 0 24 24" fill="currentColor">
              <polygon points="11 19 2 12 11 5 11 19" />
              <polygon points="22 19 13 12 22 5 22 19" />
            </svg>
            {/* Pause */}
            <svg width={46 * S} height={46 * S} viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1.5" />
              <rect x="14" y="4" width="4" height="16" rx="1.5" />
            </svg>
            {/* Forward */}
            <svg width={40 * S} height={40 * S} viewBox="0 0 24 24" fill="currentColor">
              <polygon points="13 19 22 12 13 5 13 19" />
              <polygon points="2 19 11 12 2 5 2 19" />
            </svg>
            {/* Heart smoothly blooming ruby-pink! */}
            <svg
              width={36 * S}
              height={36 * S}
              viewBox="0 0 24 24"
              fill={heartFillP > 0.05 ? heartColor : "none"}
              stroke={heartColor}
              strokeWidth="2"
              style={{
                transform: `scale(${1 + Math.sin(heartFillP * Math.PI) * 0.24})`,
                filter:
                  heartFillP > 0.2
                    ? `drop-shadow(0 0 ${14 * S}px rgba(255, 55, 95, ${(heartFillP * 0.7).toFixed(2)}))`
                    : "none",
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>
      </div>
    </WorldTile>
  );
};

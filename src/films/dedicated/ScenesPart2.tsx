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
import { DEDICATED_XOVER, DedicatedConfig } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import {
  AppleMoodBackdrop,
  getSquareScale,
  IosGlassBox,
  LyricSpan,
} from "./SharedUI";

interface SceneProps {
  config: DedicatedConfig;
  duration: number;
}

const SLIDE_EASE = Easing.inOut(Easing.cubic);

/**
 * SCENE 6 (10.25s -> 12.25s): iOS CALENDAR SCHEDULE ("to my busy / schedule")
 * Week strip S 20..F 25 (red 22 circle!) + hourly timeline with frosted event cards zooming in!
 * Camouflaged Watermark #2: subtle "dreemotion" in the 11:00 dimmed schedule slot!
 */
export const Scene6Calendar: React.FC<SceneProps> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 120f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const zoomP = easeRange(frame, [10, coreDur - 8], [0, 1], CURVES.cinematicEase);
  const camX = (1 - enterP) * 260 - exitP * 260;
  const camScale = 0.96 + zoomP * 0.08;
  const camY = -zoomP * 14;

  const days = [
    { d: "S", n: "20", active: false },
    { d: "M", n: "21", active: false },
    { d: "T", n: "22", active: true },
    { d: "W", n: "23", active: false },
    { d: "T", n: "24", active: false },
    { d: "F", n: "25", active: false },
  ];

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#7A324F"
        midColor="#532037"
        bottomColor="#280E1B"
        beamColor="rgba(255, 210, 226, 0.10)"
        beamShift={5.2}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: camX + drift.x, y: camY + drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          padding: `${114 * S}px ${54 * S}px ${54 * S}px`,
        }}
      >
        {/* Top Calendar Header */}
        <div style={{ textAlign: "center", fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 600, color: "rgba(255,255,255,0.78)" }}>
          Calendar
        </div>

        {/* Week Strip S 20 -> F 25 (with iconic iOS red circle on 22!) */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 28 * S,
            paddingBottom: 26 * S,
            borderBottom: `${1 * S}px solid rgba(255,255,255,0.14)`,
          }}
        >
          {days.map((day) => (
            <div key={day.n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 * S, width: 110 * S }}>
              <span style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, fontWeight: 600, color: "rgba(255,255,255,0.52)" }}>
                {day.d}
              </span>
              <div
                style={{
                  width: 56 * S,
                  height: 56 * S,
                  borderRadius: "50%",
                  background: day.active ? "#FF375F" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 28 * S,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                {day.n}
              </div>
            </div>
          ))}
        </div>

        {/* Hourly Schedule Grid */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", marginTop: 20 * S }}>
          {[
            { time: "8:00", text: "to my busy", start: 12, hero: true, accent: "#FF6B8A" },
            { time: "9:00", text: "schedule", start: 52, hero: true, accent: "#FF9F7A" },
            { time: "10:00", text: "Soundcheck", start: 999, hero: false, accent: "rgba(255,255,255,0.3)" },
            { time: "11:00", text: config.camouflagedTag, start: 999, hero: false, accent: "rgba(255,255,255,0.22)" },
          ].map((ev) => (
            <div key={ev.time} style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 24 * S }}>
              <span style={{ width: 78 * S, fontFamily: FONTS.sfText, fontSize: 20 * S, fontWeight: 500, color: "rgba(255,255,255,0.48)", textAlign: "right" }}>
                {ev.time}
              </span>
              <IosGlassBox
                S={S}
                radius={22}
                tint={ev.hero ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.06)"}
                borderAlpha={ev.hero ? 0.28 : 0.12}
                style={{
                  flex: 1,
                  padding: `${ev.hero ? 24 * S : 18 * S}px ${28 * S}px`,
                  display: "flex",
                  alignItems: "center",
                  gap: 20 * S,
                }}
              >
                <div style={{ width: 6 * S, height: (ev.hero ? 58 : 34) * S, borderRadius: 4 * S, background: ev.accent }} />
                {ev.hero ? (
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 64 * S, fontWeight: 700, letterSpacing: -1.6 * S, lineHeight: 1.05 }}>
                    <LyricSpan frame={frame} startFrame={ev.start} duration={16}>{ev.text}</LyricSpan>
                  </div>
                ) : (
                  <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 32 * S, fontWeight: 600, color: "rgba(255,255,255,0.42)" }}>
                    {ev.text}
                  </div>
                )}
              </IosGlassBox>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 7 (12.25s -> 14.40s): iOS APPLE NOTES ("And I know that it's not fair")
 * Warm mocha glass + animated Apple Pencil warm yellow hand-drawn underline sweeping smoothly under "fair"!
 */
export const Scene7NotesUnderline: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 129f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const zoomP = easeRange(frame, [0, coreDur], [0, 1], CURVES.cinematicEase);
  const underlineP = easeRange(frame, [82, 114], [0, 1], CURVES.expoInOut);

  const camX = (1 - enterP) * 260;
  const camY = -exitP * 260;
  const camScale = 0.98 + zoomP * 0.06;

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#7A655A"
        midColor="#54443E"
        bottomColor="#29201E"
        beamColor="rgba(255, 240, 214, 0.11)"
        beamShift={6.1}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: camX + drift.x, y: camY + drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: `${112 * S}px ${62 * S}px ${68 * S}px`,
        }}
      >
        {/* Top Notes Header */}
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 24 * S, fontWeight: 600, color: "#FFD60A" }}>
            ‹ Notes
          </span>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 19 * S, fontWeight: 500, color: "rgba(255,255,255,0.58)" }}>
            Today at 11:48 PM
          </span>
          <span style={{ width: 64 * S }} />
        </div>

        {/* Center Typography + Animated Yellow Apple Pencil Hand-Drawn Underline under "fair"! */}
        <div
          style={{
            fontFamily: FONTS.sfDisplay,
            fontSize: 80 * S,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: -2.0 * S,
            paddingLeft: 18 * S,
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={14} duration={14}>And I know</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={46} duration={14}>that it&apos;s not</LyricSpan>{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              <LyricSpan frame={frame} startFrame={78} duration={14}>fair</LyricSpan>
              {/* Hand-drawn Apple Pencil warm yellow curve under "fair" */}
              <svg
                width={158 * S}
                height={26 * S}
                viewBox="0 0 158 26"
                style={{ position: "absolute", left: -6 * S, bottom: -10 * S, overflow: "visible" }}
              >
                <path
                  d="M 4 16 Q 78 6, 152 13"
                  fill="none"
                  stroke="#FFD60A"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="165"
                  strokeDashoffset={165 * (1 - underlineP)}
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Bottom Authentic iOS Notes Toolbar */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: `0 ${18 * S}px`,
            color: "#FFD60A",
            opacity: 0.85,
          }}
        >
          <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
            <circle cx="4" cy="6" r="1" fill="currentColor" /><circle cx="4" cy="12" r="1" fill="currentColor" /><circle cx="4" cy="18" r="1" fill="currentColor" />
          </svg>
          <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 8 (14.40s -> 16.80s): iOS AUDIO MESSAGE ("That don't mean / that I don't care")
 * Tall live waveform scrubber + frosted message bubble + bottom Play bar + blue Send ↑ button!
 */
export const Scene8AudioMessage: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 144f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const playP = easeRange(frame, [10, coreDur - 10], [0.1, 0.88], CURVES.cinematicEase);
  const sendIn = appleSpring(frame, fps, 82, "smooth");

  const camY = (1 - enterP) * 260;
  const camX = -exitP * 260;
  const camScale = 0.98 + easeRange(frame, [0, coreDur], [0, 0.06], CURVES.cinematicEase);

  const bars = Array.from({ length: 42 }, (_, i) => {
    const h = 0.2 + 0.8 * Math.abs(Math.sin(i * 0.48 + frame * 0.12) * Math.cos(i * 0.23));
    const lit = i / 42 <= playP;
    return { h, lit };
  });

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#32568A"
        midColor="#203963"
        bottomColor="#101E38"
        beamColor="rgba(182, 214, 255, 0.11)"
        beamShift={7.2}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: camX + drift.x, y: camY + drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${112 * S}px ${52 * S}px ${66 * S}px`,
        }}
      >
        {/* Top Audio Message Header + Tall Scrubbing Waveform */}
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 * S }}>
          <div style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 500, color: "rgba(255,255,255,0.74)" }}>
            Audio Message
          </div>
          <div style={{ width: "100%", height: 150 * S, display: "flex", flexDirection: "row", alignItems: "center", gap: 7 * S }}>
            {bars.map((b, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.round(16 + b.h * 130) * S}px`,
                  borderRadius: 99 * S,
                  background: b.lit ? "#FFFFFF" : "rgba(186, 216, 255, 0.34)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Center Frosted Audio Message Lyric Card */}
        <IosGlassBox
          S={S}
          radius={36}
          tint="rgba(255, 255, 255, 0.12)"
          borderAlpha={0.26}
          style={{
            width: "100%",
            padding: `${44 * S}px ${42 * S}px`,
            textAlign: "center",
            fontFamily: FONTS.sfDisplay,
            fontSize: 70 * S,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: -1.8 * S,
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={16} duration={14}>That don&apos;t mean</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={56} duration={14}>that I don&apos;t</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={92} duration={14}>care</LyricSpan>
          </div>
        </IosGlassBox>

        {/* Bottom Play Scrubber + Blue Send ↑ Circle */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(255, 255, 255, 0.12)"
          borderAlpha={0.22}
          style={{
            width: "100%",
            height: 86 * S,
            padding: `0 ${14 * S}px 0 ${24 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 24 * S,
          }}
        >
          <div style={{ width: 52 * S, height: 52 * S, borderRadius: "50%", background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={22 * S} height={22 * S} viewBox="0 0 24 24" fill="#FFFFFF">
              <polygon points="7 4 20 12 7 20 7 4" />
            </svg>
          </div>

          {/* Scrub Bar */}
          <div style={{ flex: 1, height: 6 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
            <div style={{ width: `${(playP * 100).toFixed(1)}%`, height: "100%", background: "#FFFFFF", borderRadius: 99 * S }} />
          </div>

          {/* Blue iMessage Send ↑ Circle */}
          <div
            style={{
              width: 58 * S,
              height: 58 * S,
              borderRadius: "50%",
              background: "#0A84FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0.25 + 0.75 * sendIn,
              transform: `scale(${0.82 + 0.18 * sendIn})`,
            }}
          >
            <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </div>
        </IosGlassBox>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 9 (16.80s -> 18.70s): APPLE MUSIC SPINNING 12" VINYL ("This one's dedicated")
 * Giant realistic spinning black vinyl with ruby-crimson label + frosted lyric ribbon + pink heart!
 */
export const Scene9SpinningVinyl: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 114f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const zoomP = easeRange(frame, [0, coreDur], [0, 1], CURVES.cinematicEase);
  const vinylRot = frame * 2.2;

  const camX = (1 - enterP) * 260 - exitP * 320;
  const camScale = 0.96 + zoomP * 0.08;

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#942D46"
        midColor="#611B2D"
        bottomColor="#2B0B14"
        beamColor="rgba(255, 200, 214, 0.10)"
        beamShift={8.4}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: camX + drift.x, y: drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${114 * S}px ${48 * S}px ${64 * S}px`,
        }}
      >
        <div style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 500, color: "rgba(255,255,255,0.74)" }}>
          Music
        </div>

        {/* Center Spinning 12" Matte Black Vinyl Disc + Frosted Glass Lyric Ribbon */}
        <div style={{ position: "relative", width: 760 * S, height: 760 * S, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              width: 720 * S,
              height: 720 * S,
              borderRadius: "50%",
              background:
                "repeating-radial-gradient(circle at center, #111114 0px, #111114 4px, #1D1D22 5.5px, #0E0E10 8px)",
              border: `${2 * S}px solid rgba(255,255,255,0.16)`,
              boxShadow: `0 ${28 * S}px ${76 * S}px rgba(0,0,0,0.58)`,
              transform: `rotate(${vinylRot}deg)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Subtle Natural Vinyl Specular Arc */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background:
                  "conic-gradient(from 30deg, transparent 0deg, rgba(255,255,255,0.12) 45deg, transparent 90deg, transparent 210deg, rgba(255,255,255,0.09) 250deg, transparent 300deg)",
              }}
            />
            {/* Ruby-Crimson Vinyl Center Label */}
            <div
              style={{
                width: 245 * S,
                height: 245 * S,
                borderRadius: "50%",
                background: "radial-gradient(circle at 40% 35%, #D13D61 0%, #9E2343 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 28 * S, height: 28 * S, borderRadius: "50%", background: "#14090D" }} />
            </div>
          </div>

          {/* Frosted Horizontal Glass Lyric Ribbon crossing the Spinning Record */}
          <IosGlassBox
            S={S}
            radius={30}
            tint="rgba(22, 16, 20, 0.56)"
            borderAlpha={0.28}
            style={{
              position: "absolute",
              width: 780 * S,
              padding: `${28 * S}px ${36 * S}px`,
              textAlign: "center",
              fontFamily: FONTS.sfDisplay,
              fontSize: 78 * S,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -2.0 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={10} duration={12}>This one&apos;s</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={38} duration={14}>dedicated</LyricSpan>
            </div>
          </IosGlassBox>

          {/* Crisp Crimson Heart on Lower Edge of Vinyl */}
          <div style={{ position: "absolute", bottom: 64 * S }}>
            <svg width={44 * S} height={44 * S} viewBox="0 0 24 24" fill="#FF375F">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <div style={{ height: 24 * S }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 10 (18.70s -> 21.00s): APPLE MUSIC "FOR YOU" FINALE ("to that girl / out there")
 * Centered rounded-square framed portrait of Baek Song-min holding pale flower (bsm_04.jpg!)
 * + editorial italic serif "out there" + Apple Music controls with heart filling pink + seamless loop!
 * Camouflaged Watermark #3: subtle "dreemotion" micro-tag inside the player chrome (ZERO TikTok bumper!)
 */
export const Scene10ForYouFinale: React.FC<SceneProps> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const endFade = easeRange(frame, [duration - 22, duration - 2], [1, 0], CURVES.cinematicEase);

  const cardIn = appleSpring(frame, fps, 4, "smooth");
  const heartFillP = easeRange(frame, [82, 98], [0, 1], CURVES.appleGlide);
  const heartColor = interpolateColors(heartFillP, [0, 1], ["rgba(255,255,255,0.68)", "#FF375F"]);

  const camX = (1 - enterP) * 280;
  const camScale = 0.98 + easeRange(frame, [0, duration], [0, 0.05], CURVES.cinematicEase);

  return (
    <AbsoluteFill style={{ opacity: enterP * endFade, overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#8D3B56"
        midColor="#5E233A"
        bottomColor="#280E1A"
        beamColor="rgba(255, 224, 236, 0.11)"
        beamShift={9.4}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: camX + drift.x, y: drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${112 * S}px ${56 * S}px ${60 * S}px`,
        }}
      >
        {/* Top Bar (For You ...) */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: FONTS.sfText,
            fontSize: 22 * S,
            fontWeight: 600,
            color: "rgba(255,255,255,0.78)",
          }}
        >
          <span style={{ opacity: 0.45, fontSize: 14 * S }}>{config.camouflagedTag}</span>
          <span>For You</span>
          <span>•••</span>
        </div>

        {/* Center Framed Rounded-Square Portrait of Baek Song-min holding flower! */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 * S }}>
          <IosGlassBox
            S={S}
            radius={34}
            tint="rgba(255, 255, 255, 0.14)"
            borderAlpha={0.30}
            style={{
              width: 440 * S,
              height: 455 * S,
              padding: 12 * S,
              transform: `scale(${0.92 + 0.08 * cardIn})`,
            }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 24 * S, overflow: "hidden" }}>
              <Img
                src={staticFile(config.photos.forYou)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%" }}
              />
            </div>
          </IosGlassBox>

          {/* Word-by-Word Lyrics ("to that girl" + editorial italic serif "out there"!) */}
          <div style={{ textAlign: "center", lineHeight: 1.12 }}>
            <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 66 * S, fontWeight: 700, letterSpacing: -1.6 * S }}>
              <LyricSpan frame={frame} startFrame={12} duration={14}>to that girl</LyricSpan>
            </div>
            <div style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 80 * S, fontWeight: 600, letterSpacing: -1.4 * S, marginTop: 2 * S }}>
              <LyricSpan frame={frame} startFrame={50} duration={14}>out</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={78} duration={14}>there</LyricSpan>
            </div>
          </div>
        </div>

        {/* Bottom Authentic Apple Music Transport Controls + Heart Filling Ruby Pink! */}
        <div
          style={{
            width: "88%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            color: "rgba(255,255,255,0.88)",
          }}
        >
          {/* AirPlay */}
          <svg width={30 * S} height={30 * S} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.72 }}>
            <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
            <polygon points="12 15 17 21 7 21 12 15" fill="currentColor" />
          </svg>
          {/* Rewind */}
          <svg width={40 * S} height={40 * S} viewBox="0 0 24 24" fill="currentColor">
            <polygon points="11 19 2 12 11 5 11 19" /><polygon points="22 19 13 12 22 5 22 19" />
          </svg>
          {/* Pause */}
          <svg width={46 * S} height={46 * S} viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" rx="1.5" /><rect x="14" y="4" width="4" height="16" rx="1.5" />
          </svg>
          {/* Forward */}
          <svg width={40 * S} height={40 * S} viewBox="0 0 24 24" fill="currentColor">
            <polygon points="13 19 22 12 13 5 13 19" /><polygon points="2 19 11 12 2 5 2 19" />
          </svg>
          {/* Favorite Heart smoothly filling ruby-pink! */}
          <svg
            width={34 * S}
            height={34 * S}
            viewBox="0 0 24 24"
            fill={heartFillP > 0.05 ? heartColor : "none"}
            stroke={heartColor}
            strokeWidth="2"
            style={{ transform: `scale(${1 + Math.sin(heartFillP * Math.PI) * 0.22})` }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

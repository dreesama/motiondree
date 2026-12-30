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
 * SCENE 1 (00.00s -> 01.95s): iOS FACETIME AUDIO ("All the love I'm giving")
 * Circular frosted portrait of Baek Song-min + word-by-word illumination + bottom FaceTime bar!
 */
export const Scene1FaceTime: React.FC<SceneProps> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 117f
  const introFade = easeRange(frame, [0, 12], [0, 1], CURVES.appleGlide);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const avatarIn = appleSpring(frame, fps, 2, "smooth");
  const camScale = 1.0 + easeRange(frame, [0, coreDur], [0, 0.05], CURVES.cinematicEase) + exitP * 0.05;
  const camY = -exitP * 260;

  return (
    <AbsoluteFill style={{ opacity: introFade * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#7A3A53"
        midColor="#532338"
        bottomColor="#28111C"
        beamColor="rgba(255, 226, 238, 0.10)"
        beamShift={0}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: drift.x, y: camY + drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${112 * S}px ${48 * S}px ${66 * S}px`,
        }}
      >
        {/* Header */}
        <div style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 500, color: "rgba(255,255,255,0.72)", letterSpacing: 0.3 * S }}>
          FaceTime Audio
        </div>

        {/* Center Circular Portrait + Word-by-Word Lyrics */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 * S }}>
          <div
            style={{
              width: 310 * S,
              height: 310 * S,
              borderRadius: "50%",
              padding: 10 * S,
              background: "rgba(255, 255, 255, 0.14)",
              border: `${1.5 * S}px solid rgba(255, 255, 255, 0.30)`,
              boxShadow: `0 ${20 * S}px ${56 * S}px rgba(0,0,0,0.34)`,
              transform: `scale(${0.92 + 0.08 * avatarIn})`,
            }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
              <Img
                src={staticFile(config.photos.facetime)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
              />
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.sfDisplay,
              fontSize: 68 * S,
              fontWeight: 700,
              lineHeight: 1.16,
              letterSpacing: -1.6 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={2} duration={12}>All</LyricSpan>{" "}
              <LyricSpan frame={frame} startFrame={24} duration={14}>the love</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={56} duration={16}>I&apos;m giving</LyricSpan>
            </div>
          </div>
        </div>

        {/* Bottom Authentic iOS FaceTime Control Dock */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(255, 255, 255, 0.12)"
          borderAlpha={0.22}
          style={{
            padding: `${16 * S}px ${26 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 28 * S,
          }}
        >
          {/* Mic */}
          <div style={{ width: 64 * S, height: 64 * S, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
          </div>
          {/* Video */}
          <div style={{ width: 64 * S, height: 64 * S, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 8-6 4 6 4V8Z" />
              <rect x="2" y="6" width="14" height="12" rx="2" />
            </svg>
          </div>
          {/* Speaker */}
          <div style={{ width: 64 * S, height: 64 * S, borderRadius: "50%", background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          </div>
          {/* End Call Red Pill */}
          <div style={{ width: 92 * S, height: 64 * S, borderRadius: 999 * S, background: "#FF3B30", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
            </svg>
          </div>
        </IosGlassBox>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 2 (01.95s -> 03.95s): iOS VOICE MEMOS ("Don't act like you don't know")
 * Live scrolling crimson waveform + ticking 00:00:53 + red Stop circle button!
 */
export const Scene2VoiceMemos: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 120f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const camY = (1 - enterP) * 260;
  const camX = -exitP * 260;
  const camScale = 1.0 + easeRange(frame, [10, coreDur], [0, 0.06], CURVES.cinematicEase);

  // 48 deterministic animated red audio waveform bars
  const bars = Array.from({ length: 48 }, (_, i) => {
    const wave =
      0.22 +
      0.78 *
        Math.abs(
          Math.sin(i * 0.42 + frame * 0.14) *
            Math.cos(i * 0.19 - frame * 0.08)
        );
    return wave;
  });

  const sec = 53 + Math.floor(frame / 60);

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#7A213F"
        midColor="#4E162B"
        bottomColor="#240A15"
        beamColor="rgba(255, 196, 214, 0.10)"
        beamShift={1.2}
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
          padding: `${108 * S}px ${48 * S}px ${64 * S}px`,
        }}
      >
        {/* Top Voice Memos Header + Live Waveform */}
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 * S }}>
          <div style={{ fontFamily: FONTS.sfText, fontSize: 21 * S, fontWeight: 500, color: "rgba(255,255,255,0.68)" }}>
            Voice Memos
          </div>
          <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 28 * S, fontWeight: 700, color: "#FFFFFF" }}>
            New Recording
          </div>
          <div style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, fontWeight: 600, color: "rgba(255,255,255,0.58)", fontVariantNumeric: "tabular-nums" }}>
            00:00:{String(sec).padStart(2, "0")}
          </div>

          {/* Crisp Animated Red Voice Memos Waveform */}
          <div
            style={{
              width: "100%",
              height: 155 * S,
              marginTop: 18 * S,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 6 * S,
              padding: `0 ${12 * S}px`,
            }}
          >
            {bars.map((v, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.round(14 + v * 135) * S}px`,
                  borderRadius: 99 * S,
                  background: i > 20 && i < 36 ? "#FF375F" : "rgba(255, 92, 122, 0.58)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Center Word-by-Word Lyrics */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONTS.sfDisplay,
            fontSize: 78 * S,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: -2.0 * S,
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={12} duration={14}>Don&apos;t act</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={38} duration={14}>like</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={62} duration={14}>you don&apos;t</LyricSpan>{" "}
            <LyricSpan frame={frame} startFrame={86} duration={14}>know</LyricSpan>
          </div>
        </div>

        {/* Bottom Authentic Voice Memos Stop Button Row */}
        <div style={{ width: "86%", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="14" y2="17" />
          </svg>

          {/* Outer White Ring + Red Stop Square */}
          <div
            style={{
              width: 112 * S,
              height: 112 * S,
              borderRadius: "50%",
              border: `${3.5 * S}px solid rgba(255,255,255,0.78)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 44 * S, height: 44 * S, borderRadius: 10 * S, background: "#FF3B30" }} />
          </div>

          <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 3 (03.95s -> 06.35s): iOS APPLE MAPS DIRECTIONS ("I was out there on the road")
 * Sinuous glowing cyan-blue route + moving location dot + floating Baek Song-min heart pin + 9 min 4.2 km Go bar!
 * Camouflaged Watermark #1: subtle "dreemotion st" road label on the map!
 */
export const Scene3AppleMaps: React.FC<SceneProps> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 144f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const routeP = easeRange(frame, [6, coreDur - 12], [0, 1], CURVES.cinematicEase);
  const pinIn = appleSpring(frame, fps, 14, "smooth");

  const camX = (1 - enterP) * 260;
  const camScale = 1.0 + easeRange(frame, [0, coreDur], [0, 0.04], CURVES.cinematicEase) + exitP * 0.12;

  // Exact cubic Bezier point on the 4-segment Apple Maps route so the blue dot rides 100% dead-center on the line!
  const segs: [[number, number], [number, number], [number, number], [number, number]][] = [
    [[40, 900], [180, 860], [260, 760], [410, 740]],
    [[410, 740], [560, 720], [620, 560], [460, 440]],
    [[460, 440], [310, 330], [230, 220], [420, 175]],
    [[420, 175], [580, 135], [760, 220], [960, 190]],
  ];
  const uTotal = Math.min(0.999, Math.max(0, routeP * 1.05)) * segs.length;
  const segIdx = Math.min(segs.length - 1, Math.floor(uTotal));
  const u = uTotal - segIdx;
  const [p0, p1, p2, p3] = segs[segIdx];
  const mt = 1 - u;
  const dotX = mt * mt * mt * p0[0] + 3 * mt * mt * u * p1[0] + 3 * mt * u * u * p2[0] + u * u * u * p3[0];
  const dotY = mt * mt * mt * p0[1] + 3 * mt * mt * u * p1[1] + 3 * mt * u * u * p2[1] + u * u * u * p3[1];

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#1C5A75"
        midColor="#123A52"
        bottomColor="#0A2233"
        beamColor="rgba(164, 228, 255, 0.10)"
        beamShift={2.4}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: camX + drift.x, y: drift.y, scale: camScale, perspective: 1600 },
            S
          ),
        }}
      >
        {/* Crisp Vector Apple Maps Grid + Glowing Sinuous Route Curve */}
        <svg
          width={1080 * S}
          height={1080 * S}
          viewBox="0 0 1080 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Subtle Architectural City Blocks */}
          <g fill="rgba(255,255,255,0.04)" stroke="rgba(128,206,245,0.10)" strokeWidth="2">
            <rect x="60" y="160" width="210" height="170" rx="18" />
            <rect x="310" y="140" width="240" height="150" rx="18" />
            <rect x="610" y="170" width="380" height="180" rx="18" />
            <rect x="80" y="420" width="250" height="220" rx="18" />
            <rect x="380" y="380" width="280" height="210" rx="18" />
            <rect x="720" y="440" width="270" height="260" rx="18" />
            <rect x="110" y="720" width="260" height="200" rx="18" />
            <rect x="440" y="700" width="320" height="210" rx="18" />
          </g>

          {/* Animated Sinuous Apple Maps Blue Route Path */}
          <path
            d="M 40 900 C 180 860, 260 760, 410 740 C 560 720, 620 560, 460 440 C 310 330, 230 220, 420 175 C 580 135, 760 220, 960 190"
            fill="none"
            stroke="rgba(56, 182, 255, 0.28)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 40 900 C 180 860, 260 760, 410 740 C 560 720, 620 560, 460 440 C 310 330, 230 220, 420 175 C 580 135, 760 220, 960 190"
            fill="none"
            stroke="#38B6FF"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="1650"
            strokeDashoffset={1650 * (1 - Math.min(1, routeP * 1.15))}
          />

          {/* Live Blue User Location Dot */}
          <circle cx={dotX} cy={dotY} r="26" fill="rgba(56, 182, 255, 0.28)" />
          <circle cx={dotX} cy={dotY} r="13" fill="#38B6FF" stroke="#FFFFFF" strokeWidth="4" />
        </svg>

        {/* Top Bar (< Directions ...) */}
        <div
          style={{
            position: "absolute",
            top: 108 * S,
            left: 48 * S,
            right: 48 * S,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: FONTS.sfText,
            fontSize: 22 * S,
            fontWeight: 600,
            color: "rgba(255,255,255,0.82)",
          }}
        >
          <span>‹</span>
          <span>Directions</span>
          <span>•••</span>
        </div>

        {/* Camouflaged Watermark #1: Native Apple Maps Street Name Pill */}
        <div
          style={{
            position: "absolute",
            left: 112 * S,
            top: 235 * S,
            padding: `${5 * S}px ${14 * S}px`,
            borderRadius: 999 * S,
            background: "rgba(12, 34, 48, 0.56)",
            border: `${1 * S}px solid rgba(255,255,255,0.14)`,
            fontFamily: FONTS.sfText,
            fontSize: 13 * S,
            fontWeight: 600,
            color: "rgba(216, 240, 255, 0.58)",
          }}
        >
          {config.camouflagedTag} rd
        </div>

        {/* Left Frosted Lyric Bubble ("I was out there on the road") */}
        <IosGlassBox
          S={S}
          radius={34}
          tint="rgba(16, 40, 56, 0.58)"
          borderAlpha={0.26}
          style={{
            position: "absolute",
            left: 64 * S,
            top: 370 * S,
            width: 500 * S,
            padding: `${38 * S}px ${36 * S}px`,
            textAlign: "center",
            fontFamily: FONTS.sfDisplay,
            fontSize: 58 * S,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: -1.4 * S,
          }}
        >
          <div>
            <LyricSpan frame={frame} startFrame={16} duration={14}>I was</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={46} duration={14}>out there</LyricSpan>
          </div>
          <div>
            <LyricSpan frame={frame} startFrame={82} duration={14}>on the road</LyricSpan>
          </div>
        </IosGlassBox>

        {/* Right Floating Framed Photo Pin of Baek Song-min + Crisp Red Heart Badge! */}
        <div
          style={{
            position: "absolute",
            right: 64 * S,
            top: 310 * S,
            opacity: pinIn,
            transform: `translateY(${(1 - pinIn) * 40 * S}px) scale(${0.92 + 0.08 * pinIn})`,
          }}
        >
          <IosGlassBox
            S={S}
            radius={30}
            tint="rgba(255, 255, 255, 0.16)"
            borderAlpha={0.34}
            style={{ width: 390 * S, height: 470 * S, padding: 12 * S, position: "relative" }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 21 * S, overflow: "hidden" }}>
              <Img
                src={staticFile(config.photos.mapsPin)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
              />
            </div>
            {/* Crisp Apple Maps Heart Pin Badge on Bottom Edge */}
            <div
              style={{
                position: "absolute",
                bottom: -18 * S,
                left: "50%",
                transform: "translateX(-50%)",
                width: 44 * S,
                height: 44 * S,
                borderRadius: "50%",
                background: "#FFFFFF",
                boxShadow: `0 ${6 * S}px ${18 * S}px rgba(0,0,0,0.34)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={22 * S} height={22 * S} viewBox="0 0 24 24" fill="#FF375F">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </IosGlassBox>
        </div>

        {/* Bottom Authentic Apple Maps ETA Bar (9 min | 4.2 km | Go) */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(16, 40, 56, 0.64)"
          borderAlpha={0.24}
          style={{
            position: "absolute",
            left: "50%",
            bottom: 66 * S,
            transform: "translateX(-50%)",
            width: 610 * S,
            height: 82 * S,
            padding: `0 ${14 * S}px 0 ${36 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 28 * S, fontWeight: 700, color: "#FFFFFF" }}>
            9 min
          </span>
          <span style={{ fontFamily: FONTS.sfText, fontSize: 26 * S, fontWeight: 500, color: "rgba(255,255,255,0.68)" }}>
            4.2 km
          </span>
          <div
            style={{
              padding: `${14 * S}px ${44 * S}px`,
              borderRadius: 999 * S,
              background: "#30D158",
              fontFamily: FONTS.sfDisplay,
              fontSize: 26 * S,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Go
          </div>
        </IosGlassBox>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 4 (06.35s -> 08.35s): iOS DRIVING FOCUS SPEEDOMETER ("Life out of control")
 * Radial speedometer sweeping smoothly 37 -> 120 km/h with redline ticks + push-in zoom + Focus pill!
 */
export const Scene4DrivingSpeed: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 120f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  // Speedometer accelerates smoothly from 37 -> 120 km/h!
  const speedP = easeRange(frame, [6, 92], [0, 1], CURVES.cinematicEase);
  const kmh = Math.round(37 + speedP * 83);

  // Smooth zoom push-in around 7.4s -> gently pulls back for Focus pill & slide exit
  const zoomIn = Math.sin(easeRange(frame, [10, coreDur - 8], [0, Math.PI], CURVES.cinematicEase)) * 0.14;
  const camScale = 0.94 + enterP * 0.06 + zoomIn;
  const camY = -exitP * 260;

  // 42 radial speedometer ticks along a 240-degree arc (-210deg to +30deg)
  const tickCount = 42;
  const activeTicks = Math.round(speedP * tickCount);

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#214E78"
        midColor="#153254"
        bottomColor="#0A192E"
        beamColor="rgba(160, 214, 255, 0.11)"
        beamShift={3.4}
      />

      <AbsoluteFill
        style={{
          transform: cameraTransform(
            { x: drift.x, y: camY + drift.y, scale: camScale, perspective: 1600 },
            S
          ),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${112 * S}px ${48 * S}px ${66 * S}px`,
        }}
      >
        <div style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 500, color: "rgba(255,255,255,0.72)" }}>
          Driving
        </div>

        {/* Center Radial Speedometer Gauge + Lyrics */}
        <div style={{ position: "relative", width: 780 * S, height: 680 * S, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <svg
            width={780 * S}
            height={780 * S}
            viewBox="0 0 780 780"
            style={{ position: "absolute", top: -30 * S, left: 0 }}
          >
            {Array.from({ length: tickCount }, (_, i) => {
              const frac = i / (tickCount - 1);
              const angleDeg = -210 + frac * 240;
              const rad = (angleDeg * Math.PI) / 180;
              const isMajor = i % 5 === 0;
              const isActive = i <= activeTicks;
              const isRedline = i >= tickCount - 8;
              const rOut = 330;
              const rIn = isMajor ? 286 : 302;
              const x1 = 390 + Math.cos(rad) * rIn;
              const y1 = 390 + Math.sin(rad) * rIn;
              const x2 = 390 + Math.cos(rad) * rOut;
              const y2 = 390 + Math.sin(rad) * rOut;

              let stroke = "rgba(255, 255, 255, 0.16)";
              if (isActive) stroke = isRedline ? "#FF453A" : "#64D2FF";

              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={isMajor ? 6 : 3.5}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          {/* Numeric Speed Readout */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -24 * S }}>
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 108 * S,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.0,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: -3 * S,
              }}
            >
              {kmh}
            </div>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 24 * S, fontWeight: 500, color: "rgba(255,255,255,0.62)", marginTop: 4 * S }}>
              km/h
            </div>
          </div>

          {/* Center Lyrics ("Life out of control") */}
          <div
            style={{
              textAlign: "center",
              fontFamily: FONTS.sfDisplay,
              fontSize: 74 * S,
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: -1.8 * S,
              marginTop: 26 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={16} duration={14}>Life out of</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={54} duration={16}>control</LyricSpan>
            </div>
          </div>
        </div>

        {/* Bottom iOS Focus Pill */}
        <IosGlassBox
          S={S}
          radius={999}
          tint="rgba(255, 255, 255, 0.12)"
          borderAlpha={0.22}
          style={{
            padding: `${16 * S}px ${42 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 12 * S,
          }}
        >
          <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 26 * S, fontWeight: 600, color: "#FFFFFF" }}>
            Focus
          </span>
        </IosGlassBox>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * SCENE 5 (08.35s -> 10.25s): iOS CONTACTS CARD ("She became a victim")
 * Frosted glass card with Baek Song-min portrait on left + lyrics on right + [message] [video] [favorite] buttons!
 */
export const Scene5Contacts: React.FC<SceneProps> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getSquareScale(width, height);
  const drift = cameraDrift(frame, 0.35);

  const coreDur = duration - DEDICATED_XOVER; // 114f
  const enterP = easeRange(frame, [0, DEDICATED_XOVER], [0, 1], SLIDE_EASE);
  const exitP = easeRange(frame, [coreDur, duration], [0, 1], SLIDE_EASE);

  const cardIn = appleSpring(frame, fps, 4, "smooth");
  const camY = (1 - enterP) * 260;
  const camX = -exitP * 260;
  const camScale = 1.0 + easeRange(frame, [0, coreDur], [0, 0.05], CURVES.cinematicEase);

  return (
    <AbsoluteFill style={{ opacity: enterP * (1 - exitP), overflow: "hidden" }}>
      <AppleMoodBackdrop
        S={S}
        topColor="#844A5E"
        midColor="#5B2D3F"
        bottomColor="#2E1520"
        beamColor="rgba(255, 224, 234, 0.10)"
        beamShift={4.4}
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
          padding: `${112 * S}px ${56 * S}px ${68 * S}px`,
        }}
      >
        {/* Top Bar (< Contacts ...) */}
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
          <span>‹</span>
          <span>Contacts</span>
          <span>•••</span>
        </div>

        {/* Center iOS Contacts Frosted Card */}
        <IosGlassBox
          S={S}
          radius={40}
          tint="rgba(255, 255, 255, 0.13)"
          borderAlpha={0.28}
          style={{
            width: "100%",
            padding: `${32 * S}px ${36 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 42 * S,
            transform: `scale(${0.94 + 0.06 * cardIn})`,
          }}
        >
          {/* Left Framed Portrait */}
          <div
            style={{
              width: 390 * S,
              height: 455 * S,
              borderRadius: 28 * S,
              overflow: "hidden",
              border: `${1.5 * S}px solid rgba(255,255,255,0.28)`,
              flexShrink: 0,
              boxShadow: `0 ${18 * S}px ${44 * S}px rgba(0,0,0,0.34)`,
            }}
          >
            <Img
              src={staticFile(config.photos.contacts)}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
            />
          </div>

          {/* Right Lyrics ("She / became / a victim") */}
          <div
            style={{
              flex: 1,
              fontFamily: FONTS.sfDisplay,
              fontSize: 70 * S,
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: -1.8 * S,
            }}
          >
            <div>
              <LyricSpan frame={frame} startFrame={10} duration={12}>She</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={34} duration={14}>became</LyricSpan>
            </div>
            <div>
              <LyricSpan frame={frame} startFrame={62} duration={16}>a victim</LyricSpan>
            </div>
          </div>
        </IosGlassBox>

        {/* Bottom 3 Authentic iOS Contact Action Pills */}
        <div style={{ width: "100%", display: "flex", flexDirection: "row", gap: 22 * S }}>
          {[
            { label: "message", icon: "msg" },
            { label: "video", icon: "vid" },
            { label: "favorite", icon: "fav" },
          ].map((btn) => (
            <IosGlassBox
              key={btn.label}
              S={S}
              radius={24}
              tint="rgba(255, 255, 255, 0.12)"
              borderAlpha={0.22}
              style={{
                flex: 1,
                height: 112 * S,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8 * S,
              }}
            >
              {btn.icon === "msg" && (
                <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              )}
              {btn.icon === "vid" && (
                <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 8-6 4 6 4V8Z" />
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                </svg>
              )}
              {btn.icon === "fav" && (
                <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="#FF375F">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              )}
              <span style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, fontWeight: 500, color: "rgba(255,255,255,0.84)" }}>
                {btn.label}
              </span>
            </IosGlassBox>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

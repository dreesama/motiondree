import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LomlConfig, LOML_MORPH } from "./config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../../lib/motion";
import {
  FramedMemoryCard,
  getScale,
  LiquidGlass,
} from "../../components/AppleUI";
import { AppleLiquidSilkWebGL } from "../../components/ThreeBackdrop";

interface Scene1Props {
  config: LomlConfig;
  duration: number;
}

export const Scene1AppleNotes: React.FC<Scene1Props> = ({ config, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.6);

  const coreDur = duration - LOML_MORPH; // 360f = 6.00s
  // Exact vocal sync:
  // 01.50s (90f): "I said, I don't mind" starts typing!
  // 03.75s (225f): "it takes time" iMessage bubble morphs from typing dots!
  // 05.55s (333f) -> 06.35s (382f): Creative 3D flip-and-zoom morph straight into 3D Apple Maps!
  const tMorphStart = coreDur - 24;

  const loopIn = easeRange(frame, [0, 20], [0, 1], CURVES.appleGlide);
  const morphOut = easeRange(frame, [tMorphStart, duration], [0, 1], CURVES.expoInOut);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  // Smooth 3D keynote camera arc -> dives into the Liquid Glass Note as it morphs into 3D Apple Maps!
  const entryScale = easeRange(frame, [0, 36], [1.06, 1.0], CURVES.appleGlide);
  const gentlePush = easeRange(frame, [30, tMorphStart], [0, 0.06], CURVES.cinematicEase);
  const camScale = entryScale + gentlePush + morphOut * 0.55;
  const camRx = easeRange(frame, [0, 38], [5, 0], CURVES.appleGlide) + morphOut * 18;
  const camRy = easeRange(frame, [0, 38], [-6, 1.5], CURVES.appleGlide) + morphOut * -14;
  const camY = -morphOut * 85;
  const morphBlur = morphOut * 8;

  // Live typing synced to "I said, I don't mind" (01.35s -> 03.20s = f=81 -> f=192)
  const fullTyped = config.lyrics.s1Line1;
  const charsShown = Math.floor(
    interpolate(frame, [78, 188], [0, fullTyped.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = fullTyped.slice(0, charsShown);
  const caretOn = Math.floor(frame / 15) % 2 === 0 || charsShown < fullTyped.length;

  // Framed Polaroids glide softly into place
  const p1In = appleSpring(frame, fps, 14, "smooth");
  const p2In = appleSpring(frame, fps, 34, "smooth");

  // Liquid Glass iMessage pill enters at 03.2s (192f) with "..." -> morphs to "it takes time" at exact 03.75s (225f)!
  const msgIn = appleSpring(frame, fps, 192, "smooth");
  const msgReveal = easeRange(frame, [220, 236], [0, 1], CURVES.expoInOut);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#DCE4F0",
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* Authentic iOS 26 / MacBook Pro M5 Pearl-Alpine Liquid Silk Wallpaper */}
      <AppleLiquidSilkWebGL
        palette={["#CFD9E8", "#E6ECF5", "#BFCDE3", "#FFF8EE"]}
        timeOffset={0}
      />

      {/* 3D Camera Stage */}
      <AbsoluteFill
        style={{
          opacity: loopIn,
          transform: cameraTransform(
            {
              x: drift.x,
              y: camY + drift.y,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.45,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: morphBlur > 0.2 ? `blur(${morphBlur * S}px)` : undefined,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Main Floating iOS 26 Liquid Glass Notes Window */}
        <LiquidGlass
          S={S}
          radius={36}
          blur={50}
          style={{
            width: 1180 * S,
            height: 760 * S,
            marginTop: 46 * S,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Glass Window Header Bar */}
          <div
            style={{
              height: 54 * S,
              borderBottom: `${1 * S}px solid rgba(255,255,255,0.52)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${26 * S}px`,
            }}
          >
            <div style={{ display: "flex", gap: 9 * S }}>
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                <div key={c} style={{ width: 13 * S, height: 13 * S, borderRadius: "50%", background: c }} />
              ))}
            </div>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, fontWeight: 600, color: "rgba(20,26,38,0.62)" }}>
              Notes — {config.dateStamp}
            </div>
            <div style={{ fontFamily: FONTS.sfText, fontSize: 13 * S, fontWeight: 600, color: "rgba(20,26,38,0.38)" }}>
              iCloud
            </div>
          </div>

          {/* Content Grid: Left Typography + Right Framed Polaroid Memories */}
          <div style={{ flex: 1, display: "flex", padding: `${42 * S}px ${52 * S}px`, gap: 44 * S, alignItems: "center" }}>
            {/* Left Column: Live Keystroke Lyric + iMessage Liquid Glass Bubble */}
            <div style={{ flex: 1.05, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26 * S }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8 * S,
                  alignSelf: "flex-start",
                  padding: `${6 * S}px ${14 * S}px`,
                  borderRadius: 999 * S,
                  background: "rgba(255,255,255,0.58)",
                  border: `${1 * S}px solid rgba(255,255,255,0.85)`,
                  fontFamily: FONTS.sfText,
                  fontSize: 13 * S,
                  fontWeight: 700,
                  letterSpacing: 1.2 * S,
                  color: "rgba(20,26,38,0.68)",
                }}
              >
                <span>NOTE · 01</span>
                <span style={{ opacity: 0.4 }}>•</span>
                <span>{config.trackTitle.toUpperCase()}</span>
              </div>

              {/* Typed Lyric Line ("I said, I don't mind") */}
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 82 * S,
                  fontWeight: 600,
                  color: "#141822",
                  letterSpacing: -2.2 * S,
                  lineHeight: 1.04,
                  minHeight: 175 * S,
                }}
              >
                <span>{typedText}</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 4 * S,
                    height: 68 * S,
                    background: config.accentBlue,
                    marginLeft: 5 * S,
                    borderRadius: 3 * S,
                    verticalAlign: "middle",
                    opacity: caretOn ? 1 : 0,
                  }}
                />
              </div>

              {/* iOS 26 Liquid Glass iMessage Pill ("..." -> "it takes time" on exact 03.75s beat!) */}
              <div
                style={{
                  opacity: msgIn,
                  transform: `translateY(${(1 - msgIn) * 32 * S}px) scale(${0.92 + 0.08 * msgIn})`,
                  alignSelf: "flex-start",
                }}
              >
                <LiquidGlass
                  S={S}
                  radius={28}
                  blur={38}
                  siriAura={msgReveal > 0.4}
                  style={{
                    padding: `${16 * S}px ${28 * S}px`,
                    display: "flex",
                    alignItems: "center",
                    gap: 16 * S,
                  }}
                >
                  <div style={{ width: 42 * S, height: 42 * S, borderRadius: "50%", overflow: "hidden", border: `${2 * S}px solid #FFFFFF` }}>
                    <Img src={staticFile(config.photos.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  {msgReveal < 0.45 ? (
                    <div style={{ display: "flex", gap: 6 * S, padding: `${8 * S}px ${6 * S}px` }}>
                      {[0, 1, 2].map((d) => (
                        <div
                          key={d}
                          style={{
                            width: 9 * S,
                            height: 9 * S,
                            borderRadius: "50%",
                            background: "#1B2230",
                            opacity: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.36 + d * 1.1)),
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        fontFamily: FONTS.sfDisplay,
                        fontSize: 32 * S,
                        fontWeight: 700,
                        color: "#141822",
                        letterSpacing: -0.6 * S,
                        opacity: interpolate(msgReveal, [0.45, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                      }}
                    >
                      {config.lyrics.s1Line2}
                    </div>
                  )}
                </LiquidGlass>
              </div>
            </div>

            {/* Right Column: Overlapping Tactile Framed Polaroids (NEVER raw full-bleed photos!) */}
            <div style={{ flex: 0.95, position: "relative", height: 540 * S }}>
              <FramedMemoryCard
                S={S}
                src={config.photos.notesPhotoA}
                width={360}
                height={340}
                variant="polaroid"
                caption="35mm · stillness"
                style={{
                  position: "absolute",
                  left: 0,
                  top: 22 * S,
                  opacity: p1In,
                  transform: `rotate(${-6 + (1 - p1In) * -8}deg) translateY(${(1 - p1In) * 40 * S}px)`,
                }}
              />
              <FramedMemoryCard
                S={S}
                src={config.photos.notesPhotoB}
                width={330}
                height={400}
                variant="polaroid"
                caption="01:18"
                microTag="f/1.4"
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  opacity: p2In,
                  transform: `rotate(${5.5 + (1 - p2In) * 8}deg) translateY(${(1 - p2In) * 50 * S}px)`,
                }}
              />
            </div>
          </div>
        </LiquidGlass>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

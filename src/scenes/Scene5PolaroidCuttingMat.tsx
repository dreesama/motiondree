import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CycleLyrics, MotionStudioConfig, XOVER } from "../config";
import {
  appleSpring,
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../lib/motion";
import { AppleGlass, getScale } from "../components/AppleUI";

interface Scene5Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

const PolaroidFrame: React.FC<{
  S: number;
  src: string;
  width: number;
  height: number;
  style?: React.CSSProperties;
}> = ({ S, src, width, height, style }) => (
  <div
    style={{
      width: width * S,
      height: height * S,
      background: "#FAF9F5",
      padding: `${18 * S}px ${18 * S}px ${56 * S}px ${18 * S}px`,
      borderRadius: 6 * S,
      boxShadow: `0 ${26 * S}px ${65 * S}px rgba(0, 0, 0, 0.54), 0 ${4 * S}px ${14 * S}px rgba(0, 0, 0, 0.28)`,
      position: "absolute",
      ...style,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#1A1A1E",
        borderRadius: 2 * S,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 20%",
          filter: "contrast(1.04) saturate(1.05)",
        }}
      />
    </div>
  </div>
);

export const Scene5PolaroidCuttingMat: React.FC<Scene5Props> = ({
  config,
  lyrics,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.7);

  const coreDur = duration - XOVER;
  const tExitStart = coreDur - 12;

  // Silky overlapping entry & exit
  const entryFade = easeRange(frame, [0, XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Smooth ramped negative film pulse on entry (instead of abrupt hard-step snap!)
  const negAmount = easeRange(frame, [6, 18], [1, 0], CURVES.appleGlide);

  // 3 Polaroids settle organically onto the emerald cutting mat
  const p1In = appleSpring(frame, fps, 2, "smooth");
  const p2In = appleSpring(frame, fps, 7, "smooth");
  const p3In = appleSpring(frame, fps, 12, "smooth");

  // Hero center White Lyric Polaroid glides down smoothly
  const cardIn = appleSpring(frame, fps, 16, "smooth");
  const cardScale = interpolate(cardIn, [0, 1], [1.32, 1.0]);
  const cardOpacity = interpolate(cardIn, [0, 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Silky 3D aerial camera swoop across the Polaroid collage
  const swoopP = easeRange(frame, [34, coreDur + 4], [0, 1], CURVES.appleGlide);
  const camScale =
    easeRange(frame, [0, 26], [1.12, 1.0], CURVES.appleGlide) + swoopP * 0.42;
  const camX = swoopP * 105;
  const camY = swoopP * 14;
  const camRz = interpolate(swoopP, [0, 1], [-1.5, 4.2]);
  const camRx = interpolate(swoopP, [0, 1], [4.5, -1.5]);
  const camRy = interpolate(swoopP, [0, 1], [-2.5, 3.5]);

  // Smooth white-bloom dissolve into Scene 6's bright Radial Wheel
  const whiteExit = easeRange(frame, [tExitStart, coreDur + 4], [0, 0.85], CURVES.appleGlide);

  const chromeIn = appleSpring(frame, fps, 16, "smooth");

  const pPhotos = config.photos.polaroids;
  const p0 = pPhotos[0] ?? config.photos.swissPortraitA;
  const p1 = pPhotos[1] ?? config.photos.swissPortraitB;
  const p2 = pPhotos[2] ?? config.photos.swissPortraitC;

  const gridMajor = 72 * S;
  const gridMinor = 18 * S;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: config.cuttingMatColor,
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <AbsoluteFill
        style={{
          filter:
            negAmount > 0.02
              ? `invert(${negAmount.toFixed(3)}) hue-rotate(${(negAmount * 185).toFixed(1)}deg) contrast(${(1 + negAmount * 0.14).toFixed(3)})`
              : undefined,
          transform: cameraTransform(
            {
              x: camX + drift.x,
              y: camY + drift.y,
              rx: camRx,
              ry: camRy,
              rz: camRz + drift.rz * 0.65,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
        }}
      >
        {/* Architectural Self-Healing Cutting Mat Grid */}
        <div
          style={{
            position: "absolute",
            inset: -440 * S,
            backgroundColor: config.cuttingMatColor,
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.16) ${1.2 * S}px, transparent ${1.2 * S}px),
              linear-gradient(to bottom, rgba(255,255,255,0.16) ${1.2 * S}px, transparent ${1.2 * S}px),
              linear-gradient(to right, rgba(255,255,255,0.05) ${0.8 * S}px, transparent ${0.8 * S}px),
              linear-gradient(to bottom, rgba(255,255,255,0.05) ${0.8 * S}px, transparent ${0.8 * S}px)
            `,
            backgroundSize: `${gridMajor}px ${gridMajor}px, ${gridMajor}px ${gridMajor}px, ${gridMinor}px ${gridMinor}px, ${gridMinor}px ${gridMinor}px`,
            transform: "rotate(-10deg)",
          }}
        />

        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 75% 75% at 50% 48%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.45) 100%)",
          }}
        />

        <PolaroidFrame
          S={S}
          src={p0}
          width={420}
          height={490}
          style={{
            left: 255 * S,
            top: 86 * S,
            transform: `rotate(${-14 + (1 - p1In) * -10}deg) scale(${0.86 + 0.14 * p1In}) translateY(${(1 - p1In) * -70 * S}px)`,
            opacity: p1In,
          }}
        />

        <PolaroidFrame
          S={S}
          src={p1}
          width={410}
          height={480}
          style={{
            right: 220 * S,
            top: 235 * S,
            transform: `rotate(${15 + (1 - p2In) * 10}deg) scale(${0.86 + 0.14 * p2In}) translateX(${(1 - p2In) * 85 * S}px)`,
            opacity: p2In,
          }}
        />

        <PolaroidFrame
          S={S}
          src={p2}
          width={410}
          height={470}
          style={{
            left: 240 * S,
            bottom: 70 * S,
            transform: `rotate(${-18 + (1 - p3In) * -8}deg) scale(${0.86 + 0.14 * p3In}) translateY(${(1 - p3In) * 70 * S}px)`,
            opacity: p3In,
          }}
        />

        {/* Hero Center Square Lyric Polaroid */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 530 * S,
            height: 540 * S,
            marginLeft: -265 * S,
            marginTop: -260 * S,
            background: "#F9F9F7",
            borderRadius: 8 * S,
            padding: `${46 * S}px ${44 * S}px`,
            boxShadow: `0 ${42 * S}px ${110 * S}px rgba(0, 0, 0, 0.62), 0 ${8 * S}px ${24 * S}px rgba(0, 0, 0, 0.34)`,
            transform: `rotate(${cycle === 1 ? -5.5 : -4.2}deg) scale(${cardScale})`,
            opacity: cardOpacity,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {lyrics.polaroidLines.map((line, i) => {
            const lineP = appleSpring(frame, fps, 20 + i * 7, "smooth");
            const hlWord = lyrics.polaroidHighlightWord;
            const hasHighlight = hlWord && line.toLowerCase().includes(hlWord.toLowerCase());

            // Vivid Apple-editorial highlight sweep right on the 12s / 32s beat!
            const hlSweep = easeRange(frame, [84, 108], [0, 1], CURVES.expoInOut);
            const hlBounce = appleSpring(frame, fps, 88, "bouncy");

            if (hasHighlight) {
              const idx = line.toLowerCase().indexOf(hlWord.toLowerCase());
              const before = line.slice(0, idx);
              const match = line.slice(idx, idx + hlWord.length);
              const after = line.slice(idx + hlWord.length);

              return (
                <div
                  key={i}
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 94 * S,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    letterSpacing: -4.2 * S,
                    color: "#0C0C0E",
                    opacity: lineP,
                    transform: `translateY(${(1 - lineP) * 24 * S}px)`,
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    whiteSpace: "pre",
                  }}
                >
                  <span>{before}</span>
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      padding: `${2 * S}px ${14 * S}px ${6 * S}px ${12 * S}px`,
                      marginLeft: -4 * S,
                      transform: `scale(${1 + 0.055 * hlBounce * Math.sin(Math.min(1, hlSweep) * Math.PI * 0.5)})`,
                      transformOrigin: "left center",
                    }}
                  >
                    {/* Animated Apple Music Crimson Highlighter Pill Sweep */}
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 6 * S,
                        bottom: 4 * S,
                        width: `${hlSweep * 100}%`,
                        borderRadius: 16 * S,
                        background: `linear-gradient(125deg, #FF3B5C 0%, ${config.accentColor} 100%)`,
                        boxShadow:
                          hlSweep > 0.2
                            ? `0 ${10 * S}px ${30 * S}px rgba(250, 35, 59, ${0.42 * hlSweep})`
                            : undefined,
                        zIndex: 0,
                      }}
                    />
                    <span
                      style={{
                        position: "relative",
                        zIndex: 1,
                        color: hlSweep > 0.45 ? "#FFFFFF" : "#0C0C0E",
                      }}
                    >
                      {match}
                    </span>
                  </span>
                  <span>{after}</span>
                </div>
              );
            }

            return (
              <div
                key={i}
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 94 * S,
                  fontWeight: 700,
                  lineHeight: 0.94,
                  letterSpacing: -4.2 * S,
                  color: "#0C0C0E",
                  opacity: lineP,
                  transform: `translateY(${(1 - lineP) * 24 * S}px)`,
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Floating iOS Story Glass Chrome */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: chromeIn,
          transform: `scale(${0.96 + 0.04 * chromeIn})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 40 * S,
            left: 44 * S,
            right: 44 * S,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <AppleGlass
            S={S}
            radius={999}
            blur={24}
            tint="rgba(18, 22, 22, 0.55)"
            borderAlpha={0.22}
            style={{ width: 72 * S, height: 72 * S, display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width={30 * S} height={30 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </AppleGlass>

          <div style={{ display: "flex", gap: 14 * S }}>
            {[
              <span key="aa" style={{ fontFamily: FONTS.sfDisplay, fontSize: 28 * S, fontWeight: 700, color: "#FFF" }}>Aa</span>,
              <svg key="sm" width={30 * S} height={30 * S} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.1">
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2" strokeLinecap="round" />
                <circle cx="9.2" cy="10" r="1" fill="#FFF" />
                <circle cx="14.8" cy="10" r="1" fill="#FFF" />
              </svg>,
              <svg key="mu" width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>,
              <svg key="sp" width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="#FFF">
                <path d="M12 2l2.1 6.3L20.5 10l-6.4 1.7L12 18l-2.1-6.3L3.5 10l6.4-1.7L12 2z" />
              </svg>,
              <svg key="mo" width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="#FFF">
                <circle cx="6" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="18" cy="12" r="2" />
              </svg>,
            ].map((icon, idx) => (
              <AppleGlass
                key={idx}
                S={S}
                radius={999}
                blur={24}
                tint="rgba(18, 22, 22, 0.55)"
                borderAlpha={0.22}
                style={{ width: 72 * S, height: 72 * S, display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                {icon}
              </AppleGlass>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 42 * S,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 20 * S,
          }}
        >
          <AppleGlass
            S={S}
            radius={999}
            blur={28}
            tint="rgba(18, 22, 22, 0.62)"
            borderAlpha={0.24}
            style={{ height: 72 * S, padding: `0 ${28 * S}px 0 ${14 * S}px`, display: "flex", alignItems: "center", gap: 14 * S }}
          >
            <div style={{ width: 46 * S, height: 46 * S, borderRadius: "50%", overflow: "hidden", border: `${2 * S}px solid #FFFFFF` }}>
              <Img src={staticFile(config.photos.profileAvatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 600, color: "#FFFFFF" }}>Your Story</span>
          </AppleGlass>

          <AppleGlass
            S={S}
            radius={999}
            blur={28}
            tint="rgba(18, 22, 22, 0.62)"
            borderAlpha={0.24}
            style={{ height: 72 * S, padding: `0 ${28 * S}px 0 ${14 * S}px`, display: "flex", alignItems: "center", gap: 14 * S }}
          >
            <div style={{ width: 44 * S, height: 44 * S, borderRadius: "50%", background: "#26C853", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={22 * S} height={22 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8l-5.6 2.9 1.1-6.2L3 9.1l6.2-.9L12 2.5z" />
              </svg>
            </div>
            <span style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 600, color: "#FFFFFF" }}>Close Friends</span>
          </AppleGlass>

          <div
            style={{
              width: 72 * S,
              height: 72 * S,
              borderRadius: "50%",
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 ${10 * S}px ${28 * S}px rgba(0,0,0,0.36)`,
            }}
          >
            <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="#0B0B0D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>
      </AbsoluteFill>

      {whiteExit > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: whiteExit }} />
      )}
    </AbsoluteFill>
  );
};

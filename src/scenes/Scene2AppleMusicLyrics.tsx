import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CycleLyrics, MotionStudioConfig, XOVER } from "../config";
import {
  cameraDrift,
  cameraTransform,
  CURVES,
  easeRange,
  FONTS,
} from "../lib/motion";
import { getScale } from "../components/AppleUI";
import { AppleMusicWebGLMesh } from "../components/ThreeBackdrop";
import { EditorialAlbumCover } from "./Scene1LockScreen";

interface Scene2Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

export const Scene2AppleMusicLyrics: React.FC<Scene2Props> = ({
  config,
  lyrics,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.7);

  const coreDur = duration - XOVER;
  const tExitStart = coreDur - 14;

  // Seamless Magic-Move Catch:
  // Frame 0..14: album cover is ALREADY locked at exact (left=68, top=154, size=520) from Scene 1!
  // Warm WebGL fluid mesh + right-hand lyrics & player controls bloom smoothly in around it!
  const bgFadeIn = easeRange(frame, [0, 14], [0, 1], CURVES.appleGlide);
  const uiBloomIn = easeRange(frame, [4, 22], [0, 1], CURVES.appleGlide);
  const lyricsSlideIn = easeRange(frame, [4, 24], [48, 0], CURVES.whipOut);

  // Camera glides into lyrics AFTER the Magic-Move settles (starting frame 18!) -> whip-exits cleanly into Scene 3
  const zoomInP = easeRange(frame, [18, 72], [0, 1], CURVES.appleGlide);
  const pullBackP = easeRange(frame, [coreDur - 40, tExitStart], [0, 1], CURVES.appleGlide);
  const exitP = easeRange(frame, [tExitStart, duration], [0, 1], CURVES.expoInOut);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  const driftRamp = easeRange(frame, [10, 26], [0, 1], CURVES.appleGlide);

  const camScale = 1.0 + zoomInP * 0.22 - pullBackP * 0.14 + exitP * 0.18;
  const camX = -zoomInP * 145 + pullBackP * 95 - exitP * 380;
  const camY = -zoomInP * 14 + pullBackP * 10;
  const camRy = -zoomInP * 4.5 + pullBackP * 3.2 + exitP * 16;
  const camRx = -zoomInP * 1.5 + exitP * -3;
  const camRz = -exitP * 1.8;

  const motionBlur = exitP * 11;

  const activeWords = lyrics.appleMusicLines[lyrics.appleMusicActiveIndex].split(" ");
  const wordSweep = interpolate(frame, [14, coreDur - 28], [0, activeWords.length + 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lyricsScrollY = easeRange(frame, [8, coreDur - 20], [20, -20], CURVES.cinematicEase);
  const scrubP = interpolate(frame, [0, coreDur], [0.34, 0.41], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* Warm Three.js WebGL Fluid Apple Music Mesh blooms in smoothly behind the morphed 1989 cover */}
      <AbsoluteFill style={{ opacity: bgFadeIn }}>
        <AppleMusicWebGLMesh
          palette={
            cycle === 1
              ? ["#8B7264", "#B69885", "#5C4B46", "#CFAF9A"]
              : ["#6F6178", "#AD8D7C", "#493E50", "#C8A694"]
          }
          timeOffset={cycle === 1 ? 0 : 4.2}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 32% 46%, rgba(255,244,235,0.12) 0%, rgba(16,12,12,0.22) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Main 3D Stage */}
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x * driftRamp,
              y: camY + drift.y * driftRamp,
              rx: camRx,
              ry: camRy,
              rz: camRz + drift.rz * 0.65 * driftRamp,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter: motionBlur > 0.25 ? `blur(${motionBlur * S}px)` : undefined,
        }}
      >
        {/* LEFT COLUMN: Exact Pixel-Matched Position (left=68, top=154, size=520) for Magic-Move Handoff! */}
        <div
          style={{
            position: "absolute",
            left: 68 * S,
            top: 154 * S,
            width: 520 * S,
            display: "flex",
            flexDirection: "column",
            opacity: easeRange(frame, [2, 10], [0, 1]),
          }}
        >
          <EditorialAlbumCover
            S={S}
            src={config.photos.albumCover}
            size={520}
            radius={22}
          />

          {/* Player Controls fade & glide in smoothly right below the landed 1989 album cover */}
          <div
            style={{
              opacity: uiBloomIn,
              transform: `translateY(${(1 - uiBloomIn) * 20 * S}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 28 * S }}>
              <div>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 30 * S, fontWeight: 700, color: "#FFFFFF", letterSpacing: -0.4 * S }}>
                  {config.trackTitle}
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 24 * S, fontWeight: 500, color: "rgba(255,255,255,0.68)", marginTop: 2 * S }}>
                  {config.artistName}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 * S }}>
                <div style={{ width: 42 * S, height: 42 * S, borderRadius: "50%", background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={20 * S} height={20 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.11 6.47L12 17.34 6.19 20.4l1.11-6.47-4.7-4.58 6.5-.95L12 2.5z" />
                  </svg>
                </div>
                <div style={{ width: 42 * S, height: 42 * S, borderRadius: "50%", background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 * S }}>
                  {[0, 1, 2].map((d) => (
                    <div key={d} style={{ width: 5 * S, height: 5 * S, borderRadius: "50%", background: "#FFFFFF" }} />
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 22 * S }}>
              <div style={{ width: "100%", height: 7 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
                <div style={{ width: `${scrubP * 100}%`, height: "100%", borderRadius: 99 * S, background: "rgba(255,255,255,0.92)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 * S, fontFamily: FONTS.sfText, fontSize: 16 * S, fontWeight: 600, color: "rgba(255,255,255,0.62)", fontVariantNumeric: "tabular-nums" }}>
                <span>{config.elapsedTime}</span>
                <span style={{ fontSize: 13 * S, letterSpacing: 1.2 * S, padding: `${2 * S}px ${8 * S}px`, borderRadius: 6 * S, background: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.82)" }}>
                  LOSSLESS
                </span>
                <span>{config.remainingTime}</span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 64 * S, marginTop: 22 * S }}>
              <svg width={40 * S} height={28 * S} viewBox="0 0 36 24" fill="#FFFFFF">
                <path d="M17 12L33 2v20L17 12zM2 12l16-10v20L2 12z" />
              </svg>
              <svg width={36 * S} height={42 * S} viewBox="0 0 28 32" fill="#FFFFFF">
                <rect x="3" y="2" width="8" height="28" rx="3" />
                <rect x="17" y="2" width="8" height="28" rx="3" />
              </svg>
              <svg width={40 * S} height={28 * S} viewBox="0 0 36 24" fill="#FFFFFF">
                <path d="M19 12L3 2v20l16-10zm15 0L18 2v20l16-10z" />
              </svg>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 * S, marginTop: 24 * S, opacity: 0.72 }}>
              <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M3 9v6h4l5 5V4L7 9H3z" />
              </svg>
              <div style={{ flex: 1, height: 6 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.22)", overflow: "hidden" }}>
                <div style={{ width: "74%", height: "100%", background: "#FFFFFF" }} />
              </div>
              <svg width={22 * S} height={22 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Apple Music Synced Live Lyrics */}
        <div
          style={{
            position: "absolute",
            left: 660 * S,
            right: 68 * S,
            top: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 44 * S,
            opacity: uiBloomIn,
            transform: `translate3d(${lyricsSlideIn * S}px, ${lyricsScrollY * S}px, 0)`,
            maskImage:
              "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)",
            paddingRight: 40 * S,
          }}
        >
          {lyrics.appleMusicLines.map((line, idx) => {
            const isActive = idx === lyrics.appleMusicActiveIndex;
            const dist = Math.abs(idx - lyrics.appleMusicActiveIndex);

            if (isActive) {
              return (
                <div
                  key={idx}
                  style={{
                    fontFamily: FONTS.sfDisplay,
                    fontSize: 64 * S,
                    fontWeight: 800,
                    lineHeight: 1.14,
                    letterSpacing: -1.6 * S,
                    display: "flex",
                    flexWrap: "wrap",
                    columnGap: 16 * S,
                    rowGap: 6 * S,
                    transform: "scale(1.03)",
                    transformOrigin: "left center",
                  }}
                >
                  {activeWords.map((word, wi) => {
                    const lit = interpolate(wordSweep, [wi - 0.35, wi + 0.45], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const liftY = (1 - lit) * 5;
                    return (
                      <span
                        key={wi}
                        style={{
                          color: `rgba(255, 255, 255, ${0.42 + lit * 0.58})`,
                          textShadow:
                            lit > 0.2
                              ? `0 0 ${28 * lit * S}px rgba(255, 248, 240, ${0.45 * lit})`
                              : undefined,
                          transform: `translateY(${liftY * S}px)`,
                          display: "inline-block",
                        }}
                      >
                        {word}
                      </span>
                    );
                  })}
                </div>
              );
            }

            return (
              <div
                key={idx}
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 56 * S,
                  fontWeight: 700,
                  lineHeight: 1.18,
                  letterSpacing: -1.2 * S,
                  color: `rgba(255, 255, 255, ${dist === 1 ? 0.36 : 0.2})`,
                  filter: `blur(${(dist === 1 ? 1.1 : 2.6) * S}px)`,
                }}
              >
                {line}
              </div>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            right: 34 * S,
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 10 * S,
            opacity: 0.65 * uiBloomIn,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: i === 1 ? "#FFFFFF" : "rgba(255,255,255,0.45)" }} />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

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
import {
  getScale,
  MacCursor,
  MacDesktopWallpaper,
  MacFolderIcon,
  MacWindow,
} from "../components/AppleUI";

interface Scene6Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

function annularSectorPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const rad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + rOuter * Math.cos(rad(startDeg));
  const y1 = cy + rOuter * Math.sin(rad(startDeg));
  const x2 = cx + rOuter * Math.cos(rad(endDeg));
  const y2 = cy + rOuter * Math.sin(rad(endDeg));
  const x3 = cx + rInner * Math.cos(rad(endDeg));
  const y3 = cy + rInner * Math.sin(rad(endDeg));
  const x4 = cx + rInner * Math.cos(rad(startDeg));
  const y4 = cy + rInner * Math.sin(rad(startDeg));
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    "Z",
  ].join(" ");
}

export const RadialPhotosCanvas: React.FC<{
  S: number;
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  frame: number;
  fps: number;
  invertMode?: boolean;
}> = ({ S, config, lyrics, frame, fps, invertMode = false }) => {
  const b1to2 = easeRange(frame, [26, 52], [0, 1], CURVES.expoInOut);
  const b2to3 = easeRange(frame, [70, 96], [0, 1], CURVES.expoInOut);
  const b3to4 = easeRange(frame, [110, 134], [0, 1], CURVES.expoInOut);

  const wheelCx =
    1260 +
    b1to2 * -1160 +
    b2to3 * 120 +
    b3to4 * 1090;

  const wheelCy = 540 + b1to2 * 28 - b2to3 * 18;
  const wheelRot = -20 + frame * 0.28 + b1to2 * 64 + b2to3 * 72 + b3to4 * 62;

  // Dynamic 3D orbital tilt of the radial carousel as it sweeps across the frame!
  const orbitalRy =
    interpolate(b1to2, [0, 0.5, 1], [8, 0, -10]) +
    interpolate(b2to3, [0, 1], [0, 6]) +
    interpolate(b3to4, [0, 1], [0, 8]);
  const orbitalRx =
    interpolate(b1to2, [0, 1], [-3, 4]) +
    interpolate(b2to3, [0, 1], [0, -5]) +
    interpolate(b3to4, [0, 1], [0, 3]);

  const photos = config.photos.wheelPhotos;
  const numWedges = 8;
  const stepDeg = 360 / numWedges;
  const gapDeg = 2.4;
  const rInner = 205;
  const baseOuter = 805;

  // Active focal wedge pops outward smoothly on beats 2, 3, and 4!
  const focusAngle = frame < 68 ? 0 : frame < 110 ? 0 : 180;

  const t1Op =
    easeRange(frame, [2, 14], [0, 1]) * easeRange(frame, [26, 38], [1, 0]);
  const t2Op =
    easeRange(frame, [36, 52], [0, 1]) * easeRange(frame, [70, 82], [1, 0]);
  const t3Op =
    easeRange(frame, [80, 94], [0, 1]) * easeRange(frame, [110, 120], [1, 0]);
  const t4Op = easeRange(frame, [116, 130], [0, 1]);

  const serifSlide = easeRange(frame, [36, 62], [68, 0], CURVES.whipOut);
  const heroMaskP = easeRange(frame, [118, 138], [0, 1], CURVES.expoInOut);
  const heroPop = appleSpring(frame, fps, 118, "smooth");

  const bg = invertMode ? "#060709" : "#F5F4F0";
  const fg = invertMode ? "#FFFFFF" : "#111113";
  const pillBg = invertMode ? "rgba(255,255,255,0.92)" : "rgba(18,18,22,0.88)";
  const pillFg = invertMode ? "#111113" : "#FFFFFF";

  // Live editorial reel index counter (01..08)
  const reelIdx = (Math.floor(Math.abs(wheelRot) / 45) % 8) + 1;

  return (
    <div
      style={{
        position: "relative",
        width: 1440 * S,
        height: 1080 * S,
        backgroundColor: bg,
        overflow: "hidden",
      }}
    >
      {/* Subtle Architectural Guide Rings behind the 3D Orbital Wheel */}
      <svg
        width={1440 * S}
        height={1080 * S}
        viewBox="0 0 1440 1080"
        style={{
          position: "absolute",
          inset: 0,
          opacity: invertMode ? 0.14 : 0.08,
          pointerEvents: "none",
        }}
      >
        <circle cx={wheelCx} cy={wheelCy} r={865} fill="none" stroke={fg} strokeWidth="1.5" strokeDasharray="8 10" />
        <circle cx={wheelCx} cy={wheelCy} r={915} fill="none" stroke={fg} strokeWidth="1" />
      </svg>

      {/* 3D TILTED ORBITAL PHOTO WHEEL with Active-Wedge Beat Expansion */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `perspective(${1900 * S}px) rotateX(${orbitalRx.toFixed(2)}deg) rotateY(${orbitalRy.toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
          filter: `drop-shadow(0 ${22 * S}px ${48 * S}px rgba(0,0,0,${invertMode ? 0.55 : 0.16}))`,
        }}
      >
        <svg
          width={1440 * S}
          height={1080 * S}
          viewBox="0 0 1440 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            {Array.from({ length: numWedges }).map((_, i) => {
              const start = i * stepDeg + gapDeg / 2;
              const end = (i + 1) * stepDeg - gapDeg / 2;
              const midWorld = (((i + 0.5) * stepDeg + wheelRot) % 360 + 360) % 360;
              const angDiff = Math.min(
                Math.abs(midWorld - focusAngle),
                360 - Math.abs(midWorld - focusAngle)
              );
              // Active wedge smoothly expands outward by +46px as it crosses the hero focus zone!
              const popAmt = Math.max(0, 1 - angDiff / 44);
              const rOut = baseOuter + popAmt * 48;
              return (
                <clipPath key={i} id={`wheelWedge-${i}`}>
                  <path d={annularSectorPath(0, 0, rInner, rOut, start, end)} />
                </clipPath>
              );
            })}
          </defs>

          <g transform={`translate(${wheelCx.toFixed(2)}, ${wheelCy.toFixed(2)}) rotate(${wheelRot.toFixed(2)})`}>
            {Array.from({ length: numWedges }).map((_, i) => {
              const midDeg = (i + 0.5) * stepDeg;
              const midRad = (midDeg * Math.PI) / 180;
              const midR = (rInner + baseOuter) * 0.52;
              const imgCx = Math.cos(midRad) * midR;
              const imgCy = Math.sin(midRad) * midR;
              const src = photos[i % photos.length] ?? config.photos.swissPortraitA;

              return (
                <g key={i} clipPath={`url(#wheelWedge-${i})`}>
                  <image
                    href={staticFile(src)}
                    x={imgCx - 360}
                    y={imgCy - 390}
                    width={720}
                    height={780}
                    preserveAspectRatio="xMidYMid slice"
                    transform={`rotate(${-wheelRot}, ${imgCx}, ${imgCy})`}
                    style={{
                      filter: invertMode
                        ? "invert(1) hue-rotate(185deg) contrast(1.15)"
                        : "contrast(1.04) saturate(1.06)",
                    }}
                  />
                </g>
              );
            })}
            {/* Precision inner hub with subtle accent ring */}
            <circle cx="0" cy="0" r={rInner - 2} fill={bg} />
            <circle
              cx="0"
              cy="0"
              r={rInner - 18}
              fill="none"
              stroke={invertMode ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.08)"}
              strokeWidth="1.5"
            />
          </g>
        </svg>
      </div>

      {/* Top-Left Timestamp + Editorial Reel Index Badge */}
      <div
        style={{
          position: "absolute",
          top: 46 * S,
          left: 52 * S,
          opacity: easeRange(frame, [70, 90], [0, 1]),
          fontFamily: FONTS.sfDisplay,
          color: fg,
        }}
      >
        <div style={{ fontSize: 44 * S, fontWeight: 700, letterSpacing: -1.1 * S, lineHeight: 1.05 }}>
          {config.weekdayLabel}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 * S, marginTop: 4 * S }}>
          <span style={{ fontSize: 22 * S, fontWeight: 600, opacity: 0.78 }}>{config.weekdayTime}</span>
          <span
            style={{
              fontSize: 13 * S,
              fontWeight: 700,
              letterSpacing: 1.4 * S,
              padding: `${3 * S}px ${10 * S}px`,
              borderRadius: 999 * S,
              border: `${1.2 * S}px solid ${invertMode ? "rgba(255,255,255,0.32)" : "rgba(0,0,0,0.22)"}`,
              opacity: 0.72,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            0{reelIdx} / 08
          </span>
        </div>
      </div>

      {/* Top-Right Circular Apple Photos Buttons */}
      <div style={{ position: "absolute", top: 48 * S, right: 52 * S, display: "flex", gap: 14 * S }}>
        <div style={{ width: 68 * S, height: 68 * S, borderRadius: "50%", background: pillBg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 ${8 * S}px ${22 * S}px rgba(0,0,0,0.22)` }}>
          <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke={pillFg} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </div>
        {frame >= 116 && (
          <div style={{ width: 68 * S, height: 68 * S, borderRadius: "50%", background: pillBg, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 * S, boxShadow: `0 ${8 * S}px ${22 * S}px rgba(0,0,0,0.22)` }}>
            {[0, 1, 2].map((d) => (
              <div key={d} style={{ width: 6 * S, height: 6 * S, borderRadius: "50%", background: pillFg }} />
            ))}
          </div>
        )}
      </div>

      {t1Op > 0.01 && (
        <div style={{ position: "absolute", left: 110 * S, top: "50%", transform: "translateY(-50%)", opacity: t1Op, fontFamily: FONTS.sfText, fontSize: 34 * S, fontWeight: 500, color: fg, letterSpacing: -0.5 * S }}>
          {lyrics.wheelLeadText}
        </div>
      )}

      {t2Op > 0.01 && (
        <div style={{ position: "absolute", right: 78 * S, top: "50%", transform: `translateY(-50%) translateX(${serifSlide * S}px)`, opacity: t2Op, display: "flex", alignItems: "baseline", gap: 28 * S }}>
          <span style={{ fontFamily: FONTS.editorialSerif, fontStyle: "italic", fontSize: 198 * S, fontWeight: 500, color: "#D5BE95", letterSpacing: -4 * S, textShadow: `0 ${10 * S}px ${32 * S}px rgba(180,145,90,0.25)` }}>
            {lyrics.wheelSerifWord1}
          </span>
          <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 142 * S, fontWeight: 700, color: "#DEC8A0", letterSpacing: -4.5 * S }}>
            {lyrics.wheelSerifWord2}
          </span>
        </div>
      )}

      {t3Op > 0.01 && (
        <div style={{ position: "absolute", right: 175 * S, top: "50%", transform: "translateY(-50%)", opacity: t3Op, fontFamily: FONTS.sfText, fontSize: 38 * S, fontWeight: 500, color: fg, letterSpacing: -0.6 * S }}>
          {lyrics.wheelQuietText}
        </div>
      )}

      {/* BEAT 4: Masked Editorial Kinetic Typography ("I'm insane") + Accent Hairline */}
      {t4Op > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 98 * S,
            top: "50%",
            transform: `translateY(-50%) scale(${0.94 + 0.06 * heroPop})`,
            opacity: t4Op,
            pointerEvents: "none",
          }}
        >
          <div style={{ overflow: "hidden", display: "flex", alignItems: "baseline", gap: 18 * S }}>
            <span
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 218 * S,
                fontWeight: 500,
                color: invertMode ? "#9BB2C8" : "#8D7964",
                letterSpacing: -6 * S,
                transform: `translateY(${(1 - heroMaskP) * 140 * S}px)`,
                display: "inline-block",
              }}
            >
              {lyrics.wheelHeroItalic}
            </span>
            <span
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 170 * S,
                fontWeight: 700,
                color: invertMode ? "#7E94AC" : "#9E8D7B",
                letterSpacing: -6.5 * S,
                transform: `translateY(${(1 - heroMaskP) * -120 * S}px)`,
                display: "inline-block",
              }}
            >
              {lyrics.wheelHeroBold}
            </span>
          </div>
          {/* Kinetic editorial hairline rule */}
          <div
            style={{
              width: interpolate(heroMaskP, [0, 1], [0, 520]) * S,
              height: 2 * S,
              background: invertMode ? "rgba(255,255,255,0.28)" : "rgba(141,121,100,0.42)",
              marginTop: -8 * S,
            }}
          />
        </div>
      )}

      {/* Bottom Floating Apple Photos Toolbar */}
      <div style={{ position: "absolute", bottom: 44 * S, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 18 * S }}>
        <div style={{ width: 72 * S, height: 72 * S, borderRadius: "50%", background: pillBg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 ${10 * S}px ${26 * S}px rgba(0,0,0,0.22)` }}>
          <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke={pillFg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </div>

        <div style={{ height: 72 * S, padding: `0 ${32 * S}px`, borderRadius: 999 * S, background: pillBg, display: "flex", alignItems: "center", gap: 44 * S, boxShadow: `0 ${10 * S}px ${26 * S}px rgba(0,0,0,0.22)` }}>
          <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke={pillFg} strokeWidth="2.2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke={pillFg} strokeWidth="2.2">
            <circle cx="12" cy="12" r="9.5" />
            <line x1="12" y1="16" x2="12" y2="11" strokeLinecap="round" />
            <circle cx="12" cy="8" r="1" fill={pillFg} stroke="none" />
          </svg>
          <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke={pillFg} strokeWidth="2.2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <circle cx="9" cy="7" r="2.2" fill={pillBg} />
            <line x1="4" y1="12" x2="20" y2="12" />
            <circle cx="15" cy="12" r="2.2" fill={pillBg} />
            <line x1="4" y1="17" x2="20" y2="17" />
            <circle cx="11" cy="17" r="2.2" fill={pillBg} />
          </svg>
        </div>

        <div style={{ width: 72 * S, height: 72 * S, borderRadius: "50%", background: pillBg, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 ${10 * S}px ${26 * S}px rgba(0,0,0,0.22)` }}>
          <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke={pillFg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export const Scene6RadialWheelPhotoBooth: React.FC<Scene6Props> = ({
  config,
  lyrics,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.55);

  const coreDur = duration - XOVER;
  const entryFade = easeRange(frame, [0, XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);
  const entryBloom = easeRange(frame, [0, 12], [0.55, 0], CURVES.appleGlide);

  // Beat 5: Dramatic 3D pullback into macOS Sequoia Photo Booth with live filmstrip + interactive cursor click!
  const tPullback = Math.round(coreDur * 0.68);
  const pullbackP = easeRange(frame, [tPullback, tPullback + 24], [0, 1], CURVES.expoInOut);
  const isMacDesktop = frame >= tPullback;

  // Cursor glides onto menu item and CLICKS at tClick -> triggers Photo Booth camera flash & Noir/Negative toggle!
  const tClick = tPullback + 20;
  const cursorGlide = easeRange(frame, [tPullback + 6, tClick], [0, 1], CURVES.appleGlide);
  const clickPress = Math.exp(-Math.pow((frame - tClick) / 3.5, 2));
  const shutterFlash = Math.exp(-Math.pow((frame - tClick) / 4.2, 2)) * 0.72;
  const invertWindow =
    cycle === 1 && frame >= tClick && frame < tClick + 18;

  // Continuous rightward pan into Scene 7's Instagram macOS window
  const tExitPan = coreDur - 16;
  const exitPanP = easeRange(frame, [tExitPan, duration], [0, 1], CURVES.expoInOut);

  const menuSpring = appleSpring(frame, fps, tPullback + 4, "smooth");

  // Filmstrip thumbnails along the bottom of Photo Booth
  const stripThumbs = config.photos.wheelPhotos.slice(0, 6);
  const activeThumb = Math.floor((frame - tPullback) / 9) % stripThumbs.length;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F5F4F0",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {!isMacDesktop ? (
        <AbsoluteFill
          style={{
            transform: cameraTransform(
              {
                x: drift.x * 0.55,
                y: drift.y * 0.55,
                rz: drift.rz * 0.35,
                scale: easeRange(frame, [0, 18], [1.05, 1.0], CURVES.appleGlide),
              },
              S
            ),
          }}
        >
          <RadialPhotosCanvas S={S} config={config} lyrics={lyrics} frame={frame} fps={fps} />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            transform: cameraTransform(
              {
                x: -exitPanP * 680 + drift.x * 0.45,
                y: drift.y * 0.45,
                ry: interpolate(pullbackP, [0, 1], [6, -4]) + exitPanP * 12,
                rx: interpolate(pullbackP, [0, 1], [-4, 2]),
                scale: interpolate(pullbackP, [0, 1], [1.34, 1.0]) + exitPanP * 0.06,
                perspective: 1900,
              },
              S
            ),
            filter: exitPanP > 0.15 ? `blur(${exitPanP * 8 * S}px)` : undefined,
          }}
        >
          <MacDesktopWallpaper S={S} width={2200} height={1300} />

          <div style={{ position: "absolute", left: 480 * S, top: 38 * S }}>
            <MacFolderIcon S={S} size={76} label="Dec 24" />
          </div>
          <div style={{ position: "absolute", left: 26 * S, top: 690 * S }}>
            <MacFolderIcon S={S} size={78} />
          </div>
          <div style={{ position: "absolute", right: 20 * S, top: 210 * S }}>
            <MacFolderIcon S={S} size={76} />
          </div>

          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
            <MacWindow S={S} title="Photo Booth" dark={invertWindow} width={1080} height={860} titlebarHeight={38}>
              {/* Live Radial Wheel Viewport + Camera Shutter Flash */}
              <div style={{ width: 1080 * S, height: 632 * S, overflow: "hidden", position: "relative" }}>
                <div
                  style={{
                    transform: `scale(${1080 / 1440})`,
                    transformOrigin: "top left",
                    width: 1440 * S,
                    height: 1080 * S,
                  }}
                >
                  <RadialPhotosCanvas S={S} config={config} lyrics={lyrics} frame={frame} fps={fps} invertMode={invertWindow} />
                </div>

                {/* Live Camera REC / Filter Pill inside Photo Booth */}
                <div
                  style={{
                    position: "absolute",
                    top: 16 * S,
                    left: "50%",
                    transform: "translateX(-50%)",
                    padding: `${5 * S}px ${14 * S}px`,
                    borderRadius: 999 * S,
                    background: "rgba(0,0,0,0.58)",
                    backdropFilter: `blur(${12 * S}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 8 * S,
                    fontFamily: FONTS.sfText,
                    fontSize: 13 * S,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    letterSpacing: 0.8 * S,
                  }}
                >
                  <div
                    style={{
                      width: 8 * S,
                      height: 8 * S,
                      borderRadius: "50%",
                      background: invertWindow ? "#18D4C4" : "#FF3B30",
                    }}
                  />
                  <span>{invertWindow ? "NEGATIVE · LIVE" : "PHOTO BOOTH · 4K"}</span>
                </div>

                {/* Camera Shutter Flash inside Viewport */}
                {shutterFlash > 0.02 && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#FFFFFF",
                      opacity: shutterFlash,
                      pointerEvents: "none",
                    }}
                  />
                )}
              </div>

              {/* Authentic macOS Photo Booth Live Filmstrip Tray! */}
              <div
                style={{
                  height: 98 * S,
                  background: invertWindow ? "#121215" : "#DCDCE0",
                  borderTop: `${1 * S}px solid ${invertWindow ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.12)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12 * S,
                  padding: `0 ${20 * S}px`,
                }}
              >
                {stripThumbs.map((src, idx) => {
                  const isSel = idx === Math.max(0, activeThumb);
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 112 * S,
                        height: 76 * S,
                        borderRadius: 8 * S,
                        overflow: "hidden",
                        border: `${2.5 * S}px solid ${isSel ? "#0A84FF" : "transparent"}`,
                        boxShadow: isSel ? `0 0 ${14 * S}px rgba(10,132,255,0.45)` : undefined,
                        transform: isSel ? "scale(1.06)" : "scale(1)",
                      }}
                    >
                      <Img
                        src={staticFile(src)}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "50% 20%",
                          filter: invertWindow ? "invert(1) hue-rotate(185deg)" : undefined,
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* macOS Photo Booth Shutter Control Bar */}
              <div
                style={{
                  height: 92 * S,
                  background: invertWindow
                    ? "linear-gradient(180deg, #1E1E22 0%, #141418 100%)"
                    : "linear-gradient(180deg, #F0F0F2 0%, #E0E0E4 100%)",
                  borderTop: `${1 * S}px solid ${invertWindow ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: `0 ${28 * S}px`,
                }}
              >
                <div style={{ display: "flex", gap: 10 * S }}>
                  {[0, 1, 2].map((b) => (
                    <div
                      key={b}
                      style={{
                        width: 40 * S,
                        height: 30 * S,
                        borderRadius: 7 * S,
                        background:
                          b === 1
                            ? "rgba(0,122,255,0.22)"
                            : invertWindow
                            ? "rgba(255,255,255,0.1)"
                            : "rgba(0,0,0,0.08)",
                        border: `${1 * S}px solid ${b === 1 ? "rgba(0,122,255,0.55)" : "transparent"}`,
                      }}
                    />
                  ))}
                </div>

                {/* Iconic Center Photo Booth Shutter Camera Button (pulses on click!) */}
                <div
                  style={{
                    width: 64 * S,
                    height: 64 * S,
                    borderRadius: "50%",
                    background: invertWindow
                      ? "linear-gradient(180deg, #18D4C4 0%, #0E9E91 100%)"
                      : "linear-gradient(180deg, #FF554B 0%, #E0281E 100%)",
                    border: `${3 * S}px solid ${invertWindow ? "#2C2C32" : "#FFFFFF"}`,
                    boxShadow: `0 ${6 * S}px ${20 * S}px rgba(224, 40, 30, 0.42)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${1 - clickPress * 0.14})`,
                  }}
                >
                  <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M9 3L7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9zm3 14a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" />
                  </svg>
                </div>

                <div
                  style={{
                    padding: `${8 * S}px ${22 * S}px`,
                    borderRadius: 8 * S,
                    background: invertWindow ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.85)",
                    border: `${1 * S}px solid rgba(0,0,0,0.14)`,
                    fontFamily: FONTS.sfText,
                    fontSize: 16 * S,
                    fontWeight: 600,
                    color: invertWindow ? "#FFFFFF" : "#1D1D1F",
                  }}
                >
                  Effects
                </div>
              </div>
            </MacWindow>
          </div>

          {/* Floating macOS Context Menu */}
          <div
            style={{
              position: "absolute",
              left: 34 * S,
              top: 540 * S,
              width: 280 * S,
              borderRadius: 14 * S,
              padding: `${10 * S}px`,
              background: invertWindow ? "rgba(24, 24, 28, 0.88)" : "rgba(246, 246, 248, 0.86)",
              backdropFilter: `blur(${28 * S}px) saturate(180%)`,
              WebkitBackdropFilter: `blur(${28 * S}px) saturate(180%)`,
              border: `${1 * S}px solid rgba(255,255,255,0.45)`,
              boxShadow: `0 ${22 * S}px ${54 * S}px rgba(0,0,0,0.38)`,
              transform: `scale(${0.86 + 0.14 * menuSpring}) translateY(${(1 - menuSpring) * 20 * S}px)`,
              opacity: menuSpring,
              zIndex: 40,
            }}
          >
            {[
              { label: lyrics.photoBoothMenuHighlight, active: true },
              { label: "X-Ray Negative", active: false },
              { label: "Spatial Portrait", active: false },
              { label: "Other…", active: false },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: `${10 * S}px ${14 * S}px`,
                  borderRadius: 8 * S,
                  background: item.active ? (invertWindow ? "#F5A623" : "#0A84FF") : "transparent",
                  color: item.active ? "#FFFFFF" : invertWindow ? "rgba(255,255,255,0.84)" : "#1D1D1F",
                  fontFamily: FONTS.sfText,
                  fontSize: 18 * S,
                  fontWeight: item.active ? 600 : 500,
                }}
              >
                {item.label}
              </div>
            ))}
          </div>

          {/* Animated macOS Cursor with Click Press Feedback */}
          <div
            style={{
              position: "absolute",
              left: interpolate(cursorGlide, [0, 1], [82, 168]) * S,
              top: interpolate(cursorGlide, [0, 1], [670, 574]) * S,
              opacity: menuSpring,
              transform: `scale(${1 - clickPress * 0.15})`,
              zIndex: 50,
            }}
          >
            <MacCursor S={S} size={32} />
          </div>
        </AbsoluteFill>
      )}

      {entryBloom > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: entryBloom }} />
      )}
    </AbsoluteFill>
  );
};

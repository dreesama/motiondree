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

interface Scene1Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

export const EditorialAlbumCover: React.FC<{
  S: number;
  src: string;
  size: number;
  radius?: number;
}> = ({ S, src, size, radius = 18 }) => {
  return (
    <div
      style={{
        width: size * S,
        height: size * S,
        borderRadius: radius * S,
        overflow: "hidden",
        position: "relative",
        background: "#EAE5DC",
        boxShadow: `0 ${28 * S}px ${68 * S}px rgba(0,0,0,0.48), inset 0 0 0 ${1 * S}px rgba(255,255,255,0.22)`,
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
};

export const Scene1LockScreen: React.FC<Scene1Props> = ({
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
  const tCardShrink = Math.round(coreDur * 0.50);
  const tAlbumFlip = Math.round(coreDur * 0.68);
  // Magic-Move Morph: flipped 1989 album cover glides DIRECTLY into Scene 2's Apple Music left column!
  const tMorphStart = tAlbumFlip + 20;
  const tMorphEnd = coreDur + 4;

  const bgSrc =
    cycle === 1
      ? config.photos.lockScreenBgCycle1
      : config.photos.lockScreenBgCycle2;
  const cutoutSrc =
    cycle === 1
      ? config.photos.lockScreenCutoutCycle1
      : config.photos.lockScreenCutoutCycle2;

  const introFade =
    cycle === 1
      ? easeRange(frame, [0, 22], [0, 1], CURVES.cinematicEase)
      : easeRange(frame, [0, 10], [0, 1], CURVES.appleGlide);

  const softBloom =
    cycle === 2
      ? easeRange(frame, [0, 16], [0.68, 0], CURVES.whipOut)
      : 0;

  // Silky camera: settles smoothly back to exact 1.0 identity right as the Magic-Move morph docks into Scene 2!
  const entryZoom = easeRange(frame, [0, 30], [1.05, 1.0], CURVES.appleGlide);
  const notifPush = easeRange(frame, [20, tCardShrink - 6], [0, 0.06], CURVES.appleGlide);
  const cardRelease = easeRange(frame, [tCardShrink - 4, tCardShrink + 24], [0, -0.06], CURVES.expoInOut);
  const camScale = entryZoom + notifPush + cardRelease;

  const camY =
    easeRange(frame, [20, tCardShrink - 6], [0, -12], CURVES.appleGlide) +
    easeRange(frame, [tCardShrink - 4, tCardShrink + 24], [0, 12], CURVES.expoInOut);

  const camRx =
    easeRange(frame, [0, 32], [2.2, 0], CURVES.appleGlide) +
    easeRange(frame, [tCardShrink, tAlbumFlip], [0, 1.8], CURVES.appleGlide) +
    easeRange(frame, [tMorphStart, tMorphEnd], [0, -1.8], CURVES.expoInOut);

  // Dampen drift to 0 during Magic-Move so the 1989 album locks pixel-perfect onto Scene 2's album slot!
  const driftDamp = easeRange(frame, [tMorphStart, tMorphEnd], [1, 0], CURVES.appleGlide);

  // Notification Center
  const notifIn = appleSpring(frame, fps, cycle === 1 ? 24 : 10, "smooth");
  const notifOut = easeRange(frame, [tCardShrink - 14, tCardShrink + 8], [1, 0], CURVES.appleGlide);
  const notifOpacity = notifIn * notifOut;
  const notifY = interpolate(notifIn, [0, 1], [105, 0]) - (1 - notifOut) * 65;

  // Now Playing widget rises, settles, then dissolves cleanly out during Magic-Move into Apple Music
  const playerRise = easeRange(
    frame,
    [cycle === 1 ? 20 : 8, tCardShrink - 14],
    [0, -172],
    CURVES.appleGlide
  );
  const playerSettle = easeRange(
    frame,
    [tCardShrink - 8, tCardShrink + 22],
    [0, 192],
    CURVES.expoInOut
  );
  const playerY = playerRise + playerSettle;
  const morphP = easeRange(frame, [tMorphStart, tMorphEnd], [0, 1], CURVES.expoInOut);
  const playerOpacity =
    easeRange(frame, [cycle === 1 ? 8 : 0, cycle === 1 ? 24 : 10], [0, 1], CURVES.appleGlide) *
    easeRange(frame, [tMorphStart - 2, tMorphStart + 18], [1, 0], CURVES.appleGlide);

  // Shrink full Lock Screen portrait into floating centered square card
  const shrinkP = easeRange(
    frame,
    [tCardShrink - 6, tCardShrink + 22],
    [0, 1],
    CURVES.expoInOut
  );

  const giantClockOpacity = interpolate(shrinkP, [0, 0.5], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const compactHeaderOpacity =
    interpolate(shrinkP, [0.35, 0.9], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * easeRange(frame, [tMorphStart - 2, tMorphStart + 16], [1, 0], CURVES.appleGlide);

  // SINGLE 180° 3D Y-axis flip -> stays on Taylor Swift 1989 (Deluxe) album art -> NEVER flips back!
  const flipY = easeRange(frame, [tAlbumFlip - 6, tAlbumFlip + 18], [0, 180], CURVES.flip3D);
  const flipScaleBump = 1 + 0.06 * Math.sin((flipY / 180) * Math.PI);

  // Card geometry:
  // Stage A (full Lock Screen): left=0, top=0, w=1440, h=1080, r=0
  // Stage B (floating center):  left=430, top=146, w=580, h=580, r=36
  // Stage C (Scene 2 Apple Music left slot!): left=68, top=154, w=520, h=520, r=22
  const stageBW = interpolate(shrinkP, [0, 1], [1440, 580]);
  const stageBH = interpolate(shrinkP, [0, 1], [1080, 580]);
  const stageBLeft = interpolate(shrinkP, [0, 1], [0, 430]);
  const stageBTop = interpolate(shrinkP, [0, 1], [0, 146]);
  const stageBRad = interpolate(shrinkP, [0, 1], [0, 36]);

  const cardW = interpolate(morphP, [0, 1], [stageBW, 520]);
  const cardH = interpolate(morphP, [0, 1], [stageBH, 520]);
  const cardLeft = interpolate(morphP, [0, 1], [stageBLeft, 68]);
  const cardTop = interpolate(morphP, [0, 1], [stageBTop, 154]);
  const cardRadius = interpolate(morphP, [0, 1], [stageBRad, 22]);

  // Smooth exit dissolve once Scene 2 has taken over cleanly at the docked Magic-Move position
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);

  const scrubProgress = interpolate(frame, [0, coreDur], [0.28, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const objPos = cycle === 1 ? "50% 10%" : "50% 18%";
  const headShiftY = cycle === 1 ? 6 : 36;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050608",
        overflow: "hidden",
        opacity: exitFade,
      }}
    >
      {/* Atmospheric blurred portrait backdrop fades softly into warm Apple Music tone during Magic Move */}
      <AbsoluteFill
        style={{
          opacity: introFade * (1 - morphP * 0.65),
          transform: `scale(${1.16 + shrinkP * 0.06})`,
          filter: `blur(${(28 * shrinkP + 4) * S}px) brightness(${0.48 - shrinkP * 0.14})`,
        }}
      >
        <Img
          src={staticFile(bgSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: objPos,
          }}
        />
      </AbsoluteFill>

      {/* Main 3D Camera Stage */}
      <AbsoluteFill
        style={{
          opacity: introFade,
          transform: cameraTransform(
            {
              x: drift.x * driftDamp,
              y: camY + drift.y * driftDamp,
              rx: camRx,
              rz: drift.rz * 0.65 * driftDamp,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
        }}
      >
        {/* Compact Apple Lock Screen Header ("13.18  Thursday 24 December") */}
        <div
          style={{
            position: "absolute",
            top: 40 * S,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 16 * S,
            opacity: compactHeaderOpacity,
            transform: `translateY(${(1 - compactHeaderOpacity) * 14 * S}px)`,
            fontFamily: FONTS.sfDisplay,
            color: "#FFFFFF",
            zIndex: 40,
            textShadow: `0 ${4 * S}px ${16 * S}px rgba(0,0,0,0.45)`,
          }}
        >
          <span style={{ fontSize: 32 * S, fontWeight: 700, letterSpacing: -0.5 * S }}>
            {config.clockCompact}
          </span>
          <span style={{ fontSize: 28 * S, fontWeight: 500, opacity: 0.88 }}>
            {config.dateLabel}
          </span>
        </div>

        {/* 3D Flipping + Magic-Move Morphing Card */}
        <div
          style={{
            position: "absolute",
            left: cardLeft * S,
            top: cardTop * S,
            width: cardW * S,
            height: cardH * S,
            transform: `perspective(${1650 * S}px) rotateY(${flipY}deg) scale(${flipScaleBump})`,
            transformStyle: "preserve-3d",
            zIndex: 10,
          }}
        >
          {/* FRONT FACE: Go Youn-jung iOS 18 Lock Screen Depth Effect */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: cardRadius * S,
              overflow: "hidden",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              boxShadow:
                shrinkP > 0.05
                  ? `0 ${38 * S}px ${90 * S}px rgba(0,0,0,0.58), inset 0 0 0 ${1.5 * S}px rgba(255,255,255,0.22)`
                  : undefined,
            }}
          >
            <Img
              src={staticFile(bgSrc)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: objPos,
                transform: `translateY(${(1 - shrinkP) * headShiftY * S}px) scale(${1.0 + (1 - shrinkP) * 0.04})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(10,12,18,0.40) 0%, rgba(10,12,18,0.03) 44%, rgba(8,10,14,0.42) 100%)",
              }}
            />

            {/* Giant iOS 18 Clock BEHIND Go Youn-jung cutout */}
            <div
              style={{
                position: "absolute",
                top: 40 * S,
                left: 0,
                right: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: giantClockOpacity,
                transform: `scale(${1 - shrinkP * 0.2})`,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.sfText,
                  fontSize: 28 * S,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.92)",
                  letterSpacing: 0.3 * S,
                  marginBottom: -10 * S,
                  textShadow: `0 ${3 * S}px ${14 * S}px rgba(0,0,0,0.42)`,
                }}
              >
                {config.dateLabel}
              </div>
              <div
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 266 * S,
                  fontWeight: 800,
                  lineHeight: 0.94,
                  letterSpacing: -8 * S,
                  color: "rgba(255,255,255,0.95)",
                  textShadow: `0 ${12 * S}px ${48 * S}px rgba(0,0,0,0.34)`,
                  transform: "scaleY(1.08)",
                }}
              >
                {config.clockTime}
              </div>
            </div>

            {/* Neural Subject Cutout IN FRONT of clock */}
            <Img
              src={staticFile(cutoutSrc)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: objPos,
                transform: `translateY(${(1 - shrinkP) * headShiftY * S}px) scale(${1.0 + (1 - shrinkP) * 0.04})`,
                pointerEvents: "none",
              }}
            />
          </div>

          {/* BACK FACE (180° flip -> STAYS here & morphs directly into Apple Music!): 1989 (Deluxe) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: cardRadius * S,
              overflow: "hidden",
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              boxShadow: `0 ${38 * S}px ${90 * S}px rgba(0,0,0,0.62)`,
            }}
          >
            <EditorialAlbumCover
              S={S}
              src={config.photos.albumCover}
              size={cardW}
              radius={cardRadius}
            />
          </div>
        </div>

        {/* Frosted iOS 18 Apple Music Now Playing Widget */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 112 * S,
            width: 820 * S,
            transform: `translateX(-50%) translateY(${(playerY + morphP * 60) * S}px)`,
            opacity: playerOpacity,
            zIndex: 30,
          }}
        >
          <AppleGlass
            S={S}
            radius={38}
            blur={42}
            tint="rgba(165, 162, 168, 0.34)"
            borderAlpha={0.34}
            style={{ padding: `${26 * S}px ${32 * S}px` }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 * S }}>
              <EditorialAlbumCover
                S={S}
                src={config.photos.albumCover}
                size={96}
                radius={16}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONTS.sfDisplay, fontSize: 32 * S, fontWeight: 700, color: "#FFFFFF", letterSpacing: -0.4 * S }}>
                  {config.trackTitle}
                </div>
                <div style={{ fontFamily: FONTS.sfText, fontSize: 24 * S, fontWeight: 500, color: "rgba(255,255,255,0.74)", marginTop: 2 * S }}>
                  {config.artistName}
                </div>
              </div>
              <div style={{ width: 46 * S, height: 46 * S, borderRadius: "50%", background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
                  <polygon points="12 15 17 21 7 21 12 15" fill="#FFFFFF" stroke="none" />
                </svg>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 * S, marginTop: 24 * S }}>
              <span style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, fontWeight: 600, color: "rgba(255,255,255,0.75)", fontVariantNumeric: "tabular-nums" }}>
                {config.elapsedTime}
              </span>
              <div style={{ flex: 1, height: 8 * S, borderRadius: 99 * S, background: "rgba(255,255,255,0.26)", overflow: "hidden" }}>
                <div style={{ width: `${scrubProgress * 100}%`, height: "100%", borderRadius: 99 * S, background: "#FFFFFF" }} />
              </div>
              <span style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, fontWeight: 600, color: "rgba(255,255,255,0.75)", fontVariantNumeric: "tabular-nums" }}>
                {config.remainingTime}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 66 * S, marginTop: 22 * S }}>
              <svg width={44 * S} height={32 * S} viewBox="0 0 36 24" fill="#FFFFFF">
                <path d="M17 12L33 2v20L17 12zM2 12l16-10v20L2 12z" />
              </svg>
              <svg width={40 * S} height={44 * S} viewBox="0 0 28 32" fill="#FFFFFF">
                <rect x="3" y="2" width="8" height="28" rx="3" />
                <rect x="17" y="2" width="8" height="28" rx="3" />
              </svg>
              <svg width={44 * S} height={32 * S} viewBox="0 0 36 24" fill="#FFFFFF">
                <path d="M19 12L3 2v20l16-10zm15 0L18 2v20l16-10z" />
              </svg>
            </div>
          </AppleGlass>
        </div>

        {/* Notification Center Stack */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 42 * S,
            width: 820 * S,
            transform: `translateX(-50%) translateY(${notifY * S}px)`,
            opacity: notifOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14 * S,
            zIndex: 28,
          }}
        >
          <div style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, fontWeight: 500, color: "rgba(255,255,255,0.88)", textShadow: `0 ${2 * S}px ${8 * S}px rgba(0,0,0,0.45)`, marginBottom: 4 * S }}>
            Notification Center
          </div>

          <AppleGlass
            S={S}
            radius={30}
            blur={36}
            tint="rgba(145, 148, 155, 0.36)"
            borderAlpha={0.3}
            style={{ width: "100%", padding: `${18 * S}px ${24 * S}px`, display: "flex", alignItems: "center", gap: 18 * S }}
          >
            <div style={{ width: 58 * S, height: 58 * S, borderRadius: 15 * S, background: "linear-gradient(180deg, #5BF675 0%, #24C844 100%)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M12 3C6.48 3 2 6.8 2 11.5c0 2.52 1.3 4.78 3.37 6.32-.14 1.28-.72 2.47-1.47 3.24-.2.2-.06.54.22.52 1.72-.14 3.43-.77 4.65-1.57 1.01.32 2.1.49 3.23.49 5.52 0 10-3.8 10-8.5S17.52 3 12 3z" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 24 * S, fontWeight: 700, color: "#FFFFFF" }}>{lyrics.lockNotificationApp}</span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 18 * S, color: "rgba(255,255,255,0.7)" }}>Now</span>
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 22 * S, color: "rgba(255,255,255,0.92)", marginTop: 2 * S }}>{lyrics.lockNotificationMessage}</div>
            </div>
          </AppleGlass>

          <AppleGlass
            S={S}
            radius={28}
            blur={32}
            tint="rgba(130, 132, 140, 0.28)"
            borderAlpha={0.22}
            style={{ width: "94%", padding: `${14 * S}px ${22 * S}px`, display: "flex", alignItems: "center", gap: 16 * S, opacity: 0.86 }}
          >
            <div style={{ width: 46 * S, height: 46 * S, borderRadius: 12 * S, background: `linear-gradient(145deg, #FF516F 0%, ${config.accentColor} 100%)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M19 3v12.55A4 4 0 1 1 17 12V7.6l-8 1.9V17.55A4 4 0 1 1 7 14V6.2c0-.72.5-1.35 1.2-1.52l9.2-2.16A1.3 1.3 0 0 1 19 3Z" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 20 * S, fontWeight: 700, color: "#FFFFFF" }}>{lyrics.lockNotificationSecondaryApp}</span>
                <span style={{ fontFamily: FONTS.sfText, fontSize: 16 * S, color: "rgba(255,255,255,0.65)" }}>Now</span>
              </div>
              <div style={{ fontFamily: FONTS.sfText, fontSize: 19 * S, color: "rgba(255,255,255,0.85)" }}>{lyrics.lockNotificationSecondaryMessage}</div>
            </div>
          </AppleGlass>
        </div>
      </AbsoluteFill>

      {softBloom > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF", opacity: softBloom }} />
      )}
    </AbsoluteFill>
  );
};

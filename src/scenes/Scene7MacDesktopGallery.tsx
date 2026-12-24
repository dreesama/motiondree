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
  MacDesktopWallpaper,
  MacFolderIcon,
  MacWindow,
} from "../components/AppleUI";
import { loadFont as loadGrandHotel } from "@remotion/google-fonts/GrandHotel";

// Authentic Instagram-style calligraphic script font for the iconic Instagram wordmark!
const grandHotel = loadGrandHotel("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

interface Scene7Props {
  config: MotionStudioConfig;
  lyrics: CycleLyrics;
  cycle: 1 | 2;
  duration: number;
}

export const Scene7MacDesktopGallery: React.FC<Scene7Props> = ({
  config,
  lyrics,
  cycle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.65);

  const coreDur = duration - XOVER;
  const triptych =
    cycle === 1 ? config.photos.triptychCycle1 : config.photos.triptychCycle2;
  const imgLeft = triptych[0] ?? config.photos.swissPortraitA;
  const imgCenter = triptych[1] ?? config.photos.swissPortraitB;
  const imgRight = triptych[2] ?? config.photos.lockScreenBgCycle1;

  // Silky overlapping entry & exit
  const entryFade = easeRange(frame, [0, XOVER], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur, duration], [1, 0], CURVES.appleGlide);

  // Continuous camera choreography:
  // Enters seamlessly panning right from Scene 6 -> smooth 3D parallax push-in ->
  // ZERO-BLEED 3D APERTURE ZOOM straight into the center Instagram card while desaturating into Scene 8's Leica Monochrome!
  const entryPan = easeRange(frame, [0, 28], [1, 0], CURVES.appleGlide);
  const zoomP = easeRange(frame, [24, coreDur - 18], [0, 1], CURVES.appleGlide);
  const exitZoom = easeRange(frame, [coreDur - 18, duration], [0, 1], CURVES.expoInOut);

  const camX = entryPan * 440 - zoomP * 42 + exitZoom * 18;
  const camY = -zoomP * 14 - exitZoom * 38;
  const camScale = 0.94 + (1 - entryPan) * 0.08 + zoomP * 0.24 + exitZoom * 1.45;
  const camRy = entryPan * -12 + interpolate(zoomP, [0, 1], [4.5, -5.5]) * (1 - exitZoom);
  const camRx = interpolate(zoomP, [0, 1], [3, -1.5]) * (1 - exitZoom);

  // Smooth 180° 3D Y-axis flip on the center Instagram card
  const centerFlipY = easeRange(frame, [44, 68], [0, 180], CURVES.flip3D);
  const centerPopScale = 1 + 0.065 * Math.sin((centerFlipY / 180) * Math.PI);

  // Floating Instagram Action Popover spring (fades out cleanly as camera zooms into the portrait)
  const popoverIn =
    appleSpring(frame, fps, 60, "smooth") *
    easeRange(frame, [coreDur - 18, coreDur - 4], [1, 0], CURVES.appleGlide);

  // Parallax Z-depth separation on the 3 panels
  const parallaxShift = interpolate(zoomP, [0, 1], [0, 26]);
  const blurAmt = entryPan * 6 + exitZoom * 7;
  const grayAmt = exitZoom;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0E1D30",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: camX + drift.x * 0.55,
              y: camY + drift.y * 0.55,
              rx: camRx,
              ry: camRy,
              rz: drift.rz * 0.45,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          filter:
            blurAmt > 0.2 || grayAmt > 0.02
              ? `blur(${blurAmt * S}px) grayscale(${grayAmt.toFixed(3)}) contrast(${(1 + grayAmt * 0.18).toFixed(3)})`
              : undefined,
        }}
      >
        <MacDesktopWallpaper S={S} width={2600} height={1600} />

        {/* Peeking Photo Booth edge on far left for spatial continuity with Scene 6 */}
        <div style={{ position: "absolute", left: -460 * S, top: 230 * S, opacity: 0.92 }}>
          <MacWindow S={S} title="Photo Booth" width={540} height={580} titlebarHeight={34}>
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "#F5F4F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 24 * S,
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 120 * S,
                color: "#8F7C68",
              }}
            >
              {lyrics.wheelHeroItalic}
            </div>
          </MacWindow>
        </div>

        {/* Floating Quick Look Color Tags behind top edge */}
        <div
          style={{
            position: "absolute",
            left: 560 * S,
            top: -40 * S,
            width: 300 * S,
            padding: `${16 * S}px ${20 * S}px`,
            borderRadius: 16 * S,
            background: "rgba(248, 248, 250, 0.88)",
            backdropFilter: `blur(${24 * S}px)`,
            boxShadow: `0 ${18 * S}px ${48 * S}px rgba(0,0,0,0.28)`,
          }}
        >
          <div style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, fontWeight: 600, color: "#1D1D1F", marginBottom: 8 * S }}>
            Quick Look • Color
          </div>
          <div style={{ display: "flex", gap: 10 * S }}>
            {["#FF5F57", "#FF9F0A", "#FFD60A", "#30D158", "#0A84FF", "#BF5AF2", "#8E8E93"].map((c) => (
              <div key={c} style={{ width: 18 * S, height: 18 * S, borderRadius: "50%", background: c }} />
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", right: 86 * S, top: 60 * S }}>
          <MacFolderIcon S={S} size={74} />
        </div>
        <div style={{ position: "absolute", left: 10 * S, top: 690 * S }}>
          <MacFolderIcon S={S} size={78} />
        </div>

        {/* MAIN HERO: Authentic Dark-Mode macOS Instagram Web/Desktop Window */}
        <div style={{ position: "absolute", left: "50%", top: "52%", transform: "translate(-50%, -50%)" }}>
          <MacWindow S={S} title="" dark width={1160} height={820} titlebarHeight={42}>
            <div style={{ width: "100%", height: "100%", background: "#000000", display: "flex", position: "relative" }}>
              {/* Authentic Instagram Left Navigation Sidebar */}
              <div
                style={{
                  width: 82 * S,
                  borderRight: `${1 * S}px solid rgba(255,255,255,0.12)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  paddingTop: 32 * S,
                  gap: 32 * S,
                  flexShrink: 0,
                }}
              >
                {/* Instagram Camera Glyph */}
                <svg width={28 * S} height={28 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.1" style={{ marginBottom: 14 * S }}>
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.6" cy="6.4" r="1.2" fill="#FFFFFF" stroke="none" />
                </svg>
                {/* Home */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5L12 3z" />
                </svg>
                {/* Search */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.1">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="20" y1="20" x2="16.2" y2="16.2" strokeLinecap="round" />
                </svg>
                {/* Explore Compass */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <polygon points="15.8 8.2 13.6 13.6 8.2 15.8 10.4 10.4 15.8 8.2" fill="rgba(255,255,255,0.85)" />
                </svg>
                {/* Reels */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="4.5" />
                  <line x1="3" y1="8.5" x2="21" y2="8.5" />
                  <polygon points="10.2 11.5 15.5 14.5 10.2 17.5 10.2 11.5" fill="rgba(255,255,255,0.85)" stroke="none" />
                </svg>
                {/* Messages Paper Plane */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                {/* Notifications Heart */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {/* Create Plus */}
                <svg width={26 * S} height={26 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.1" strokeLinecap="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              </div>

              {/* Instagram Feed Content Area */}
              <div style={{ flex: 1, padding: `${24 * S}px ${42 * S}px`, position: "relative" }}>
                {/* Top Instagram Header Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 22 * S,
                  }}
                >
                  {/* Authentic Instagram Script Wordmark + Chevron */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10 * S }}>
                    <span
                      style={{
                        fontFamily: grandHotel.fontFamily,
                        fontSize: 48 * S,
                        fontWeight: 400,
                        color: "#FFFFFF",
                        letterSpacing: 0.6 * S,
                        lineHeight: 1,
                      }}
                    >
                      Instagram
                    </span>
                    <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>

                  {/* Instagram Search Input */}
                  <div
                    style={{
                      width: 340 * S,
                      height: 40 * S,
                      borderRadius: 10 * S,
                      background: "#1C1C1E",
                      border: `${1 * S}px solid rgba(255,255,255,0.1)`,
                      display: "flex",
                      alignItems: "center",
                      gap: 10 * S,
                      padding: `0 ${16 * S}px`,
                      fontFamily: FONTS.sfText,
                      fontSize: 16 * S,
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    <svg width={16 * S} height={16 * S} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.2">
                      <circle cx="11" cy="11" r="7" />
                      <line x1="20" y1="20" x2="16.2" y2="16.2" strokeLinecap="round" />
                    </svg>
                    <span>Search</span>
                  </div>
                </div>

                {/* Instagram Post Author Row (@goyounjung + Verified Badge + Audio Tag) */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 * S }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 15 * S }}>
                    <div
                      style={{
                        width: 56 * S,
                        height: 56 * S,
                        borderRadius: "50%",
                        padding: 2.5 * S,
                        background: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF, #515BD4)",
                      }}
                    >
                      <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", border: `${2.2 * S}px solid #000000` }}>
                        <Img src={staticFile(config.photos.profileAvatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 7 * S }}>
                        <span style={{ fontFamily: FONTS.sfDisplay, fontSize: 21 * S, fontWeight: 700, color: "#FFFFFF" }}>
                          {config.profileHandle}
                        </span>
                        {/* Official Instagram Verified Blue Check */}
                        <svg width={18 * S} height={18 * S} viewBox="0 0 24 24" fill="#3897F0">
                          <path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1 3 1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1-3-1-3 2.8-1.6.9-3.1 3.2.3L12 2zm-1.2 13.4l5.4-5.4-1.4-1.4-4 4-1.8-1.8-1.4 1.4 3.2 3.2z" />
                        </svg>
                      </div>
                      <div style={{ fontFamily: FONTS.sfText, fontSize: 15 * S, color: "rgba(255,255,255,0.72)", display: "flex", alignItems: "center", gap: 6 * S }}>
                        <span>♫</span>
                        <span>
                          {config.artistName} • {config.trackTitle}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 4 * S, opacity: 0.85 }}>
                    {[0, 1, 2].map((d) => (
                      <div key={d} style={{ width: 5 * S, height: 5 * S, borderRadius: "50%", background: "#FFFFFF" }} />
                    ))}
                  </div>
                </div>

                {/* 3-PANEL OVERLAPPING 3D PARALLAX INSTAGRAM PHOTO CAROUSEL */}
                <div
                  style={{
                    position: "relative",
                    height: 540 * S,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: (30 - parallaxShift * 0.7) * S,
                      width: 340 * S,
                      height: 440 * S,
                      borderRadius: 14 * S,
                      overflow: "hidden",
                      boxShadow: `0 ${26 * S}px ${65 * S}px rgba(0,0,0,0.65)`,
                      border: `${1 * S}px solid rgba(255,255,255,0.14)`,
                      transform: `translateZ(${-40 * S}px) rotateY(4deg)`,
                    }}
                  >
                    <Img src={staticFile(imgLeft)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }} />
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      right: (30 - parallaxShift * 0.7) * S,
                      width: 340 * S,
                      height: 440 * S,
                      borderRadius: 14 * S,
                      overflow: "hidden",
                      boxShadow: `0 ${26 * S}px ${65 * S}px rgba(0,0,0,0.65)`,
                      border: `${1 * S}px solid rgba(255,255,255,0.14)`,
                      transform: `translateZ(${-40 * S}px) rotateY(-4deg)`,
                    }}
                  >
                    <Img src={staticFile(imgRight)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }} />
                  </div>

                  {/* Center Hero Card with Smooth 180° 3D Flip */}
                  <div
                    style={{
                      position: "relative",
                      width: 440 * S,
                      height: 510 * S,
                      transform: `perspective(${1550 * S}px) translateZ(${45 * S}px) rotateY(${centerFlipY}deg) scale(${centerPopScale})`,
                      transformStyle: "preserve-3d",
                      zIndex: 20,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 16 * S,
                        overflow: "hidden",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        boxShadow: `0 ${36 * S}px ${90 * S}px rgba(0,0,0,0.78), inset 0 0 0 ${1.2 * S}px rgba(255,255,255,0.22)`,
                      }}
                    >
                      <Img src={staticFile(imgCenter)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }} />
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 16 * S,
                        overflow: "hidden",
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        boxShadow: `0 ${36 * S}px ${90 * S}px rgba(0,0,0,0.78), inset 0 0 0 ${1.2 * S}px rgba(255,255,255,0.22)`,
                      }}
                    >
                      <Img
                        src={staticFile(cycle === 1 ? config.photos.triptychFlipCycle1 : config.photos.triptychFlipCycle2)}
                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MacWindow>
        </div>

        {/* Floating Instagram Context Action Popover */}
        <div
          style={{
            position: "absolute",
            left: 196 * S,
            bottom: 112 * S,
            width: 300 * S,
            borderRadius: 20 * S,
            background: "rgba(244, 244, 246, 0.92)",
            backdropFilter: `blur(${32 * S}px) saturate(180%)`,
            WebkitBackdropFilter: `blur(${32 * S}px) saturate(180%)`,
            border: `${1 * S}px solid rgba(255,255,255,0.65)`,
            boxShadow: `0 ${26 * S}px ${66 * S}px rgba(0,0,0,0.42)`,
            overflow: "hidden",
            transform: `scale(${0.84 + 0.16 * popoverIn}) translateY(${(1 - popoverIn) * 26 * S}px)`,
            opacity: popoverIn,
            zIndex: 50,
          }}
        >
          {[
            { label: "Like", icon: "heart" },
            { label: "Comment", icon: "msg" },
            { label: "Repost", icon: "repost" },
            { label: "Share", icon: "share" },
          ].map((item, idx) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: `${16 * S}px ${22 * S}px`,
                borderBottom: idx < 3 ? `${1 * S}px solid rgba(0,0,0,0.09)` : undefined,
                fontFamily: FONTS.sfText,
                fontSize: 21 * S,
                fontWeight: 500,
                color: "#141416",
              }}
            >
              <span>{item.label}</span>
              {item.icon === "heart" && (
                <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#141416" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              )}
              {item.icon === "msg" && (
                <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#141416" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              )}
              {item.icon === "repost" && (
                <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#141416" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="17 1 21 5 17 9" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <polyline points="7 23 3 19 7 15" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
              )}
              {item.icon === "share" && (
                <svg width={24 * S} height={24 * S} viewBox="0 0 24 24" fill="none" stroke="#141416" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  HK_CHAPTERS,
  HK_LOOP_RETURN_START,
  HK_TOTAL_FRAMES,
  HK_XOVER,
  HongKongConfig,
} from "./config";
import { getHkAudioEnergy } from "./audioEnvelope";
import {
  HK_FONTS,
  HkFilmGradeOverlay,
  HkGlassFrame,
  HkLyricSpan,
  loopAngle,
  loopBreath,
  smoothRange,
} from "./SharedHK";

export interface HkChapterProps {
  config: HongKongConfig;
  frame: number;
  S: number;
}

/**
 * CHAPTER 1 (00.00s -> 06.97s, Bar 0-4) + LOOP RETURN ANCHOR (32.87s -> 34.87s):
 * VICTORIA HARBOUR RAIN WINDOW — "But don't you hesitate to call / I'm posted in Hong Kong"
 *
 * Frame 0 === Frame 2092 mathematically:
 *   Rain-streaked Victoria Harbour hotel window + serene centered Spatial Glass Cinema Frame (gyj_03.jpg)
 *   + HKT 02:14 22°C RAIN badge.
 * During Bar 2-4 ("I'm posted in Hong Kong"), monumental translucent "香港 / HONG KONG" rises
 * in TRUE 3D DEPTH BEHIND Go Youn-jung's alpha cutout (gyj_03_cutout.png)!
 */
export const Chapter1HarbourWindow: React.FC<HkChapterProps> = ({
  config,
  frame,
  S,
}) => {
  const breath = loopBreath(frame, 1);
  const energy = getHkAudioEnergy(frame);

  // Determine whether we are in the opening run (0..482) or the seamless loop return (1972..2092)
  const inReturn = frame >= HK_LOOP_RETURN_START;
  const exitP = inReturn
    ? 0
    : smoothRange(frame, HK_CHAPTERS.c1End - HK_XOVER / 2, HK_CHAPTERS.c1End + HK_XOVER / 2);
  const returnInP = inReturn
    ? smoothRange(frame, HK_LOOP_RETURN_START, HK_TOTAL_FRAMES - 14)
    : 1;

  const opacity = inReturn ? returnInP : 1 - exitP;
  if (opacity <= 0.002) return null;

  // Depth reveal choreography ONLY during the opening verse ("I'm posted in Hong Kong" f=182..380)
  // At f=0 and throughout the loop return (1972..2092), revealP === 0 so Frame 0 === Frame 2092!
  const revealP = inReturn ? 0 : smoothRange(frame, 178, 268);
  const cardShiftX = inReturn ? 0 : -smoothRange(frame, 30, 170) * 195 + revealP * 195;

  // Smooth periodic dolly drift (returns to EXACT 1.04 at f=0 and f=2092!)
  const bgScale =
    1.04 +
    (inReturn ? (1 - returnInP) * 0.06 : smoothRange(frame, 0, HK_CHAPTERS.c1End) * 0.08);
  const dollyX = inReturn
    ? (1 - returnInP) * 120
    : -exitP * 180;

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      {/* Layer 1: Midnight Rain-Streaked Victoria Harbour Hotel Window Plate */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(dollyX * 0.35 + breath.x * 0.6) * S}px, ${(breath.y * 0.6) * S}px, 0) scale(${bgScale.toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile(config.plates.harbourRain)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.76) contrast(1.06) saturate(1.08)",
          }}
        />
        {/* Deep moody emerald-obsidian atmosphere scrim for cinema contrast */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(8, 22, 22, 0.16) 0%, rgba(4, 10, 12, 0.68) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Layer 2: Minimal Apple Cinema Hong Kong Telemetry Strip (Top) */}
      <div
        style={{
          position: "absolute",
          top: 46 * S,
          left: 64 * S,
          right: 64 * S,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `translate3d(${(dollyX * 0.7) * S}px, 0, 0)`,
        }}
      >
        <HkGlassFrame
          S={S}
          radius={999}
          tint="rgba(10, 22, 20, 0.46)"
          borderColor="rgba(255, 236, 206, 0.20)"
          blur={16}
          style={{
            padding: `${10 * S}px ${22 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 12 * S,
          }}
        >
          <div
            style={{
              width: 8 * S,
              height: 8 * S,
              borderRadius: "50%",
              background: "#6BE0B8",
              boxShadow: `0 0 ${(10 + energy * 10) * S}px rgba(107, 224, 184, 0.75)`,
            }}
          />
          <span
            style={{
              fontFamily: HK_FONTS.text,
              fontSize: 15 * S,
              fontWeight: 600,
              letterSpacing: 1.6 * S,
              color: "rgba(255, 246, 232, 0.88)",
            }}
          >
            HKT 02:14 · 22°C RAIN
          </span>
        </HkGlassFrame>

        <span
          style={{
            fontFamily: HK_FONTS.text,
            fontSize: 14 * S,
            fontWeight: 500,
            letterSpacing: 2.2 * S,
            color: "rgba(255, 236, 210, 0.56)",
          }}
        >
          22.3193° N · 114.1694° E
        </span>
      </div>

      {/* Layer 3: Monumental 3D Depth Typography ("HONG KONG / 香港") rising BEHIND GYJ's cutout! */}
      {revealP > 0.005 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            opacity: revealP * 0.94,
            transform: `translate3d(${(dollyX * 0.55 + breath.x * 0.4) * S}px, ${((1 - revealP) * 54 - 72) * S}px, 0) scale(${(0.94 + revealP * 0.06).toFixed(4)})`,
          }}
        >
          <div
            style={{
              fontFamily: HK_FONTS.display,
              fontSize: 28 * S,
              fontWeight: 600,
              letterSpacing: 22 * S,
              paddingLeft: 22 * S,
              marginBottom: 16 * S,
              color: "rgba(182, 238, 222, 0.80)",
            }}
          >
            HONG KONG
          </div>
          <div
            style={{
              fontFamily: HK_FONTS.serifTC,
              fontSize: 320 * S,
              fontWeight: 700,
              lineHeight: 0.90,
              letterSpacing: 46 * S,
              paddingLeft: 46 * S,
              color: "rgba(255, 238, 208, 0.88)",
              textShadow: `0 0 ${46 * S}px rgba(255, 192, 128, 0.30), 0 ${16 * S}px ${48 * S}px rgba(0,0,0,0.45)`,
            }}
          >
            香港
          </div>
        </AbsoluteFill>
      )}

      {/* Layer 4: Serene Apple Spatial Cinema Portrait Frame (exact Frame 0 <-> Frame 2092 hero!) */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate3d(${(dollyX + cardShiftX + breath.x) * S}px, ${(breath.y - 12) * S}px, 0) rotate(${breath.rz.toFixed(3)}deg)`,
        }}
      >
        {/* Framed Glass Portrait cleanly fades to 0.0 as the 3D Cutout rises — ZERO ghosting! */}
        <HkGlassFrame
          S={S}
          radius={26}
          tint="rgba(10, 20, 19, 0.45)"
          borderColor="rgba(255, 238, 212, 0.28)"
          blur={18}
          style={{
            width: 446 * S,
            height: 610 * S,
            padding: 12 * S,
            opacity: Math.max(0, 1 - revealP * 1.15),
            transform: `scale(${(1 + revealP * 0.06).toFixed(4)})`,
            position: "relative",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 17 * S,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Img
              src={staticFile(config.photos.harbourHero)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 15%",
                filter: "contrast(1.04) saturate(0.95) brightness(0.97)",
              }}
            />
            <HkFilmGradeOverlay warmth={0.14} />
          </div>
        </HkGlassFrame>

        {/* True 3D Depth Alpha Cutout rising seamlessly IN FRONT OF "香港 HONG KONG" */}
        {revealP > 0.005 && (
          <div
            style={{
              position: "absolute",
              width: 560 * S,
              height: 760 * S,
              bottom: 0,
              opacity: revealP,
              transform: `translate3d(0, ${((1 - revealP) * 44) * S}px, 0) scale(${(0.96 + revealP * 0.06 + energy * 0.015).toFixed(4)})`,
              filter: `drop-shadow(0 ${24 * S}px ${48 * S}px rgba(0,0,0,0.62)) contrast(1.03) saturate(0.96)`,
            }}
          >
            <Img
              src={staticFile(config.photos.harbourCutout)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "50% 100%",
              }}
            />
          </div>
        )}
      </AbsoluteFill>

      {/* Layer 5: Opening Verse Bilingual Lyrics (hidden at f=0 & loop return so loop seam is spotless!) */}
      {!inReturn && (
        <>
          {/* Right-side Verse Line 1 ("But don't you hesitate to call") */}
          <div
            style={{
              position: "absolute",
              right: 92 * S,
              top: "40%",
              width: 560 * S,
              opacity: smoothRange(frame, 8, 34) * (1 - revealP),
              transform: `translate3d(${(dollyX * 1.15) * S}px, 0, 0)`,
            }}
          >
            <div
              style={{
                fontFamily: HK_FONTS.editorial,
                fontStyle: "italic",
                fontSize: 64 * S,
                fontWeight: 500,
                lineHeight: 1.16,
                letterSpacing: -0.8 * S,
              }}
            >
              <div>
                <HkLyricSpan frame={frame} startFrame={12} duration={24} S={S}>But don&apos;t you</HkLyricSpan>
              </div>
              <div>
                <HkLyricSpan frame={frame} startFrame={72} duration={26} S={S}>hesitate to call</HkLyricSpan>
              </div>
            </div>
            <div
              style={{
                marginTop: 18 * S,
                fontFamily: HK_FONTS.serifTC,
                fontSize: 24 * S,
                letterSpacing: 6 * S,
                color: "rgba(255, 224, 182, 0.64)",
              }}
            >
              別猶豫打給我
            </div>
          </div>

          {/* Bottom-Center Subtitle during Depth Reveal ("I'm posted in Hong Kong") */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 62 * S,
              textAlign: "center",
              opacity: revealP,
              transform: `translate3d(${(dollyX * 1.1) * S}px, 0, 0)`,
            }}
          >
            <HkGlassFrame
              S={S}
              radius={999}
              tint="rgba(8, 16, 15, 0.56)"
              borderColor="rgba(255, 232, 196, 0.24)"
              blur={18}
              style={{
                display: "inline-flex",
                padding: `${16 * S}px ${42 * S}px`,
                fontFamily: HK_FONTS.editorial,
                fontStyle: "italic",
                fontSize: 44 * S,
                fontWeight: 500,
                letterSpacing: 0.4 * S,
              }}
            >
              <HkLyricSpan frame={frame} startFrame={204} duration={30} S={S}>
                I&apos;m posted in Hong Kong
              </HkLyricSpan>
            </HkGlassFrame>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 2 (06.97s -> 13.95s, Bar 4-8):
 * SHEUNG WAN 2 AM TRAM + 35MM CINESTILL 800T SPROCKET FILMSTRIP
 * Faye Wong Chorus Line 1: "那次季候風 吹得那樣空" (that monsoon wind blew so hollow)
 * Camouflaged Watermark #1: "DREEMOTION 800T · 35MM" printed subtly along the film stock margin!
 */
export const Chapter2TramFilmstrip: React.FC<HkChapterProps> = ({
  config,
  frame,
  S,
}) => {
  const start = HK_CHAPTERS.c1End - HK_XOVER / 2;
  const end = HK_CHAPTERS.c2End + HK_XOVER / 2;
  const enterP = smoothRange(frame, start, start + HK_XOVER);
  const exitP = smoothRange(frame, HK_CHAPTERS.c2End - HK_XOVER / 2, end);
  const opacity = enterP * (1 - exitP);
  if (opacity <= 0.002) return null;

  const breath = loopBreath(frame, 1);
  const energy = getHkAudioEnergy(frame);
  const localP = smoothRange(frame, start, end);
  const dollyX = (1 - enterP) * 180 - exitP * 180;

  // Smooth upward cinema filmstrip glide showing 3 curated Go Youn-jung portraits
  const stripY = 60 - localP * 390;

  const eqBars = Array.from({ length: 24 }, (_, i) => {
    const wave =
      0.22 +
      0.78 *
        Math.abs(
          Math.sin(i * 0.45 + loopAngle(frame, 14)) *
            Math.cos(i * 0.22 - loopAngle(frame, 8))
        );
    return wave * (0.45 + energy * 0.75);
  });

  const stripFrames = [
    { src: config.photos.strip1, code: "24A · CENTRAL", stock: "800T · f/1.4" },
    { src: config.photos.strip2, code: "25A · SHEUNG WAN", stock: `${config.camouflagedTag.toUpperCase()} 800T` },
    { src: config.photos.strip3, code: "26A · MIDNIGHT", stock: "35MM · 1/60" },
  ];

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      {/* Layer 1: 2 AM Green-and-Cream Hong Kong Double-Decker Tram Plate */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(dollyX * 0.35 + (0.5 - localP) * 56 + breath.x * 0.5) * S}px, ${(breath.y * 0.5) * S}px, 0) scale(${(1.06 + localP * 0.07).toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile(config.plates.tramMidnight)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.66) contrast(1.08) saturate(1.06)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(6, 15, 13, 0.74) 0%, rgba(8, 18, 16, 0.24) 48%, rgba(6, 14, 13, 0.78) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Layer 2: Left Vertical 35mm CineStill 800T Filmstrip Lightbox */}
      <div
        style={{
          position: "absolute",
          left: 84 * S,
          top: 0,
          bottom: 0,
          width: 468 * S,
          background: "rgba(9, 12, 11, 0.78)",
          backdropFilter: `blur(${16 * S}px)`,
          WebkitBackdropFilter: `blur(${16 * S}px)`,
          borderLeft: `${1.5 * S}px solid rgba(255, 206, 148, 0.22)`,
          borderRight: `${1.5 * S}px solid rgba(255, 206, 148, 0.22)`,
          boxShadow: `0 0 ${70 * S}px rgba(0, 0, 0, 0.65)`,
          transform: `translate3d(${(dollyX * 0.9 + breath.x * 0.7) * S}px, 0, 0)`,
          overflow: "hidden",
        }}
      >
        {/* Left & Right 35mm Perforation Sprocket Holes */}
        {[14, 434].map((xPos, sideIdx) => (
          <div
            key={sideIdx}
            style={{
              position: "absolute",
              left: xPos * S,
              top: (-180 + (stripY % 54)) * S,
              display: "flex",
              flexDirection: "column",
              gap: 28 * S,
              opacity: 0.42,
            }}
          >
            {Array.from({ length: 28 }, (_, k) => (
              <div
                key={k}
                style={{
                  width: 18 * S,
                  height: 26 * S,
                  borderRadius: 4 * S,
                  background: "rgba(255, 224, 182, 0.24)",
                  border: `${1 * S}px solid rgba(255, 224, 182, 0.34)`,
                }}
              />
            ))}
          </div>
        ))}

        {/* Scrolling 35mm Contact Frames of Go Youn-jung (with DREEMOTION 800T stock code) */}
        <div
          style={{
            position: "absolute",
            left: 52 * S,
            right: 52 * S,
            top: 0,
            transform: `translate3d(0, ${stripY * S}px, 0)`,
            display: "flex",
            flexDirection: "column",
            gap: 34 * S,
          }}
        >
          {stripFrames.map((item, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 8 * S }}>
              <div
                style={{
                  width: "100%",
                  height: 410 * S,
                  borderRadius: 10 * S,
                  overflow: "hidden",
                  position: "relative",
                  border: `${1.2 * S}px solid rgba(255, 224, 184, 0.24)`,
                }}
              >
                <Img
                  src={staticFile(item.src)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 18%",
                    filter: "contrast(1.05) saturate(0.94)",
                  }}
                />
                <HkFilmGradeOverlay warmth={0.14} />
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  fontFamily: HK_FONTS.text,
                  fontSize: 12 * S,
                  fontWeight: 600,
                  letterSpacing: 1.8 * S,
                  color: "rgba(255, 196, 134, 0.68)",
                }}
              >
                <span>{item.code}</span>
                <span>{item.stock}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Layer 3: Right Monumental Vertical Wong Kar-wai Traditional Chinese Calligraphy */}
      <div
        style={{
          position: "absolute",
          right: 88 * S,
          top: 96 * S,
          bottom: 92 * S,
          width: 740 * S,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          justifyContent: "space-between",
          transform: `translate3d(${(dollyX * 1.15 + breath.x) * S}px, ${(breath.y) * S}px, 0)`,
        }}
      >
        {/* Top Minimal Chapter Tag */}
        <HkGlassFrame
          S={S}
          radius={999}
          tint="rgba(10, 24, 20, 0.50)"
          borderColor="rgba(154, 232, 206, 0.24)"
          blur={16}
          style={{
            padding: `${10 * S}px ${22 * S}px`,
            fontFamily: HK_FONTS.sansTC,
            fontSize: 15 * S,
            fontWeight: 500,
            letterSpacing: 3 * S,
            color: "rgba(220, 248, 238, 0.85)",
          }}
        >
          TRAM 02:16 · 上環 SHEUNG WAN
        </HkGlassFrame>

        {/* Monumental Vertical Chinese Lyric Columns (Classic Hong Kong Cinema Poster Grid) */}
        <div
          style={{
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "flex-start",
            gap: 46 * S,
            marginRight: 18 * S,
          }}
        >
          <div
            style={{
              writingMode: "vertical-rl",
              fontFamily: HK_FONTS.serifTC,
              fontSize: 82 * S,
              fontWeight: 700,
              letterSpacing: 16 * S,
              lineHeight: 1.15,
            }}
          >
            <HkLyricSpan frame={frame} startFrame={424} duration={32} S={S}>那次季候風</HkLyricSpan>
          </div>
          <div
            style={{
              writingMode: "vertical-rl",
              fontFamily: HK_FONTS.serifTC,
              fontSize: 74 * S,
              fontWeight: 600,
              letterSpacing: 16 * S,
              lineHeight: 1.15,
              marginTop: 72 * S,
            }}
          >
            <HkLyricSpan frame={frame} startFrame={566} duration={34} S={S}>吹得那樣空</HkLyricSpan>
          </div>
        </div>

        {/* Bottom Poetic Translation + Real Audio-Reactive Emerald-Gold Harmonic Line */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 18 * S }}>
          <div
            style={{
              fontFamily: HK_FONTS.editorial,
              fontStyle: "italic",
              fontSize: 32 * S,
              color: "rgba(255, 236, 212, 0.80)",
              letterSpacing: 0.4 * S,
            }}
          >
            that monsoon wind blew so hollow
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 6 * S,
              height: 44 * S,
            }}
          >
            {eqBars.map((v, i) => (
              <div
                key={i}
                style={{
                  width: 4 * S,
                  height: `${Math.round(6 + v * 36) * S}px`,
                  borderRadius: 99 * S,
                  background: i % 3 === 0 ? "rgba(255, 206, 146, 0.78)" : "rgba(128, 224, 198, 0.62)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 3 (13.95s -> 20.92s, Bar 8-12):
 * CROSS-HARBOUR TUNNEL TAXI — STEP-PRINTING DUAL EXPOSURE
 * Faye Wong Chorus Line 2: "彷彿世上一切 已經消失所蹤" (as if everything in the world vanished without a trace)
 * Features p_18.jpg (GYJ with real slow-shutter motion-blurred passerby!) + fresh_07.jpg car-window inset
 * + authentic ticking green/amber Hong Kong Taxi Meter!
 */
export const Chapter3TunnelTaxi: React.FC<HkChapterProps> = ({
  config,
  frame,
  S,
}) => {
  const start = HK_CHAPTERS.c2End - HK_XOVER / 2;
  const end = HK_CHAPTERS.c3End + HK_XOVER / 2;
  const enterP = smoothRange(frame, start, start + HK_XOVER);
  const exitP = smoothRange(frame, HK_CHAPTERS.c3End - HK_XOVER / 2, end);
  const opacity = enterP * (1 - exitP);
  if (opacity <= 0.002) return null;

  const breath = loopBreath(frame, 1);
  const energy = getHkAudioEnergy(frame);
  const localP = smoothRange(frame, start, end);
  const dollyX = (1 - enterP) * 180 - exitP * 180;

  // Authentic ticking HK red urban taxi fare (HK$ 29.00 -> HK$ 34.40)
  const fare = (29.0 + Math.floor(localP * 4) * 1.9).toFixed(2);
  // Subtle Wong Kar-wai step-printing ghost offset driven softly by audio pulse
  const ghostDx = (4 + energy * 10) * S;

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      {/* Layer 1: Classic Red-Pillar Hong Kong Taxi inside Cross-Harbour Tunnel */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(dollyX * 0.35 + breath.x * 0.6) * S}px, ${(breath.y * 0.5) * S}px, 0) scale(${(1.04 + localP * 0.09).toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile(config.plates.taxiTunnel)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.68) contrast(1.08) saturate(1.08)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 85% 75% at 45% 50%, rgba(12, 16, 14, 0.22) 0%, rgba(6, 9, 10, 0.76) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Layer 2: Left-Center Wong Kar-wai Step-Printing Cinema Frame (p_18.jpg with real motion-blurred passerby!) */}
      <div
        style={{
          position: "absolute",
          left: 78 * S,
          top: 122 * S,
          transform: `translate3d(${(dollyX * 0.9 + breath.x * 0.8) * S}px, ${(breath.y * 0.8) * S}px, 0) rotate(${(breath.rz * 0.8 - 0.6).toFixed(3)}deg)`,
        }}
      >
        {/* Subtle Step-Printing Double-Exposure Ghost Layer Behind Frame */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 24 * S,
            overflow: "hidden",
            opacity: 0.24,
            transform: `translate3d(${ghostDx.toFixed(1)}px, 0, 0)`,
            filter: `blur(${4 * S}px)`,
          }}
        >
          <Img
            src={staticFile(config.photos.tunnelMain)}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }}
          />
        </div>

        <HkGlassFrame
          S={S}
          radius={26}
          tint="rgba(16, 14, 12, 0.44)"
          borderColor="rgba(255, 214, 162, 0.28)"
          blur={18}
          style={{ width: 570 * S, height: 790 * S, padding: 12 * S, position: "relative" }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 17 * S, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile(config.photos.tunnelMain)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 22%",
                transform: `scale(${(1.0 + localP * 0.05).toFixed(4)})`,
                filter: "contrast(1.05) saturate(0.95)",
              }}
            />
            <HkFilmGradeOverlay warmth={0.18} />
          </div>
        </HkGlassFrame>
      </div>

      {/* Layer 3: Top-Right Authentic Hong Kong Taxi Meter + Car-Window Mirror Inset (fresh_07.jpg) */}
      <div
        style={{
          position: "absolute",
          right: 84 * S,
          top: 96 * S,
          width: 630 * S,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 28 * S,
          transform: `translate3d(${(dollyX * 1.15 + breath.x) * S}px, ${(breath.y * 0.7) * S}px, 0)`,
        }}
      >
        {/* Glowing Authentic HK Taxi Meter Readout */}
        <HkGlassFrame
          S={S}
          radius={18}
          tint="rgba(10, 14, 12, 0.68)"
          borderColor="rgba(255, 200, 134, 0.26)"
          blur={18}
          style={{
            padding: `${14 * S}px ${26 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 24 * S,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: HK_FONTS.text, fontSize: 11 * S, fontWeight: 600, letterSpacing: 2 * S, color: "rgba(255, 212, 160, 0.56)" }}>
              CROSS-HARBOUR TUNNEL
            </span>
            <span style={{ fontFamily: HK_FONTS.sansTC, fontSize: 16 * S, fontWeight: 600, letterSpacing: 1.5 * S, color: "rgba(255, 244, 228, 0.88)", marginTop: 2 * S }}>
              九龍 KOWLOON ⟶ 中環 CENTRAL
            </span>
          </div>
          <div style={{ width: 1.2 * S, height: 32 * S, background: "rgba(255,255,255,0.16)" }} />
          <div
            style={{
              fontFamily: HK_FONTS.display,
              fontSize: 28 * S,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              color: "#FF846B",
              textShadow: `0 0 ${14 * S}px rgba(255, 114, 88, 0.50)`,
            }}
          >
            HK${fare}
          </div>
        </HkGlassFrame>

        {/* Secondary Rearview-Mirror Glass Frame (GYJ looking back inside car window!) */}
        <HkGlassFrame
          S={S}
          radius={22}
          tint="rgba(16, 16, 14, 0.48)"
          borderColor="rgba(255, 224, 182, 0.28)"
          blur={16}
          style={{ width: 420 * S, height: 290 * S, padding: 10 * S }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 14 * S, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile(config.photos.tunnelMirror)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 24%",
                filter: "contrast(1.06) saturate(0.94)",
              }}
            />
            <HkFilmGradeOverlay warmth={0.20} />
          </div>
        </HkGlassFrame>

        {/* Editorial Cantonese & English Lyrics */}
        <div style={{ textAlign: "right", marginTop: 32 * S }}>
          <div
            style={{
              fontFamily: HK_FONTS.serifTC,
              fontSize: 66 * S,
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: 6 * S,
            }}
          >
            <div>
              <HkLyricSpan frame={frame} startFrame={846} duration={30} S={S}>彷彿世上一切</HkLyricSpan>
            </div>
            <div>
              <HkLyricSpan frame={frame} startFrame={992} duration={32} S={S}>已經消失所蹤</HkLyricSpan>
            </div>
          </div>
          <div
            style={{
              marginTop: 18 * S,
              fontFamily: HK_FONTS.editorial,
              fontStyle: "italic",
              fontSize: 25 * S,
              color: "rgba(255, 232, 198, 0.78)",
            }}
          >
            as if everything in the world has vanished without a trace
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

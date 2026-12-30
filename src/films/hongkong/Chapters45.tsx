import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  HK_CHAPTERS,
  HK_LOOP_RETURN_START,
  HK_TOTAL_FRAMES,
  HK_XOVER,
} from "./config";
import { getHkAudioEnergy } from "./audioEnvelope";
import {
  HK_FONTS,
  HkFilmGradeOverlay,
  HkGlassFrame,
  HkLyricSpan,
  loopBreath,
  smoothRange,
} from "./SharedHK";
import { HkChapterProps } from "./Chapters123";

/**
 * CHAPTER 4 (20.92s -> 27.90s, Bar 12-16):
 * KOWLOON MIDNIGHT DEPTH TRIPTYCH + BILINGUAL HK MTR TRANSIT GLASS HEADER
 * Faye Wong Chorus Line 3: "你似季候風 抵擋計劃全也無用"
 * Camouflaged Watermark #2: subtle "dreemotion" integrated naturally as a transit line code!
 */
export const Chapter4KowloonTriptych: React.FC<HkChapterProps> = ({
  config,
  frame,
  S,
}) => {
  const start = HK_CHAPTERS.c3End - HK_XOVER / 2;
  const end = HK_CHAPTERS.c4End + HK_XOVER / 2;
  const enterP = smoothRange(frame, start, start + HK_XOVER);
  const exitP = smoothRange(frame, HK_CHAPTERS.c4End - HK_XOVER / 2, end);
  const opacity = enterP * (1 - exitP);
  if (opacity <= 0.002) return null;

  const breath = loopBreath(frame, 1);
  const energy = getHkAudioEnergy(frame);
  const localP = smoothRange(frame, start, end);
  const dollyX = (1 - enterP) * 180 - exitP * 180;

  // Silky opposite vertical Z-parallax across the 3 floating spatial glass monoliths
  const sideY = (0.5 - localP) * 44;
  const centerY = (localP - 0.5) * 32;

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      {/* Layer 1: Defocused Midnight Emerald-Crimson Victoria Harbour Rain Bokeh */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(dollyX * 0.3 + breath.x * 0.4) * S}px, 0, 0) scale(${(1.14 + localP * 0.06).toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile(config.plates.harbourRain)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "62% 55%",
            filter: `blur(${10 * S}px) brightness(0.56) contrast(1.12) saturate(1.18)`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 80% 72% at 50% 48%, rgba(14, 42, 38, 0.24) 0%, rgba(6, 12, 14, 0.80) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Layer 2: Authentic Bilingual Hong Kong MTR / Apple Transit Glass Header */}
      <div
        style={{
          position: "absolute",
          top: 48 * S,
          left: 64 * S,
          right: 64 * S,
          transform: `translate3d(${(dollyX * 0.7) * S}px, 0, 0)`,
        }}
      >
        <HkGlassFrame
          S={S}
          radius={999}
          tint="rgba(8, 20, 18, 0.54)"
          borderColor="rgba(164, 232, 214, 0.22)"
          blur={18}
          style={{
            padding: `${13 * S}px ${28 * S}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 14 * S }}>
            <div style={{ width: 10 * S, height: 10 * S, borderRadius: "50%", background: "#E5484D" }} />
            <span style={{ fontFamily: HK_FONTS.sansTC, fontSize: 16 * S, fontWeight: 600, letterSpacing: 1.8 * S, color: "#FFF8EE" }}>
              中環 CENTRAL ⟶ 尖沙咀 TSIM SHA TSUI
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 20 * S }}>
            <span style={{ fontFamily: HK_FONTS.serifTC, fontSize: 15 * S, letterSpacing: 3 * S, color: "rgba(182, 238, 222, 0.80)" }}>
              季候風 MONSOON
            </span>
            <span style={{ fontFamily: HK_FONTS.text, fontSize: 13 * S, fontWeight: 600, letterSpacing: 2 * S, color: "rgba(255, 224, 184, 0.48)" }}>
              {config.camouflagedTag}
            </span>
          </div>
        </HkGlassFrame>
      </div>

      {/* Layer 3: Three Tall Floating Editorial Cinema Monoliths with Opposite Z-Parallax */}
      <div
        style={{
          position: "absolute",
          left: 72 * S,
          right: 72 * S,
          top: 146 * S,
          height: 615 * S,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32 * S,
          transform: `translate3d(${(dollyX + breath.x) * S}px, ${(breath.y * 0.7) * S}px, 0)`,
        }}
      >
        {/* Left Monolith */}
        <HkGlassFrame
          S={S}
          radius={24}
          tint="rgba(10, 20, 18, 0.48)"
          borderColor="rgba(255, 232, 204, 0.22)"
          blur={16}
          style={{
            flex: 0.92,
            height: 520 * S,
            padding: 10 * S,
            transform: `translate3d(0, ${sideY * S}px, 0)`,
            opacity: 0.88,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 16 * S, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile(config.photos.triptychLeft)}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 16%", filter: "contrast(1.04) saturate(0.92)" }}
            />
            <HkFilmGradeOverlay warmth={0.14} />
          </div>
        </HkGlassFrame>

        {/* Hero Center Monolith — Rim-Lit Charcoal Go Youn-jung + Subtle Depth "季候風" Behind Shoulders! */}
        <HkGlassFrame
          S={S}
          radius={28}
          tint="rgba(10, 18, 17, 0.56)"
          borderColor="rgba(255, 224, 176, 0.34)"
          blur={20}
          style={{
            flex: 1.24,
            height: 605 * S,
            padding: 12 * S,
            transform: `translate3d(0, ${centerY * S}px, 0) scale(${(1.0 + energy * 0.015).toFixed(4)})`,
            position: "relative",
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 18 * S, overflow: "hidden", position: "relative", background: "#121514" }}>
            <Img
              src={staticFile(config.photos.triptychCenter)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 16%",
                filter: "contrast(1.06) brightness(0.94)",
              }}
            />
            {/* Monumental Subtle Translucent "季候風" Sandwiched Between Background & Alpha Cutout! */}
            <div
              style={{
                position: "absolute",
                top: 26 * S,
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily: HK_FONTS.serifTC,
                fontSize: 122 * S,
                fontWeight: 700,
                letterSpacing: 14 * S,
                paddingLeft: 14 * S,
                color: "rgba(255, 232, 194, 0.52)",
              }}
            >
              季候風
            </div>
            <Img
              src={staticFile(config.photos.triptychCenterCutout)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 16%",
              }}
            />
            <HkFilmGradeOverlay warmth={0.14} />
          </div>
        </HkGlassFrame>

        {/* Right Monolith */}
        <HkGlassFrame
          S={S}
          radius={24}
          tint="rgba(10, 20, 18, 0.48)"
          borderColor="rgba(255, 232, 204, 0.22)"
          blur={16}
          style={{
            flex: 0.92,
            height: 520 * S,
            padding: 10 * S,
            transform: `translate3d(0, ${(-sideY) * S}px, 0)`,
            opacity: 0.88,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 16 * S, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile(config.photos.triptychRight)}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%", filter: "contrast(1.04) saturate(0.92)" }}
            />
            <HkFilmGradeOverlay warmth={0.14} />
          </div>
        </HkGlassFrame>
      </div>

      {/* Layer 4: Bottom Bilingual Cantonese + English Lyric Lockup */}
      <div
        style={{
          position: "absolute",
          left: 64 * S,
          right: 64 * S,
          bottom: 62 * S,
          textAlign: "center",
          transform: `translate3d(${(dollyX * 1.1) * S}px, 0, 0)`,
        }}
      >
        <div
          style={{
            fontFamily: HK_FONTS.serifTC,
            fontSize: 64 * S,
            fontWeight: 700,
            letterSpacing: 8 * S,
            lineHeight: 1.24,
          }}
        >
          <HkLyricSpan frame={frame} startFrame={1265} duration={28} S={S}>你似季候風</HkLyricSpan>
          <span style={{ display: "inline-block", width: 34 * S }} />
          <HkLyricSpan frame={frame} startFrame={1408} duration={30} S={S}>抵擋計劃全也無用</HkLyricSpan>
        </div>
        <div
          style={{
            marginTop: 12 * S,
            fontFamily: HK_FONTS.editorial,
            fontStyle: "italic",
            fontSize: 28 * S,
            color: "rgba(255, 234, 204, 0.76)",
          }}
        >
          you&apos;re like the monsoon — every plan to resist is useless
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * CHAPTER 5 (27.90s -> 34.87s, Bar 16-20 — SEAMLESS LOOP CLOSURE!):
 * 2.39:1 ANAMORPHIC NOCTURNE FINALE -> GRACEFUL RETURN TO CHAPTER 1 (FRAME 0 === FRAME 2092!)
 * Faye Wong Final Line: "然後是場空 加上不死的心痛" (left with emptiness, plus an undying heartache)
 */
export const Chapter5AnamorphicLoopFinale: React.FC<HkChapterProps> = ({
  config,
  frame,
  S,
}) => {
  const start = HK_CHAPTERS.c4End - HK_XOVER / 2;
  const enterP = smoothRange(frame, start, start + HK_XOVER);
  // Gracefully dissolves right into Chapter 1's Loop-Return Anchor across the final 120 frames (2.00s)!
  const returnOutP = smoothRange(frame, HK_LOOP_RETURN_START, HK_TOTAL_FRAMES - 14);
  const opacity = enterP * (1 - returnOutP);
  if (opacity <= 0.002) return null;

  const breath = loopBreath(frame, 1);
  const energy = getHkAudioEnergy(frame);
  const localP = smoothRange(frame, start, HK_TOTAL_FRAMES);
  const dollyX = (1 - enterP) * 180 - returnOutP * 140;

  // Sleek 2.39:1 anamorphic cinema letterbox bars gently breathing IN on entry and OUT before Frame 2092!
  const barH = 104 * enterP * (1 - returnOutP);

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      {/* Layer 1: Deep Nocturnal Crimson-Emerald Hong Kong Street Reflections */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${(dollyX * 0.3 + breath.x * 0.5) * S}px, 0, 0) scale(${(1.08 + localP * 0.08).toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile(config.plates.tramMidnight)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: `blur(${12 * S}px) brightness(0.46) contrast(1.16) saturate(1.15)`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 75% 68% at 50% 48%, rgba(44, 16, 18, 0.24) 0%, rgba(5, 8, 9, 0.88) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Layer 2: Dual Floating Intimate 35mm Cinema Portraits of Go Youn-jung */}
      <div
        style={{
          position: "absolute",
          left: 84 * S,
          right: 84 * S,
          top: 162 * S,
          height: 550 * S,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 54 * S,
          transform: `translate3d(${(dollyX + breath.x) * S}px, ${(breath.y * 0.7) * S}px, 0)`,
        }}
      >
        {/* Left High-Fashion Black-Backdrop Couture Close-Up (gyj_06.jpg) */}
        <HkGlassFrame
          S={S}
          radius={24}
          tint="rgba(10, 10, 12, 0.62)"
          borderColor="rgba(255, 224, 184, 0.28)"
          blur={18}
          style={{
            width: 440 * S,
            height: 530 * S,
            padding: 11 * S,
            transform: `translate3d(0, ${(12 - localP * 24) * S}px, 0) scale(${(1.0 + energy * 0.012).toFixed(4)})`,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 16 * S, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile(config.photos.finaleLeft)}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%", filter: "contrast(1.06) saturate(0.92)" }}
            />
            <HkFilmGradeOverlay warmth={0.16} />
          </div>
        </HkGlassFrame>

        {/* Right Golden Editorial Smile Portrait (fresh_08.jpg) */}
        <HkGlassFrame
          S={S}
          radius={24}
          tint="rgba(18, 14, 12, 0.56)"
          borderColor="rgba(255, 224, 184, 0.28)"
          blur={18}
          style={{
            width: 440 * S,
            height: 530 * S,
            padding: 11 * S,
            transform: `translate3d(0, ${(-12 + localP * 24) * S}px, 0)`,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 16 * S, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile(config.photos.finaleRight)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 10%",
                transform: "scale(1.10)",
                filter: "contrast(1.05) saturate(0.94)",
              }}
            />
            <HkFilmGradeOverlay warmth={0.20} />
          </div>
        </HkGlassFrame>
      </div>

      {/* Layer 3: Final Poetic Cantonese & English Subtitle inside Cinema Safe Zone */}
      <div
        style={{
          position: "absolute",
          left: 80 * S,
          right: 80 * S,
          bottom: 138 * S,
          textAlign: "center",
          transform: `translate3d(${(dollyX * 1.1) * S}px, 0, 0)`,
        }}
      >
        <div
          style={{
            fontFamily: HK_FONTS.serifTC,
            fontSize: 64 * S,
            fontWeight: 700,
            letterSpacing: 8 * S,
            lineHeight: 1.24,
          }}
        >
          <HkLyricSpan frame={frame} startFrame={1686} duration={28} S={S}>然後是場空</HkLyricSpan>
          <span style={{ display: "inline-block", width: 32 * S }} />
          <HkLyricSpan frame={frame} startFrame={1808} duration={30} S={S}>加上不死的心痛</HkLyricSpan>
        </div>
        <div
          style={{
            marginTop: 12 * S,
            fontFamily: HK_FONTS.editorial,
            fontStyle: "italic",
            fontSize: 28 * S,
            color: "rgba(255, 228, 194, 0.78)",
          }}
        >
          left with emptiness, plus an undying heartache
        </div>
      </div>

      {/* Layer 4: Sleek 2.39:1 Anamorphic Cinema Letterbox Bars (gently opening back out before Frame 2092!) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: barH * S,
          background: "#050707",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: barH * S,
          background: "#050707",
        }}
      />
    </AbsoluteFill>
  );
};

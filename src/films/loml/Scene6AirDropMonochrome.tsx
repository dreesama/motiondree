import React from "react";
import {
  AbsoluteFill,
  interpolate,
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

interface Scene6Props {
  config: LomlConfig;
  duration: number;
}

/**
 * Helper to smoothly interpolate two #RRGGBB hex colors for seamless infinite loop palette morph!
 */
function lerpHex(hexA: string, hexB: string, t: number): string {
  const clampT = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) * (1 - clampT) + ((b >> 16) & 255) * clampT);
  const g = Math.round(((a >> 8) & 255) * (1 - clampT) + ((b >> 8) & 255) * clampT);
  const bl = Math.round((a & 255) * (1 - clampT) + (b & 255) * clampT);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

/**
 * SCENE 6 (25.00s -> 30.00s): FRAMED POLAROID & LIQUID GLASS KEEPSAKE DIPTYCH -> SEAMLESS LOOP
 * Exact vocal cues:
 * - 25.25s (f=15, SECOND CHORUS PEAK 0.301 at 26.25s = f=75): "You and I go from one kiss"
 * - 27.75s (f=165): "to gettin' married"
 * - 28.80s -> 30.00s (f=228 -> 300): Cards float gracefully away & Silk palette morphs directly into
 *   Scene 1 Frame 0's exact Pearl-Alpine Apple Silk palette for a CLEAN, ZERO-BLACK infinite loop!
 * - ZERO full-bleed raw faces, ZERO footer, ZERO outro watermark card, ZERO subject name!
 * - Camouflaged Watermark #3: subtle "dreemotion · 35mm" embossed on the Polaroid lower-right border!
 */
export const Scene6AirDropMonochrome: React.FC<Scene6Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.5);

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const entryP = easeRange(frame, [0, 32], [1, 0], CURVES.whipOut);
  const glideP = easeRange(frame, [20, 240], [0, 1], CURVES.cinematicEase);

  // Seamless loop-out dissolve over final 42 frames (254..296f) -> reveals clean Scene 1 Pearl-Alpine Silk!
  const loopOut = easeRange(frame, [252, duration - 4], [0, 1], CURVES.appleGlide);
  const paletteMorph = easeRange(frame, [232, duration - 2], [0, 1], CURVES.cinematicEase);

  // Warm Champagne-Pearl palette morphs pixel-perfectly into Scene 1's ["#CFD9E8", "#E6ECF5", "#BFCDE3", "#FFF8EE"]
  const silkPalette: [string, string, string, string] = [
    lerpHex("#D8DCE8", "#CFD9E8", paletteMorph),
    lerpHex("#EDE6E4", "#E6ECF5", paletteMorph),
    lerpHex("#C9D3E6", "#BFCDE3", paletteMorph),
    lerpHex("#FFF4E6", "#FFF8EE", paletteMorph),
  ];

  // Exact vocal timing springs
  const cardAIn = appleSpring(frame, fps, 10, "smooth");
  const cardBIn = appleSpring(frame, fps, 28, "smooth");
  const line1In = appleSpring(frame, fps, 14, "smooth");
  const peakGlow = easeRange(frame, [52, 95], [0, 1], CURVES.expoInOut);
  const line2In = appleSpring(frame, fps, 162, "smooth");
  const marriedAura = easeRange(frame, [166, 206], [0, 1], CURVES.expoInOut);

  const camScale = 0.96 + (1 - entryP) * 0.04 + glideP * 0.05 - loopOut * 0.04;
  const camRy = interpolate(glideP, [0, 1], [4, -3]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#DCE4F0",
        overflow: "hidden",
        opacity: entryFade,
      }}
    >
      {/* Authentic Apple Pearl-Champagne Silk -> Morphs seamlessly into Scene 1 Frame 0! */}
      <AppleLiquidSilkWebGL palette={silkPalette} timeOffset={5.5} />

      {/* Subtle warm sunlight bloom peaking at 26.25s ("from one kiss") */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 62% 55% at 50% 45%, rgba(255, 236, 204, ${((0.12 + peakGlow * 0.22) * (1 - loopOut)).toFixed(3)}) 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      {/* 3D Camera Stage — fades cleanly out at 296f so 30.00s -> 00.00s loops seamlessly! */}
      <AbsoluteFill
        style={{
          opacity: 1 - loopOut,
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y - loopOut * 36,
              ry: camRy,
              rz: drift.rz * 0.35,
              scale: camScale,
              perspective: 1850,
            },
            S
          ),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 34 * S,
          paddingTop: 58 * S,
        }}
      >
        {/* TOP CENTERPIECE: Overlapping Tactile Polaroid + iOS 26 Liquid Glass Keepsake Diptych */}
        <div
          style={{
            position: "relative",
            width: 960 * S,
            height: 540 * S,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Left Card: Silver-Gelatin Editorial Polaroid with CAMOUFLAGED WATERMARK #3 on border! */}
          <div
            style={{
              position: "absolute",
              left: 22 * S,
              top: 24 * S,
              zIndex: 2,
              opacity: cardAIn,
              transform: `translateY(${(1 - cardAIn) * 56 * S}px) rotate(${-4.5 + glideP * 1.8}deg) scale(${0.92 + 0.08 * cardAIn})`,
            }}
          >
            <FramedMemoryCard
              S={S}
              src={config.photos.keepsakeA}
              width={405}
              height={495}
              variant="polaroid"
              caption="one kiss"
              microTag={`${config.camouflagedTag} · 35mm`}
              imgFilter="grayscale(0.35) contrast(1.06) brightness(1.02)"
            />
          </div>

          {/* Right Card: Sunlit iOS 26 Liquid Glass Portrait Frame */}
          <div
            style={{
              position: "absolute",
              right: 22 * S,
              top: 8 * S,
              zIndex: 3,
              opacity: cardBIn,
              transform: `translateY(${(1 - cardBIn) * 62 * S}px) rotate(${4.2 - glideP * 1.8}deg) scale(${0.92 + 0.08 * cardBIn})`,
            }}
          >
            <FramedMemoryCard
              S={S}
              src={config.photos.keepsakeB}
              width={410}
              height={505}
              variant="liquidGlass"
              caption="Stillness · RAW"
              microTag="f/1.2"
              imgFilter="contrast(1.04) saturate(1.02)"
            />
          </div>
        </div>

        {/* FLOATING iOS 26 LIQUID GLASS LYRIC RIBBON ("You and I go from one kiss / to gettin' married") */}
        <div
          style={{
            opacity: line1In,
            transform: `translateY(${(1 - line1In) * 34 * S}px)`,
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            siriAura={marriedAura > 0.25}
            style={{
              padding: `${24 * S}px ${52 * S}px`,
              minWidth: 880 * S,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6 * S,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sfDisplay,
                fontSize: 38 * S,
                fontWeight: 700,
                color: "#151A24",
                letterSpacing: -0.9 * S,
                lineHeight: 1.12,
              }}
            >
              {config.lyrics.s6Line1}
            </div>
            <div
              style={{
                fontFamily: FONTS.editorialSerif,
                fontStyle: "italic",
                fontSize: 66 * S,
                fontWeight: 600,
                lineHeight: 1.02,
                letterSpacing: -1.5 * S,
                color: marriedAura > 0.25 ? "#2B4A8C" : "rgba(21, 26, 36, 0.36)",
                opacity: 0.28 + line2In * 0.72,
                transform: `translateY(${(1 - line2In) * 10 * S}px)`,
                textShadow:
                  marriedAura > 0.25
                    ? `0 0 ${26 * S}px rgba(102, 146, 255, ${(marriedAura * 0.36).toFixed(3)})`
                    : undefined,
              }}
            >
              {config.lyrics.s6Line2}
            </div>
          </LiquidGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

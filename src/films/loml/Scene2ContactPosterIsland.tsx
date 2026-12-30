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
import { AppleMaps3DFlyover } from "../../components/ThreeBackdrop";

interface Scene2Props {
  config: LomlConfig;
  duration: number;
}

/**
 * SCENE 2 (06.00s -> 10.75s): REAL THREE.JS 3D APPLE MAPS FLYOVER + LIQUID GLASS MEMORY PINS
 * Synced 1:1 to "I thought I was better safe / than starry-eyed"
 * Camouflaged watermark: "Dreemotion Ave" street badge inside the live 3D Apple Maps route!
 */
export const Scene2ContactPosterIsland: React.FC<Scene2Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.55);

  const coreDur = duration - LOML_MORPH; // 285f = 4.75s
  const tMorphOut = coreDur - 24;

  // Silky morph arrival from Scene 1's 3D dive -> smooth sky-climb morph into Scene 3!
  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);
  const entryScale = easeRange(frame, [0, 26], [1.14, 1.0], CURVES.whipOut);
  const exitClimb = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  // Drive the real Three.js 3D Apple Maps camera flyover continuously across the whole scene!
  const mapProgress = interpolate(frame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Vocal cues:
  // 06.25s (local f=15): "I thought I was better safe" Apple Maps Liquid Glass route card drops in!
  // 08.75s (local f=165): "than starry-eyed" illuminates with Apple Intelligence prism aura!
  const routeIn = appleSpring(frame, fps, 14, "smooth");
  const pin1In = appleSpring(frame, fps, 36, "smooth");
  const pin2In = appleSpring(frame, fps, 108, "smooth");
  const starryGlow = easeRange(frame, [158, 194], [0, 1], CURVES.expoInOut);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#D9E3F0",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* REAL THREE.JS 3D EXTRUDED APPLE MAPS FLYOVER CITYSCAPE */}
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              scale: entryScale + exitClimb * 0.16,
              y: exitClimb * 140,
              rx: exitClimb * -12,
              perspective: 1900,
            },
            S
          ),
          filter: exitClimb > 0.15 ? `blur(${exitClimb * 9 * S}px)` : undefined,
        }}
      >
        <AppleMaps3DFlyover progress={mapProgress} />
      </AbsoluteFill>

      {/* FLOATING iOS 26 LIQUID GLASS 3D MAP PINS (Framed Polaroid Cards anchored over the 3D buildings!) */}
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y - exitClimb * 160,
              scale: 1 + exitClimb * 0.18,
              perspective: 1850,
            },
            S
          ),
          opacity: 1 - exitClimb * 0.85,
        }}
      >
        {/* Left Floating 3D Apple Maps Memory Pin #1 */}
        <div
          style={{
            position: "absolute",
            left: 118 * S,
            top: 235 * S,
            opacity: pin1In,
            transform: `translateY(${(1 - pin1In) * 65 * S}px) rotate(${-4.5 + mapProgress * 3}deg) scale(${0.86 + 0.14 * pin1In})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <FramedMemoryCard
            S={S}
            src={config.photos.mapsPinA}
            width={340}
            height={415}
            variant="liquidGlass"
            caption="Look Around · 3D"
            microTag="37.5° N"
          />
          {/* Authentic Apple Maps Glass Pin Pointer Tail + Beacon */}
          <div style={{ width: 2.5 * S, height: 34 * S, background: "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(10,132,255,0.85))" }} />
          <div style={{ width: 16 * S, height: 16 * S, borderRadius: "50%", background: "#0A84FF", border: `${3 * S}px solid #FFFFFF`, boxShadow: `0 0 ${16 * S}px rgba(10,132,255,0.75)` }} />
        </div>

        {/* Right Floating 3D Apple Maps Memory Pin #2 */}
        <div
          style={{
            position: "absolute",
            right: 122 * S,
            top: 215 * S,
            opacity: pin2In,
            transform: `translateY(${(1 - pin2In) * 65 * S}px) rotate(${4.2 - mapProgress * 3}deg) scale(${0.86 + 0.14 * pin2In})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <FramedMemoryCard
            S={S}
            src={config.photos.mapsPinB}
            width={340}
            height={415}
            variant="liquidGlass"
            caption="Pinned Memory"
            microTag="127.0° E"
          />
          <div style={{ width: 2.5 * S, height: 34 * S, background: "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(10,132,255,0.85))" }} />
          <div style={{ width: 16 * S, height: 16 * S, borderRadius: "50%", background: "#0A84FF", border: `${3 * S}px solid #FFFFFF`, boxShadow: `0 0 ${16 * S}px rgba(10,132,255,0.75)` }} />
        </div>

        {/* CAMOUFLAGED WATERMARK #1: Native Apple Maps Floating Street Badge along the 3D Avenue! */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 665 * S,
            transform: `translateX(-50%) translateY(${-mapProgress * 45 * S}px)`,
            opacity: 0.78,
          }}
        >
          <LiquidGlass
            S={S}
            radius={999}
            blur={24}
            style={{
              padding: `${7 * S}px ${18 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 8 * S,
              fontFamily: FONTS.sfText,
              fontSize: 14 * S,
              fontWeight: 600,
              color: "rgba(18, 24, 36, 0.72)",
            }}
          >
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#0A84FF" }} />
            <span>{config.camouflagedTag} ave · 0.4 mi</span>
          </LiquidGlass>
        </div>

        {/* BOTTOM FLOATING iOS 26 LIQUID GLASS APPLE MAPS NAVIGATION BANNER (Lyrics synced 1:1!) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 56 * S,
            transform: `translateX(-50%) translateY(${(1 - routeIn) * 55 * S}px)`,
            opacity: routeIn,
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            siriAura={starryGlow > 0.35}
            style={{
              padding: `${24 * S}px ${44 * S}px`,
              minWidth: 880 * S,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28 * S,
            }}
          >
            {/* Authentic Apple Maps Turn Arrow Icon */}
            <div
              style={{
                width: 62 * S,
                height: 62 * S,
                borderRadius: 18 * S,
                background: "linear-gradient(145deg, #2D9CFF 0%, #0A84FF 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 ${10 * S}px ${26 * S}px rgba(10,132,255,0.38)`,
                flexShrink: 0,
              }}
            >
              <svg width={32 * S} height={32 * S} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 10 20 15 15 20" />
                <path d="M4 4v7a4 4 0 0 0 4 4h12" />
              </svg>
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONTS.sfDisplay,
                  fontSize: 34 * S,
                  fontWeight: 700,
                  color: "#141A24",
                  letterSpacing: -0.7 * S,
                  lineHeight: 1.12,
                }}
              >
                {config.lyrics.s2Line1}
              </div>
              <div
                style={{
                  fontFamily: FONTS.editorialSerif,
                  fontStyle: "italic",
                  fontSize: 52 * S,
                  fontWeight: 600,
                  color: starryGlow > 0.35 ? "#0A5FD6" : "rgba(20, 26, 36, 0.56)",
                  letterSpacing: -1.1 * S,
                  lineHeight: 1.04,
                  marginTop: 2 * S,
                  transform: `translateY(${(1 - starryGlow) * 8 * S}px)`,
                }}
              >
                {config.lyrics.s2Line2}
              </div>
            </div>

            {/* Subtle Maps 3D Badge */}
            <div
              style={{
                padding: `${8 * S}px ${16 * S}px`,
                borderRadius: 12 * S,
                background: "rgba(20, 26, 36, 0.08)",
                fontFamily: FONTS.sfText,
                fontSize: 15 * S,
                fontWeight: 700,
                color: "rgba(20, 26, 36, 0.65)",
              }}
            >
              3D
            </div>
          </LiquidGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

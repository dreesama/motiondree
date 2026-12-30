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
 * SCENE 2 (06.00s -> 10.75s): MIDNIGHT CYBER-LUXURY 3D APPLE MAPS DRONE FLYOVER + 3 HOLOGRAPHIC PINS
 * Exact vocal sync:
 * - 06.25s (f=15): "I thought I was better safe" dark-glass Apple Maps Turn HUD slams in
 * - 3 framed Dark-Glass 3D Map Pins pop sequentially along the glowing electric blue route!
 * - Camouflaged Watermark #1: Neon-frosted "dreemotion ave · 0.4 mi" street pill on the 3D route!
 * - 08.75s (f=165): Prism exposure flash + Dutch bank kick as "than starry-eyed" ignites!
 */
export const Scene2ContactPosterIsland: React.FC<Scene2Props> = ({
  config,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const S = getScale(width, height);
  const drift = cameraDrift(frame, 0.75);

  const coreDur = duration - LOML_MORPH; // 285f
  const tMorphOut = coreDur - 24;

  const entryFade = easeRange(frame, [0, LOML_MORPH], [0, 1], CURVES.appleGlide);
  const exitFade = easeRange(frame, [coreDur + 2, duration], [1, 0], CURVES.appleGlide);
  const entryScale = easeRange(frame, [0, 26], [1.26, 1.0], CURVES.whipOut);
  const exitClimb = easeRange(frame, [tMorphOut, duration], [0, 1], CURVES.expoInOut);

  const mapProgress = interpolate(frame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const routeIn = appleSpring(frame, fps, 14, "snappy");
  const pin1In = appleSpring(frame, fps, 24, "snappy");
  const pin2In = appleSpring(frame, fps, 74, "snappy");
  const pin3In = appleSpring(frame, fps, 126, "snappy");
  const starryGlow = easeRange(frame, [156, 194], [0, 1], CURVES.expoInOut);
  const starryFlash = Math.exp(-Math.pow((frame - 166) / 8, 2)) * 0.28;
  const bankKick = Math.exp(-Math.pow((frame - 166) / 16, 2)) * 3.5;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060A16",
        overflow: "hidden",
        opacity: entryFade * exitFade,
      }}
    >
      {/* REAL THREE.JS MIDNIGHT CYBER-LUXURY 3D APPLE MAPS FLYOVER */}
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              scale: entryScale + exitClimb * 0.34,
              y: exitClimb * 200,
              rx: exitClimb * -22,
              rz: bankKick,
              perspective: 1750,
            },
            S
          ),
          filter: exitClimb > 0.15 ? `blur(${exitClimb * 10 * S}px)` : undefined,
        }}
      >
        <AppleMaps3DFlyover progress={mapProgress} />
      </AbsoluteFill>

      {/* Atmospheric Electric Cyan + Champagne Horizon Glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 45% at 50% 15%, rgba(56, 178, 255, ${(0.16 + starryGlow * 0.18).toFixed(3)}) 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />

      {/* Starry-eyed beat flash pulse */}
      {starryFlash > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 60%, rgba(124, 214, 255, ${starryFlash.toFixed(3)}) 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* 3 FLOATING HOLOGRAPHIC DARK-GLASS 3D MAP PINS */}
      <AbsoluteFill
        style={{
          transform: cameraTransform(
            {
              x: drift.x,
              y: drift.y - exitClimb * 200,
              rz: bankKick * 0.5,
              scale: 1 + exitClimb * 0.24,
              perspective: 1750,
            },
            S
          ),
          opacity: 1 - exitClimb * 0.88,
        }}
      >
        {/* Left Pin #1 */}
        <div
          style={{
            position: "absolute",
            left: 82 * S,
            top: 235 * S,
            opacity: pin1In,
            transform: `translateY(${(1 - pin1In) * 80 * S}px) rotate(${-6 + mapProgress * 4}deg) scale(${0.82 + 0.18 * pin1In})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <FramedMemoryCard
            S={S}
            src={config.photos.mapsPinA}
            width={315}
            height={385}
            variant="darkGlass"
            caption="Look Around · 3D"
            microTag="37.5° N"
          />
          <div style={{ width: 2.5 * S, height: 42 * S, background: "linear-gradient(180deg, #6CE0FF, #0A84FF)" }} />
          <div style={{ width: 18 * S, height: 18 * S, borderRadius: "50%", background: "#6CE0FF", border: `${3 * S}px solid #FFFFFF`, boxShadow: `0 0 ${24 * S}px #0A84FF` }} />
        </div>

        {/* Center-Upper Pin #3 (drops in mid-flyover for high kinetic density!) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 178 * S,
            marginLeft: -135 * S,
            opacity: pin3In,
            transform: `translateY(${(1 - pin3In) * 75 * S - mapProgress * 22 * S}px) scale(${0.78 + 0.22 * pin3In})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <FramedMemoryCard
            S={S}
            src={config.photos.spatialRing[4]}
            width={270}
            height={325}
            variant="darkGlass"
            siriAura={starryGlow > 0.3}
            caption="Starlight · Waypoint"
            microTag="LIVE"
          />
          <div style={{ width: 2.5 * S, height: 32 * S, background: "linear-gradient(180deg, #FFD28A, #0A84FF)" }} />
          <div style={{ width: 14 * S, height: 14 * S, borderRadius: "50%", background: "#FFD28A", border: `${2.5 * S}px solid #FFFFFF`, boxShadow: `0 0 ${20 * S}px #FFD28A` }} />
        </div>

        {/* Right Pin #2 */}
        <div
          style={{
            position: "absolute",
            right: 82 * S,
            top: 225 * S,
            opacity: pin2In,
            transform: `translateY(${(1 - pin2In) * 80 * S}px) rotate(${5.8 - mapProgress * 4}deg) scale(${0.82 + 0.18 * pin2In})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <FramedMemoryCard
            S={S}
            src={config.photos.mapsPinB}
            width={315}
            height={385}
            variant="darkGlass"
            caption="Pinned Memory"
            microTag="127.0° E"
          />
          <div style={{ width: 2.5 * S, height: 42 * S, background: "linear-gradient(180deg, #6CE0FF, #0A84FF)" }} />
          <div style={{ width: 18 * S, height: 18 * S, borderRadius: "50%", background: "#6CE0FF", border: `${3 * S}px solid #FFFFFF`, boxShadow: `0 0 ${24 * S}px #0A84FF` }} />
        </div>

        {/* CAMOUFLAGED WATERMARK #1: Glowing Midnight Apple Maps Street Badge */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 668 * S,
            transform: `translateX(-50%) translateY(${-mapProgress * 38 * S}px)`,
            opacity: 0.88,
          }}
        >
          <LiquidGlass
            S={S}
            radius={999}
            blur={24}
            dark
            style={{
              padding: `${7 * S}px ${18 * S}px`,
              display: "flex",
              alignItems: "center",
              gap: 8 * S,
              fontFamily: FONTS.sfText,
              fontSize: 13.5 * S,
              fontWeight: 600,
              color: "rgba(220, 240, 255, 0.86)",
            }}
          >
            <div style={{ width: 8 * S, height: 8 * S, borderRadius: "50%", background: "#38B6FF", boxShadow: `0 0 ${10 * S}px #38B6FF` }} />
            <span>{config.camouflagedTag} ave · 0.4 mi</span>
          </LiquidGlass>
        </div>

        {/* BOTTOM FLOATING DARK PRISM LIQUID GLASS APPLE MAPS TURN HUD */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 52 * S,
            transform: `translateX(-50%) translateY(${(1 - routeIn) * 65 * S}px)`,
            opacity: routeIn,
          }}
        >
          <LiquidGlass
            S={S}
            radius={34}
            blur={52}
            dark
            siriAura={starryGlow > 0.25}
            style={{
              padding: `${24 * S}px ${44 * S}px`,
              minWidth: 910 * S,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28 * S,
            }}
          >
            <div
              style={{
                width: 64 * S,
                height: 64 * S,
                borderRadius: 18 * S,
                background: "linear-gradient(145deg, #38B6FF 0%, #0A84FF 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 ${28 * S}px rgba(10,132,255,0.62)`,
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
                  color: "#FFFFFF",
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
                  fontSize: 56 * S,
                  fontWeight: 600,
                  color: starryGlow > 0.25 ? "#8AE0FF" : "rgba(255, 255, 255, 0.44)",
                  textShadow:
                    starryGlow > 0.25
                      ? `0 0 ${(14 + starryGlow * 34) * S}px rgba(84, 206, 255, ${(0.35 + starryGlow * 0.55).toFixed(3)})`
                      : undefined,
                  letterSpacing: -1.1 * S,
                  lineHeight: 1.02,
                  marginTop: 2 * S,
                  transform: `scale(${0.96 + starryGlow * 0.04})`,
                  transformOrigin: "left center",
                }}
              >
                {config.lyrics.s2Line2}
              </div>
            </div>

            <div
              style={{
                padding: `${9 * S}px ${18 * S}px`,
                borderRadius: 14 * S,
                background: "rgba(56, 182, 255, 0.18)",
                border: `${1 * S}px solid rgba(108, 224, 255, 0.45)`,
                fontFamily: FONTS.sfText,
                fontSize: 15 * S,
                fontWeight: 700,
                color: "#8AE0FF",
              }}
            >
              FLYOVER 3D
            </div>
          </LiquidGlass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
